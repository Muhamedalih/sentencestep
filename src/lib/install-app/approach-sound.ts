"use client";

/**
 * The install invite's sound (Web Audio, nothing downloaded): while the icon is carried, a very soft
 * tone (two sines a fifth apart, through a low-pass) grows louder and a little higher as the icon
 * nears its spot; when it lands, the tone fades out under a light three-note chime. Started only from
 * a pointer press, so browsers allow it; anything that fails stays silent.
 */

type Tone = { ctx: AudioContext; gain: GainNode; oscs: OscillatorNode[]; base: number[] };

const QUIET = 0.008;
const LOUD = 0.07;
const NOTES = [523.25, 783.99];
let ctxShared: AudioContext | null = null;

function context(): AudioContext | null {
  try {
    if (!ctxShared) {
      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      ctxShared = new Ctx();
    }
    if (ctxShared.state === "suspended") void ctxShared.resume();
    return ctxShared;
  } catch {
    return null;
  }
}

function level(closeness: number): number {
  const c = Math.min(1, Math.max(0, closeness));
  return QUIET + (LOUD - QUIET) * c ** 1.6;
}

export class ApproachTone {
  private tone: Tone | null = null;

  /** Starts the tone at the given closeness (0 far, 1 in the spot). */
  start(closeness: number): void {
    if (this.tone) return;
    const ctx = context();
    if (!ctx) return;
    try {
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1800;
      gain.connect(filter).connect(ctx.destination);
      const oscs = NOTES.map((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = f;
        const part = ctx.createGain();
        part.gain.value = i === 0 ? 1 : 0.45;
        osc.connect(part).connect(gain);
        osc.start();
        return osc;
      });
      this.tone = { ctx, gain, oscs, base: NOTES };
      gain.gain.setTargetAtTime(level(closeness), ctx.currentTime, 0.08);
      this.set(closeness);
    } catch {
      this.tone = null;
    }
  }

  /** Follows the icon: louder and slightly higher as it nears the spot. */
  set(closeness: number): void {
    const t = this.tone;
    if (!t) return;
    const c = Math.min(1, Math.max(0, closeness));
    const now = t.ctx.currentTime;
    t.gain.gain.setTargetAtTime(level(c), now, 0.06);
    t.oscs.forEach((osc, i) =>
      osc.frequency.setTargetAtTime(t.base[i]! * (1 + 0.12 * c), now, 0.06),
    );
  }

  /** Rises to full closeness over `ms` (the tap that flies the icon there). */
  glide(ms: number): void {
    const t = this.tone;
    if (!t) return;
    const end = t.ctx.currentTime + ms / 1000;
    t.gain.gain.cancelScheduledValues(t.ctx.currentTime);
    t.gain.gain.linearRampToValueAtTime(level(1), end);
    t.oscs.forEach((osc, i) => osc.frequency.linearRampToValueAtTime(t.base[i]! * 1.12, end));
  }

  /** Fades out and frees the tone. */
  stop(fadeMs = 250): void {
    const t = this.tone;
    if (!t) return;
    this.tone = null;
    try {
      const now = t.ctx.currentTime;
      t.gain.gain.cancelScheduledValues(now);
      t.gain.gain.setValueAtTime(t.gain.gain.value, now);
      t.gain.gain.linearRampToValueAtTime(0, now + fadeMs / 1000);
      t.oscs.forEach((osc) => osc.stop(now + fadeMs / 1000 + 0.05));
    } catch {
      // Already stopped.
    }
  }
}

/** A light «done» chime: three soft rising notes. */
export function playLandedChime(): void {
  const ctx = context();
  if (!ctx) return;
  try {
    const out = ctx.createGain();
    out.gain.value = 0.9;
    out.connect(ctx.destination);
    [1046.5, 1318.51, 1567.98].forEach((f, i) => {
      const at = ctx.currentTime + i * 0.08;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.06, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, at + 0.55);
      osc.connect(g).connect(out);
      osc.start(at);
      osc.stop(at + 0.6);
    });
  } catch {
    // Silent.
  }
}
