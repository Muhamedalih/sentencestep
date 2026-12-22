import {
  answered,
  grammarAnswered,
  grammarKnown,
  matchStages,
  nextGrammar,
  nextStage,
  placed,
  sentenceAnswered,
  startBelief,
  startGrammar,
  wordsKnown,
  type Asked,
  type Belief,
  type GrammarBand,
  type GrammarBelief,
  type Outcome,
  type Placed,
  type Tier,
  type WordKind,
} from "./engine";
import type { SentenceAnswer } from "@/lib/first-visit/sentences";
import { FIRST_SENTENCE, GRAMMAR_QUESTIONS, SPEAK_SENTENCES, STAGE_QUESTIONS } from "./questions";

/**
 * One sitting of the level test (permission levelTest): which question comes next and what an answer
 * changes. Pure, so the screen only draws it and the tests can sit it thousands of times.
 */
export type Part = "meaning" | "grammar" | "match" | "listen" | "fill" | "write" | "say";
export type Parts = readonly (readonly [Part, number])[];

/** 8 questions. A sentence to complete and one to read aloud can be asked too, but are not. */
export const FULL: Parts = [
  ["meaning", 2],
  ["grammar", 2],
  ["match", 1],
  ["listen", 1],
  ["write", 2],
];
/** 6 easy ones, for a learner who says they know no English. */
export const SHORT: Parts = [
  ["meaning", 3],
  ["match", 1],
  ["listen", 1],
  ["write", 1],
];
/** What follows the first five of the short test for a learner who knows more than they said. */
export const REST: Parts = [
  ["meaning", 1],
  ["grammar", 2],
  ["write", 2],
];
/** Stages passed from which the short test goes on to the rest. */
const KNOWS_MORE = 2;

export type Question =
  | { kind: "meaning" | "listen"; stage: number; word: string; right: string; choices: string[] }
  | {
      kind: "fill";
      stage: number;
      sentence: string;
      right: string;
      meaning: string;
      choices: string[];
    }
  | {
      kind: "grammar";
      band: GrammarBand;
      sentence: string;
      right: string;
      choices: string[];
      meaning: string;
      why: string;
    }
  | { kind: "match"; pairs: { stage: number; word: string; meaning: string }[] }
  | { kind: "write"; stage: number; sentence: string; meaning: string; copy: boolean }
  | { kind: "say"; sentence: string }
  /** The moment before the rest of the questions, for a beginner who knows more than they said. */
  | { kind: "between" };

/** What the learner did with a question. */
export type Answer =
  | { kind: "choice"; outcome: Outcome }
  | { kind: "match"; outcomes: readonly Outcome[] }
  | { kind: "write"; outcome: Outcome; known: number; words: number }
  /** `known` null: skipped, or the microphone could not be used. */
  | { kind: "say"; known: number | null; words: number }
  | { kind: "go" };

export interface TestRun {
  tier: Tier;
  parts: Parts;
  /** The six easy questions of someone who says they know no English (until they show more). */
  short: boolean;
  /** One sentence is read aloud at the end: only where the microphone check can be used. */
  speaking: boolean;
  /** Questions answered in an earlier list of parts. */
  before: number;
  part: number;
  inPart: number;
  belief: Belief;
  grammar: GrammarBelief;
  used: Asked;
  grammarUsed: Asked;
  /** Words and sentences already in this sitting. */
  seen: readonly string[];
  grammarAnswers: readonly boolean[];
  heard: readonly boolean[];
  written: { known: number; words: number; first: boolean } | null;
  said: { known: number; words: number } | null;
  /** [word, meaning] of what was missed, in order. */
  missed: readonly (readonly [string, string])[];
  /** Every answer about one word, for the learner's history. */
  log: readonly { word: string; kind: "meaning" | "listen" | "match" | "other"; ok: boolean }[];
}

/** The parts without the sentence read aloud where the microphone check cannot be used. */
function spoken(parts: Parts, speaking: boolean): Parts {
  return speaking ? parts : parts.filter(([part]) => part !== "say");
}

/** `sentences`: what the first visit already asked, which the test starts from, and the level said there. */
export function startRun(
  tier: Tier,
  speaking = true,
  sentences: { claim?: Tier; answers: readonly SentenceAnswer[] } = { answers: [] },
): TestRun {
  return {
    tier,
    parts: tier === 1 ? SHORT : spoken(FULL, speaking),
    short: tier === 1,
    speaking,
    before: 0,
    part: 0,
    inPart: 0,
    belief: sentences.answers.reduce(
      (belief, { k, out }) => sentenceAnswered(belief, k, out),
      startBelief(sentences.claim ?? tier),
    ),
    grammar: startGrammar(tier),
    used: {},
    grammarUsed: {},
    seen: [],
    grammarAnswers: [],
    heard: [],
    written: null,
    said: null,
    missed: [],
    log: [],
  };
}

export function questionsIn(parts: Parts): number {
  return parts.reduce((sum, [, n]) => sum + n, 0);
}

/** The question's number and how many there are ("4 of 11"). */
export function placeInTest(run: TestRun): { n: number; of: number } {
  const done = questionsIn(run.parts.slice(0, run.part)) + run.inPart;
  return { n: run.before + done + 1, of: run.before + questionsIn(run.parts) };
}

export function isOver(run: TestRun): boolean {
  return run.part >= run.parts.length;
}

export type Random = () => number;

function shuffled<T>(list: readonly T[], random: Random): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** The road's box of a stage: 1 A1–A2, 2 B1, 3 B2. */
export function boxOfStage(stage: number): 1 | 2 | 3 {
  if (stage <= 4) return 1;
  return stage <= 8 ? 2 : 3;
}

/**
 * The next question, or null when the test is over. `avoid`: words another check asked lately; others
 * come first while there are any.
 */
export function nextQuestion(
  run: TestRun,
  { random = Math.random, avoid = [] }: { random?: Random; avoid?: readonly string[] } = {},
): Question | null {
  const part = run.parts[run.part]?.[0];
  if (!part) return null;
  // Before the last question of the short test: their first sentence is not written over its letters, then.
  if (run.short && part === "write" && placed(run.belief).passed >= KNOWS_MORE)
    return { kind: "between" };
  const seen = new Set(run.seen);
  const recent = new Set(avoid);
  const take = <T extends readonly string[]>(list: readonly T[], key = 0): T => {
    const fresh = list.filter((row) => !seen.has(row[key]!));
    const best = fresh.filter((row) => !recent.has(row[key]!));
    const from = best.length > 0 ? best : fresh.length > 0 ? fresh : list;
    return from[Math.floor(random() * from.length)]!;
  };
  const stageFor = (kind: WordKind) => nextStage(run.belief, kind, run.used);
  const questions = (stage: number) => STAGE_QUESTIONS[stage - 1]!;

  switch (part) {
    case "meaning":
    case "listen": {
      const stage = stageFor(part);
      const [word, right, ...wrong] = take(questions(stage)[part]);
      return { kind: part, stage, word, right, choices: shuffled([right, ...wrong], random) };
    }
    case "fill": {
      const stage = stageFor("fill");
      const [sentence, right, a, b, meaning] = take(questions(stage).fill, 1);
      return {
        kind: "fill",
        stage,
        sentence,
        right,
        meaning,
        choices: shuffled([right, a, b], random),
      };
    }
    case "grammar": {
      const band = nextGrammar(run.grammar, run.grammarUsed);
      const [sentence, right, a, b, meaning, why] = take(GRAMMAR_QUESTIONS[band - 1]!);
      return {
        kind: "grammar",
        band,
        sentence,
        right,
        meaning,
        why,
        choices: shuffled([right, a, b], random),
      };
    }
    case "match": {
      const pairs = matchStages(run.belief, run.used).map((stage) => {
        const [word, meaning] = take(questions(stage).match);
        return { stage, word, meaning };
      });
      return { kind: "match", pairs };
    }
    case "write": {
      if (run.short) {
        const [sentence, meaning] = FIRST_SENTENCE;
        return { kind: "write", stage: 1, sentence, meaning, copy: true };
      }
      const stage = stageFor("write");
      const [sentence, meaning] = take(questions(stage).write);
      return { kind: "write", stage, sentence, meaning, copy: false };
    }
    case "say": {
      const at = Math.min(10, placed(run.belief).passed + 1);
      const list = SPEAK_SENTENCES[boxOfStage(at) - 1]!.map((one) => [one] as const);
      return { kind: "say", sentence: take(list)[0] };
    }
  }
}

const more = (asked: Asked, key: number): Asked => ({ ...asked, [key]: (asked[key] ?? 0) + 1 });

function step(run: TestRun): TestRun {
  const whole = run.inPart + 1 >= run.parts[run.part]![1];
  return whole ? { ...run, part: run.part + 1, inPart: 0 } : { ...run, inPart: run.inPart + 1 };
}

/** The sitting after an answer. */
export function answerQuestion(run: TestRun, question: Question, answer: Answer): TestRun {
  if (question.kind === "between") {
    return {
      ...run,
      short: false,
      parts: spoken(REST, run.speaking),
      part: 0,
      inPart: 0,
      before: placeInTest(run).n - 1,
    };
  }
  if (question.kind === "match" && answer.kind === "match") {
    let { belief, used } = run;
    const missed = [...run.missed];
    const log = [...run.log];
    question.pairs.forEach(({ stage, word, meaning }, i) => {
      const outcome = answer.outcomes[i] ?? "idk";
      belief = answered(belief, "match", stage, outcome);
      used = more(used, stage);
      if (outcome !== "right") missed.push([word, meaning]);
      log.push({ word, kind: "match", ok: outcome === "right" });
    });
    const seen = [...run.seen, ...question.pairs.map((pair) => pair.word)];
    return step({ ...run, belief, used, missed, log, seen });
  }
  if (question.kind === "write" && answer.kind === "write") {
    const written = {
      known: (run.written?.known ?? 0) + answer.known,
      words: (run.written?.words ?? 0) + answer.words,
      first: question.copy,
    };
    const next = { ...run, written, seen: [...run.seen, question.sentence] };
    // The first sentence is written over its letters: it says nothing about what is known.
    if (question.copy) return step(next);
    return step({
      ...next,
      belief: answered(run.belief, "write", question.stage, answer.outcome),
      used: more(run.used, question.stage),
    });
  }
  if (question.kind === "say" && answer.kind === "say") {
    const said = answer.known === null ? null : { known: answer.known, words: answer.words };
    return step({ ...run, said, seen: [...run.seen, question.sentence] });
  }
  if (answer.kind !== "choice") return run;
  const right = answer.outcome === "right";
  if (question.kind === "grammar") {
    return step({
      ...run,
      grammar: grammarAnswered(run.grammar, question.band, answer.outcome),
      grammarUsed: more(run.grammarUsed, question.band),
      grammarAnswers: [...run.grammarAnswers, right],
      seen: [...run.seen, question.sentence],
    });
  }
  if (question.kind === "meaning" || question.kind === "listen" || question.kind === "fill") {
    const word = question.kind === "fill" ? question.right : question.word;
    const meaning = question.kind === "fill" ? question.meaning : question.right;
    return step({
      ...run,
      belief: answered(run.belief, question.kind, question.stage, answer.outcome),
      used: more(run.used, question.stage),
      seen: [...run.seen, word],
      heard: question.kind === "listen" ? [...run.heard, right] : run.heard,
      missed: right ? run.missed : [...run.missed, [word, meaning]],
      log: [
        ...run.log,
        { word, kind: question.kind === "fill" ? "other" : question.kind, ok: right },
      ],
    });
  }
  return run;
}

export interface TestReport extends Placed {
  /** The stage to start in (10 when every stage is counted). */
  startAt: number;
  words: { mid: number; lo: number; hi: number };
  /** Parts of the grammar course known, or null when no grammar was asked. */
  grammar: number | null;
  grammarRight: number;
  grammarAsked: number;
  heard: boolean | null;
  written: TestRun["written"];
  said: TestRun["said"];
  /** The microphone question was in the test. */
  speaking: boolean;
  missed: readonly (readonly [string, string])[];
}

export function reportOf(run: TestRun): TestReport {
  const place = placed(run.belief);
  return {
    ...place,
    startAt: Math.min(10, place.passed + 1),
    words: wordsKnown(run.belief),
    grammar: run.grammarAnswers.length > 0 ? grammarKnown(run.grammar) : null,
    grammarRight: run.grammarAnswers.filter(Boolean).length,
    grammarAsked: run.grammarAnswers.length,
    heard: run.heard[0] ?? null,
    written: run.written,
    said: run.said,
    speaking: run.parts.some(([part]) => part === "say"),
    missed: [...new Map(run.missed.map((one) => [one[0], one])).values()].slice(0, 5),
  };
}

/* ── A sentence heard and written letter by letter ── */

export interface Cell {
  char: string;
  /** Which word of the sentence it is in. */
  word: number;
  /** A letter the learner writes; the rest (marks, apostrophes) write themselves. */
  letter: boolean;
}

export function cellsOf(sentence: string): Cell[] {
  return sentence
    .split(" ")
    .flatMap((text, word) =>
      [...text].map((char) => ({ char, word, letter: /[a-z]/i.test(char) })),
    );
}

/** A wrong letter in a word counts once at the first and once more at the third in a row. */
export const HELPED = 9;

/**
 * What a written sentence says: `misses` for each word (2 or more, or HELPED: not known), `written`
 * how many letters stand, `gave` when the learner asked for the answer.
 */
export function writtenAnswer(
  sentence: string,
  misses: readonly number[],
  written: number,
  gave: boolean,
): Extract<Answer, { kind: "write" }> {
  const cells = cellsOf(sentence).filter((cell) => cell.letter);
  const words = sentence.split(" ");
  const known = words.filter((_, word) => {
    if ((misses[word] ?? 0) >= 2) return false;
    return !gave || cells.every((cell, i) => cell.word !== word || i < written);
  }).length;
  const outcome: Outcome = gave
    ? written > 0
      ? "wrong"
      : "idk"
    : known / words.length >= 0.75
      ? "right"
      : "wrong";
  return { kind: "write", outcome, known, words: words.length };
}
