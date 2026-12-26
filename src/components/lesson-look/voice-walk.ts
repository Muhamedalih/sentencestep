"use client";

import { useEffect, useState } from "react";

import {
  wordAt,
  wordTimesFor,
  type PackedWordTimes,
  type WordTime,
} from "@/lib/lesson-look/word-times";
import { sharedAudioClock } from "@/lib/shared-audio";

/**
 * The word of the sentence being said right now (its place among the words), while its own clip plays.
 * Read from the clip's clock on every frame, so a slowed voice or a replay needs nothing more. Null in
 * silence, and when the browser's own voice reads instead of the clip: that one tells no time.
 */
export function useSpokenWord({
  text,
  playing,
  times: packed,
}: {
  text: string;
  /** The sentence's own clip is playing (not a tapped word's). */
  playing: boolean;
  times: PackedWordTimes | undefined;
}): number | null {
  const [word, setWord] = useState<number | null>(null);
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let times: WordTime[] | null = null;
    function step() {
      const clock = sharedAudioClock();
      if (clock) {
        times ??= wordTimesFor(text, clock.length, packed);
        setWord(wordAt(times, clock.seconds));
      }
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      setWord(null);
    };
  }, [text, playing, packed]);
  return word;
}
