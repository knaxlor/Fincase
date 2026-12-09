import type { ScenarioThemeId } from '../types/simulator';

const MUTE_KEY = 'fincase_sound_muted_v1';

let audioCtx: AudioContext | null = null;
let cachedMuted: boolean | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundMuted(): boolean {
  if (cachedMuted !== null) return cachedMuted;
  try {
    cachedMuted = localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    cachedMuted = false;
  }
  return cachedMuted;
}

export function setSoundMuted(muted: boolean): void {
  cachedMuted = muted;
  try {
    localStorage.setItem(MUTE_KEY, String(muted));
  } catch {
    // ignore storage errors
  }
}

/** Subtle tactile mechanical click for UI buttons and card taps */
export function playClick(): void {
  if (isSoundMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.032);

  gain.gain.setValueAtTime(0.065, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.036);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.04);
}

/** Metallic gold coin clink synthesis (Medieval Duchy & 1637 Amsterdam) */
function playCoinClink(ctx: AudioContext, doubleHit = false): void {
  const triggerHit = (offset: number, pitchScale = 1) => {
    const now = ctx.currentTime + offset;
    const partials = [
      { freq: 2480 * pitchScale, amp: 0.065, dur: 0.24 },
      { freq: 3920 * pitchScale, amp: 0.045, dur: 0.19 },
      { freq: 5460 * pitchScale, amp: 0.028, dur: 0.14 },
    ];
    for (const p of partials) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(p.amp, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + p.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.dur + 0.02);
    }
  };

  triggerHit(0, 1);
  if (doubleHit) {
    triggerHit(0.095, 1.12);
  }
}

/** 1929 Telegraph / stock ticker-tape pulse synthesis */
function playTickerPulse(ctx: AudioContext, pulses = 3): void {
  const now = ctx.currentTime;
  for (let i = 0; i < pulses; i++) {
    const t = now + i * 0.058;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(i % 2 === 0 ? 1120 : 940, t);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, t);
    filter.Q.setValueAtTime(2.8, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.055, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.042);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.048);
  }
}

/** Modern financial terminal confirmation chime (CFO, SME, Central Bank) */
function playTerminalChime(ctx: AudioContext, ascending = false): void {
  const now = ctx.currentTime;
  const notes = ascending ? [523.25, 659.25, 783.99] : [587.33, 880];
  notes.forEach((freq, idx) => {
    const t = now + idx * 0.075;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.065, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0006, t + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.25);
  });
}

/** Role-themed decision confirmation chime */
export function playRoleConfirm(themeId?: ScenarioThemeId | null): void {
  if (isSoundMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  if (themeId === 'medieval-treasury' || themeId === 'dutch-golden-age') {
    playCoinClink(ctx, false);
  } else if (themeId === 'great-depression-1929') {
    playTickerPulse(ctx, 3);
  } else {
    playTerminalChime(ctx, false);
  }
}

/** Role-themed quarter advance celebration chime */
export function playQuarterAdvance(themeId?: ScenarioThemeId | null): void {
  if (isSoundMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  if (themeId === 'medieval-treasury' || themeId === 'dutch-golden-age') {
    playCoinClink(ctx, true);
  } else if (themeId === 'great-depression-1929') {
    playTickerPulse(ctx, 4);
  } else {
    playTerminalChime(ctx, true);
  }
}

/** Deep low-frequency warning pulse on danger threshold or Game Over */
export function playDangerPulse(severe = false): void {
  if (isSoundMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  const hits = severe ? [0, 0.24] : [0];
  for (const offset of hits) {
    const t = ctx.currentTime + offset;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.exponentialRampToValueAtTime(62, t + 0.22);

    sub.type = 'sine';
    sub.frequency.setValueAtTime(75, t);
    sub.frequency.exponentialRampToValueAtTime(48, t + 0.22);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(severe ? 0.12 : 0.08, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.26);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    sub.start(t);
    osc.stop(t + 0.28);
    sub.stop(t + 0.28);
  }
}

/** Warm completion fanfare when reaching Post-Case Scorecard */
export function playVictoryFanfare(themeId?: ScenarioThemeId | null): void {
  if (isSoundMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  if (themeId === 'medieval-treasury' || themeId === 'dutch-golden-age') {
    playCoinClink(ctx, true);
  }
  const now = ctx.currentTime + 0.05;
  const chord = [523.25, 659.25, 783.99, 1046.5];
  chord.forEach((freq, idx) => {
    const t = now + idx * 0.08;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.06, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0006, t + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.45);
  });
}
