"use client";

import { useCallback } from "react";

import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { useTypingSound } from "@/hooks/use-typing-sound";

/** A short double buzz: felt as "no" without being harsh (one long buzz reads as an alarm). */
const WRONG_BUZZ = [30, 40, 30];

/**
 * The "wrong answer" feedback of Passages and Series (permission passageWrongFeedback): the same
 * error sound every other quiz of the site plays for a wrong pick (the error take of the learner's
 * typing sound pack, through Admin -> Typing sound's switch and volume, and the learner's own mute),
 * plus a short vibration on a phone that has one. Off, it loads nothing and does nothing.
 */
export function usePassageWrong(on: boolean) {
  const settings = useTypingSoundSettings();
  const { play } = useTypingSound({
    pack: settings.soundPack,
    // Closed: no pack is preloaded and play() stays silent.
    enabled: on && settings.enabled,
    volume: settings.volume,
  });

  return useCallback(() => {
    if (!on) return;
    play("error");
    try {
      navigator.vibrate?.(WRONG_BUZZ);
    } catch {
      // Not every browser lets a page vibrate (iOS Safari never does).
    }
  }, [on, play]);
}
