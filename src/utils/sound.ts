/**
 * Zero-dependency Web Audio API sound effects synthesizer for ARTDOM Platform.
 * Gracefully handles autoplay restrictions, mute toggle, and headless/Node environments.
 */

const SOUND_STORAGE_KEY = 'artdom_platform_sound_enabled_v1';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  constructor() {
    this.enabled = this.loadPreference();
  }

  private loadPreference(): boolean {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
      if (saved === null) return true;
      return saved === 'true';
    } catch {
      return true;
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage restrictions
      }
    }
    if (next) {
      this.playClick();
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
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

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delaySec = 0,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const startTime = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, volume), startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + durationSec + 0.02);
    } catch {
      // Never break gameplay if audio output is unavailable
    }
  }

  private emitSAReaction(
    mood: 'celebrate' | 'streak' | 'encourage' | 'oops' | 'victory',
  ): void {
    if (typeof window === 'undefined') return;
    try {
      window.dispatchEvent(new CustomEvent('artdom:sa-reaction', { detail: { mood } }));
    } catch {
      // Ignore environments without CustomEvent support
    }
  }

  public playClick(): void {
    this.playTone(620, 0.045, 'triangle', 0.06);
  }

  public playCorrect(): void {
    this.emitSAReaction('celebrate');
    this.playTone(523.25, 0.12, 'sine', 0.12, 0); // C5
    this.playTone(659.25, 0.18, 'sine', 0.13, 0.08); // E5
  }

  public playStreak(): void {
    this.emitSAReaction('streak');
    this.playTone(523.25, 0.11, 'triangle', 0.12, 0); // C5
    this.playTone(659.25, 0.11, 'triangle', 0.12, 0.07); // E5
    this.playTone(783.99, 0.14, 'triangle', 0.13, 0.14); // G5
    this.playTone(1046.5, 0.22, 'sine', 0.12, 0.21); // C6
  }

  public playWrong(): void {
    this.emitSAReaction('encourage');
    this.playTone(240, 0.14, 'sawtooth', 0.07, 0);
    this.playTone(185, 0.2, 'sawtooth', 0.07, 0.1);
  }

  public playTick(urgent = false): void {
    this.playTone(urgent ? 920 : 720, 0.04, 'sine', urgent ? 0.08 : 0.04);
  }

  public playTimeOut(): void {
    this.emitSAReaction('oops');
    this.playTone(392, 0.14, 'triangle', 0.1, 0);
    this.playTone(311.13, 0.16, 'triangle', 0.1, 0.12);
    this.playTone(233.08, 0.26, 'triangle', 0.1, 0.24);
  }

  public playVictory(): void {
    this.emitSAReaction('victory');
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.35 : 0.14, 'sine', 0.12, idx * 0.09);
    });
  }

  public playBadgeUnlock(): void {
    this.emitSAReaction('victory');
    this.playTone(587.33, 0.1, 'triangle', 0.11, 0); // D5
    this.playTone(880, 0.12, 'triangle', 0.12, 0.08); // A5
    this.playTone(1174.66, 0.26, 'sine', 0.12, 0.16); // D6
  }

  public playPadTone(padIndex: number): void {
    const freqs = [392.0, 493.88, 587.33, 783.99]; // G4, B4, D5, G5 harmonic chord
    const freq = freqs[Math.abs(padIndex) % freqs.length];
    this.playTone(freq, 0.22, 'sine', 0.13, 0);
  }

  public playGlassKnock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const playSingleKnock = (delay: number) => {
        const startTime = ctx.currentTime + delay;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(2400, startTime);
        osc1.frequency.exponentialRampToValueAtTime(1200, startTime + 0.04);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(3200, startTime);
        osc2.frequency.exponentialRampToValueAtTime(1600, startTime + 0.05);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(0.15, startTime + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.09);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(startTime);
        osc2.start(startTime);
        osc1.stop(startTime + 0.1);
        osc2.stop(startTime + 0.1);
      };

      playSingleKnock(0);
      playSingleKnock(0.14);
    } catch {
      // Ignore audio errors
    }
  }
}

export const soundEngine = new SoundEngine();

