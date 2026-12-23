/** The questions of a jump on the words road (permission wordsJumps), as the browser gets them. */

/** 15 for one stage, 20 for the rest of a level. */
export type JumpSize = 15 | 20;

export interface MatchPair {
  id: string;
  word: string;
  ar: string;
}

interface Base {
  /** What was asked, so a later jump asks something else. */
  id: string;
  stage: number;
}
interface AboutWord extends Base {
  word: string;
  ar: string;
}
export interface ChoiceOfWord extends AboutWord {
  /** meaning: the word, three meanings. listen: the word heard, three meanings. translate: the meaning, three words. */
  kind: "meaning" | "listen" | "translate";
  choices: string[];
  right: string;
}
export interface GrammarQuestion extends Base {
  kind: "grammar";
  sentence: string;
  choices: string[];
  right: string;
  ar: string;
  why: string;
}
export interface GapQuestion extends AboutWord {
  kind: "gap";
  before: string;
  after: string;
}
export interface SentenceQuestion extends Base {
  /** write: heard and written. speak: read aloud, and never needed to pass. */
  kind: "write" | "speak";
  en: string;
  ar: string;
}
export interface TilesQuestion extends Base {
  kind: "tiles";
  en: string;
  ar: string;
  tiles: string[];
  /** Every right order, as lower-case lines. */
  orders: string[];
}
export interface MatchQuestion extends Base {
  kind: "match";
  pairs: MatchPair[];
  /** The order of each side, as places in `pairs`. */
  left: number[];
  right: number[];
}

export type JumpQuestion =
  ChoiceOfWord | GrammarQuestion | GapQuestion | SentenceQuestion | TilesQuestion | MatchQuestion;
