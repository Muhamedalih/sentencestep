/**
 * The sounds of the matching screen (permission wordsMatch), made in the browser with the Web Audio
 * API: no file to download. A right pair plays a soft bell that climbs a half tone with each pair,
 * the last pair adding one note so it sounds complete; a wrong pair plays one soft low note. The
 * steps are kept close together and quiet on purpose (the owner found a louder, wider first take
 * too much, 2026-12-17). Approved values from the mock-up reports/words-match-streak-v2-2026-12-17.html.
 */

/** The notes of each pair, from the first (1) to the one that completes the screen (4). */
const PAIR_NOTES: Record<1 | 2 | 3 | 4, readonly number[]> = {
  1: [659.25, 783.99],
  2: [698.46, 880],
  3: [739.99, 932.33],
  4: [783.99, 987.77, 1174.66],
};
/** Peak gain of each pair at the default typing volume (0.6). */
const PAIR_GAIN = [0.055, 0.06, 0.065, 0.072] as const;
const WRONG_GAIN = 0.05;
const DEFAULT_VOLUME = 0.6;

let context: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  context ??= new Ctor();
  if (context.state === "suspended") void context.resume().catch(() => {});
  return context;
}

function tone(
  ctx: AudioContext,
  frequency: number,
  start: number,
  duration: number,
  gain: number,
  type: OscillatorType,
) {
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  envelope.gain.setValueAtTime(0.0001, start);
  envelope.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), start + 0.01);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(envelope);
  envelope.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

function bell(ctx: AudioContext, frequency: number, start: number, duration: number, gain: number) {
  tone(ctx, frequency, start, duration, gain, "sine");
  tone(ctx, frequency * 2, start, duration * 0.5, gain * 0.18, "sine");
}

/**
 * Which bell a pair plays: `matched` pairs done out of `total`, counted so the LAST pair is always
 * the complete one (with three pairs the bells are 2, 3, 4).
 */
export function pairStep(matched: number, total: number): 1 | 2 | 3 | 4 {
  const step = matched + Math.max(0, 4 - total);
  return Math.min(4, Math.max(1, step)) as 1 | 2 | 3 | 4;
}

/**
 * The same, counted from the last pair back: with five pairs the bells are 1, 1, 2, 3, 4, so only the pair that
 * completes the board sounds complete (the quiet stage's matching, permission wordActs).
 */
export function pairStepFromLast(matched: number, total: number): 1 | 2 | 3 | 4 {
  return Math.min(4, Math.max(1, matched + 4 - total)) as 1 | 2 | 3 | 4;
}

/** The bell of a right pair. `volume` is the typing sound volume (0 to 1). */
export function playPairBell(step: 1 | 2 | 3 | 4, volume: number = DEFAULT_VOLUME): void {
  const ctx = audio();
  if (!ctx || volume <= 0) return;
  const scale = volume / DEFAULT_VOLUME;
  const notes = PAIR_NOTES[step];
  const start = ctx.currentTime + 0.01;
  notes.forEach((frequency, index) => {
    const last = index === notes.length - 1;
    const duration = last ? (step === 4 ? 0.5 : 0.32) : 0.26;
    bell(ctx, frequency, start + index * 0.07, duration, PAIR_GAIN[step - 1]! * scale);
  });
}

/** The note of a wrong pair. */
export function playPairMiss(volume: number = DEFAULT_VOLUME): void {
  const ctx = audio();
  if (!ctx || volume <= 0) return;
  const scale = volume / DEFAULT_VOLUME;
  const start = ctx.currentTime + 0.01;
  tone(ctx, 261.63, start, 0.22, WRONG_GAIN * scale, "sine");
  tone(ctx, 196, start + 0.06, 0.2, WRONG_GAIN * 0.6 * scale, "triangle");
}
