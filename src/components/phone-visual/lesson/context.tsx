"use client";

import { createContext, useContext, useEffect } from "react";

import type { PackedWordTimes } from "@/lib/lesson-look/word-times";

export interface LaptopLesson {
  /** The list of the sentences already typed, at the left. */
  past: { shown: boolean; onToggle: () => void };
  canReport: boolean;
  /** Permission lessonFilm: the filming look's switch in the settings window. */
  film?: { on: boolean; onToggle: () => void } | null;
}

/** Permission lessonLook: what the inside of a story's lesson needs beside the sentence itself. */
export interface LessonLook {
  /** Dictation's switch, for the row at a laptop's foot. Null where Dictation is closed. */
  dictation: { on: boolean; onToggle: () => void; title: string } | null;
  /** When each word is said inside its sentence's clip, by sentence id (see lib/lesson-look/word-times.ts). */
  wordTimes: Readonly<Record<string, PackedWordTimes>> | undefined;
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
  /** Permission lessonLook, in a story. Null leaves the lesson as it was. */
  look: LessonLook | null;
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
