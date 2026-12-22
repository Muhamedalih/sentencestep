"use client";

import { speechLangFor, type TargetLanguage } from "@/lib/learn-language";
import { acquireSharedAudio, installAudioUnlock } from "@/lib/shared-audio";

/**
 * The sound of the first visit (permission firstVisit): its own short recordings in public/first-visit.
 * They play through the page-wide <audio> element (see shared-audio.ts), which the visitor's first touch
 * unlocks, so an iPhone lets every later one play, with the ringer off too. How loud each moment is,
 * which the bars of the listening game follow, is measured from the same file. Everything here is quiet
 * when sound is not possible: a clip that cannot play is read by the device's voice, and nothing ever
 * waits for good.
 */
const NOTES = [392, 440, 523.25, 587.33, 659.25, 783.99];
const STEP = 0.02;

let context: AudioContext | null = null;
let playing: HTMLAudioElement | null = null;
let turn = 0;
const files = new Map<string, Promise<ArrayBuffer>>();
const volumes = new Map<string, number[]>();
let keySound: AudioBuffer | null = null;

const pathOf = (clip: string) => `/first-visit/${clip}.mp3`;

function fetchFile(path: string): Promise<ArrayBuffer> {
  const known = files.get(path);
  if (known) return known;
  const file = fetch(path).then((response) => {
    if (!response.ok) throw new Error(`${path}: ${response.status}`);
    return response.arrayBuffer();
  });
  files.set(path, file);
  file.catch(() => files.delete(path));
  return file;
}

/** Brings clips in before they are needed, and waits for the first touch to unlock the sound. */
export function warm(clips: readonly string[]): void {
  installAudioUnlock();
  for (const clip of clips) void fetchFile(pathOf(clip)).catch(() => undefined);
}

/** Call inside a touch or a key: browsers let a page make sound only from there. */
export function wake(): void {
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    if (!keySound) {
      const ctx = context;
      void fetchFile("/first-visit/key.wav")
        .then((bytes) => ctx.decodeAudioData(bytes.slice(0)))
        .then((sound) => {
          keySound = sound;
        })
        .catch(() => undefined);
    }
  } catch {
    // No notes, then.
  }
}

async function volumesOf(clip: string): Promise<number[]> {
  const known = volumes.get(clip);
  if (known) return known;
  if (!context) return [];
  const bytes = await fetchFile(pathOf(clip));
  const sound = await context.decodeAudioData(bytes.slice(0));
  const data = sound.getChannelData(0);
  const size = Math.max(1, Math.floor(sound.sampleRate * STEP));
  const all: number[] = [];
  for (let start = 0; start < data.length; start += size) {
    let sum = 0;
    const end = Math.min(data.length, start + size);
    for (let i = start; i < end; i++) sum += data[i]! * data[i]!;
    all.push(Math.sqrt(sum / size));
  }
  const top = Math.max(...all, 0.0001);
  const loud = all.map((one) => one / top);
  volumes.set(clip, loud);
  return loud;
}

/** The device's own voice, for a clip that would not play. */
function speak(text: string, language: TargetLanguage): Promise<void> {
  return new Promise((resolve) => {
    const guard = window.setTimeout(resolve, 6000);
    const done = () => {
      window.clearTimeout(guard);
      resolve();
    };
    try {
      const words = new SpeechSynthesisUtterance(text);
      words.lang = speechLangFor(language);
      words.rate = 0.9;
      words.onend = done;
      words.onerror = done;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(words);
    } catch {
      window.clearTimeout(guard);
      window.setTimeout(resolve, 600);
    }
  });
}

/**
 * Plays one clip and resolves when it ends, is replaced or is stopped. `text`: what it says. `onFrame`
 * gets, on every frame, how loud the sound was `lag` seconds ago (0 to 1).
 */
export async function playClip(
  clip: string,
  text: string,
  onFrame?: (loudness: (lag: number) => number) => void,
  language: TargetLanguage = "en",
): Promise<void> {
  stopClip();
  // Taking the element over stops whoever had it, this file included: count the turn after that.
  const audio = acquireSharedAudio(stopClip);
  const mine = turn;
  playing = audio;
  let loud: number[] = [];
  if (onFrame)
    void volumesOf(clip)
      .then((all) => {
        loud = all;
      })
      .catch(() => undefined);
  const played = await new Promise<boolean>((resolve) => {
    let frame = 0;
    const finish = (ok: boolean) => {
      window.clearTimeout(guard);
      cancelAnimationFrame(frame);
      audio.removeEventListener("ended", ended);
      audio.removeEventListener("error", failed);
      onFrame?.(() => 0);
      resolve(ok);
    };
    const ended = () => finish(true);
    const failed = () => finish(false);
    // A connection that stalls: the visitor can go on without the sound.
    const guard = window.setTimeout(() => finish(true), 15_000);
    audio.addEventListener("ended", ended);
    audio.addEventListener("error", failed);
    const follow = () => {
      if (mine !== turn) return finish(true);
      const at = audio.currentTime;
      onFrame?.((lag) => loud[Math.max(0, Math.floor((at - lag) / STEP))] ?? 0);
      frame = requestAnimationFrame(follow);
    };
    audio.src = pathOf(clip);
    audio.play().then(follow, () => finish(mine !== turn));
  });
  if (!played && mine === turn) await speak(text, language);
}

export function stopClip(): void {
  turn++;
  try {
    playing?.pause();
    playing = null;
    window.speechSynthesis?.cancel();
  } catch {
    // Nothing was playing.
  }
}

function tone(freq: number, length: number, volume: number, delay = 0): void {
  if (!context) return;
  try {
    const start = context.currentTime + delay;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(context.destination);
    osc.start(start);
    osc.stop(start + length + 0.02);
  } catch {
    // A note less.
  }
}

/** The staircase's notes, one higher with each step. */
export const note = (step: number) =>
  tone(NOTES[Math.max(0, Math.min(NOTES.length - 1, step))]!, 0.4, 0.06);
export const goodSound = () => {
  tone(660, 0.14, 0.05);
  tone(990, 0.2, 0.05, 0.08);
};
export const badSound = () => tone(190, 0.2, 0.05);

export function keyTap(): void {
  if (!context || !keySound) return;
  try {
    const source = context.createBufferSource();
    source.buffer = keySound;
    source.connect(context.destination);
    source.start();
  } catch {
    // A tap less.
  }
}
