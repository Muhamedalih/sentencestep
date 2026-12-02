/**
 * The video lesson's mistake sound ("videoMistakeSound"), in the browser only: a soft, low "boop" made with the Web
 * Audio API when a wrong letter is typed. No file is fetched. Two sine tones glide down a little through a low-pass
 * filter with a gentle attack, so it is a quiet hint rather than an alarm. A burst of wrong keys plays it once per
 * MIN_GAP_MS, never as a rattle.
 */

const PEAK_GAIN = 0.09;
const ATTACK_S = 0.012;
const LENGTH_S = 0.2;
const MIN_GAP_MS = 140;

let context: AudioContext | null = null;
let lastAt = 0;

function audioContext(): AudioContext | null {
  if (context) return context;
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  } catch {
    context = null;
  }
  return context;
}

export function playVideoMistakeSound(): void {
  const now = Date.now();
  if (now - lastAt < MIN_GAP_MS) return;
  lastAt = now;
  const ctx = audioContext();
  if (!ctx) return;
  try {
    if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
    const start = ctx.currentTime + 0.005;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1400;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(PEAK_GAIN, start + ATTACK_S);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + LENGTH_S);
    filter.connect(gain);
    gain.connect(ctx.destination);
    // A low tone and a soft fifth above it, both sliding down a little: a gentle "boop".
    for (const [from, to, level] of [
      [330, 262, 1],
      [495, 392, 0.35],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(from, start);
      osc.frequency.exponentialRampToValueAtTime(to, start + LENGTH_S * 0.8);
      const partGain = ctx.createGain();
      partGain.gain.value = level;
      osc.connect(partGain);
      partGain.connect(filter);
      osc.start(start);
      osc.stop(start + LENGTH_S + 0.02);
    }
  } catch {
    // A browser that refuses sound: the mistake is still shown in the text.
  }
}
