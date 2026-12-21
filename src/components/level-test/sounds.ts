"use client";

/**
 * The staircase's notes and taps, the ones of the streak page (streak-flame.tsx) carried on up the same
 * scale to ten steps. Quiet by itself in a browser that lets a page make no sound.
 */
export const NOTES = [392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

let context: AudioContext | null = null;

export function tone(freq: number, dur = 0.18, vol = 0.05, type: OscillatorType = "sine") {
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + dur);
    osc.connect(gain).connect(context.destination);
    osc.start();
    osc.stop(context.currentTime + dur);
  } catch {
    // No sound is fine.
  }
}

export function buzz(pattern: number | number[]) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // Not every browser lets a page vibrate.
  }
}

export function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
