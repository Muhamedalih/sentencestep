import { loadSample, loadedSamples, playSample } from "@/lib/typing-sound-samples";

/**
 * The sealed envelope's own sounds (permission envelopeSound): paper and wax, one file for each move of
 * guess-envelope.tsx, cut to its times. "paperIn": the card slides in. "close": the flap folds over, and
 * the wax is pressed when it lands, 0.8 s later. "open": the wax cracks, the flap lifts at 0.45 s and the
 * card comes up at 1 s. Made by reports/envelope-sound-2026-12-26/sounds.py (set A), with no recordings.
 */
export type EnvelopeMove = "paperIn" | "close" | "open";

const FILES: Record<EnvelopeMove, string> = {
  paperIn: "/series-envelope/paper-in.mp3",
  close: "/series-envelope/close.mp3",
  open: "/series-envelope/open.mp3",
};

/** The files (about 60 KB together), fetched with the envelope's pictures before the question comes. */
export const ENVELOPE_SOUNDS: readonly string[] = Object.values(FILES);

/** The loudness he chose on the mock-up: half of the files', and of the bell for a right guess after them. */
export const ENVELOPE_LOUDNESS = 0.5;

/** Reads the files into the sound engine, so that each one starts with its move. */
export function loadEnvelopeSounds(context: BaseAudioContext): void {
  for (const file of ENVELOPE_SOUNDS) void loadSample(context, file);
}

/** Plays a move's sound now. One that has not arrived yet is left out: late, it would not fit the move. */
export function playEnvelopeSound(context: BaseAudioContext, move: EnvelopeMove): void {
  const [sound] = loadedSamples(context, [FILES[move]]);
  if (!sound) return;
  playSample(context, context.destination, sound, context.currentTime, {
    gain: ENVELOPE_LOUDNESS,
  });
}
