import pcTimes from "@/data/videos/word-times-pc.json";

import type { VideoLesson } from "./types";

const TIMES = pcTimes as Record<string, number[]>;

/**
 * The word starts the owner's PC measured on the voice (scripts/video-factory/retime.py, checked by
 * scripts/video-prep/word-times.ts) put on each sentence of the lesson, for the viewers the
 * "videoPcWordTimes" permission is open to. A sentence's own times (a factory lesson) are kept; one with
 * no PC times has none added, and then the captions' times (word-times.json) or no light apply as before.
 * Server side only, so the file is not shipped to every learner's browser.
 */
export function withPcWordTimes(lesson: VideoLesson): VideoLesson {
  return {
    ...lesson,
    sentences: lesson.sentences.map((sentence) => {
      const starts = TIMES[sentence.id];
      return sentence.wordStarts || !starts ? sentence : { ...sentence, wordStarts: starts };
    }),
  };
}
