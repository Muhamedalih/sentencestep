"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useAudioClip } from "@/hooks/use-audio-clip";
import { useSpeech } from "@/hooks/use-speech";
import { loadLevelTestClipsAction } from "@/lib/level-test/audio-action";

/**
 * The test's recorded words and sentences: every clip's address is read once when the test opens, then a
 * word plays at once. A clip that is missing or cannot play is read by the device's own voice.
 */
export function useVoice() {
  const clips = useRef<Record<string, string>>({});
  const wanted = useRef<string | null>(null);
  const [ready, setReady] = useState(false);
  const { play, stop, status } = useAudioClip(null, { shared: true });
  const { speakSentence, stopSpeech } = useSpeech();

  useEffect(() => {
    let live = true;
    void loadLevelTestClipsAction()
      .then((all) => {
        clips.current = all;
      })
      .catch(() => undefined)
      .finally(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (status !== "error" || !wanted.current) return;
    const text = wanted.current;
    wanted.current = null;
    speakSentence(text);
  }, [status, speakSentence]);

  const say = useCallback(
    (text: string) => {
      stopSpeech();
      const clip = clips.current[text];
      wanted.current = text;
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

  return { ready, say, quiet };
}
