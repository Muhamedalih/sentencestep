"use client";

import { useMemo } from "react";

import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { resolveSectionSentenceCompleteSound } from "@/lib/admin/typing-sound-settings";

import { buzz } from "./sounds";

/** A short double buzz for a wrong answer, as in the words rounds. */
const WRONG_BUZZ = [30, 40, 30];

/**
 * The words section's own sounds: its "right" sound, the error tick and the letters, through
 * Admin -> Typing sound's switch and volume and the learner's own mute.
 */
export function useTestSounds() {
  const settings = useTypingSoundSettings();
  const { play, playSentenceComplete } = useTypingSound({
    pack: settings.soundPack,
    enabled: settings.enabled,
    volume: settings.volume,
    sentenceCompleteSound: settings.sentenceCompleteSound,
  });
  return useMemo(
    () => ({
      right: () => playSentenceComplete(resolveSectionSentenceCompleteSound(settings, "wordLists")),
      wrong: () => {
        play("error");
        buzz(WRONG_BUZZ);
      },
      letter: () => play("letter"),
      wrongLetter: () => {
        play("error");
        buzz(14);
      },
    }),
    [play, playSentenceComplete, settings],
  );
}

export type TestSounds = ReturnType<typeof useTestSounds>;
