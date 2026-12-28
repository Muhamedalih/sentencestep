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

/** A finished word round, with its topic's result when it had one topic. */
export interface WordsFinished {
  kind: "words";
  result: WordsResult | null;
  /**
   * Permission wordActs: its page asks for the subscribe page itself, after «Continue» (askSubscribePage),
   * so nothing opens over it by itself. `topicDone`: the round finished its topic.
   */
  waits?: { topicDone: boolean };
}

/** What was finished: a word round, or anything else. */
export type FinishedDetail = WordsFinished | { kind: "lesson" };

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

/** Sent on `window` when «Continue» is pressed on a page that waits for it (see WordsFinished.waits). */
export const SUBSCRIBE_PAGE_EVENT = "ss:subscribe-page";

export interface SubscribePageAsk {
  finished: WordsFinished;
  /** Goes on to the next lesson; `shown`: after the subscribe page was on screen. */
  go: (shown: boolean) => void;
  /** Set by whoever will call `go`. */
  taken: boolean;
}

let coming = false;

/** Whether the subscribe page is to come after the next «Continue»; the rating card then waits for another round. */
export const subscribePageComing = (): boolean => coming;
export const setSubscribePageComing = (value: boolean): void => {
  coming = value;
};

/** «Continue» after a word round: the subscribe page first when it is its time, else straight on. */
export function askSubscribePage(finished: WordsFinished, go: (shown: boolean) => void): void {
  const ask: SubscribePageAsk = { finished, go, taken: false };
  window.dispatchEvent(new CustomEvent<SubscribePageAsk>(SUBSCRIBE_PAGE_EVENT, { detail: ask }));
  if (!ask.taken) go(false);
}
