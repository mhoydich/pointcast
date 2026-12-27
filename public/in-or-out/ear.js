// In or out? — listens for you to shout "Out!"
//
// It only measures how loud the room is, a few dozen times a second, and only while a ball
// is on its way. It doesn't know what you said. Nothing is recorded and nothing is sent.

export class Ear {
  constructor() {
    this.on = false;
    this.floor = 0.01;
    this.level = 0;
    this.since = 0; // when it got loud
  }

  /** Has to be called from a tap. Throws if there's no microphone or the answer was no. */
  async open(ctx) {
    this.close();
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false },
    });
    this.ctx = ctx;
    this.src = ctx.createMediaStreamSource(this.stream);
    // Voices live between about 200 and 3,000; the pop of a ball in the phone's own speaker is mostly above that.
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 180;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2600;
    this.an = ctx.createAnalyser();
    this.an.fftSize = 1024;
    this.src.connect(hp).connect(lp).connect(this.an);
    this.buf = new Float32Array(this.an.fftSize);
    this.on = true;
  }

  close() {
    this.stream?.getTracks().forEach((t) => t.stop());
    this.on = false;
  }

  /** Between games the microphone is off. */
  rest(off) {
    this.stream?.getTracks().forEach((t) => { t.enabled = !off; });
  }

  /** Call every frame. True once, when a voice jumps well over the room while `open` is true. */
  heard(open) {
    if (!this.on) return false;
    this.an.getFloatTimeDomainData(this.buf);
    let s = 0;
    for (let i = 0; i < this.buf.length; i += 1) s += this.buf[i] * this.buf[i];
    const rms = Math.sqrt(s / this.buf.length);
    this.level = rms;
    if (!open) {
      this.floor += (Math.min(rms, 0.08) - this.floor) * 0.04;
      this.since = 0;
      return false;
    }
    if (rms <= Math.max(this.floor * 3.6, 0.03)) {
      this.since = 0;
      return false;
    }
    // Loud for a thirtieth of a second, however fast the screen is. Once a shout.
    const now = performance.now();
    if (!this.since) this.since = now;
    if (now - this.since < 33) return false;
    this.since = Infinity;
    return true;
  }
}
