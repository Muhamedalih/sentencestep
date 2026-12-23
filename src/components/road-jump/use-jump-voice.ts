"use client";

import { useCallback, useEffect, useRef } from "react";

import { useAudioClip } from "@/hooks/use-audio-clip";
import { useSpeech } from "@/hooks/use-speech";

/** A jump's recorded words and sentences; what has no clip, or cannot play it, is read by the device's own voice. */
export function useJumpVoice(clips: Readonly<Record<string, string>>) {
  const all = useRef(clips);
  all.current = clips;
  const wanted = useRef<string | null>(null);
  const { play, stop, status } = useAudioClip(null, { shared: true });
  const { speakSentence, stopSpeech } = useSpeech();

  useEffect(() => {
    if (status !== "error" || !wanted.current) return;
    const text = wanted.current;
    wanted.current = null;
    speakSentence(text);
  }, [status, speakSentence]);

  /** `recorded`: only when there is a recording of it, never the device's voice. */
  const say = useCallback(
    (text: string, recorded = false) => {
      // A word that opens its sentence is written with a capital; its recording is not.
      const clip = all.current[text] ?? all.current[text.charAt(0).toLowerCase() + text.slice(1)];
      if (!clip && recorded) return;
      stopSpeech();
      wanted.current = recorded ? null : text;
      if (clip) play(clip);
      else speakSentence(text);
    },
    [play, speakSentence, stopSpeech],
  );
  const quiet = useCallback(() => {
    wanted.current = null;
    stop();
    stopSpeech();
  }, [stop, stopSpeech]);
  useEffect(() => quiet, [quiet]);

  return { say, quiet };
}

export type JumpVoice = ReturnType<typeof useJumpVoice>;
