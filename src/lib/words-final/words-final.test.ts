import assert from "node:assert/strict";
import { test } from "node:test";

import { deskPlan } from "@/lib/core-1000/desk-day";
import { LONG_ROAD, SHORT_ROAD } from "@/lib/core-1000/model";
import type { RoadPlace } from "@/lib/core-1000/one-road";
import { homeOf, placeOfHome } from "@/lib/core-1000/road-order";
import { followRow, type ReviewRow } from "@/lib/word-bank/fsrs";
import { addDaysISO } from "@/lib/word-mastery/schedule";
import { STOP_SENTENCES } from "@/data/word-lists/stop-sentences";
import {
  NO_FACTS,
  factsOf,
  keptCount,
  lastKept,
  lastWon,
  squareOf,
  wordsById,
  type AnswerRow,
  type Facts,
} from "@/lib/words-final/facts";
import { withLearned } from "@/lib/words-final/learned";
import {
  easyEnds,
  oldWords,
  pickCheck,
  pickExtra,
  pickLesson,
  warmUpLeft,
} from "@/lib/words-final/pick";
import { checkAfter, checkHref, checkKey, readResultId, resultId } from "@/lib/words-final/places";
import {
  afterMiss,
  examCards,
  lessonCards,
  stageExamCards,
  stopCards,
  typedAgain,
  type FinalCard,
} from "@/lib/words-final/queue";
import { partCheck, type PartCheck } from "@/lib/words-final/road";
import { lettersKept, nearMiss, sameWord, stays } from "@/lib/words-final/memory";
import { markedPieces, stopSentence } from "@/lib/words-final/sentence";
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
    // Every core word belongs to a part of the road, and was learned there.
    lessonId: "wordlist:core",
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
const core = LONG_ROAD.words.map((word) => word.word.toLowerCase());
/** The bank, with a word typed alone (`kept`) or missed (`forgotten`) in an earlier review. */
const old = (rows: ReviewRow[], { kept = [], forgotten = [] }: Record<string, string[]> = {}) => {
  const byWord = new Map(
    [...kept, ...forgotten].map((word) => {
      const one = rows.find((each) => each.word === word)!;
      const fact = {
        keptOn: kept.includes(word) ? one.lastReviewedOn : null,
        lastOn: one.lastReviewedOn,
        lastHow: forgotten.includes(word) ? ("miss" as const) : ("alone" as const),
        forgotten: forgotten.includes(word),
        missedFirst: false,
        won: null,
      };
      return [word, fact] as const;
    }),
  );
  return oldWords(rows, DAY, LONG_ROAD, { ...NO_FACTS, byWord });
};
const lesson = (stage = 1, left = 3) => ({ todayISO: DAY, stage, left });
const names = (words: readonly { word: string }[]) => words.map((one) => one.word);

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
  // Kept by its home (road-order.ts): a result written before the road was put in order stays with its words.
  const moved = { kind: "stop", stage: 17, part: 1 } as const;
  assert.equal(resultId(moved, { right: 4, of: 10 }), "stop:23-1:4/10");
  assert.equal(readResultId("stop:17-1:2/10")!.key, "stop:24-1");
  assert.equal(readResultId("exam:17:15/20")!.key, "exam:24");
  for (const stage of LONG_ROAD.stages)
    for (const { n } of stage.parts) {
      const check = checkAfter(stage, n);
      if (check)
        assert.equal(readResultId(resultId(check, { right: 1, of: 2 }))!.key, checkKey(check));
    }
  assert.equal(checkHref({ kind: "exam", stage: 2 }), "/learn/word-lists/stage-exam?stage=2");
});

test("the day's first lesson warms up with three words of three days before, the later ones with none", () => {
  const rows = core.slice(0, 15).map((word, at) => row(word, 3 - Math.floor(at / 5)));
  const all = old(rows);
  const pick = pickLesson(all, lesson());
  assert.equal(pick.words.length, 3);
  assert.ok(pick.words.every((one) => core.indexOf(one.word) < 5));
  assert.equal(pick.welcome, null);
  assert.equal(warmUpLeft(all, NO_FACTS, DAY), 3);

  // Two of them were asked, and the learner left: one is still to come.
  const asked: Facts = { ...NO_FACTS, asked: { on: DAY, count: 2 } };
  assert.equal(warmUpLeft(all, asked, DAY), 1);
  assert.equal(warmUpLeft(all, { ...NO_FACTS, asked: { on: back(1), count: 3 } }, DAY), 3);
  // A lesson was learned today, or only written again.
  assert.equal(warmUpLeft(old([...rows, row(core[15]!, 0)]), NO_FACTS, DAY), 0);
  assert.equal(warmUpLeft(all, { ...NO_FACTS, lessonOn: DAY }, DAY), 0);
  assert.deepEqual(pickLesson(all, lesson(1, 0)), { words: [], welcome: null });
});

test("the second day brings three of the first lesson's words, and a new learner has none", () => {
  const first = old(core.slice(0, 5).map((word) => row(word, 1)));
  assert.equal(pickLesson(first, lesson()).words.length, 3);
  assert.deepEqual(pickLesson([], lesson()), { words: [], welcome: null });
});

test("one forgotten word at most in a warm-up, and a word that stayed leaves it", () => {
  const rows = [
    ...core.slice(0, 4).map((word) => row(word, 12, [[2, false]])),
    ...core.slice(5, 12).map((word) => row(word, 4)),
    ...core.slice(12, 15).map((word) => row(word, 40, [[20, true]])),
  ];
  const all = old(rows, { forgotten: core.slice(0, 4), kept: core.slice(12, 15) });
  const words = names(pickLesson(all, lesson()).words);
  assert.equal(words.length, 3);
  assert.equal(words.filter((word) => core.indexOf(word) < 4).length, 1);
  assert.ok(words.every((word) => core.indexOf(word) < 12));
  // The words this very lesson teaches are never asked in its warm-up.
  const fresh = new Set(core.slice(0, 15));
  assert.equal(pickLesson(all, { ...lesson(), fresh }).words.length, 0);
});

test("only words the road taught, of the lesson's stage and the one before", () => {
  const rows = [0, 100, 200, 300].map((at) => row(core[at]!, 9));
  assert.deepEqual(
    names(pickLesson(old(rows), lesson(3)).words).sort(),
    [core[100], core[200]].sort(),
  );
  assert.equal(pickLesson(old(rows), lesson(9)).words.length, 0);
  // Met in a story: it comes back only among the ten more, until the road teaches it.
  const story = [{ ...row(core[0]!, 9), lessonId: "story-7" }];
  assert.equal(pickLesson(old(story), lesson()).words.length, 0);
  assert.equal(pickExtra(old(story), DAY).length, 1);
  const taught: Facts = { ...NO_FACTS, taught: new Set([core[0]!]) };
  const later = oldWords(story, DAY, LONG_ROAD, taught);
  assert.equal(pickLesson(later, lesson()).words.length, 1);
});

test("after days away: a welcome, and the three surest words", () => {
  const rows = core
    .slice(0, 40)
    .map((word, at) => row(word, 60 - at, at % 2 ? [[50 - at, true]] : []));
  const all = old(rows);
  const pick = pickLesson(all, lesson());
  assert.ok(pick.welcome && pick.welcome.of === 40);
  assert.ok(pick.welcome.known > 0 && pick.welcome.known <= 40);
  assert.equal(pick.words.length, 3);
  const least = Math.min(...pick.words.map((one) => one.chance));
  assert.ok(all.every((one) => pick.words.includes(one) || one.chance <= least));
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

test("a stop always asks ten words up to its place, the exam always twenty of its stage", () => {
  const learned = (count: number) =>
    core.slice(0, count).map((word, at) => row(word, Math.floor((count - 1 - at) / 5)));
  const place = (word: string) => core.indexOf(word) + 1;
  const second = names(pickCheck(old(learned(50)), DAY, { kind: "stop", stage: 1, part: 2 }));
  assert.equal(second.length, 10);
  assert.ok(second.every((word) => place(word) <= 50));
  // Of the lessons waiting the longest, the first ones.
  assert.ok(second.every((word) => place(word) <= 10));
  const third = pickCheck(old(learned(75)), DAY, { kind: "stop", stage: 1, part: 3 });
  assert.equal(third.length, 10);
  // A stop left behind asks nothing of the lessons after it.
  const behind = names(pickCheck(old(learned(90)), DAY, { kind: "stop", stage: 1, part: 2 }));
  assert.ok(behind.every((word) => place(word) <= 50));

  // Everything learned today: the stop still opens, and asks its ten.
  const today = old(core.slice(0, 50).map((word) => row(word, 0)));
  assert.equal(pickCheck(today, DAY, { kind: "stop", stage: 1, part: 2 }).length, 10);

  const stages = old(learned(200));
  const one = names(pickCheck(stages, DAY, { kind: "exam", stage: 1 }));
  const two = names(pickCheck(stages, DAY, { kind: "exam", stage: 2 }));
  assert.deepEqual([one.length, two.length], [20, 20]);
  assert.ok(one.every((word) => place(word) <= 100));
  assert.ok(two.every((word) => place(word) > 100));
  assert.equal(pickExtra(stages, DAY).length, 10);
});

const steps = (queue: readonly FinalCard[]) =>
  queue.map((one) => `${one.step}${one.wordId && ` ${one.wordId}`}${one.again ? "!" : ""}`);

test("a lesson: old words, new words each asked after another, one match, the exam", () => {
  const queue = lessonCards({
    old: ["x", "y"],
    fresh: ["a", "b", "c", "d", "e"],
    welcome: false,
    match: true,
  });
  assert.deepEqual(steps(queue), [
    "back x",
    "back y",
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

test("a forgotten word is typed again at the end of its lesson, or of its stop, once", () => {
  let queue = lessonCards({ old: ["x", "y"], fresh: ["a", "b"], welcome: false, match: false });
  queue = afterMiss(queue, 0, "lesson");
  queue = afterMiss(queue, 1, "lesson");
  assert.deepEqual(steps(queue).slice(0, 3), ["back x", "back y", "meet a"]);
  assert.deepEqual(steps(queue).slice(-3), ["back x!", "back y!", "end"]);
  // What the exam puts right comes before them.
  const typed = queue.findIndex((card) => card.step === "type");
  const word = queue[typed]!.wordId;
  const longer = afterMiss(queue, typed, "lesson");
  assert.deepEqual(steps(longer).slice(-5), [
    `letters ${word}`,
    `type ${word}!`,
    "back x!",
    "back y!",
    "end",
  ]);
  assert.deepEqual(afterMiss(longer, longer.length - 2, "lesson"), longer);

  const stop = stopCards(["x", "y"], { cover: true, gap: true, sentence: true });
  assert.deepEqual(steps(afterMiss(stop, 1, "lesson")), [
    "cover",
    "back x",
    "back y",
    "back x!",
    "end",
    "sentence",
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

test("what the answers prove: what stayed, and a mistake that became memory", () => {
  const [one, two, three, four] = SHORT_ROAD.words;
  const spelled = (at: { word: string }) => at.word.toLowerCase();
  const say = (
    word: { id: string },
    ago: number,
    kind: string,
    ok: boolean,
    source = "review",
  ): AnswerRow => ({ wordId: word.id, kind, ok, source, on: back(ago) });
  const answers = [
    say(one!, 20, "type", true, "exam"),
    say(two!, 20, "type", false, "exam"),
    // Typed again the same day: it was still missed on the day it was learned.
    say(two!, 20, "type", true, "round"),
    say(three!, 20, "type", true, "exam"),
    say(one!, 17, "type", true),
    // A second answer of the same day changes nothing.
    say(one!, 17, "type", false),
    say(two!, 18, "type", true),
    say(three!, 17, "other", true),
    { wordId: "stop:1-2:9/10", kind: "check", ok: true, source: "station", on: back(11) },
    say(two!, 10, "type", true),
    say(three!, 10, "check", true),
    say(four!, 2, "type", true, "exam"),
    say(four!, 0, "type", true),
    say(two!, 0, "type", false),
  ];
  const rows = [one!, two!, three!, four!].map((word) => ({ word: spelled(word), lessonId: null }));
  const facts = factsOf(answers, wordsById(rows));
  const of = (word: { word: string }) => facts.byWord.get(spelled(word))!;
  assert.deepEqual(facts.checks, { "stop:1-2": { right: 9, of: 10 } });
  assert.equal(of(one!).keptOn, back(17));
  // Two days after it was learned is too soon; ten is not. Help proves nothing.
  assert.equal(of(two!).keptOn, back(10));
  assert.equal(of(three!).keptOn, back(10));
  assert.equal(of(four!).keptOn, null);
  assert.deepEqual([of(one!).missedFirst, of(two!).missedFirst], [false, true]);
  // Forgotten today: it still counts, and its square says it comes back.
  assert.equal(of(two!).forgotten, true);
  assert.deepEqual(
    [two!, one!].map((word) => squareOf(of(word))),
    ["soon", "in"],
  );
  assert.equal(squareOf(undefined), "new");
  assert.equal(keptCount(facts), 3);
  assert.equal(keptCount(facts, back(15)), 1);
  assert.equal(lastKept(facts, 3)[2], spelled(one!));
  assert.deepEqual(
    lastWon(facts, 4)
      .map(({ word, from, first, gap, on }) => ({ word, from, first, gap, on }))
      .sort((a, b) => a.gap - b.gap),
    [
      { word: spelled(three!), from: "help", first: false, gap: 7, on: back(10) },
      { word: spelled(two!), from: "miss", first: true, gap: 10, on: back(10) },
    ],
  );
  assert.deepEqual([facts.lessonOn, facts.asked], [back(2), { on: DAY, count: 2 }]);
  assert.deepEqual([...facts.taught].sort(), [one!, two!, three!, four!].map(spelled).sort());
});

test("a topic's word is found by its topic's id, and its days count from the one it was met", () => {
  const rows = [{ word: "ice cream", lessonId: "wordlist:food" }];
  const answers = [{ wordId: "food-ice-cream", kind: "type", ok: true, source: "review", on: DAY }];
  const seen = new Map([["ice cream", back(9)]]);
  assert.equal(factsOf(answers, wordsById(rows), seen).byWord.get("ice cream")!.keptOn, DAY);
  assert.equal(factsOf(answers, wordsById(rows)).byWord.get("ice cream")!.keptOn, null);
  // The same answer at the end of its own lesson, where it was just shown, proves nothing yet.
  const own = answers.map((one) => ({ ...one, source: "exam" }));
  assert.equal(factsOf(own, wordsById(rows), seen).byWord.get("ice cream")!.keptOn, null);
});

/** Little words of grammar, and forms of be, do and have, that a sentence may use without a mark. */
const GRAMMAR = new Set(
  (
    "a an the and but or so not no never and i you he she it we they me him her us them my your his its our " +
    "their this that these those who what which how when if as than to of in on at by for from with without " +
    "into off behind before after about only one every each will can cannot must may be is are was were has " +
    "have had do did does more better same whole very let nobody many"
  ).split(" "),
);
/** Forms the sentences use of older words: base words are taught, the ending is not. */
const FORMS: Record<string, string> = {
  dies: "die",
  worked: "work",
  took: "take",
  got: "get",
  made: "make",
  bags: "bag",
  people: "person",
  answered: "answer",
  sang: "sing",
  praised: "praise",
  attacks: "attack",
  listened: "listen",
  asked: "ask",
  paid: "pay",
  faces: "face",
  gave: "give",
  felt: "feel",
  disappeared: "disappear",
  received: "receive",
  uses: "use",
  treated: "treat",
  wore: "wear",
  shoes: "shoe",
  tells: "tell",
  says: "say",
  tried: "try",
  showed: "show",
  ended: "end",
  found: "find",
  measures: "measure",
  links: "link",
  surprising: "surprising",
  shared: "share",
  described: "describe",
  proved: "prove",
  poets: "poet",
  study: "study",
  won: "win",
  wants: "want",
  wrote: "write",
  met: "meet",
  signed: "sign",
  changed: "change",
  mistakes: "mistake",
  needs: "need",
};

test("every stop has its sentence, made of words the road taught by then, in all languages", () => {
  const order = new Map(LONG_ROAD.words.map((word, at) => [word.word.toLowerCase(), at]));
  const stops = LONG_ROAD.stages.flatMap((stage) =>
    stage.parts.flatMap((part) => {
      const check = checkAfter(stage, part.n);
      return check?.kind === "stop" ? [check] : [];
    }),
  );
  const homes = stops.map((check) => {
    const home = homeOf(check);
    return `${home.stage}-${home.part}`;
  });
  assert.deepEqual(Object.keys(STOP_SENTENCES).sort(), [...homes].sort());
  const wrong: string[] = [];
  for (const [index, check] of stops.entries()) {
    const key = homes[index]!;
    const [en, ...meanings] = STOP_SENTENCES[key]!;
    const until = (check.stage - 1) * 100 + check.part * 25;
    let marked = 0;
    for (const { text, base } of markedPieces(en)) {
      if (base) {
        const at = order.get(base);
        marked++;
        if (at === undefined) wrong.push(`${key}: ${base} is not on the road`);
        else if (at >= until) wrong.push(`${key}: ${base} is taught later`);
        else if (at < (check.stage - 2) * 100) wrong.push(`${key}: ${base} is two stages older`);
        continue;
      }
      for (const word of text.toLowerCase().match(/[a-z']+/g) ?? []) {
        if (GRAMMAR.has(word)) continue;
        const at = order.get(word) ?? order.get(FORMS[word] ?? "");
        if (at === undefined) wrong.push(`${key}: "${word}" is not on the road`);
        else if (at >= until) wrong.push(`${key}: "${word}" is taught later`);
        else if (at >= (check.stage - 2) * 100) wrong.push(`${key}: "${word}" could be marked`);
      }
    }
    if (marked < 3) wrong.push(`${key}: only ${marked} words`);
    if (meanings.length !== 3 || meanings.some((one) => !one.trim()))
      wrong.push(`${key}: meanings`);
  }
  assert.deepEqual(wrong, []);
});

test("every sentence is drawn word by word, with its marks beside the word they belong to", () => {
  const everything = old(core.map((word) => row(word, 4)));
  for (const [key, [text]] of Object.entries(STOP_SENTENCES)) {
    const [stage, part] = key.split("-").map(Number) as [number, number];
    const place = placeOfHome({ stage, part });
    const whole = stopSentence({ kind: "stop", ...place }, everything, "ar")!;
    assert.equal(
      whole.pieces.map((one) => one.before + one.text + one.after).join(" "),
      markedPieces(text)
        .map((piece) => piece.text)
        .join(""),
    );
    assert.ok(whole.pieces.every((one) => /[\p{L}\p{N}]/u.test(one.text)));
  }
});

test("the sentence marks only what this learner learned on the road, or there is none", () => {
  const check = { kind: "stop", stage: 1, part: 2 } as const;
  const learned = old(core.slice(0, 50).map((word) => row(word, 4)));
  const whole = stopSentence(check, learned, "ar")!;
  assert.equal(
    whole.pieces.map((one) => one.before + one.text + one.after).join(" "),
    "The woman wants to take the child home.",
  );
  assert.deepEqual(
    whole.pieces.flatMap(({ lesson: at }) => (at ? [at.word] : [])),
    ["woman", "want", "take", "child", "home"],
  );
  assert.ok(
    whole.pieces.every(({ lesson: at }) => !at || (at.stage === 1 && at.n >= 1 && at.n <= 10)),
  );
  assert.equal(stopSentence(check, learned, null), null);
  assert.equal(stopSentence(check, learned.slice(0, 1), "ar"), null);
  assert.equal(stopSentence({ kind: "exam", stage: 1 }, learned, "ar"), null);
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
  warm: {},
  ten: false,
  ...more,
});

test("a stop waits for its lessons, opens, keeps its result, and is put off without closing", () => {
  const ask = (places: RoadPlace[], day: FinalDay | null, later: string[] = [], part = 2) =>
    partCheck({ stage: stage1, part, places, day, later: new Set(later) });
  assert.equal(ask(placesOf(1, 0), finalDay(), [], 1), null);
  assert.equal(ask(placesOf(2, 1), finalDay())!.state, "off");
  const open = ask(placesOf(2, 0), finalDay())!;
  assert.deepEqual([open.state, open.asks, open.later, open.after], ["ready", 10, false, 10]);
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

test("a word stays when it is typed alone three days or more after it was learned", () => {
  assert.deepEqual(
    [stays("alone", 3), stays("slip", 9), stays("alone", 2), stays("help", 9), stays("miss", 9)],
    [true, true, false, false, false],
  );
});

test("an exam says a word comes again only while it does", () => {
  const cards = [
    { step: "type", wordId: "a" },
    { step: "end", wordId: "" },
  ] as const;
  const once = afterMiss(cards, 0, "stage");
  assert.ok(typedAgain(cards, cards[0]));
  assert.ok(typedAgain(once, once[1]!));
  const twice = afterMiss(once, 1, "stage");
  assert.equal(twice.filter((card) => card.step === "type").length, 3);
  assert.equal(typedAgain(twice, twice[2]!), false);
  assert.deepEqual(afterMiss(twice, 2, "stage"), twice);
});

test("words finished before the bank was open come back too, from the day they were learned", () => {
  const [one, two, three] = SHORT_ROAD.words;
  const twin = SHORT_ROAD.words.find((word) => word.twins.some((id) => id.startsWith("food-")))!;
  const twinId = twin.twins.find((id) => id.startsWith("food-"))!;
  const spelled = (at: { word: string }) => at.word.toLowerCase();
  const bank: ReviewRow[] = [
    // Asked again today for the first time: the bank met it today, the learner did long ago.
    { ...row(spelled(two!), 0), lessonId: "wordlist:core-01-1" },
    // A story brought it first, then the road taught it.
    { ...row(spelled(three!), 30), lessonId: "story-7" },
  ];
  const rows = withLearned(bank, [
    { wordId: one!.id, on: back(12) },
    { wordId: two!.id, on: back(20) },
    { wordId: three!.id, on: back(9) },
    { wordId: twinId, on: back(40) },
    { wordId: "food-zucchini-bread", on: back(3) },
    { wordId: "de-essen-brot", on: back(3) },
    { wordId: "nothing-known", on: back(3) },
  ]);
  const of = (word: string) => rows.find((each) => each.word === word)!;
  assert.deepEqual(
    rows.map((each) => each.word).sort(),
    [spelled(one!), spelled(two!), spelled(three!), spelled(twin), "zucchini bread"].sort(),
  );
  assert.equal(of(spelled(one!)).firstSeenOn, back(12));
  assert.ok(of(spelled(one!)).fsrs);
  assert.equal(of(spelled(two!)).firstSeenOn, back(20));
  assert.equal(of(spelled(two!)).lastReviewedOn, DAY);
  assert.equal(of(spelled(three!)).firstSeenOn, back(30));
  assert.match(of(spelled(three!)).lessonId!, /^wordlist:core-/);
  assert.equal(of(spelled(twin)).lessonId, "wordlist:food");
  assert.equal(of("zucchini bread").lessonId, "wordlist:food");
  assert.deepEqual(withLearned(bank, []), bank);

  // The first answers of a warm-up put words in the bank on that day: the rest of it is still asked.
  const words = oldWords(rows, DAY, LONG_ROAD);
  assert.equal(warmUpLeft(words, { ...NO_FACTS, asked: { on: DAY, count: 1 } }, DAY), 2);
  // Learned on the road and in a topic: one row, the road's, from the earlier day.
  const both = withLearned(
    [],
    [
      { wordId: twinId, on: back(40) },
      { wordId: twin.id, on: back(5) },
    ],
  );
  assert.equal(both.length, 1);
  assert.equal(both[0]!.firstSeenOn, back(40));
  assert.match(both[0]!.lessonId!, /^wordlist:core-/);
});

test("a learner of before the bank gets the same first warm-up as one who had it", () => {
  const learned = LONG_ROAD.words
    .slice(0, 40)
    .map((word, at) => ({ wordId: word.id, on: back(8 - Math.floor(at / 5)) }));
  const words = oldWords(withLearned([], learned), DAY, LONG_ROAD);
  assert.equal(warmUpLeft(words, NO_FACTS, DAY), 3);
  const pick = pickLesson(words, lesson());
  assert.equal(pick.words.length, 3);
  assert.ok(pick.words.every((one) => one.age === 8));
  assert.equal(pickCheck(words, DAY, { kind: "stop", stage: 1, part: 2 }).length, 10);
});
