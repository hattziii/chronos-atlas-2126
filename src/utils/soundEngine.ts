import type { EraYear } from '../types/atlas';

/**
 * CHRONOS ATLAS 2126 — Saf Web Audio API Prosedürel Ses Motoru
 * Sıfır harici ses dosyası; headless veya otomatik oynatma kısıtlı ortamlarda hata fırlatmaz.
 */
class ChronosSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private currentEra: EraYear = 2026;

  private ambientGain: GainNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private oscLow: OscillatorNode | null = null;
  private oscMid: OscillatorNode | null = null;
  private oscHigh: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private getEraProgress(era: EraYear): number {
    return Math.min(1, Math.max(0, (era - 2026) / 100));
  }

  private initAmbient(ctx: AudioContext): void {
    if (this.ambientGain) return;
    try {
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);

      const low = ctx.createOscillator();
      low.type = 'triangle';
      low.frequency.setValueAtTime(110, ctx.currentTime); // A2

      const mid = ctx.createOscillator();
      mid.type = 'sine';
      mid.frequency.setValueAtTime(164.81, ctx.currentTime); // E3

      const high = ctx.createOscillator();
      high.type = 'sine';
      high.frequency.setValueAtTime(329.63, ctx.currentTime); // E4

      const lowGain = ctx.createGain();
      lowGain.gain.setValueAtTime(0.55, ctx.currentTime);
      const midGain = ctx.createGain();
      midGain.gain.setValueAtTime(0.32, ctx.currentTime);
      const highGain = ctx.createGain();
      highGain.gain.setValueAtTime(0.16, ctx.currentTime);

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.09, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(95, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      low.connect(lowGain).connect(filter);
      mid.connect(midGain).connect(filter);
      high.connect(highGain).connect(filter);
      filter.connect(master).connect(ctx.destination);

      low.start();
      mid.start();
      high.start();
      lfo.start();

      this.ambientGain = master;
      this.ambientFilter = filter;
      this.oscLow = low;
      this.oscMid = mid;
      this.oscHigh = high;
      this.lfo = lfo;
      this.lfoGain = lfoGain;
    } catch {
      // Ses motoru sessizce devre dışı kalır
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(enabled: boolean, era?: EraYear): void {
    this.enabled = enabled;
    if (era) {
      this.currentEra = era;
    }
    try {
      if (enabled) {
        const ctx = this.ensureContext();
        if (!ctx) return;
        this.initAmbient(ctx);
        this.updateEraAmbient(this.currentEra);
        if (this.ambientGain) {
          const now = ctx.currentTime;
          this.ambientGain.gain.cancelScheduledValues(now);
          this.ambientGain.gain.setValueAtTime(
            Math.max(0.0001, this.ambientGain.gain.value),
            now
          );
          this.ambientGain.gain.linearRampToValueAtTime(0.036, now + 0.85);
        }
      } else if (this.ctx && this.ambientGain) {
        const now = this.ctx.currentTime;
        this.ambientGain.gain.cancelScheduledValues(now);
        this.ambientGain.gain.setValueAtTime(
          Math.max(0.0001, this.ambientGain.gain.value),
          now
        );
        this.ambientGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      }
    } catch {
      // Sessiz fallback
    }
  }

  public updateEraAmbient(era: EraYear): void {
    this.currentEra = era;
    if (!this.enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.initAmbient(ctx);
      if (
        !this.ambientGain ||
        !this.ambientFilter ||
        !this.oscLow ||
        !this.oscMid ||
        !this.oscHigh
      ) {
        return;
      }

      const t = this.getEraProgress(era);
      const now = ctx.currentTime;

      // 2026: sıcak analog pad (A2-E3-A3 düşük filtre) → 2126: kristal uzay armonikleri
      const lowFreq = 110 + t * 20.81; // A2 -> C3 civarı
      const midFreq = 164.81 + t * 96.82; // E3 -> C4 civarı
      const highFreq = 220 + t * 303.25; // A3 -> C5 civarı
      const filterFreq = 320 + t * 980; // sıcak -> berrak kristal
      const targetGain = Math.min(0.042, 0.032 + t * 0.008);

      this.oscLow.type = t < 0.45 ? 'triangle' : 'sine';
      this.oscMid.type = 'sine';
      this.oscHigh.type = 'sine';

      this.oscLow.frequency.cancelScheduledValues(now);
      this.oscMid.frequency.cancelScheduledValues(now);
      this.oscHigh.frequency.cancelScheduledValues(now);
      this.ambientFilter.frequency.cancelScheduledValues(now);
      this.ambientGain.gain.cancelScheduledValues(now);

      this.oscLow.frequency.linearRampToValueAtTime(lowFreq, now + 0.9);
      this.oscMid.frequency.linearRampToValueAtTime(midFreq, now + 0.9);
      this.oscHigh.frequency.linearRampToValueAtTime(highFreq, now + 0.9);
      this.ambientFilter.frequency.linearRampToValueAtTime(filterFreq, now + 0.9);
      this.ambientGain.gain.linearRampToValueAtTime(targetGain, now + 0.6);

      if (this.lfo && this.lfoGain) {
        this.lfo.frequency.linearRampToValueAtTime(0.08 + t * 0.09, now + 0.9);
        this.lfoGain.gain.linearRampToValueAtTime(80 + t * 140, now + 0.9);
      }
    } catch {
      // Sessiz fallback
    }
  }

  public playClick(): void {
    if (!this.enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1480, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.038);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // Sessiz fallback
    }
  }

  public playEraShift(era: EraYear): void {
    this.updateEraAmbient(era);
    if (!this.enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const t = this.getEraProgress(era);
      const baseFreq = 261.63 + t * 178.37; // C4 -> A4 civarı

      [1, 1.5].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(baseFreq * mult * 0.94, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * mult, now + 0.18);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.035 : 0.018, now + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
      });
    } catch {
      // Sessiz fallback
    }
  }

  public playTeleport(): void {
    if (!this.enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Hafif süzülen whoosh (filtrelenmiş kısa gürültü)
      const bufferSize = Math.floor(ctx.sampleRate * 0.28);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(3.2, now);
      filter.frequency.setValueAtTime(320, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.18);
      filter.frequency.exponentialRampToValueAtTime(640, now + 0.27);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.linearRampToValueAtTime(0.032, now + 0.06);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      noise.connect(filter).connect(nGain).connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.29);

      // İnce sci-fi ping
      const ping = ctx.createOscillator();
      const pGain = ctx.createGain();
      ping.type = 'sine';
      ping.frequency.setValueAtTime(520, now + 0.05);
      ping.frequency.exponentialRampToValueAtTime(1180, now + 0.22);

      pGain.gain.setValueAtTime(0.0001, now + 0.05);
      pGain.gain.linearRampToValueAtTime(0.025, now + 0.09);
      pGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

      ping.connect(pGain).connect(ctx.destination);
      ping.start(now + 0.05);
      ping.stop(now + 0.35);
    } catch {
      // Sessiz fallback
    }
  }

  public playDecode(): void {
    if (!this.enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freqs = [880, 1240, 980, 1560, 1120];

      freqs.forEach((f, i) => {
        const start = now + i * 0.045;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(f, start);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.018, start + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.036);

        osc.connect(filter).connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.04);
      });
    } catch {
      // Sessiz fallback
    }
  }

  public playUnlock(): void {
    if (!this.enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      // Sıcak majör akor (C5 - E5 - G5 - B5)
      const chord = [523.25, 659.25, 783.99, 987.77];

      chord.forEach((freq, i) => {
        const start = now + i * 0.055;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.028, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);

        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.76);
      });
    } catch {
      // Sessiz fallback
    }
  }
}

export const soundEngine = new ChronosSoundEngine();
