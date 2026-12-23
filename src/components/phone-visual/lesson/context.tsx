"use client";

import { createContext, useContext, useEffect } from "react";

/**
 * The phone's lesson (permission phoneVisual), handed down to the sentence being typed: where its replay
 * and settings buttons go (the row above the keyboard), and who to tell how far it is. null elsewhere,
 * which leaves every other lesson screen as it was.
 */
export interface PhoneLesson {
  /** The tools row, on a phone only; null on a wider screen and before the page is ready. */
  slot: HTMLElement | null;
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
