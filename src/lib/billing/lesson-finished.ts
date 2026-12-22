"use client";

import { useEffect, useRef } from "react";

/** Sent on `window` when a lesson, story, passage, video, word list or book chapter is finished. */
export const LESSON_FINISHED_EVENT = "ss:lesson-finished";

/** How a word round left its topic, for the subscribe pop-up's first line (permission subscribePopupV2). */
export interface WordsResult {
  /** The topic's name in the learner's language. */
  title: string;
  /** Words of the topic the learner knows now, out of all its words. */
  saved: number;
  total: number;
}

/** What was finished: a word round (with its topic's result, when it had one topic), or anything else. */
export type FinishedDetail = { kind: "words"; result: WordsResult | null } | { kind: "lesson" };

export function announceLessonFinished(detail: FinishedDetail = { kind: "lesson" }) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<FinishedDetail>(LESSON_FINISHED_EVENT, { detail }));
  }
}

/** Announces a finished lesson once, when `finished` becomes true (a finish screen passes true). */
export function useAnnounceLessonFinished(finished = true, detail?: FinishedDetail) {
  const detailRef = useRef(detail);
  detailRef.current = detail;
  useEffect(() => {
    if (finished) announceLessonFinished(detailRef.current);
  }, [finished]);
}
