/**
 * PointCast Signal — Phone-to-Phone Local Mesh Engine
 *
 * Transport layers (automatically combined so everything works seamlessly):
 *   1. WebRTC Full-Mesh DataChannels (direct phone-to-phone over LAN / Hotspot)
 *   2. WebSocket Room Signaling (/ws/:room on local LAN server or Cloudflare DO)
 *      with automatic fallback relay if a strict cellular NAT blocks P2P ICE
 *   3. BroadcastChannel Tab-Mesh (instant multi-phone testing across browser tabs)
 *   4. Offline Manual/QR SDP Handshake (zero-server WebRTC link via camera/paste)
 *
 * Includes NTP-style peer clock offset estimation and gossip deduplication.
 */

const ICE_CONFIG = {
  // Local host candidates are gathered first (0ms LAN); STUN assists across NATs when online
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
};

export function randomRoomCode() {
  const words = ['MOSS', 'BELL', 'WAVE', 'ECHO', 'DUSK', 'KNOT', 'MINT', 'TIDE', 'GLOW', 'REEL'];
  const w = words[Math.floor(Math.random() * words.length)];
  const n = Math.floor(10 + Math.random() * 89);
  return `${w}${n}`;
}

export class LocalMesh extends EventTarget {
  constructor({ identity, roomCode }) {
    super();
    this.identity = identity;
    this.peerId = `p_${identity.tz1.slice(-6)}_${Math.random().toString(36).slice(2, 6)}`;
    this.roomCode = (roomCode || randomRoomCode()).toUpperCase();
    this.ws = null;
    this.wsConnected = false;
    this.bc = null;

    /** @type {Map<string, { peerId: string, tz1: string, edpk: string, handle: string, linkedTez: string, transport: string, rttMs: number, clockOffsetMs: number, lastSeen: number }>} */
    this.peers = new Map();
    /** @type {Map<string, RTCPeerConnection>} */
    this.pcs = new Map();
    /** @type {Map<string, RTCDataChannel>} */
    this.channels = new Map();

    this.seenMsgIds = new Set();
    this.clockOffsetMs = 0;
    this.pingTimer = null;
    this.reconnectTimer = null;
    this.destroyed = false;
  }

  getMeta() {
    return {
      peerId: this.peerId,
      tz1: this.identity.tz1,
      edpk: this.identity.edpk,
      handle: this.identity.handle,
      nounVariant: this.identity.nounVariant || 0,
      linkedTez: this.identity.linkedTezDomain || this.identity.linkedWalletTz || '',
    };
  }

  getMeshTime() {
    return Date.now() + this.clockOffsetMs;
  }

  getAllMembersIncludingSelf() {
    const self = {
      ...this.getMeta(),
      transport: 'self',
      rttMs: 0,
      isSelf: true,
    };
    const others = Array.from(this.peers.values()).map((p) => ({ ...p, isSelf: false }));
    return [self, ...others].sort((a, b) => a.tz1.localeCompare(b.tz1));
  }

  connect(newRoomCode) {
    if (newRoomCode) {
      this.disconnect();
      this.roomCode = newRoomCode.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 16) || randomRoomCode();
      this.destroyed = false;
    }

    this._openBroadcastChannel();
    this._openSignalingSocket();

    if (this.pingTimer) clearInterval(this.pingTimer);
    this.pingTimer = setInterval(() => this._sendClockPings(), 4000);
    this._emit('status', this.getStatus());
  }

  disconnect() {
    this.destroyed = true;
    if (this.pingTimer) clearInterval(this.pingTimer);
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);

    if (this.bc) {
      try {
        this.bc.postMessage({ kind: 'bc-leave', from: this.peerId });
        this.bc.close();
      } catch {}
      this.bc = null;
    }

    if (this.ws) {
      try { this.ws.close(); } catch {}
      this.ws = null;
    }
    this.wsConnected = false;

    for (const pc of this.pcs.values()) {
      try { pc.close(); } catch {}
    }
    this.pcs.clear();
    this.channels.clear();
    this.peers.clear();
    this._emit('peers', this.getAllMembersIncludingSelf());
    this._emit('status', this.getStatus());
  }

  updateIdentity(identity) {
    this.identity = identity;
    const meta = this.getMeta();
    this._wsSend({ type: 'hello', meta });
    if (this.bc) this.bc.postMessage({ kind: 'bc-hello', from: this.peerId, meta });
    this.broadcast('mesh:meta', meta);
    this._emit('peers', this.getAllMembersIncludingSelf());
  }

  getStatus() {
    let webrtcCount = 0;
    let tabCount = 0;
    let relayCount = 0;
    for (const p of this.peers.values()) {
      if (p.transport === 'webrtc-lan') webrtcCount++;
      else if (p.transport === 'tab-mesh') tabCount++;
      else relayCount++;
    }
    return {
      roomCode: this.roomCode,
      peerCount: this.peers.size,
      webrtcCount,
      tabCount,
      relayCount,
      signalingOnline: this.wsConnected,
      clockOffsetMs: Math.round(this.clockOffsetMs),
    };
  }

  // ==========================================================================
  // Messaging API (Gossip Broadcast & Direct Peer Messaging)
  // ==========================================================================

  broadcast(topic, payload) {
    const envelope = {
      id: `${this.peerId}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      from: this.peerId,
      fromTz1: this.identity.tz1,
      fromHandle: this.identity.handle,
      topic,
      payload,
      ts: this.getMeshTime(),
    };
    this._markSeen(envelope.id);
    this._deliverEnvelope(envelope, null);
    return envelope;
  }

  sendTo(targetPeerId, topic, payload) {
    const envelope = {
      id: `${this.peerId}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      from: this.peerId,
      fromTz1: this.identity.tz1,
      fromHandle: this.identity.handle,
      to: targetPeerId,
      topic,
      payload,
      ts: this.getMeshTime(),
    };
    this._markSeen(envelope.id);
    this._deliverEnvelope(envelope, targetPeerId);
    return envelope;
  }

  _deliverEnvelope(envelope, targetPeerId) {
    const serialized = JSON.stringify({ kind: 'app', envelope });
    let deliveredViaDirect = false;

    if (targetPeerId) {
      const ch = this.channels.get(targetPeerId);
      if (ch && ch.readyState === 'open') {
        ch.send(serialized);
        deliveredViaDirect = true;
      }
      const peer = this.peers.get(targetPeerId);
      if (!deliveredViaDirect && peer?.transport === 'tab-mesh' && this.bc) {
        this.bc.postMessage({ kind: 'bc-app', from: this.peerId, to: targetPeerId, envelope });
        deliveredViaDirect = true;
      }
      if (!deliveredViaDirect && this.wsConnected) {
        this._wsSend({ type: 'relay-direct', to: targetPeerId, envelope });
      }
      return;
    }

    // Broadcast across all open WebRTC DataChannels first (true P2P local mesh)
    const sentToPeers = new Set();
    for (const [pid, ch] of this.channels) {
      if (ch.readyState === 'open') {
        try {
          ch.send(serialized);
          sentToPeers.add(pid);
        } catch {}
      }
    }

    // Broadcast across same-browser BroadcastChannel tab peers
    if (this.bc) {
      this.bc.postMessage({ kind: 'bc-app', from: this.peerId, envelope });
      for (const [pid, p] of this.peers) {
        if (p.transport === 'tab-mesh') sentToPeers.add(pid);
      }
    }

    // Fallback via WebSocket relay only for peers without an open direct channel yet
    let needsRelay = false;
    for (const pid of this.peers.keys()) {
      if (!sentToPeers.has(pid)) {
        needsRelay = true;
        break;
      }
    }
    if (needsRelay && this.wsConnected) {
      this._wsSend({ type: 'relay-broadcast', envelope });
    }
  }

  _handleIncomingEnvelope(envelope, viaTransport) {
    if (!envelope || !envelope.id || envelope.from === this.peerId) return;
    if (this.seenMsgIds.has(envelope.id)) return;
    this._markSeen(envelope.id);

    if (envelope.topic === 'mesh:meta') {
      this._upsertPeer(envelope.from, envelope.payload, viaTransport);
      return;
    }

    if (envelope.topic === 'mesh:ping') {
      this.sendTo(envelope.from, 'mesh:pong', { t0: envelope.payload.t0, t1: Date.now() });
      return;
    }

    if (envelope.topic === 'mesh:pong') {
      const t2 = Date.now();
      const { t0, t1 } = envelope.payload;
      const rtt = Math.max(1, t2 - t0);
      const offset = t1 - (t0 + rtt / 2);
      const peer = this.peers.get(envelope.from);
      if (peer) {
        peer.rttMs = Math.round(rtt);
        peer.clockOffsetMs = Math.round(offset);
        peer.lastSeen = t2;
      }
      // Deterministic clock authority: lowest tz1 is the table's timekeeper
      const all = this.getAllMembersIncludingSelf();
      if (all.length > 1 && all[0].peerId === envelope.from) {
        this.clockOffsetMs = Math.round(offset);
      } else if (all[0]?.isSelf) {
        this.clockOffsetMs = 0;
      }
      this._emit('peers', this.getAllMembersIncludingSelf());
      this._emit('status', this.getStatus());
      return;
    }

    // Re-gossip broadcast messages across WebRTC mesh (enables multi-hop LAN topologies!)
    if (!envelope.to) {
      for (const [pid, ch] of this.channels) {
        if (pid !== envelope.from && ch.readyState === 'open') {
          try {
            ch.send(JSON.stringify({ kind: 'app', envelope }));
          } catch {}
        }
      }
    }

    this._emit('message', envelope);
  }

  _markSeen(id) {
    this.seenMsgIds.add(id);
    if (this.seenMsgIds.size > 600) {
      const first = this.seenMsgIds.values().next().value;
      this.seenMsgIds.delete(first);
    }
  }

  // ==========================================================================
  // 1. BroadcastChannel Tab-Mesh (zero-latency multi-tab phone simulation)
  // ==========================================================================

  _openBroadcastChannel() {
    if (typeof BroadcastChannel === 'undefined') return;
    this.bc = new BroadcastChannel(`pointcast-signal-${this.roomCode}`);
    this.bc.onmessage = (ev) => {
      const data = ev.data;
      if (!data || data.from === this.peerId) return;
      if (data.kind === 'bc-hello') {
        const isNew = !this.peers.has(data.from);
        this._upsertPeer(data.from, data.meta, 'tab-mesh');
        if (isNew) {
          this.bc.postMessage({ kind: 'bc-hello', from: this.peerId, meta: this.getMeta() });
          this._emit('peer-connected', this.peers.get(data.from));
        }
      } else if (data.kind === 'bc-leave') {
        this._removePeer(data.from);
      } else if (data.kind === 'bc-app') {
        if (!data.to || data.to === this.peerId) {
          this._handleIncomingEnvelope(data.envelope, 'tab-mesh');
        }
      }
    };
    this.bc.postMessage({ kind: 'bc-hello', from: this.peerId, meta: this.getMeta() });
  }

  // ==========================================================================
  // 2. WebSocket Room Signaling + WebRTC Full-Mesh PeerConnection
  // ==========================================================================

  _openSignalingSocket() {
    if (typeof WebSocket === 'undefined' || !globalThis.location?.host) return;
    const isLocal = /^(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(globalThis.location.hostname);
    const signalOrigin = isLocal
      ? `${globalThis.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${globalThis.location.host}`
      : 'wss://pointcast-nouns-money.mhoydich.workers.dev';
    const url = `${signalOrigin}/ws/${encodeURIComponent(this.roomCode)}?peer=${encodeURIComponent(this.peerId)}`;

    try {
      this.ws = new WebSocket(url);
    } catch {
      return;
    }

    this.ws.onopen = () => {
      this.wsConnected = true;
      this._wsSend({ type: 'hello', meta: this.getMeta() });
      this._emit('status', this.getStatus());
    };

    this.ws.onmessage = async (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }

      if (msg.type === 'welcome') {
        for (const p of msg.peers || []) {
          if (p.peerId === this.peerId) continue;
          if (p.meta?.tz1) this._upsertPeer(p.peerId, p.meta, 'ws-relay');
          // Newcomer initiates WebRTC DataChannel to existing peers
          if (!this.peers.get(p.peerId) || this.peers.get(p.peerId).transport !== 'tab-mesh') {
            await this._initiateWebRTC(p.peerId);
          }
        }
      } else if (msg.type === 'peer-joined' && msg.peerId !== this.peerId) {
        if (msg.meta?.tz1) this._upsertPeer(msg.peerId, msg.meta, 'ws-relay');
      } else if (msg.type === 'peer-meta' && msg.peerId !== this.peerId) {
        const existing = this.peers.get(msg.peerId);
        this._upsertPeer(msg.peerId, msg.meta, existing?.transport || 'ws-relay');
      } else if (msg.type === 'peer-left') {
        // Only remove if not still reachable via tab-mesh
        const existing = this.peers.get(msg.peerId);
        if (existing && existing.transport !== 'tab-mesh') {
          this._removePeer(msg.peerId);
        }
      } else if (msg.type === 'rtc-offer') {
        await this._handleRtcOffer(msg.from, msg.sdp, msg.meta);
      } else if (msg.type === 'rtc-answer') {
        await this._handleRtcAnswer(msg.from, msg.sdp);
      } else if (msg.type === 'rtc-ice') {
        const pc = this.pcs.get(msg.from);
        if (pc && msg.candidate) {
          try { await pc.addIceCandidate(msg.candidate); } catch {}
        }
      } else if (msg.type === 'relay-broadcast' || msg.type === 'relay-direct') {
        this._handleIncomingEnvelope(msg.envelope, 'ws-relay');
      }
    };

    this.ws.onclose = () => {
      this.wsConnected = false;
      this._emit('status', this.getStatus());
      if (!this.destroyed) {
        this.reconnectTimer = setTimeout(() => this._openSignalingSocket(), 3500);
      }
    };
  }

  _wsSend(obj) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(obj));
    }
  }

  async _initiateWebRTC(remotePeerId) {
    if (typeof RTCPeerConnection === 'undefined') return;
    if (this.pcs.has(remotePeerId)) return;

    const pc = new RTCPeerConnection(ICE_CONFIG);
    this.pcs.set(remotePeerId, pc);

    pc.onicecandidate = (ev) => {
      if (ev.candidate) {
        this._wsSend({ type: 'rtc-ice', to: remotePeerId, candidate: ev.candidate });
      }
    };

    const ch = pc.createDataChannel('pointcast-mesh', { ordered: true });
    this._bindDataChannel(remotePeerId, ch);

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    this._wsSend({
      type: 'rtc-offer',
      to: remotePeerId,
      sdp: offer,
      meta: this.getMeta(),
    });
  }

  async _handleRtcOffer(remotePeerId, sdp, meta) {
    if (typeof RTCPeerConnection === 'undefined') return;
    if (meta?.tz1) this._upsertPeer(remotePeerId, meta, 'ws-relay');

    let pc = this.pcs.get(remotePeerId);
    if (pc) {
      try { pc.close(); } catch {}
    }
    pc = new RTCPeerConnection(ICE_CONFIG);
    this.pcs.set(remotePeerId, pc);

    pc.onicecandidate = (ev) => {
      if (ev.candidate) {
        this._wsSend({ type: 'rtc-ice', to: remotePeerId, candidate: ev.candidate });
      }
    };

    pc.ondatachannel = (ev) => {
      this._bindDataChannel(remotePeerId, ev.channel);
    };

    await pc.setRemoteDescription(sdp);
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    this._wsSend({ type: 'rtc-answer', to: remotePeerId, sdp: answer });
  }

  async _handleRtcAnswer(remotePeerId, sdp) {
    const pc = this.pcs.get(remotePeerId);
    if (!pc) return;
    try {
      await pc.setRemoteDescription(sdp);
    } catch {}
  }

  _bindDataChannel(remotePeerId, ch) {
    this.channels.set(remotePeerId, ch);
    ch.onopen = () => {
      const peer = this.peers.get(remotePeerId);
      if (peer) {
        peer.transport = 'webrtc-lan';
        this._emit('peers', this.getAllMembersIncludingSelf());
      }
      // Send identity metadata directly over P2P DataChannel
      ch.send(
        JSON.stringify({
          kind: 'app',
          envelope: {
            id: `meta_${this.peerId}_${Date.now()}`,
            from: this.peerId,
            topic: 'mesh:meta',
            payload: this.getMeta(),
            ts: this.getMeshTime(),
          },
        })
      );
      this._emit('status', this.getStatus());
      this._emit('peer-connected', this.peers.get(remotePeerId));
    };

    ch.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.kind === 'app') {
          this._handleIncomingEnvelope(msg.envelope, 'webrtc-lan');
        }
      } catch {}
    };

    ch.onclose = () => {
      this.channels.delete(remotePeerId);
      this._emit('status', this.getStatus());
    };
  }

  // ==========================================================================
  // 3. Offline Zero-Server WebRTC Handshake (for Hotspot / QR Manual Pairing)
  // ==========================================================================

  async createOfflineOffer() {
    const pc = new RTCPeerConnection({ iceServers: [] });
    const tempId = `offline_${Math.random().toString(36).slice(2, 7)}`;
    this.pcs.set(tempId, pc);
    const ch = pc.createDataChannel('pointcast-mesh', { ordered: true });
    this._bindDataChannel(tempId, ch);

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await this._waitIceComplete(pc);
    return {
      tempId,
      code: btoa(JSON.stringify({ t: 'O', id: this.peerId, m: this.getMeta(), s: pc.localDescription.sdp })),
    };
  }

  async acceptOfflineOffer(offerCode) {
    const parsed = JSON.parse(atob(offerCode.trim()));
    if (parsed.t !== 'O') throw new Error('Expected an Offline Offer code');
    const remotePeerId = parsed.id;
    this._upsertPeer(remotePeerId, parsed.m, 'webrtc-lan');

    const pc = new RTCPeerConnection({ iceServers: [] });
    this.pcs.set(remotePeerId, pc);
    pc.ondatachannel = (ev) => this._bindDataChannel(remotePeerId, ev.channel);

    await pc.setRemoteDescription({ type: 'offer', sdp: parsed.s });
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    await this._waitIceComplete(pc);

    return btoa(JSON.stringify({ t: 'A', id: this.peerId, m: this.getMeta(), s: pc.localDescription.sdp }));
  }

  async finalizeOfflineAnswer(tempId, answerCode) {
    const parsed = JSON.parse(atob(answerCode.trim()));
    if (parsed.t !== 'A') throw new Error('Expected an Offline Answer code');
    const pc = this.pcs.get(tempId);
    if (!pc) throw new Error('No pending offline offer found');

    this.pcs.delete(tempId);
    this.pcs.set(parsed.id, pc);
    const ch = this.channels.get(tempId);
    if (ch) {
      this.channels.delete(tempId);
      this._bindDataChannel(parsed.id, ch);
    }
    this._upsertPeer(parsed.id, parsed.m, 'webrtc-lan');
    await pc.setRemoteDescription({ type: 'answer', sdp: parsed.s });
  }

  _waitIceComplete(pc, timeoutMs = 1800) {
    return new Promise((resolve) => {
      if (pc.iceGatheringState === 'complete') return resolve();
      const timer = setTimeout(resolve, timeoutMs);
      pc.onicegatheringstatechange = () => {
        if (pc.iceGatheringState === 'complete') {
          clearTimeout(timer);
          resolve();
        }
      };
    });
  }

  // ==========================================================================
  // Peer Bookkeeping & Clock Sync
  // ==========================================================================

  _upsertPeer(peerId, meta, transport) {
    if (!peerId || peerId === this.peerId) return;
    const prev = this.peers.get(peerId) || {};
    this.peers.set(peerId, {
      peerId,
      tz1: meta?.tz1 || prev.tz1 || 'tz1...',
      edpk: meta?.edpk || prev.edpk || '',
      handle: meta?.handle || prev.handle || peerId.slice(0, 8),
      nounVariant: meta?.nounVariant ?? prev.nounVariant ?? 0,
      linkedTez: meta?.linkedTez || prev.linkedTez || '',
      transport: prev.transport === 'webrtc-lan' ? 'webrtc-lan' : (transport || prev.transport || 'ws-relay'),
      rttMs: prev.rttMs ?? 4,
      clockOffsetMs: prev.clockOffsetMs ?? 0,
      lastSeen: Date.now(),
    });
    this._emit('peers', this.getAllMembersIncludingSelf());
    this._emit('status', this.getStatus());
  }

  _removePeer(peerId) {
    this.peers.delete(peerId);
    const ch = this.channels.get(peerId);
    if (ch) { try { ch.close(); } catch {} this.channels.delete(peerId); }
    const pc = this.pcs.get(peerId);
    if (pc) { try { pc.close(); } catch {} this.pcs.delete(peerId); }
    this._emit('peers', this.getAllMembersIncludingSelf());
    this._emit('status', this.getStatus());
  }

  _sendClockPings() {
    const now = Date.now();
    for (const pid of this.peers.keys()) {
      this.sendTo(pid, 'mesh:ping', { t0: now });
    }
  }

  _emit(name, detail) {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }
}
