// Stand in for Calendar.
//
// You're at his spot on the kitchen line, looking back at Coffee. The dinks that come at you are
// the real seventh and eighth shots of the rally, over and over. Then, at a moment you don't know,
// comes the real thirteenth: the speed-up that won the point. How soon do you see it?

import { evaluateShotBall } from './trajectory.js';

const DINK = 6;
const BACK = 7;
const SPEED = 12;
const KEY = 'one-point/stand-in';
const $ = (id) => document.getElementById(id);
const fmt = (s) => s.toFixed(2);

export class StandIn {
  constructor({ point, scene, audio, soundOn, onOpen, onClose, fit }) {
    this.point = point;
    this.scene = scene;
    this.audio = audio;
    this.soundOn = soundOn;
    this.onOpen = onOpen;
    this.onClose = onClose;
    this.fit = fit;
    this.shots = point.shots;
    this.had = this.shots[SPEED].t_end - this.shots[SPEED].t_hit;
    this.open = false;
    this.state = 'off';
    this.ball = [0, 0, 0];
    this.last = null;
    try { this.best = Number(localStorage.getItem(KEY)) || null; } catch { this.best = null; }
    this._wire();
  }

  _wire() {
    $('standin-open').addEventListener('click', () => this.enter());
    $('standin-go').addEventListener('click', () => { if (this.state !== 'live') this.start(); });
    $('standin-back').addEventListener('click', () => this.leave());
    $('standin-send').addEventListener('click', () => this.send());
    const hit = (e) => {
      if (!this.open || this.state !== 'live') return;
      if (e.target.closest?.('button, a')) return;
      e.preventDefault();
      this.tap(e.timeStamp);
    };
    $('stage').addEventListener('pointerdown', hit, { capture: true });
    $('standin').addEventListener('pointerdown', hit);
    window.addEventListener('keydown', (e) => {
      if (!this.open || e.repeat) return;
      if (e.key === 'Escape') { this.leave(); return; }
      if (e.key !== ' ' && e.key !== 'Enter') return;
      if (this.state === 'live') {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.tap(e.timeStamp);
      } else if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.start();
      }
    }, { capture: true });
  }

  enter() {
    this.open = true;
    this.state = 'ready';
    document.body.classList.add('standing-in');
    $('standin').hidden = false;
    this.onOpen();
    this.scene.sunFlip = true;
    this.scene.setLight(0.3);
    this._say('Half a second.', 'You’re at the line in Calendar’s place. Let the dinks go by. The moment Coffee speeds one up, tap anywhere.', 'I’m ready');
    this._begin(performance.now());
    this.scene.viewMode = 'stand-in';
    this.fit();
    this._draw(0.2);
  }

  leave() {
    this.open = false;
    this.state = 'off';
    document.body.classList.remove('standing-in');
    $('standin').hidden = true;
    this.scene.sunFlip = false;
    this.scene.setLight(0.3);
    this.scene.endStandIn();
    this.onClose();
  }

  _say(big, small, go) {
    $('standin-big').textContent = big;
    $('standin-small').textContent = small;
    $('standin-go').textContent = go || '';
    $('standin-go').style.visibility = go ? 'visible' : 'hidden';
    $('standin-send').hidden = !(this.last && go && this.last.kind === 'seen');
    $('standin-back').hidden = this.state === 'live';
  }

  /** One dink over and back, at least once, and then he picks his moment. */
  _begin(now) {
    this.plan = [DINK, BACK];
    while (this.plan.length < 12 && Math.random() < 0.62) this.plan.push(DINK, BACK);
    this.plan.push(SPEED);
    this.k = 0;
    this.segStart = now;
    this.from = null;
    this.events = {};
  }

  start() {
    this.state = 'live';
    this.last = null;
    this.audio.unlock(this.soundOn());
    this._say('Wait for it.', '', '');
    this._begin(performance.now() + 350);
  }

  tap(stamp) {
    const shot = this.plan[this.k];
    const dt = (stamp - this.segStart) / 1000;
    if (shot !== SPEED) {
      if (dt < 0 && this.k === 0) return;
      this._finish({ kind: 'flinch' });
      return;
    }
    if (dt < 0.11) this._finish({ kind: 'guess', at: Math.max(0, dt) });
    else if (dt <= this.had) this._finish({ kind: 'seen', at: dt });
    else this._finish({ kind: 'late', at: dt });
  }

  _finish(r) {
    this.state = 'done';
    this.last = r;
    if (r.at !== undefined) this._draw(Math.min(r.at, this.had));
    const end = this.shots[SPEED + 1].hit_pos;
    const away = Math.hypot(this.ball[0] - end[0], this.ball[1] - end[1], this.ball[2] - end[2]);
    if (r.kind === 'flinch') {
      this._say('That was a dink.', 'You went early. He hadn’t sped anything up yet.', 'Again');
    } else if (r.kind === 'guess') {
      this._say('That was a guess.', `${fmt(r.at)} seconds is quicker than eyes work. It counts, but only with your friends.`, 'Again');
    } else if (r.kind === 'late') {
      this._say('Already past you.', `It got to Calendar in ${fmt(this.had)} seconds. All he got on it was a hurried block, and that hit the tape.`, 'Again');
    } else {
      const first = !this.best || r.at < this.best;
      if (first) {
        this.best = r.at;
        try { localStorage.setItem(KEY, String(r.at)); } catch { /* private window */ }
      }
      const left = this.had - r.at;
      const feet = Math.round(away);
      const tail = left > 0.2 ? `That leaves you ${fmt(left)} to get a paddle on it.` : left > 0.1 ? `That leaves ${fmt(left)}. Paddle up already, I hope.` : `That leaves ${fmt(left)}. You’d have worn it.`;
      this._say(`${fmt(r.at)} seconds`, `The ball’s still ${feet} ${feet === 1 ? 'foot' : 'feet'} from your hip. Calendar had ${fmt(this.had)}. ${tail}${!first && this.best ? ` Your best is ${fmt(this.best)}.` : ''}`, 'Again');
    }
    navigator.vibrate?.(12);
  }

  async send() {
    if (!this.last) return;
    const url = 'https://pointcast.xyz/one-point/#stand-in';
    const text = `Coffee sped one up at me and I saw it in ${fmt(this.last.at)} seconds. In the real point Calendar had ${fmt(this.had)}.\n${url}`;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(text);
      $('standin-send').textContent = 'Copied';
      setTimeout(() => { $('standin-send').textContent = 'Send it'; }, 1600);
    } catch { /* nothing to paste with */ }
  }

  /** Where the ball is, `dt` seconds into the current shot. Real shots, joined end to end. */
  _where(dt) {
    const i = this.plan[this.k];
    const s = this.shots[i];
    const p = evaluateShotBall(this.point, i, Math.min(s.t_end, s.t_hit + Math.max(0, dt)));
    if (this.from) {
      const e = Math.max(0, 1 - dt / 0.3) ** 2;
      p[0] += (this.from[0] - s.hit_pos[0]) * e;
      p[1] += (this.from[1] - s.hit_pos[1]) * e;
      p[2] += (this.from[2] - s.hit_pos[2]) * e;
    }
    this.ball = p;
    return p;
  }

  _draw(dt) {
    const i = this.plan[this.k];
    const s = this.shots[i];
    this.scene.standIn(this._where(dt), Math.min(s.t_end, s.t_hit + dt), this.state === 'live');
  }

  frame(now) {
    if (!this.open) return;
    if (this.state === 'ready') { this._draw(0.2 + 0.02 * Math.sin(now / 500)); return; }
    if (this.state !== 'live') return;
    let dt = (now - this.segStart) / 1000;
    if (dt < 0) { this._draw(0); return; }
    let i = this.plan[this.k];
    let s = this.shots[i];
    const len = s.t_end - s.t_hit;
    if (i !== SPEED && dt >= len) {
      this._where(len);
      this.from = this.ball.slice();
      this.k += 1;
      // The speed-up starts on the frame you first see it, so the clock is fair to your screen.
      this.segStart = this.plan[this.k] === SPEED ? now : this.segStart + len * 1000;
      this.events = {};
      dt = (now - this.segStart) / 1000;
      i = this.plan[this.k];
      s = this.shots[i];
    }
    if (!this.events.hit) {
      this.events.hit = true;
      this.audio.playEvent({ kind: 'hit', shotType: s.type, pos: s.hit_pos });
    }
    if (s.bounce && !this.events.bounce && dt >= s.bounce.t - s.t_hit) {
      this.events.bounce = true;
      this.audio.playEvent({ kind: 'bounce', pos: s.bounce.pos });
    }
    this._draw(dt);
    if (i === SPEED && dt > this.had + 0.55) this._finish({ kind: 'late', at: dt });
  }
}
