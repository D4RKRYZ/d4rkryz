/**
 * D4RKRYZ — Opt-In Generative Web Audio API Soundscape
 * Zero external audio assets: synthesizes a deep atmospheric studio drone
 * and restrained crystalline tactile chimes on user interactions.
 */

export class StudioAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.droneNodes = [];
    this.enabled = false;
  }

  _initContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(this.ctx.destination);

    // Warm obsidian ambient harmonic pad (A1 = 55Hz + E2 = 82.41Hz + B2 = 123.47Hz)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 240;
    filter.Q.value = 2.4;
    filter.connect(this.master);

    // Subtle slow breathing LFO on filter cutoff
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 95;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const freqs = [
      { f: 55.0, type: 'sine', vol: 0.24 },
      { f: 82.41, type: 'triangle', vol: 0.09 },
      { f: 110.22, type: 'sine', vol: 0.06 },
      { f: 164.81, type: 'sine', vol: 0.03 }
    ];

    for (const cfg of freqs) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = cfg.type;
      osc.frequency.value = cfg.f;
      gain.gain.value = cfg.vol;
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      this.droneNodes.push({ osc, gain });
    }

    return true;
  }

  async toggle() {
    if (!this._initContext()) return false;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);

    if (this.enabled) {
      this.master.gain.exponentialRampToValueAtTime(0.18, now + 0.9);
      this.chime(440, 0.26);
    } else {
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }

    return this.enabled;
  }

  chime(freq = 523.25, duration = 0.35) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.006, now + duration);

    filter.type = 'lowpass';
    filter.frequency.value = 1800;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  pulseTick() {
    this.chime(659.25, 0.14);
  }

  accentShift() {
    if (!this.enabled || !this.ctx) return;
    this.chime(329.63, 0.42);
    setTimeout(() => this.chime(493.88, 0.46), 70);
  }
}
