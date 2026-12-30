// Pickup: the noises. All made here, no files. The same air and walls as the third-shot court.
import { ParkSound } from '../third-shot/sound.js';

const SCALE = [0, 2, 4, 7, 9];
export class PickupSound extends ParkSound {
  _hit(f, q, dur, gain, t, pan = 0) {
    const c = this.ctx;
    const s = c.createBufferSource();
    s.buffer = this.noise;
    const b = c.createBiquadFilter();
    b.type = 'bandpass';
    b.frequency.value = f;
    b.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(b).connect(g).connect(this._out(pan, 0.7));
    s.start(t, (t * 7) % 1.4, dur + 0.05);
  }

  get ready() { return this.ctx && this.on; }

  /** One more ball. The tune goes up as it fills. */
  got(n, pan) {
    if (!this.ready) return;
    const t = this._t();
    const k = (n - 1) % 20;
    const f = 294 * 2 ** ((SCALE[k % 5] + 12 * Math.floor(k / 5)) / 12);
    this._hit(1250, 3.2, 0.05, 0.75, t, pan);
    this._tone(this._out(pan, 1), 'triangle', f, f * 0.995, t, 0.26, 0.2);
    this._tone(this._out(pan, 1), 'sine', f * 2, f * 2, t, 0.12, 0.05);
  }

  /** Into the basket. */
  drop(k, pan) { if (!this.ready) return; const t = this._t(); this._hit(760 + ((k * 137) % 5) * 150, 2.4, 0.07, 0.6, t, pan); this._hit(210, 1.5, 0.06, 0.3, t, pan); }
  swap() { if (!this.ready) return; const t = this._t(); this._hit(420, 1.2, 0.1, 0.4, t); this._hit(980, 4, 0.05, 0.4, t + 0.09); }
  no() { if (!this.ready) return; const t = this._t(); this._tone(this._out(0, 0.3), 'square', 150, 120, t, 0.09, 0.06); }
  full() { if (!this.ready) return; const t = this._t(); this._tone(this._out(0, 1), 'triangle', 587, 587, t, 0.14, 0.16); this._tone(this._out(0, 1), 'triangle', 440, 440, t + 0.13, 0.22, 0.16); }
  lost() { if (!this.ready) return; const t = this._t(); this._tone(this._out(0, 1), 'sine', 520, 70, t, 0.5, 0.26); }
  bark() { if (!this.ready) return; const t = this._t(); for (const d of [0, 0.17]) { this._tone(this._out(0.2, 1), 'sawtooth', 330, 170, t + d, 0.1, 0.12); this._hit(600, 1, 0.08, 0.32, t + d, 0.2); } }
  theirs() { if (!this.ready) return; const t = this._t(); this._tone(this._out(0, 0.6), 'triangle', 233, 220, t, 0.24, 0.16); this._tone(this._out(0, 0.6), 'triangle', 247, 233, t, 0.24, 0.12); }
  blow(on) {
    if (!this.ctx) return;
    if (!this.air) { const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = true; const b = this.ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = 520; b.Q.value = 0.8; this.air = this.ctx.createGain(); this.air.gain.value = 0; s.connect(b).connect(this.air).connect(this.master); s.start(); }
    this.air.gain.setTargetAtTime(on ? 0.2 : 0, this._t(), 0.05);
  }

  done(won) {
    if (!this.ready) return;
    const t = this._t() + 0.1;
    (won ? [0, 4, 7, 12, 16] : [0, 4, 7]).forEach((s, i) => { const f = 392 * 2 ** (s / 12); this._tone(this._out(0, 1.4), 'triangle', f, f, t + i * 0.09, 0.7, 0.15); });
  }
}
