"use client";

/**
 * The install invite's sound (Web Audio, nothing downloaded): silent while the icon is carried, then
 * one short, low «pop» when it lands in its spot. Played only after a pointer press, so browsers
 * allow it; anything that fails stays silent.
 */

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

/** A soft «pop»: one sine that rises quickly and fades out in about 0.16 s, through a low-pass. */
export function playLandedPop(): void {
  const ctx = context();
  if (!ctx) return;
  try {
    const at = ctx.currentTime;
    const dur = 0.16;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(420, at);
    osc.frequency.exponentialRampToValueAtTime(420 * 1.9, at + dur * 0.6);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.16, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0005, at + dur);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2400;
    osc.connect(gain).connect(filter).connect(ctx.destination);
    osc.start(at);
    osc.stop(at + dur + 0.05);
  } catch {
    // Silent.
  }
}
