"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The microphone of «قلها بصوتك» (permission sceneWordsCalm), made for ONE short word:
 *
 * - The audio graph is started inside the tap itself (an iPhone keeps an AudioContext made after an
 *   `await` frozen, which left the old check deaf to the voice and its bars still).
 * - The microphone stays open while the learner is on the word cards, so from the second word the
 *   recording starts at once and the start of the word is never cut off. It is released when the
 *   cards are left (releaseWordMic).
 * - The voice is told from the room by the room itself: the quietest moments set the noise floor,
 *   and the voice must stand well above it (a fixed level missed soft voices and took noise for speech).
 * - It stops 0.45 s after the word ends, or 3.5 s after opening when nothing was said; a recording
 *   with no voice in it is not sent anywhere.
 * - What was heard comes from /api/video/speak (speech to text), told which words this scene holds,
 *   so a rare word ("launderette") is written as itself.
 *
 * The analyser is shared with the button so its bars follow the voice's real frequencies.
 */

export type WordMicState =
  "idle" | "opening" | "listening" | "checking" | "done" | "unavailable" | "denied";

export interface WordMicResult {
  /** What the recogniser wrote; empty when nothing was said. */
  heard: string;
  /** The recording reached no answer (network or server). */
  failed: boolean;
}

const QUIET_END_MS = 450;
const NO_VOICE_MS = 3500;
const MAX_MS = 5000;
/** Voice for this long before it counts as the word (a click or a breath is shorter). */
const MIN_VOICE_MS = 90;
/** The first moments after opening, before the learner can speak: they measure the room. */
const CALIBRATE_MS = 150;

let context: AudioContext | null = null;
let stream: MediaStream | null = null;
let analyser: AnalyserNode | null = null;
/** The room's noise level (RMS), kept from one word to the next. */
let noiseFloor = 0.004;

function audioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!context || context.state === "closed") context = new Ctor();
  return context;
}

function streamLive(): boolean {
  return !!stream && stream.getAudioTracks().some((track) => track.readyState === "live");
}

/** Closes the microphone (the browser's recording mark goes away). */
export function releaseWordMic(): void {
  stream?.getTracks().forEach((track) => track.stop());
  stream = null;
  analyser = null;
}

function recordingType(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  return ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"].find(
    (type) => {
      try {
        return MediaRecorder.isTypeSupported(type);
      } catch {
        return false;
      }
    },
  );
}

export function wordMicSupported(): boolean {
  return (
    typeof navigator !== "undefined" &&
    !!navigator.mediaDevices?.getUserMedia &&
    typeof MediaRecorder !== "undefined" &&
    audioContext() !== null
  );
}

export function useWordMic(hint: readonly string[]) {
  const [state, setState] = useState<WordMicState>("idle");
  const [result, setResult] = useState<WordMicResult | null>(null);
  /** The live analyser while listening (the button draws from it). */
  const analyserRef = useRef<AnalyserNode | null>(null);
  /** The voice's loudness over the room, 0 to 1, while listening. */
  const levelRef = useRef(0);
  const runRef = useRef(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const frameRef = useRef(0);
  const hintRef = useRef(hint);
  hintRef.current = hint;

  const halt = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    analyserRef.current = null;
    levelRef.current = 0;
  }, []);

  const stop = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state === "recording") recorder.stop();
  }, []);

  useEffect(
    () => () => {
      runRef.current += 1;
      const recorder = recorderRef.current;
      if (recorder && recorder.state === "recording") {
        recorder.ondataavailable = null;
        recorder.onstop = null;
        recorder.stop();
      }
      cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  /** Call straight from the tap (not after an await): that is what lets an iPhone start the audio. */
  const listen = useCallback(() => {
    const ctx = audioContext();
    if (!ctx || !wordMicSupported()) {
      setState("unavailable");
      return;
    }
    void ctx.resume().catch(() => undefined);
    const run = ++runRef.current;
    setResult(null);
    setState("opening");

    void (async () => {
      if (!streamLive()) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
          });
          analyser = null;
        } catch (error) {
          if (run !== runRef.current) return;
          const name = error instanceof DOMException ? error.name : "";
          setState(
            name === "NotAllowedError" || name === "SecurityError" ? "denied" : "unavailable",
          );
          return;
        }
      }
      if (run !== runRef.current || !stream) return;
      if (ctx.state !== "running") await ctx.resume().catch(() => undefined);
      if (!analyser) {
        analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.55;
        analyser.minDecibels = -85;
        analyser.maxDecibels = -25;
        ctx.createMediaStreamSource(stream).connect(analyser);
      }

      const type = recordingType();
      let recorder: MediaRecorder;
      try {
        recorder = type ? new MediaRecorder(stream, { mimeType: type }) : new MediaRecorder(stream);
      } catch {
        setState("unavailable");
        return;
      }
      recorderRef.current = recorder;
      const chunks: Blob[] = [];
      let voiceMs = 0;
      let spoke = false;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = async () => {
        cancelAnimationFrame(frameRef.current);
        analyserRef.current = null;
        levelRef.current = 0;
        if (run !== runRef.current) return;
        recorderRef.current = null;
        if (!spoke) {
          setResult({ heard: "", failed: false });
          setState("done");
          return;
        }
        setState("checking");
        try {
          const body = new FormData();
          body.append(
            "audio",
            new Blob(chunks, { type: recorder.mimeType || type || "audio/webm" }),
            "speech",
          );
          body.append("hint", hintRef.current.join(", ").slice(0, 300));
          const response = await fetch("/api/video/speak", { method: "POST", body });
          if (run !== runRef.current) return;
          const data = response.ok ? ((await response.json()) as { text?: string }) : null;
          if (run !== runRef.current) return;
          setResult({
            heard: typeof data?.text === "string" ? data.text : "",
            failed: !response.ok,
          });
        } catch {
          if (run !== runRef.current) return;
          setResult({ heard: "", failed: true });
        }
        setState("done");
      };

      const node = analyser;
      analyserRef.current = node;
      const samples = new Float32Array(node.fftSize);
      const opened = performance.now();
      let last = opened;
      let quietSince: number | null = null;
      let floor = noiseFloor;
      const calm: number[] = [];
      const tick = (now: number) => {
        const passed = now - last;
        last = now;
        node.getFloatTimeDomainData(samples);
        let sum = 0;
        for (const sample of samples) sum += sample * sample;
        const rms = Math.sqrt(sum / samples.length);
        const elapsed = now - opened;
        // The first moments, before anyone speaks, measure the room; after that the floor sinks to
        // the quietest moments at once and rises only slowly (a held vowel does not become "room").
        if (elapsed < CALIBRATE_MS) {
          calm.push(rms);
          floor = Math.max(noiseFloor * 0.5, calm.reduce((a, b) => a + b, 0) / calm.length);
          frameRef.current = requestAnimationFrame(tick);
          return;
        }
        floor = rms < floor ? rms : floor + (rms - floor) * 0.01;
        const voiceAt = Math.min(0.06, Math.max(0.006, floor * 3.2));
        levelRef.current = Math.min(1, Math.max(0, (rms - floor) / (voiceAt * 4)));
        if (rms >= voiceAt) {
          voiceMs += passed;
          quietSince = null;
          if (voiceMs >= MIN_VOICE_MS) spoke = true;
        } else if (rms < voiceAt * 0.7) {
          quietSince ??= now;
        }
        const ended = spoke && quietSince !== null && now - quietSince >= QUIET_END_MS;
        if (ended || (!spoke && elapsed >= NO_VOICE_MS) || elapsed >= MAX_MS) {
          noiseFloor = Math.max(0.0015, Math.min(0.03, floor));
          if (recorder.state === "recording") recorder.stop();
          return;
        }
        frameRef.current = requestAnimationFrame(tick);
      };
      recorder.start();
      setState("listening");
      frameRef.current = requestAnimationFrame(tick);
    })();
  }, []);

  const reset = useCallback(() => {
    halt();
    setResult(null);
    setState("idle");
  }, [halt]);

  return { state, result, analyserRef, levelRef, listen, stop, reset };
}
