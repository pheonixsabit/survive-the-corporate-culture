export interface BgmTrackInfo {
  id: 'office_hustle' | 'tong_cha_groove' | 'deadline_rush';
  name: string;
  vibe: string;
}

interface BgmTrackDefinition extends BgmTrackInfo {
  stepSeconds: number;
  leadType: OscillatorType;
  leadVolume: number;
  leadDuration: number;
  bassVolume: number;
  bassDuration: number;
  lead: readonly number[];
  bass: readonly number[];
  harmonyType?: OscillatorType;
  harmonyVolume?: number;
  harmonyDuration?: number;
  harmony?: readonly number[];
  perc?: readonly number[];
  previewNotes: readonly number[];
}

const BGM_TRACK_KEY = 'survive_corp_bd_bgm_track_v1';

// Track 0: Classic 32-step C-major office hustle loop (preserved original melody)
const HUSTLE_LEAD: readonly number[] = [
  523.25, 0, 659.25, 523.25, 783.99, 0, 659.25, 0,
  698.46, 0, 880.0, 698.46, 659.25, 587.33, 523.25, 0,
  440.0, 523.25, 659.25, 0, 587.33, 523.25, 493.88, 0,
  587.33, 0, 659.25, 587.33, 493.88, 523.25, 587.33, 0,
];

const HUSTLE_BASS: readonly number[] = [
  130.81, 261.63, 130.81, 261.63, 130.81, 261.63, 164.81, 196.0,
  174.61, 349.23, 174.61, 349.23, 130.81, 261.63, 130.81, 196.0,
  110.0, 220.0, 110.0, 220.0, 146.83, 293.66, 123.47, 246.94,
  98.0, 196.0, 98.0, 196.0, 123.47, 246.94, 98.0, 196.0,
];

// Track 1: 64-step warm F-major / D-minor Dhaka tea-stall bossa groove
// Progression: Fmaj7 -> Dm7 -> Gm7 -> C7 | Fmaj7 -> Am7/Dm7 -> BbMaj7/Gm7 -> C9/C7
const TONG_LEAD: readonly number[] = [
  523.25, 0, 440.0, 523.25, 0, 659.25, 587.33, 0,
  523.25, 0, 440.0, 349.23, 0, 440.0, 392.0, 0,
  466.16, 0, 392.0, 466.16, 0, 587.33, 523.25, 0,
  392.0, 0, 329.63, 392.0, 440.0, 0, 349.23, 0,
  349.23, 440.0, 523.25, 0, 698.46, 0, 659.25, 523.25,
  587.33, 0, 523.25, 440.0, 0, 349.23, 440.0, 0,
  466.16, 0, 587.33, 523.25, 466.16, 0, 392.0, 349.23,
  392.0, 0, 440.0, 523.25, 0, 392.0, 329.63, 0,
];

const TONG_HARMONY: readonly number[] = [
  329.63, 0, 0, 349.23, 0, 440.0, 0, 0,
  261.63, 0, 0, 293.66, 0, 349.23, 0, 0,
  349.23, 0, 0, 392.0, 0, 466.16, 0, 0,
  233.08, 0, 0, 329.63, 0, 392.0, 0, 0,
  329.63, 0, 0, 440.0, 0, 349.23, 0, 0,
  392.0, 0, 0, 329.63, 0, 349.23, 0, 0,
  440.0, 0, 0, 349.23, 0, 392.0, 0, 0,
  293.66, 0, 0, 233.08, 0, 329.63, 0, 0,
];

const TONG_BASS: readonly number[] = [
  174.61, 0, 0, 261.63, 174.61, 0, 261.63, 0,
  146.83, 0, 0, 220.0, 146.83, 0, 220.0, 0,
  98.0, 0, 0, 146.83, 98.0, 0, 146.83, 0,
  130.81, 0, 0, 196.0, 130.81, 0, 196.0, 0,
  174.61, 0, 0, 261.63, 174.61, 0, 261.63, 0,
  110.0, 0, 0, 164.81, 146.83, 0, 220.0, 0,
  116.54, 0, 0, 174.61, 98.0, 0, 146.83, 0,
  130.81, 0, 196.0, 0, 130.81, 0, 196.0, 164.81,
];

const TONG_PERC: readonly number[] = [
  2, 1, 0, 1, 2, 1, 1, 0,
  2, 1, 0, 1, 2, 1, 1, 0,
  2, 1, 0, 1, 2, 1, 1, 0,
  2, 1, 0, 1, 2, 1, 1, 0,
  2, 1, 0, 1, 2, 1, 1, 0,
  2, 1, 0, 1, 2, 1, 1, 0,
  2, 1, 0, 1, 2, 1, 1, 0,
  2, 1, 0, 1, 2, 1, 1, 0,
];

// Track 2: 64-step energetic A-minor / Dorian 5 PM deadline sprint
// Progression: Am7 -> G6 -> Fmaj7 -> E7 | Am7 -> Dm7 -> Bm7b5/Fmaj7 -> E7sus4/E7
const RUSH_LEAD: readonly number[] = [
  440.0, 523.25, 659.25, 0, 587.33, 523.25, 440.0, 0,
  392.0, 493.88, 587.33, 0, 659.25, 587.33, 493.88, 0,
  349.23, 440.0, 523.25, 0, 659.25, 523.25, 440.0, 0,
  415.3, 493.88, 659.25, 0, 587.33, 493.88, 415.3, 0,
  880.0, 0, 783.99, 659.25, 523.25, 587.33, 659.25, 0,
  698.46, 0, 587.33, 523.25, 440.0, 523.25, 587.33, 0,
  493.88, 587.33, 698.46, 0, 659.25, 523.25, 440.0, 0,
  440.0, 493.88, 659.25, 0, 415.3, 493.88, 659.25, 0,
];

const RUSH_HARMONY: readonly number[] = [
  329.63, 0, 440.0, 0, 392.0, 0, 329.63, 0,
  293.66, 0, 392.0, 0, 329.63, 0, 293.66, 0,
  261.63, 0, 349.23, 0, 329.63, 0, 261.63, 0,
  246.94, 0, 329.63, 0, 293.66, 0, 246.94, 0,
  523.25, 0, 440.0, 0, 392.0, 0, 329.63, 0,
  440.0, 0, 349.23, 0, 329.63, 0, 293.66, 0,
  349.23, 0, 293.66, 0, 329.63, 0, 261.63, 0,
  329.63, 0, 293.66, 0, 329.63, 0, 415.3, 0,
];

const RUSH_BASS: readonly number[] = [
  110.0, 220.0, 110.0, 220.0, 110.0, 220.0, 164.81, 196.0,
  98.0, 196.0, 98.0, 196.0, 98.0, 196.0, 146.83, 164.81,
  87.31, 174.61, 87.31, 174.61, 87.31, 174.61, 130.81, 164.81,
  82.41, 164.81, 82.41, 164.81, 82.41, 207.65, 123.47, 164.81,
  110.0, 220.0, 110.0, 220.0, 110.0, 220.0, 196.0, 220.0,
  146.83, 293.66, 146.83, 293.66, 146.83, 293.66, 220.0, 261.63,
  123.47, 246.94, 123.47, 246.94, 87.31, 174.61, 130.81, 174.61,
  82.41, 164.81, 110.0, 164.81, 82.41, 207.65, 123.47, 82.41,
];

const RUSH_PERC: readonly number[] = [
  2, 1, 2, 1, 2, 1, 2, 1,
  2, 1, 2, 1, 2, 1, 2, 1,
  2, 1, 2, 1, 2, 1, 2, 1,
  2, 1, 2, 1, 2, 1, 2, 1,
  2, 1, 2, 1, 2, 1, 2, 1,
  2, 1, 2, 1, 2, 1, 2, 1,
  2, 1, 2, 1, 2, 1, 2, 1,
  2, 1, 2, 1, 2, 1, 2, 1,
];

const TRACK_DEFS: readonly BgmTrackDefinition[] = [
  {
    id: 'office_hustle',
    name: 'Office Hustle',
    vibe: 'Classic 8-Bit Grind',
    stepSeconds: 0.25,
    leadType: 'square',
    leadVolume: 0.026,
    leadDuration: 0.18,
    bassVolume: 0.044,
    bassDuration: 0.22,
    lead: HUSTLE_LEAD,
    bass: HUSTLE_BASS,
    previewNotes: [523.25, 659.25, 783.99],
  },
  {
    id: 'tong_cha_groove',
    name: 'Tong Cha Groove',
    vibe: 'Warm Dhaka Tea-Stall Bossa',
    stepSeconds: 0.22,
    leadType: 'triangle',
    leadVolume: 0.042,
    leadDuration: 0.2,
    bassVolume: 0.048,
    bassDuration: 0.21,
    lead: TONG_LEAD,
    bass: TONG_BASS,
    harmonyType: 'sine',
    harmonyVolume: 0.025,
    harmonyDuration: 0.24,
    harmony: TONG_HARMONY,
    perc: TONG_PERC,
    previewNotes: [349.23, 440.0, 523.25, 659.25],
  },
  {
    id: 'deadline_rush',
    name: '5 PM Deadline Rush',
    vibe: 'Energetic Synth Crunch',
    stepSeconds: 0.19,
    leadType: 'sawtooth',
    leadVolume: 0.024,
    leadDuration: 0.15,
    bassVolume: 0.048,
    bassDuration: 0.17,
    lead: RUSH_LEAD,
    bass: RUSH_BASS,
    harmonyType: 'triangle',
    harmonyVolume: 0.024,
    harmonyDuration: 0.14,
    harmony: RUSH_HARMONY,
    perc: RUSH_PERC,
    previewNotes: [440.0, 523.25, 659.25, 880.0],
  },
];

export const BGM_TRACKS: readonly BgmTrackInfo[] = TRACK_DEFS.map(
  ({ id, name, vibe }) => ({ id, name, vibe })
);

function loadTrackPreference(): { index: number; pinned: boolean } {
  if (typeof window === 'undefined') return { index: 0, pinned: false };
  try {
    const raw = window.localStorage.getItem(BGM_TRACK_KEY);
    if (raw === null) return { index: 0, pinned: false };
    const parsed = Number(raw);
    if (
      Number.isInteger(parsed) &&
      parsed >= 0 &&
      parsed < TRACK_DEFS.length
    ) {
      return { index: parsed, pinned: true };
    }
    return { index: 0, pinned: false };
  } catch {
    return { index: 0, pinned: false };
  }
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private bgmFilter: BiquadFilterNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted: boolean = false;
  private bgmActive: boolean = false;
  private bgmTimer: number | null = null;
  private bgmStep: number = 0;
  private nextNoteTime: number = 0;
  private currentTrackIndex: number;
  private userPinnedTrack: boolean;

  constructor() {
    const pref = loadTrackPreference();
    this.currentTrackIndex = pref.index;
    this.userPinnedTrack = pref.pinned;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        try {
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 2800;
          filter.Q.value = 0.7;

          const bgmOut = this.ctx.createGain();
          bgmOut.gain.value = 1;

          const sfxOut = this.ctx.createGain();
          sfxOut.gain.value = 1;

          filter.connect(bgmOut);
          bgmOut.connect(this.ctx.destination);
          sfxOut.connect(this.ctx.destination);

          this.bgmFilter = filter;
          this.bgmGain = bgmOut;
          this.sfxGain = sfxOut;
        } catch {
          this.bgmFilter = null;
          this.bgmGain = null;
          this.sfxGain = null;
        }
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer | null {
    try {
      if (!this.noiseBuffer) {
        const length = Math.max(1, Math.floor(ctx.sampleRate * 0.25));
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        this.noiseBuffer = buffer;
      }
      return this.noiseBuffer;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume: number = 0.08,
    delay: number = 0,
    endFreq?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx || freq <= 0) return;
    try {
      const startTime = ctx.currentTime + delay;
      const safeDur = Math.max(0.02, duration);
      const attack = Math.min(0.006, safeDur * 0.25);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      if (endFreq && endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + safeDur);
      }

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + attack);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + safeDur);

      osc.connect(gain);
      gain.connect(this.sfxGain ?? ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + safeDur + 0.01);
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  }

  private scheduleNoiseAt(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    volume: number,
    filterFreq: number,
    filterType: BiquadFilterType = 'bandpass',
    bus: 'bgm' | 'sfx' = 'sfx'
  ): void {
    const buffer = this.getNoiseBuffer(ctx);
    if (!buffer) return;
    try {
      const safeDur = Math.max(0.015, duration);
      const attack = Math.min(0.004, safeDur * 0.2);

      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(filterFreq, startTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + attack);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + safeDur);

      const targetBus =
        bus === 'bgm'
          ? (this.bgmGain ?? ctx.destination)
          : (this.sfxGain ?? ctx.destination);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(targetBus);

      src.start(startTime);
      src.stop(startTime + safeDur + 0.01);
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  }

  private playNoiseBurst(
    duration: number,
    delay: number,
    volume: number,
    filterFreq: number,
    filterType: BiquadFilterType = 'bandpass',
    bus: 'bgm' | 'sfx' = 'sfx'
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;
    this.scheduleNoiseAt(
      ctx,
      ctx.currentTime + delay,
      duration,
      volume,
      filterFreq,
      filterType,
      bus
    );
  }

  private duckBgm(durationSec: number, duckLevel: number = 0.18): void {
    const ctx = this.getContext();
    if (!ctx || !this.bgmGain) return;
    try {
      const now = ctx.currentTime;
      const g = this.bgmGain.gain;
      const holdUntil = now + Math.max(0.08, durationSec - 0.18);
      g.cancelScheduledValues(now);
      g.setValueAtTime(Math.max(0.05, g.value), now);
      g.linearRampToValueAtTime(duckLevel, now + 0.04);
      g.setValueAtTime(duckLevel, holdUntil);
      g.linearRampToValueAtTime(1.0, now + durationSec);
    } catch {
      // Ignore Web Audio automation errors
    }
  }

  private scheduleBgmNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    volume: number
  ): void {
    if (freq <= 0) return;
    try {
      const safeDur = Math.max(0.02, duration);
      const attack = Math.min(0.006, safeDur * 0.25);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + attack);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + safeDur);

      osc.connect(gain);
      gain.connect(this.bgmFilter ?? ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + safeDur + 0.01);
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  }

  private scheduleBgmPerc(
    ctx: AudioContext,
    hit: number,
    startTime: number
  ): void {
    if (hit === 2) {
      try {
        const safeDur = 0.07;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(125, startTime);
        osc.frequency.exponentialRampToValueAtTime(52, startTime + safeDur);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.linearRampToValueAtTime(0.045, startTime + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0008, startTime + safeDur);

        osc.connect(gain);
        gain.connect(this.bgmGain ?? ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + safeDur + 0.01);
      } catch {
        // Ignore Web Audio errors on restricted devices
      }
    } else if (hit === 1) {
      this.scheduleNoiseAt(
        ctx,
        startTime,
        0.03,
        0.012,
        4800,
        'highpass',
        'bgm'
      );
    }
  }

  private startScheduler(): void {
    if (this.bgmTimer !== null || this.muted || !this.bgmActive) return;
    const ctx = this.getContext();
    if (!ctx) return;

    this.nextNoteTime = ctx.currentTime + 0.05;
    this.bgmTimer = window.setInterval(() => {
      if (this.muted || !this.bgmActive) {
        this.stopScheduler();
        return;
      }
      const activeCtx = this.getContext();
      if (!activeCtx) return;

      if (this.nextNoteTime < activeCtx.currentTime - 0.5) {
        this.nextNoteTime = activeCtx.currentTime + 0.05;
      }

      const track = TRACK_DEFS[this.currentTrackIndex] ?? TRACK_DEFS[0];

      while (this.nextNoteTime < activeCtx.currentTime + 0.12) {
        const step = this.bgmStep % track.lead.length;
        this.scheduleBgmNote(
          activeCtx,
          track.lead[step],
          this.nextNoteTime,
          track.leadDuration,
          track.leadType,
          track.leadVolume
        );
        if (track.harmony) {
          this.scheduleBgmNote(
            activeCtx,
            track.harmony[step] ?? 0,
            this.nextNoteTime,
            track.harmonyDuration ?? 0.2,
            track.harmonyType ?? 'sine',
            track.harmonyVolume ?? 0.024
          );
        }
        this.scheduleBgmNote(
          activeCtx,
          track.bass[step] ?? 0,
          this.nextNoteTime,
          track.bassDuration,
          'triangle',
          track.bassVolume
        );
        if (track.perc && track.perc[step]) {
          this.scheduleBgmPerc(activeCtx, track.perc[step], this.nextNoteTime);
        }

        this.bgmStep = (step + 1) % track.lead.length;
        this.nextNoteTime += track.stepSeconds;
      }
    }, 50);
  }

  private stopScheduler(): void {
    if (this.bgmTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  public getTracks(): readonly BgmTrackInfo[] {
    return BGM_TRACKS;
  }

  public getTrackIndex(): number {
    return this.currentTrackIndex;
  }

  public getCurrentTrack(): BgmTrackInfo {
    const t = TRACK_DEFS[this.currentTrackIndex] ?? TRACK_DEFS[0];
    return { id: t.id, name: t.name, vibe: t.vibe };
  }

  public isUserPinnedTrack(): boolean {
    return this.userPinnedTrack;
  }

  public setTrackIndex(
    index: number,
    options?: { preview?: boolean; userSelected?: boolean }
  ): BgmTrackInfo {
    const count = TRACK_DEFS.length;
    const wrapped = ((Math.floor(index) % count) + count) % count;
    this.currentTrackIndex = wrapped;

    if (options?.userSelected) {
      this.userPinnedTrack = true;
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(BGM_TRACK_KEY, String(wrapped));
        } catch {
          // Ignore storage errors
        }
      }
    }

    this.bgmStep = 0;
    if (this.bgmActive && this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.04;
    }

    const track = TRACK_DEFS[wrapped];
    if (options?.preview && !this.bgmActive && !this.muted) {
      track.previewNotes.forEach((freq, idx) => {
        this.playTone(freq, 0.11, 'triangle', 0.05, idx * 0.095);
      });
    }

    return { id: track.id, name: track.name, vibe: track.vibe };
  }

  public nextTrack(options?: {
    preview?: boolean;
    userSelected?: boolean;
  }): BgmTrackInfo {
    return this.setTrackIndex(this.currentTrackIndex + 1, options);
  }

  public resetTrackPreference(): void {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(BGM_TRACK_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    this.userPinnedTrack = false;
    this.setTrackIndex(0, { preview: false, userSelected: false });
  }

  public startBgm(trackIndex?: number): void {
    if (trackIndex !== undefined) {
      this.setTrackIndex(trackIndex, { preview: false, userSelected: false });
    }
    this.bgmActive = true;
    this.bgmStep = 0;
    if (!this.muted) {
      this.startScheduler();
    }
  }

  public stopBgm(): void {
    this.bgmActive = false;
    this.stopScheduler();
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.muted) {
      this.stopScheduler();
    } else if (this.bgmActive) {
      this.startScheduler();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  /** Crisp 8-bit WhatsApp/message ping */
  public playPing(): void {
    this.playTone(880, 0.06, 'square', 0.06, 0);
    this.playTone(1318.5, 0.09, 'square', 0.06, 0.065);
  }

  /** Short retro UI button click */
  public playClick(): void {
    this.playTone(520, 0.035, 'triangle', 0.08, 0);
    this.playTone(260, 0.035, 'triangle', 0.05, 0.025);
  }

  /** Ascending suspense pulse played when rolling a promotion attempt */
  public playPromotionRoll(): void {
    this.duckBgm(1.1, 0.35);
    const steps = [261.63, 293.66, 329.63, 369.99, 415.3, 466.16];
    steps.forEach((freq, idx) => {
      this.playTone(freq, 0.11, 'triangle', 0.065, idx * 0.15);
    });
  }

  /** Soft 2-note sigh when promotion roll does not pass */
  public playPromotionDenied(): void {
    this.duckBgm(0.55, 0.45);
    this.playTone(329.63, 0.16, 'triangle', 0.07, 0);
    this.playTone(277.18, 0.28, 'triangle', 0.065, 0.16);
    this.playTone(220.0, 0.16, 'triangle', 0.045, 0);
    this.playTone(196.0, 0.28, 'triangle', 0.045, 0.16);
  }

  /** Multi-voice celebratory promotion victory fanfare with bonus shimmer */
  public playPromotion(): void {
    this.duckBgm(1.35, 0.16);

    // Bright square lead
    this.playTone(523.25, 0.09, 'square', 0.065, 0);
    this.playTone(659.25, 0.09, 'square', 0.065, 0.085);
    this.playTone(783.99, 0.09, 'square', 0.07, 0.17);
    this.playTone(1046.5, 0.13, 'square', 0.075, 0.255);
    this.playTone(783.99, 0.09, 'square', 0.065, 0.39);
    this.playTone(1046.5, 0.48, 'square', 0.085, 0.48);

    // Warm triangle harmony
    this.playTone(392.0, 0.09, 'triangle', 0.045, 0);
    this.playTone(523.25, 0.09, 'triangle', 0.045, 0.085);
    this.playTone(659.25, 0.09, 'triangle', 0.05, 0.17);
    this.playTone(783.99, 0.13, 'triangle', 0.05, 0.255);
    this.playTone(659.25, 0.09, 'triangle', 0.045, 0.39);
    this.playTone(659.25, 0.48, 'triangle', 0.05, 0.48);
    this.playTone(783.99, 0.48, 'triangle', 0.045, 0.48);

    // Celebratory bass
    this.playTone(130.81, 0.22, 'triangle', 0.07, 0);
    this.playTone(130.81, 0.22, 'triangle', 0.07, 0.255);
    this.playTone(130.81, 0.55, 'triangle', 0.085, 0.48);

    // Bonus coin shimmer
    this.playTone(1318.51, 0.14, 'sine', 0.04, 0.58);
    this.playTone(1567.98, 0.16, 'sine', 0.04, 0.72);
    this.playTone(2093.0, 0.36, 'sine', 0.045, 0.86);
  }

  /** Dramatic TERMINATED stamp impact + descending 2-voice sad-trombone cadence */
  public playFired(): void {
    // Stamp impact + minor-2nd harsh buzzer
    this.playTone(140.0, 0.22, 'sine', 0.13, 0, 48.0);
    this.playNoiseBurst(0.09, 0.01, 0.09, 950, 'lowpass', 'sfx');
    this.playTone(185.0, 0.18, 'sawtooth', 0.055, 0);
    this.playTone(196.0, 0.18, 'sawtooth', 0.055, 0);

    // Descending sad-trombone lead
    this.playTone(311.13, 0.2, 'sawtooth', 0.065, 0.22);
    this.playTone(293.66, 0.2, 'sawtooth', 0.065, 0.44);
    this.playTone(277.18, 0.2, 'sawtooth', 0.065, 0.66);
    this.playTone(261.63, 0.5, 'sawtooth', 0.07, 0.88, 233.08);

    // Backing bass
    this.playTone(155.56, 0.2, 'triangle', 0.07, 0.22);
    this.playTone(146.83, 0.2, 'triangle', 0.07, 0.44);
    this.playTone(138.59, 0.2, 'triangle', 0.07, 0.66);
    this.playTone(130.81, 0.26, 'triangle', 0.07, 0.88);
    this.playTone(87.31, 0.36, 'triangle', 0.075, 1.04);
  }

  /** Distinct I-RESIGN walkout cue: badge/paper rip, door close, sigh, and Cmaj7 freedom chord */
  public playResign(): void {
    // Paper/badge rip swish + warm door-close thud
    this.playNoiseBurst(0.12, 0, 0.08, 2400, 'highpass', 'sfx');
    this.playTone(110.0, 0.16, 'sine', 0.11, 0.1, 62.0);

    // Bittersweet sigh
    this.playTone(440.0, 0.14, 'triangle', 0.065, 0.22);
    this.playTone(392.0, 0.14, 'triangle', 0.06, 0.36);
    this.playTone(329.63, 0.22, 'triangle', 0.06, 0.5);

    // Liberating strummed Cmaj7 chord
    this.playTone(261.63, 0.62, 'triangle', 0.055, 0.72);
    this.playTone(329.63, 0.58, 'triangle', 0.055, 0.76);
    this.playTone(392.0, 0.54, 'triangle', 0.05, 0.8);
    this.playTone(493.88, 0.52, 'sine', 0.055, 0.84);
    this.playTone(659.25, 0.48, 'sine', 0.035, 0.88);
  }

  /** Restrained, respectful minor progression for serious-toned endings (#31, #32) */
  public playSeriousEnding(): void {
    // Dm (D4+F4+A4) -> Am/C (C4+E4+A4) -> Dm/A (A3+D4+F4) with warm sine/triangle fade
    this.playTone(146.83, 0.48, 'sine', 0.045, 0);
    this.playTone(293.66, 0.48, 'sine', 0.055, 0);
    this.playTone(349.23, 0.48, 'triangle', 0.04, 0);
    this.playTone(440.0, 0.48, 'sine', 0.045, 0);

    this.playTone(130.81, 0.48, 'sine', 0.042, 0.48);
    this.playTone(261.63, 0.48, 'sine', 0.05, 0.48);
    this.playTone(329.63, 0.48, 'triangle', 0.038, 0.48);
    this.playTone(440.0, 0.48, 'sine', 0.04, 0.48);

    this.playTone(110.0, 0.62, 'sine', 0.045, 0.96);
    this.playTone(220.0, 0.62, 'sine', 0.05, 0.96);
    this.playTone(293.66, 0.62, 'triangle', 0.036, 0.96);
    this.playTone(349.23, 0.62, 'sine', 0.04, 0.96);
  }

  /** Crisp finger snap followed by an ethereal cosmic dust dissolve (#33) */
  public playThanosSnap(): void {
    // Crisp snap crack
    this.playNoiseBurst(0.03, 0, 0.12, 3200, 'bandpass', 'sfx');
    this.playTone(1800.0, 0.04, 'triangle', 0.1, 0, 900.0);

    // Cosmic sub drop + downward shimmering dissolve
    this.playTone(220.0, 0.55, 'sine', 0.08, 0.14, 73.42);
    this.playTone(1174.66, 0.28, 'sine', 0.042, 0.14, 987.77);
    this.playTone(880.0, 0.34, 'sine', 0.04, 0.32, 698.46);
    this.playTone(659.25, 0.42, 'sine', 0.035, 0.52, 493.88);
    this.playTone(440.0, 0.52, 'sine', 0.03, 0.74, 329.63);

    // Soft dust scatter noise bursts
    this.playNoiseBurst(0.24, 0.2, 0.04, 4200, 'bandpass', 'sfx');
    this.playNoiseBurst(0.24, 0.46, 0.032, 3000, 'bandpass', 'sfx');
    this.playNoiseBurst(0.24, 0.72, 0.022, 1900, 'highpass', 'sfx');
  }
}

export const soundEngine = new SoundEngine();

export const playPing = () => soundEngine.playPing();
export const playClick = () => soundEngine.playClick();
export const playFired = () => soundEngine.playFired();
export const playResign = () => soundEngine.playResign();
export const playSeriousEnding = () => soundEngine.playSeriousEnding();
export const playThanosSnap = () => soundEngine.playThanosSnap();
export const playPromotion = () => soundEngine.playPromotion();
export const playPromotionRoll = () => soundEngine.playPromotionRoll();
export const playPromotionDenied = () => soundEngine.playPromotionDenied();
