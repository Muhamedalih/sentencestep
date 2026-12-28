import assert from "node:assert/strict";
import { test } from "node:test";

import { deskPlan } from "@/lib/core-1000/desk-day";
import { LONG_ROAD, SHORT_ROAD } from "@/lib/core-1000/model";
import type { RoadPlace } from "@/lib/core-1000/one-road";
import { followRow, type ReviewRow } from "@/lib/word-bank/fsrs";
import { addDaysISO } from "@/lib/word-mastery/schedule";
import {
  factsOf,
  keptCount,
  lastWon,
  onStairs,
  squareOf,
  wordsById,
  type AnswerRow,
} from "@/lib/words-final/facts";
import { easyEnds, oldWords, pickCheck, pickExtra, pickLesson } from "@/lib/words-final/pick";
import { checkAfter, checkHref, checkKey, readResultId, resultId } from "@/lib/words-final/places";
import {
  afterMiss,
  examCards,
  lessonCards,
  stageExamCards,
  stopCards,
  type FinalCard,
} from "@/lib/words-final/queue";
import { partCheck, type PartCheck } from "@/lib/words-final/road";
import { lettersKept, nearMiss, sameWord, stairLevel, stairOf } from "@/lib/words-final/stairs";
import type { FinalDay } from "@/lib/words-final/types";

const DAY = "2026-12-28";
const back = (days: number) => addDaysISO(DAY, -days);

/** A bank row met `met` days ago and answered on each of `answers` (days ago, right or not). */
function row(word: string, met: number, answers: readonly [number, boolean][] = []): ReviewRow {
  let one: ReviewRow = {
    word,
    strength: 1,
    lastOutcome: "clean",
    lastReviewedOn: back(met),
    firstSeenOn: back(met),
    misses: 0,
    lessonId: null,
    fsrs: null,
  };
  one = { ...one, fsrs: followRow(one).state };
  for (const [ago, right] of answers) {
    one = {
      ...one,
      lastOutcome: right ? "clean" : "missed",
      lastReviewedOn: back(ago),
      misses: one.misses + (right ? 0 : 1),
    };
    one = { ...one, fsrs: followRow(one).state };
  }
  return one;
}
const core = SHORT_ROAD.words.map((word) => word.word.toLowerCase());
const old = (rows: ReviewRow[]) => oldWords(rows, DAY, SHORT_ROAD);

test("the staircase: three days, a week, two weeks, a month, two months, and it only grows", () => {
  assert.deepEqual(
    [0, 3, 6, 7, 13, 14, 30, 59, 60, 400].map(stairOf),
    [0, 0, 0, 1, 1, 2, 3, 3, 4, 4],
  );
  for (let days = 1; days < 400; days++) {
    assert.ok(stairLevel(days + 1) >= stairLevel(days), String(days));
    if (days >= 3) assert.equal(Math.floor(stairLevel(days)), stairOf(days), String(days));
  }
  assert.equal(stairLevel(0), 0);
});

test("very close: one letter changed, left out, added, or two neighbours swapped", () => {
  for (const written of ["persn", "persin", "personn", "pesron", "Persn "])
    assert.equal(nearMiss("person", written), true, written);
  for (const written of ["person", "prsn", "people", "", "sonper"])
    assert.equal(nearMiss("person", written), false, written);
  // A short word with another letter is another word.
  assert.equal(nearMiss("man", "men"), false);
  assert.deepEqual(lettersKept("person", "persn"), [true, true, true, true, false, true]);
  assert.equal(lettersKept("person", "personn").length, 6);
});

test("a stop ends every part from the second on, and an exam ends the stage", () => {
  const [one, two] = LONG_ROAD.stages;
  const keys = [one!, two!].flatMap((stage) =>
    stage.parts.map((part) => checkAfter(stage, part.n)).map((check) => check && checkKey(check)),
  );
  assert.deepEqual(keys, [
    null,
    "stop:1-2",
    "stop:1-3",
    "exam:1",
    "stop:2-1",
    "stop:2-2",
    "stop:2-3",
    "exam:2",
  ]);
  const stop = { kind: "stop", stage: 12, part: 3 } as const;
  assert.deepEqual(readResultId(resultId(stop, { right: 9, of: 10 })), {
    key: "stop:12-3",
    result: { right: 9, of: 10 },
  });
  assert.equal(readResultId("core-stop"), null);
  assert.equal(checkHref({ kind: "exam", stage: 2 }), "/learn/word-lists/stage-exam?stage=2");
});

test("a daily learner starts a lesson with the lesson of three days before", () => {
  const rows = core.slice(0, 15).map((word, at) => row(word, 3 - Math.floor(at / 5)));
  const pick = pickLesson(old(rows), DAY);
  assert.deepEqual(pick.words.map((one) => one.word).sort(), core.slice(0, 5).sort());
  assert.equal(pick.welcome, null);
  assert.equal(pick.more, false);
});

test("the second day brings two words back, the third day none, and a new learner has none", () => {
  const first = core.slice(0, 5).map((word) => row(word, 1));
  assert.equal(pickLesson(old(first), DAY).words.length, 2);
  // The same afternoon nothing comes back.
  assert.equal(pickLesson(old(core.slice(0, 5).map((word) => row(word, 0))), DAY).words.length, 0);
  const third = [
    ...core.slice(0, 2).map((word) => row(word, 2, [[1, true]])),
    ...core.slice(2, 5).map((word) => row(word, 2)),
    ...core.slice(5, 10).map((word) => row(word, 1)),
  ];
  assert.equal(pickLesson(old(third), DAY).words.length, 0);
  assert.deepEqual(pickLesson([], DAY), { words: [], welcome: null, more: false });
});

test("forgotten words come on top of the five, the newest first, three at most", () => {
  const forgotten = core.slice(0, 4).map((word, at) => row(word, 12, [[4 - at, false]]));
  const waiting = core.slice(5, 12).map((word) => row(word, 4));
  const pick = pickLesson(old([...forgotten, ...waiting]), DAY);
  const words = pick.words.map((one) => one.word);
  assert.equal(words.length, 8);
  assert.deepEqual(
    words.filter((word) => core.indexOf(word) < 4).sort(),
    [core[1], core[2], core[3]].sort(),
  );
  // The words this very lesson teaches are never asked in its review.
  const without = pickLesson(old([...forgotten, ...waiting]), DAY, new Set(core.slice(0, 12)));
  assert.equal(without.words.length, 0);
});

test("after days away: a welcome, and the surest words first", () => {
  const rows = core
    .slice(0, 40)
    .map((word, at) => row(word, 60 - at, at % 2 ? [[50 - at, true]] : []));
  const all = old(rows);
  const pick = pickLesson(all, DAY);
  assert.ok(pick.welcome && pick.welcome.of === 40);
  assert.ok(pick.welcome.known > 0 && pick.welcome.known <= 40);
  assert.equal(pick.words.length, 5);
  const chances = pick.words.map((one) => one.chance);
  assert.deepEqual(
    chances,
    [...chances].sort((a, b) => b - a),
  );
  const lost = all.filter((one) => one.due && !pick.words.includes(one));
  assert.ok(lost.every((one) => one.chance <= chances.at(-1)!));
  assert.equal(pick.more, true);
});

test("an easy word opens and an easy word closes", () => {
  const words = old([
    row(core[0]!, 30),
    row(core[1]!, 3),
    row(core[2]!, 12),
    row(core[3]!, 4),
    row(core[4]!, 20),
  ]);
  const order = easyEnds(words).map((one) => one.word);
  assert.deepEqual(order, [core[1], core[2], core[4], core[0], core[3]]);
});

test("a stop asks the words up to its place, the exam its stage's own", () => {
  // Fifty words learned over ten days, each lesson asked again three days later.
  const rows = core.slice(0, 50).map((word, at) => {
    const met = 9 - Math.floor(at / 5);
    return row(word, met, met > 3 ? [[met - 3, true]] : met === 3 ? [[0, true]] : []);
  });
  const stop = pickCheck(old(rows), DAY, { kind: "stop", stage: 1, part: 2 }, SHORT_ROAD);
  assert.equal(stop.length, 10);
  assert.ok(stop.every((one) => one.times > 0 && one.lastOn < DAY));
  const next = pickCheck(old(rows), DAY, { kind: "stop", stage: 1, part: 3 }, SHORT_ROAD);
  assert.ok(next.length > 10 && next.length <= 20);
  const first = pickCheck(old(rows), DAY, { kind: "stop", stage: 1, part: 1 }, SHORT_ROAD);
  assert.ok(first.every((one) => one.place! <= 25));

  // Everything learned today: the stop still opens.
  const today = old(core.slice(0, 50).map((word) => row(word, 0)));
  const hurried = pickCheck(today, DAY, { kind: "stop", stage: 1, part: 2 }, SHORT_ROAD);
  assert.equal(hurried.length, 10);

  const stages = old(core.slice(0, 200).map((word, at) => row(word, 45 - Math.floor(at / 5))));
  const one = pickCheck(stages, DAY, { kind: "exam", stage: 1 }, SHORT_ROAD);
  const two = pickCheck(stages, DAY, { kind: "exam", stage: 2 }, SHORT_ROAD);
  assert.equal(one.length, 20);
  assert.ok(two.length >= 30 && two.length <= 40);
  assert.ok(two.every((word) => word.place! > 100 && word.place! <= 200));
  assert.equal(pickExtra(stages, DAY).length, 10);
});

const steps = (queue: readonly FinalCard[]) =>
  queue.map((one) => `${one.step}${one.wordId && ` ${one.wordId}`}${one.again ? "!" : ""}`);

test("a lesson: old words, their result, new words each asked after another, one match, the exam", () => {
  const queue = lessonCards({
    old: ["x", "y"],
    fresh: ["a", "b", "c", "d", "e"],
    welcome: false,
    match: true,
  });
  assert.deepEqual(steps(queue), [
    "back x",
    "back y",
    "backEnd",
    "meet a",
    "meet d",
    "ask a",
    "meet c",
    "ask d",
    "meet e",
    "ask c",
    "meet b",
    "ask e",
    "ask b",
    "match",
    "cover",
    "type c",
    "type a",
    "type e",
    "type d",
    "type b",
    "end",
  ]);
  for (let count = 1; count <= 5; count++) {
    const fresh = ["a", "b", "c", "d", "e"].slice(0, count);
    const cards = lessonCards({ old: [], fresh, welcome: true, match: count > 1 });
    assert.equal(cards[0]!.step, "meet");
    for (const step of ["meet", "ask", "type"] as const)
      assert.deepEqual(
        cards
          .filter((one) => one.step === step)
          .map((one) => one.wordId)
          .sort(),
        fresh,
      );
  }
});

test("a forgotten word is typed again before the review ends, and before its last word", () => {
  const queue = lessonCards({
    old: ["x", "y", "z", "w"],
    fresh: ["a"],
    welcome: false,
    match: false,
  });
  assert.deepEqual(steps(afterMiss(queue, 0, "lesson")).slice(0, 6), [
    "back x",
    "back y",
    "back z",
    "back x!",
    "back w",
    "backEnd",
  ]);
  assert.deepEqual(steps(afterMiss(queue, 3, "lesson")).slice(3, 6), [
    "back w",
    "back w!",
    "backEnd",
  ]);
  const stop = stopCards(["x", "y"], { cover: true, gap: true });
  assert.deepEqual(steps(afterMiss(stop, 2, "lesson")), [
    "cover",
    "back x",
    "back y",
    "back y!",
    "end",
  ]);
});

test("the exam's misses: letters, then typed again after the others; a question returns before the exam", () => {
  let queue = examCards(["a", "b", "c", "d", "e"]);
  queue = afterMiss(queue, 1, "lesson");
  queue = afterMiss(queue, 3, "lesson");
  assert.deepEqual(steps(queue), [
    "cover",
    "type c",
    "type a",
    "type e",
    "type d",
    "type b",
    "letters c",
    "letters e",
    "type c!",
    "type e!",
    "end",
  ]);
  const lesson = lessonCards({ old: [], fresh: ["a", "b"], welcome: false, match: true });
  const asked = lesson.findIndex((one) => one.step === "ask" && one.wordId === "b");
  const again = steps(afterMiss(lesson, asked, "lesson"));
  assert.ok(again.indexOf("ask b!") > asked && again.indexOf("ask b!") < again.indexOf("cover"));

  const stage = stageExamCards(["a", "b", "c", "d"]);
  assert.deepEqual(
    stage.map((one) => Boolean(one.gap)),
    [false, false, false, true, true, false],
  );
  assert.deepEqual(steps(afterMiss(stage, 1, "stage")).slice(-2), ["type a!", "end"]);
});

test("what the answers prove: the longest time, what stayed, and a mistake that became memory", () => {
  const [one, two, three] = SHORT_ROAD.words;
  const spelled = (at: { word: string }) => at.word.toLowerCase();
  const say = (
    word: { id: string },
    ago: number,
    kind: string,
    ok: boolean,
    source = "review",
  ): AnswerRow => ({ wordId: word.id, kind, ok, source, on: back(ago) });
  const answers = [
    say(one!, 20, "type", true, "round"),
    say(two!, 20, "type", true, "round"),
    say(three!, 20, "type", true, "round"),
    say(one!, 17, "type", true),
    // A second answer of the same day is not another day remembered.
    say(one!, 17, "type", false),
    say(two!, 17, "type", false),
    say(three!, 17, "other", true),
    { wordId: "stop:1-2:9/10", kind: "check", ok: true, source: "station", on: back(11) },
    say(two!, 10, "type", true),
    say(three!, 10, "check", true),
    say(one!, 2, "type", true),
    say(two!, 0, "type", false),
  ];
  const rows = [one!, two!, three!].map((word) => ({ word: spelled(word), lessonId: null }));
  const facts = factsOf(answers, wordsById(rows));
  assert.deepEqual(facts.checks, { "stop:1-2": { right: 9, of: 10 } });
  assert.equal(facts.byWord.get(spelled(one!))!.best, 15);
  assert.equal(facts.byWord.get(spelled(one!))!.keptOn, back(17));
  // Forgotten today: its step stays, but the square says it comes back.
  assert.equal(facts.byWord.get(spelled(two!))!.best, 7);
  assert.equal(squareOf(facts.byWord.get(spelled(two!))), "soon");
  assert.equal(squareOf(facts.byWord.get(spelled(one!))), "in");
  assert.equal(squareOf(undefined), "new");
  assert.equal(keptCount(facts), 3);
  assert.equal(keptCount(facts, back(15)), 1);
  assert.deepEqual(onStairs(facts), [0, 2, 1, 0, 0]);
  assert.deepEqual(
    lastWon(facts, 2).map(({ from, gap, on }) => ({ from, gap, on })),
    [
      { from: spelled(two!) < spelled(three!) ? "miss" : "help", gap: 7, on: back(10) },
      { from: spelled(two!) < spelled(three!) ? "help" : "miss", gap: 7, on: back(10) },
    ],
  );
});

test("a topic's word is found by its topic's id, and an old answer counts from the day it was met", () => {
  const rows = [{ word: "ice cream", lessonId: "wordlist:food" }];
  const answers = [{ wordId: "food-ice-cream", kind: "type", ok: true, source: "review", on: DAY }];
  const seen = new Map([["ice cream", back(9)]]);
  assert.equal(factsOf(answers, wordsById(rows), seen).byWord.get("ice cream")!.best, 9);
  assert.equal(factsOf(answers, wordsById(rows)).byWord.get("ice cream")!.best, 0);
  // The same answer at the end of its own lesson, where it was just shown, proves nothing yet.
  const lesson = answers.map((one) => ({ ...one, source: "exam" }));
  assert.equal(factsOf(lesson, wordsById(rows), seen).byWord.get("ice cream")!.best, 0);
});

test("a word is the same word whatever its case, spaces and apostrophe", () => {
  assert.ok(sameWord("don't", " Don’t "));
  assert.ok(sameWord("I", "i"));
  assert.ok(!sameWord("house", "hose"));
});

test("a word missed in the exam is typed three times at most, and the exam then goes on", () => {
  let cards: FinalCard[] = examCards(["a", "b"]);
  const typed = (list: readonly FinalCard[]) =>
    list.filter((card) => card.step === "type" && card.wordId === "a").length;
  for (let at = 0; at < cards.length && at < 40; at += 1) {
    const card = cards[at]!;
    if (card.step === "type" && card.wordId === "a") cards = afterMiss(cards, at, "lesson");
  }
  assert.equal(typed(cards), 3);
  assert.equal(cards.at(-1)!.step, "end");
});

const stage1 = SHORT_ROAD.stages[0]!;
const placesOf = (part: number, fresh: number, state: "done" | "skip" = "done"): RoadPlace[] =>
  stage1.parts[part - 1]!.sets.map((set, at, all) => {
    const left = at >= all.length - fresh;
    return { set, state: left ? "open" : state, locked: false, fresh: left ? [...set.words] : [] };
  });
const finalDay = (more: Partial<FinalDay> = {}): FinalDay => ({
  learned: 50,
  kept: 32,
  checks: {},
  stages: { 1: 32 },
  asks: { "stop:1-2": 10 },
  ...more,
});

test("a stop waits for its lessons, opens, keeps its result, and is put off without closing", () => {
  const ask = (places: RoadPlace[], day: FinalDay | null, later: string[] = [], part = 2) =>
    partCheck({ stage: stage1, part, places, day, later: new Set(later) });
  assert.equal(ask(placesOf(1, 0), finalDay(), [], 1), null);
  assert.equal(ask(placesOf(2, 1), finalDay())!.state, "off");
  const open = ask(placesOf(2, 0), finalDay())!;
  assert.deepEqual([open.state, open.asks, open.later, open.after], ["ready", 10, false, 5]);
  assert.equal(ask(placesOf(2, 0), finalDay(), ["stop:1-2"])!.later, true);
  assert.equal(ask(placesOf(2, 0), finalDay(), ["stop:1-2"])!.state, "ready");
  const done = ask(placesOf(2, 0), finalDay({ checks: { "stop:1-2": { right: 9, of: 10 } } }))!;
  assert.deepEqual([done.state, done.result], ["done", { right: 9, of: 10 }]);
  // Until the day is read nothing is offered, and a part counted by a test has nothing to ask.
  assert.equal(ask(placesOf(2, 0), null)!.state, "off");
  assert.equal(ask(placesOf(2, 0, "skip"), finalDay({ asks: {} }))!.state, "skip");
  // Enough of the words before a jumped-over part were learned: its stop asks them. An exam of a few words is no exam.
  assert.equal(ask(placesOf(2, 0, "skip"), finalDay())!.state, "ready");
  assert.equal(ask(placesOf(2, 0, "skip"), finalDay({ asks: { "stop:1-2": 4 } }))!.state, "skip");
  const jumpedExam = (asks: number) =>
    ask(placesOf(4, 0, "skip"), finalDay({ asks: { "exam:1": asks } }), [], 4)!.state;
  assert.deepEqual([jumpedExam(8), jumpedExam(20)], ["skip", "ready"]);
  assert.equal(ask(placesOf(4, 0), finalDay({ asks: { "exam:1": 8 } }), [], 4)!.state, "ready");
  const exam = ask(
    placesOf(4, 0),
    finalDay({ checks: { "exam:1": { right: 17, of: 20 } } }),
    [],
    4,
  )!;
  assert.deepEqual([exam.check.kind, exam.kept, exam.of], ["exam", 32, 100]);
});

test("the day's plan: the stop comes after its lesson, or before the next one, unless it was put off", () => {
  const sets = stage1.parts.flatMap((part) => part.sets);
  const last = sets[9]!;
  const studied = new Set(sets.slice(0, 10).flatMap((set) => set.words.map((word) => word.id)));
  const plan = (learnedToday: boolean, check: Partial<PartCheck>) =>
    deskPlan({
      day: {
        todayISO: DAY,
        review: null,
        metToday: learnedToday ? last.words.map((word) => word.word.toLowerCase()) : [],
      },
      mine: sets[10]!,
      studied,
      stopAfter: () => null,
      checkAfter: (set) =>
        set === last
          ? {
              ...partCheck({
                stage: stage1,
                part: 2,
                places: placesOf(2, 0),
                day: finalDay(),
                later: new Set(),
              })!,
              ...check,
            }
          : null,
      locked: () => false,
      road: SHORT_ROAD,
    });
  const kinds = (one: ReturnType<typeof plan>) => one.steps.map((step) => step.kind);
  const today = plan(true, {});
  assert.deepEqual([kinds(today), today.at], [["words", "check"], 1]);
  const tomorrow = plan(false, {});
  assert.deepEqual([kinds(tomorrow), tomorrow.at], [["check", "words", "more"], 0]);
  assert.deepEqual(kinds(plan(true, { later: true })), ["words", "more"]);
  assert.deepEqual(kinds(plan(false, { later: true })), ["words", "more"]);
  const done = plan(true, { state: "done" });
  assert.deepEqual([kinds(done), done.at], [["words", "check", "more"], 2]);
  assert.deepEqual(kinds(plan(false, { state: "done" })), ["words", "more"]);
});
