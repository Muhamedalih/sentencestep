import assert from "node:assert/strict";
import { test } from "node:test";

import { CORE_WORDS } from "@/lib/core-1000/model";
import { PASSAGE_SERIES, seriesForLearner } from "@/lib/passages/series";
import { passageStartIndex } from "@/lib/today/next";

import { cefrReading, rulesLevel } from "./reading";
import { TIERS, knownShare, hardness, passedStages, type Outcome, type Tier } from "./engine";
import {
  FULL,
  HELPED,
  SHORT,
  answerQuestion,
  cellsOf,
  isOver,
  nextQuestion,
  placeInTest,
  questionsIn,
  reportOf,
  startRun,
  writtenAnswer,
  type Answer,
  type Question,
  type TestRun,
} from "./run";

/** Numbers that are the same on every run (mulberry32). */
function randomFrom(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A learner who knows words up to a point and guesses now and then. */
function sit(tier: Tier, th: number, random: () => number, guess = 0.5, sl = 1.3) {
  const who = { th, sl };
  const outcome = (stage: number, hard: number, choices = 3): Outcome => {
    if (random() < knownShare(who, stage, hard)) return random() < 0.96 ? "right" : "wrong";
    if (random() > guess) return "idk";
    return random() < 1 / choices ? "right" : "wrong";
  };
  const reply = (question: Question): Answer => {
    switch (question.kind) {
      case "between":
        return { kind: "go" };
      case "match":
        return { kind: "match", outcomes: question.pairs.map((pair) => outcome(pair.stage, 0)) };
      case "write": {
        const words = question.sentence.split(" ").length;
        const known = random() < knownShare(who, question.stage, hardness("write"));
        return {
          kind: "write",
          outcome: known ? "right" : "wrong",
          known: known ? words : 1,
          words,
        };
      }
      case "say":
        return { kind: "say", known: null, words: question.sentence.split(" ").length };
      case "grammar":
        return { kind: "choice", outcome: question.band <= th / 3 ? "right" : "idk" };
      default:
        return { kind: "choice", outcome: outcome(question.stage, hardness(question.kind)) };
    }
  };
  let run: TestRun = startRun(tier);
  const asked: Question[] = [];
  for (let i = 0; i < 40 && !isOver(run); i += 1) {
    const question = nextQuestion(run, { random })!;
    asked.push(question);
    run = answerQuestion(run, question, reply(question));
  }
  return { run, asked, truth: passedStages(who) };
}

test("8 questions, 6 for someone who knows nothing, and more when they know more than they said", () => {
  assert.equal(questionsIn(FULL), 8);
  assert.equal(questionsIn(SHORT), 6);
  const random = randomFrom(1);
  const count = (asked: Question[]) => asked.filter((one) => one.kind !== "between").length;
  for (const tier of [2, 3, 4, 5] as const) {
    const { asked, run } = sit(tier, tier * 2, random);
    assert.equal(count(asked), 8, `level ${tier}`);
    assert.equal(asked.filter((one) => one.kind === "between").length, 0);
    assert.equal(isOver(run), true);
  }
  const beginner = sit(1, -1, random, 0);
  assert.equal(count(beginner.asked), 6);
  assert.deepEqual(beginner.asked.at(-1), {
    kind: "write",
    stage: 1,
    sentence: "The sea is big and blue.",
    meaning: "البحر كبير وأزرق.",
    copy: true,
  });
  assert.equal(reportOf(beginner.run).startAt, 1);
  assert.equal(reportOf(beginner.run).grammar, null);
  const modest = sit(1, 9, random, 0);
  assert.equal(count(modest.asked), 10);
  assert.equal(reportOf(modest.run).passed >= 4, true);
});

test("without a microphone nothing is read aloud", () => {
  for (const tier of TIERS) {
    let run = startRun(tier, false);
    while (!isOver(run)) {
      const question = nextQuestion(run, { random: randomFrom(tier) })!;
      assert.notEqual(question.kind, "say");
      const answer: Answer =
        question.kind === "between"
          ? { kind: "go" }
          : question.kind === "match"
            ? { kind: "match", outcomes: question.pairs.map(() => "right" as const) }
            : question.kind === "write"
              ? { kind: "write", outcome: "right", known: 4, words: 4 }
              : { kind: "choice", outcome: "right" };
      run = answerQuestion(run, question, answer);
    }
    assert.equal(reportOf(run).speaking, false);
  }
});

test("the counter goes up by one to the last question", () => {
  for (const [tier, th, count] of [
    [3, 5, 8],
    [1, 9, 10],
  ] as const) {
    let run = startRun(tier);
    const random = randomFrom(4);
    let last = 0;
    while (!isOver(run)) {
      const question = nextQuestion(run, { random })!;
      if (question.kind !== "between") {
        const { n, of } = placeInTest(run);
        assert.equal(n, last + 1);
        assert.equal(n <= of, true);
        last = n;
      }
      const all: Answer =
        question.kind === "between"
          ? { kind: "go" }
          : question.kind === "match"
            ? { kind: "match", outcomes: question.pairs.map(() => (th > 4 ? "right" : "idk")) }
            : question.kind === "write"
              ? { kind: "write", outcome: "right", known: 4, words: 4 }
              : question.kind === "say"
                ? { kind: "say", known: 5, words: 6 }
                : { kind: "choice", outcome: "right" };
      run = answerQuestion(run, question, all);
    }
    assert.equal(last, count);
  }
});

test("no word or sentence is asked twice, and lately asked words wait", () => {
  for (let seed = 0; seed < 60; seed += 1) {
    const { asked } = sit((1 + (seed % 5)) as Tier, seed % 11, randomFrom(seed));
    const keys = asked.flatMap((one) =>
      one.kind === "match"
        ? one.pairs.map((pair) => pair.word)
        : one.kind === "between"
          ? []
          : "word" in one
            ? [one.word]
            : [one.sentence],
    );
    assert.equal(new Set(keys).size, keys.length, keys.join(", "));
  }
  const first = nextQuestion(startRun(3), { random: () => 0 });
  assert.equal(first?.kind, "meaning");
  if (first?.kind !== "meaning") return;
  const second = nextQuestion(startRun(3), { random: () => 0, avoid: [first.word] });
  assert.equal(second?.kind === "meaning" && second.word !== first.word, true);
});

test("most learners land on their own stage or the one beside it", () => {
  const random = randomFrom(22);
  let near = 0;
  let all = 0;
  let far = 0;
  for (const tier of TIERS)
    for (let th = 0; th <= 11; th += 0.25)
      for (let i = 0; i < 6; i += 1) {
        // People misjudge themselves by a level, rarely by more.
        const own = th < 1 ? 1 : th < 3 ? 2 : th < 6 ? 3 : th < 9 ? 4 : 5;
        if (Math.abs(own - tier) > 1) continue;
        const { run, truth } = sit(tier, th, random, 0.4);
        const off = Math.abs(reportOf(run).passed - truth);
        all += 1;
        if (off <= 1) near += 1;
        if (off >= 4) far += 1;
      }
  assert.equal(near / all >= 0.78, true, `${near} of ${all}`);
  assert.equal(far / all <= 0.02, true, `${far} of ${all} four stages or more away`);
});

test("someone who does not know a word is never counted a stage by honest answers", () => {
  for (const tier of TIERS) {
    let run = startRun(tier);
    const random = randomFrom(tier);
    while (!isOver(run)) {
      const question = nextQuestion(run, { random })!;
      const answer: Answer =
        question.kind === "between"
          ? { kind: "go" }
          : question.kind === "match"
            ? { kind: "match", outcomes: question.pairs.map(() => "idk" as const) }
            : question.kind === "write"
              ? { kind: "write", outcome: "idk", known: 0, words: 4 }
              : question.kind === "say"
                ? { kind: "say", known: null, words: 5 }
                : { kind: "choice", outcome: "idk" };
      run = answerQuestion(run, question, answer);
    }
    const report = reportOf(run);
    assert.equal(report.passed, 0, `level ${tier}`);
    assert.equal(report.said, null);
    assert.equal(report.missed.length, 5);
  }
});

test("what the learner knew is kept with the word's own id", () => {
  const ids = new Set(CORE_WORDS.map((word) => word.word));
  const { run } = sit(3, 4, randomFrom(9));
  assert.equal(run.log.length, 2 + 5 + 1);
  for (const one of run.log) assert.equal(ids.has(one.word), true, one.word);
});

test("a written sentence: letters, marks and what counts as known", () => {
  assert.deepEqual(
    cellsOf("I'm ok.").map((cell) => [cell.char, cell.word, cell.letter]),
    [
      ["I", 0, true],
      ["'", 0, false],
      ["m", 0, true],
      ["o", 1, true],
      ["k", 1, true],
      [".", 1, false],
    ],
  );
  const s = "Where are you going?";
  assert.deepEqual(writtenAnswer(s, [0, 1, 0, 0], 16, false), {
    kind: "write",
    outcome: "right",
    known: 4,
    words: 4,
  });
  // One word helped of four still passes, two do not.
  assert.equal(writtenAnswer(s, [HELPED, 0, 0, 0], 16, false).outcome, "right");
  assert.equal(writtenAnswer(s, [HELPED, 2, 0, 0], 16, false).outcome, "wrong");
  // Gave up in the third word: only the first two count.
  assert.deepEqual(writtenAnswer(s, [0, 0, 0, 0], 9, true), {
    kind: "write",
    outcome: "wrong",
    known: 2,
    words: 4,
  });
  assert.equal(writtenAnswer(s, [0, 0, 0, 0], 0, true).outcome, "idk");
});

test("the third level starts from A2, only for someone the site keeps as a Beginner", () => {
  const open = { cefrLevels: true, levelTest: true };
  assert.equal(cefrReading(open, 3), "a2");
  assert.equal(cefrReading(open, 2), true);
  assert.equal(cefrReading({ ...open, levelTest: false }, 3), true);
  assert.equal(cefrReading({ ...open, cefrLevels: false }, 3), false);
  assert.equal(passageStartIndex(1, "a2"), 1);
  assert.equal(passageStartIndex(1, true), 0);
  assert.equal(passageStartIndex(2, "a2"), 2);
  const shelves = seriesForLearner(
    PASSAGE_SERIES.flatMap((one) => one.episodes.map((episode) => ({ id: episode.passageId }))),
    1,
    "a2",
  );
  assert.equal(shelves[0]!.series.level, "A2");
  assert.equal(shelves[0]!.yours, true);
});

test("the rules open where the test says, else at the chosen level", () => {
  const test = { passed: 4, grammar: 2, day: "2026-12-22" };
  assert.equal(rulesLevel(true, test, 1), 3);
  assert.equal(rulesLevel(false, test, 1), 1);
  assert.equal(rulesLevel(true, { ...test, grammar: null }, 2), 2);
  assert.equal(rulesLevel(true, null, null), 1);
});
