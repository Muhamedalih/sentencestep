"use client";

import { createContext, useContext, useEffect } from "react";

export interface LaptopLesson {
  /** The list of the sentences already typed, at the left. */
  past: { shown: boolean; onToggle: () => void };
  canReport: boolean;
}

/**
 * The phone's lesson (permission phoneVisual), handed down to the sentence being typed: where its replay
 * and settings buttons go (the row above the keyboard), and who to tell how far it is. null elsewhere,
 * which leaves every other lesson screen as it was.
 */
export interface PhoneLesson {
  /** False where only the laptop's lesson is open (permission storyLessonLaptop): below md: nothing changes then. */
  phone: boolean;
  /** The tools row on a phone; with permission laptopVisual, a wider screen's line above the sentence. Else null, as before the page is ready. */
  slot: HTMLElement | null;
  /** Permission laptopVisual, or storyLessonLaptop in a story: what a wider screen's lesson looks like there. Null without it, and on a phone's screen it changes nothing. */
  laptop: LaptopLesson | null;
  /** The slot is the wider screen's. */
  wide: boolean;
  /** How much of the sentence is typed, 0 to 1. */
  onShare: (share: number) => void;
}

const PhoneLessonContext = createContext<PhoneLesson | null>(null);

export const PhoneLessonProvider = PhoneLessonContext.Provider;

export function usePhoneLesson(share?: number): PhoneLesson | null {
  const lesson = useContext(PhoneLessonContext);
  const onShare = lesson?.onShare;
  useEffect(() => {
    if (share !== undefined) onShare?.(share);
  }, [onShare, share]);
  return lesson;
}
