"use client";

import { useEffect } from "react";

/** Sent on `window` when a lesson, story, passage, video, word list or book chapter is finished. */
export const LESSON_FINISHED_EVENT = "ss:lesson-finished";

export function announceLessonFinished() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(LESSON_FINISHED_EVENT));
}

/** Announces a finished lesson once, when `finished` becomes true (a finish screen passes true). */
export function useAnnounceLessonFinished(finished = true) {
  useEffect(() => {
    if (finished) announceLessonFinished();
  }, [finished]);
}
