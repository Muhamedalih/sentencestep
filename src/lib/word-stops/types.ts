/**
 * The grammar stops of the phone's words map (permission wordStops): after every two parts of a topic, a short
 * stop teaches one rule of the rule course (daily-rule/syllabus.ts) with the words the learner has just met: the
 * rule's idea line, two example sentences and three quick questions. Server-only content: the map is sent the
 * rule ids and titles alone.
 *
 * In a sentence, [brackets] mark the part the rule is about and {braces} a word of the topic. A question has one
 * blank, "___", which the right answer fills.
 */

/** A line in each language the site teaches from (English has none: the sentence is the English). */
export interface StopLines {
  ar: string;
  es: string;
  tr: string;
}

export interface StopExample {
  en: string;
  say: StopLines;
}

export interface StopQuestion {
  /** The sentence with "___" where the answer goes. */
  en: string;
  answer: string;
  wrong: string;
  /** The whole sentence in the learner's language. */
  say: StopLines;
  /** Why the answer is right, in a few words. */
  why: StopLines;
}

export interface WordStop {
  /** A rule id of the course (syllabus.ts). */
  ruleId: string;
  examples: readonly [StopExample, StopExample];
  questions: readonly [StopQuestion, StopQuestion, StopQuestion];
}

export const ex = (en: string, ar: string, es: string, tr: string): StopExample => ({
  en,
  say: { ar, es, tr },
});

export const q = (
  en: string,
  answer: string,
  wrong: string,
  say: readonly [string, string, string],
  why: readonly [string, string, string],
): StopQuestion => ({
  en,
  answer,
  wrong,
  say: { ar: say[0], es: say[1], tr: say[2] },
  why: { ar: why[0], es: why[1], tr: why[2] },
});

export const stop = (
  ruleId: string,
  examples: readonly [StopExample, StopExample],
  questions: readonly [StopQuestion, StopQuestion, StopQuestion],
): WordStop => ({ ruleId, examples, questions });
