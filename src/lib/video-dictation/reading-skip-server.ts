import "server-only";

import { getVideoLessons } from "./content";
import { COMMON_WORDS, FIRST_NAMES, SURNAMES } from "./english-words.data";
import { lessonNames, readingSkips, type WordLists } from "./reading-skip";
import type { VideoLesson } from "./types";

/**
 * The words a learner need not say when reading a video's sentences aloud (see reading-skip.ts), marked on
 * the server so the word lists (about 0.7 MB) never reach the browser. The sets are built once per server.
 */
let lists: WordLists | null = null;

function wordLists(): WordLists {
  if (lists) return lists;
  const common = new Set(COMMON_WORDS.split(" "));
  // The lists hold only frequent words (short ones such as "sun" or "dew" are missing): a word the videos
  // themselves write in small letters somewhere is English too ("the Sun", "Mountain Dew").
  for (const lesson of getVideoLessons()) {
    for (const sentence of lesson.sentences) {
      for (const word of sentence.en.match(/(?<![\w'’])[a-z]+(?![\w'’])/g) ?? []) common.add(word);
    }
  }
  lists = { common, names: new Set(`${FIRST_NAMES} ${SURNAMES}`.split(" ")) };
  return lists;
}

/** The lesson with `readSkip` on each sentence that holds a name or a sound (absent where there is none). */
export function withReadingSkips(lesson: VideoLesson): VideoLesson {
  const words = wordLists();
  const names = lessonNames(
    lesson.sentences.map((sentence) => sentence.en),
    words,
  );
  return {
    ...lesson,
    sentences: lesson.sentences.map((sentence) => {
      const skip = readingSkips(sentence.en, words, names);
      return skip.length > 0 ? { ...sentence, readSkip: skip } : sentence;
    }),
  };
}
