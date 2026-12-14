import type { SoundProfile } from "../types/wellness";

/**
 * Generates calm ambient soundscapes directly in the browser via Web Audio API
 * so every meditation track plays soothing audio immediately with zero external dependencies.
 */
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stopFns: Array<() => void> = [];
  private isPlaying = false;

  public start(profile: SoundProfile, volume = 0.35): void {
    this.stop();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(
      Math.max(0.02, volume),
      ctx.currentTime + 1.6
    );
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.isPlaying = true;

    if (profile === "tanpura") {
      this.createDrone(ctx, masterGain, [130.81, 196.0, 261.63], "sine", 0.14);
    } else if (profile === "rain") {
      this.createRainTexture(ctx, masterGain);
    } else if (profile === "bowl") {
      this.createSingingBowl(ctx, masterGain);
    } else if (profile === "breath") {
      this.createBreathChime(ctx, masterGain);
    } else {
      this.createDrone(ctx, masterGain, [174.61, 220.0, 261.63, 329.63], "triangle", 0.08);
    }
  }

  public setVolume(volume: number): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    this.masterGain.gain.setTargetAtTime(
      Math.max(0.001, volume),
      this.ctx.currentTime,
      0.15
    );
  }

  public stop(): void {
    this.isPlaying = false;
    for (const fn of this.stopFns) {
      try {
        fn();
      } catch {
        // ignore cleanup errors
      }
    }
    this.stopFns = [];

    if (this.ctx) {
      const currentCtx = this.ctx;
      this.ctx = null;
      this.masterGain = null;
      setTimeout(() => {
        currentCtx.close().catch(() => {});
      }, 100);
    }
  }

  private createDrone(
    ctx: AudioContext,
    dest: AudioNode,
    freqs: number[],
    type: OscillatorType,
    gainLevel: number
  ): void {
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const voiceGain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      lfo.frequency.setValueAtTime(0.08 + idx * 0.03, ctx.currentTime);
      lfoGain.gain.setValueAtTime(gainLevel * 0.35, ctx.currentTime);

      voiceGain.gain.setValueAtTime(gainLevel / freqs.length, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(voiceGain.gain);
      osc.connect(voiceGain);
      voiceGain.connect(dest);

      osc.start();
      lfo.start();

      this.stopFns.push(() => {
        osc.stop();
        lfo.stop();
      });
    });
  }

  private createRainTexture(ctx: AudioContext, dest: AudioNode): void {
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink/brown filtered noise for gentle monsoon rain
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 1.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(850, ctx.currentTime);

    const rainGain = ctx.createGain();
    rainGain.gain.setValueAtTime(0.55, ctx.currentTime);

    noise.connect(filter);
    filter.connect(rainGain);
    rainGain.connect(dest);
    noise.start();

    this.stopFns.push(() => noise.stop());
  }

  private createSingingBowl(ctx: AudioContext, dest: AudioNode): void {
    const triggerBowl = () => {
      if (!this.isPlaying) return;
      const now = ctx.currentTime;
      const harmonics = [216, 432, 648];
      harmonics.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.18 / (idx + 1), now + 0.35);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 8.5);
        osc.connect(g);
        g.connect(dest);
        osc.start(now);
        osc.stop(now + 9);
      });
    };

    triggerBowl();
    const interval = window.setInterval(triggerBowl, 8000);
    this.stopFns.push(() => window.clearInterval(interval));
  }

  private createBreathChime(ctx: AudioContext, dest: AudioNode): void {
    this.createDrone(ctx, dest, [144, 216], "sine", 0.08);
    const playChime = (freq: number) => {
      if (!this.isPlaying) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.14, now + 0.2);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
      osc.connect(g);
      g.connect(dest);
      osc.start(now);
      osc.stop(now + 3.8);
    };

    playChime(324);
    let step = 0;
    const interval = window.setInterval(() => {
      step = (step + 1) % 2;
      playChime(step === 0 ? 324 : 288);
    }, 4500);

    this.stopFns.push(() => window.clearInterval(interval));
  }
}

export const soundEngine = new AmbientSoundEngine();
