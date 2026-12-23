/**
 * D4RKRYZ v7 — Opt-In Traditional Japanese Hirajoshi Pentatonic Web Audio Synth
 * Zero external audio assets: synthesizes a meditative indigo temple-bell drone
 * and delicate Japanese Hirajoshi scale (D, Eb, G, A, Bb) plucked koto harmonics.
 */

const HIRAJOSHI = [293.66, 311.13, 392.0, 440.0, 466.16, 587.33, 622.25, 783.99];

export class StudioAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.droneNodes = [];
    this.enabled = false;
    this.noteIdx = 0;
  }

  _initContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(this.ctx.destination);

    // Meditative Japanese low-pass resonance (D2 = 73.42Hz + A2 = 110Hz + D3 = 146.83Hz)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.Q.value = 2.2;
    filter.connect(this.master);

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 85;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const freqs = [
      { f: 73.42, type: 'sine', vol: 0.22 },
      { f: 110.0, type: 'triangle', vol: 0.08 },
      { f: 146.83, type: 'sine', vol: 0.06 },
      { f: 220.0, type: 'sine', vol: 0.025 }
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
      this.master.gain.exponentialRampToValueAtTime(0.18, now + 0.85);
      this.kotoChord();
    } else {
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }

    return this.enabled;
  }

  pluck(freq = 440, duration = 0.55) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Koto-like plucked silk string attack + gentle micro-bend
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 1.008, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.06);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = this.ctx.createGain();
    overGain.gain.value = 0.28;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  pulseTick() {
    const f = HIRAJOSHI[this.noteIdx % HIRAJOSHI.length];
    this.noteIdx++;
    this.pluck(f, 0.34);
  }

  accentShift() {
    if (!this.enabled || !this.ctx) return;
    this.pluck(293.66, 0.55); // D4
    setTimeout(() => this.pluck(440.0, 0.62), 68); // A4
  }

  kotoChord() {
    if (!this.enabled || !this.ctx) return;
    [293.66, 392.0, 440.0, 587.33].forEach((f, idx) => {
      setTimeout(() => this.pluck(f, 0.72), idx * 55);
    });
  }
}
