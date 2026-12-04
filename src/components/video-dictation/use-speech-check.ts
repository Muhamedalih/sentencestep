"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { scoreSpeech, wordsToRead, type SpeechScore } from "@/lib/video-dictation/speech-score";

/**
 * Reading a sentence aloud (the "videoShadowing" permission): the microphone, the recording and the check.
 *
 * `start` opens the microphone and records. While the learner speaks, `level` (0-1) moves with their voice.
 * The recording stops by itself once they have spoken and gone quiet for a moment (or at `maxSeconds`, or
 * when `stop` is called), is sent to /api/video/speak for the words heard, and those are scored against the
 * sentence in the browser. The microphone is released after every recording, so the browser's "recording"
 * mark never stays on.
 */

export type SpeechState =
  "idle" | "starting" | "recording" | "checking" | "result" | "denied" | "unsupported" | "failed";

export interface SpeechResult extends SpeechScore {
  heard: string;
}

/** Louder than this (RMS of the samples) is speech. */
const VOICE_LEVEL = 0.02;
/** A recording that never got louder than this is silence: not sent (a model may "hear" words in it). */
const SILENCE_LEVEL = 0.006;
/** Speech for this long before quiet can end the recording (a click is not speech). */
const MIN_VOICE_MS = 250;
/**
 * Quiet for this long after speech ends the recording: short once the learner has spoken about as long as
 * the words to read take (they have most likely finished), longer before that (a pause inside the sentence).
 */
const QUIET_END_MS = 650;
const QUIET_PAUSE_MS = 1300;
/** About how long one word takes to say, for "spoken about as long as the words take". */
const VOICE_MS_PER_WORD = 230;

function pickType(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];
  return types.find((type) => {
    try {
      return MediaRecorder.isTypeSupported(type);
    } catch {
      return false;
    }
  });
}

export function useSpeechCheck() {
  const [state, setState] = useState<SpeechState>("idle");
  const [level, setLevel] = useState(0);
  const [result, setResult] = useState<SpeechResult | null>(null);
  // Seconds of real speech in the last recording, for "minutes spoken".
  const [voiceSeconds, setVoiceSeconds] = useState(0);
  // The last recording itself, to play it back ("Me" on Shadow's result card); freed on the next start.
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const keepAudio = useCallback((blob: Blob | null) => {
    setAudioUrl((was) => {
      if (was) URL.revokeObjectURL(was);
      return blob && blob.size > 0 ? URL.createObjectURL(blob) : null;
    });
  }, []);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const frameRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  // Each start gets a number: an answer that comes back after a newer start (or a reset) is dropped.
  const runRef = useRef(0);

  const release = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    contextRef.current?.close().catch(() => undefined);
    contextRef.current = null;
    setLevel(0);
  }, []);

  const stop = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state === "recording") recorder.stop();
  }, []);

  const reset = useCallback(() => {
    runRef.current += 1;
    const recorder = recorderRef.current;
    recorderRef.current = null;
    if (recorder && recorder.state === "recording") {
      recorder.ondataavailable = null;
      recorder.onstop = null;
      recorder.stop();
    }
    release();
    keepAudio(null);
    setResult(null);
    setState("idle");
  }, [keepAudio, release]);

  useEffect(() => () => reset(), [reset]);

  const start = useCallback(
    async (sentence: string, maxSeconds: number, skip: readonly number[] = []) => {
      reset();
      const run = runRef.current;
      // Only names and sounds (nothing the learner has to say): no recording, it passes.
      const toRead = wordsToRead(sentence, skip);
      if (toRead === 0) {
        setResult({ ...scoreSpeech(sentence, "", skip), heard: "" });
        setState("result");
        return;
      }
      const enoughVoiceMs = Math.max(MIN_VOICE_MS, toRead * VOICE_MS_PER_WORD * 0.8);
      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices?.getUserMedia ||
        typeof MediaRecorder === "undefined"
      ) {
        setState("unsupported");
        return;
      }
      setState("starting");
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
      } catch (error) {
        if (run !== runRef.current) return;
        const name = error instanceof DOMException ? error.name : "";
        setState(name === "NotAllowedError" || name === "SecurityError" ? "denied" : "unsupported");
        return;
      }
      if (run !== runRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;

      const type = pickType();
      let recorder: MediaRecorder;
      try {
        recorder = type ? new MediaRecorder(stream, { mimeType: type }) : new MediaRecorder(stream);
      } catch {
        release();
        setState("unsupported");
        return;
      }
      recorderRef.current = recorder;
      const chunks: Blob[] = [];
      let voiceMs = 0;
      // Whether the voice level could be read: only then can "nothing was said" be known here.
      let measured = false;
      let peak = 0;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = async () => {
        release();
        if (run !== runRef.current) return;
        recorderRef.current = null;
        setVoiceSeconds(voiceMs / 1000);
        const blob = new Blob(chunks, { type: recorder.mimeType || type || "audio/webm" });
        keepAudio(blob);
        if (measured && peak < SILENCE_LEVEL) {
          setResult({ ...scoreSpeech(sentence, "", skip), heard: "" });
          setState("result");
          return;
        }
        setState("checking");
        try {
          const body = new FormData();
          body.append("audio", blob, "speech");
          const response = await fetch("/api/video/speak", { method: "POST", body });
          if (run !== runRef.current) return;
          if (!response.ok) {
            setState("failed");
            return;
          }
          const data = (await response.json()) as { text?: string };
          if (run !== runRef.current) return;
          const heard = typeof data.text === "string" ? data.text : "";
          setResult({ ...scoreSpeech(sentence, heard, skip), heard });
          setState("result");
        } catch {
          if (run === runRef.current) setState("failed");
        }
      };

      // The voice level, and the end of the recording once the learner has spoken and gone quiet.
      try {
        const AudioContextClass =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
          const context = new AudioContextClass();
          contextRef.current = context;
          context.resume().catch(() => undefined);
          const analyser = context.createAnalyser();
          analyser.fftSize = 1024;
          context.createMediaStreamSource(stream).connect(analyser);
          const samples = new Float32Array(analyser.fftSize);
          measured = context.state === "running";
          let last = performance.now();
          let quietSince: number | null = null;
          let shown = 0;
          const tick = () => {
            const now = performance.now();
            if (context.state === "running") measured = true;
            const passed = now - last;
            last = now;
            analyser.getFloatTimeDomainData(samples);
            let sum = 0;
            for (const sample of samples) sum += sample * sample;
            const rms = Math.sqrt(sum / samples.length);
            peak = Math.max(peak, rms);
            if (now - shown > 70) {
              shown = now;
              setLevel(Math.min(1, rms * 9));
            }
            if (rms >= VOICE_LEVEL) {
              voiceMs += passed;
              quietSince = null;
            } else if (voiceMs >= MIN_VOICE_MS) {
              quietSince ??= now;
              const quietEnd = voiceMs >= enoughVoiceMs ? QUIET_END_MS : QUIET_PAUSE_MS;
              if (now - quietSince >= quietEnd) {
                stop();
                return;
              }
            }
            frameRef.current = requestAnimationFrame(tick);
          };
          frameRef.current = requestAnimationFrame(tick);
        }
      } catch {
        // No level and no quiet stop: the learner taps to stop, or the time runs out.
      }

      recorder.start();
      setState("recording");
      timerRef.current = window.setTimeout(stop, maxSeconds * 1000);
    },
    [keepAudio, release, reset, stop],
  );

  return { state, level, result, voiceSeconds, audioUrl, start, stop, reset };
}
