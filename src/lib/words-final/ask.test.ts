import assert from "node:assert/strict";
import { test } from "node:test";

import { LONG_ROAD } from "@/lib/core-1000/model";
import type { OldWord } from "@/lib/words-final/pick";
import {
  askEach,
  easiest,
  fillLetters,
  firstStep,
  hardLetters,
  stepAfter,
  stepNow,
  type Ask,
  type Step,
} from "@/lib/words-final/ask";
import { factsOf, kindOf, squareOf, type AnswerRow } from "@/lib/words-final/facts";
import { afterMiss, comesBack, stopCards, type FinalCard } from "@/lib/words-final/queue";
import { choicesFor, sameSense } from "@/lib/words-final/same-sense";

const MOCK =
  "quote specify anticipate reckon correspond declare perceive regard resolve dispute exception assumption".split(
    " ",
  );
const ask = (words: readonly string[], step: (word: string) => Step = firstStep) =>
  askEach(words.map((word) => ({ word, step: step(word) })));

test("the approved stop: six words typed whole, three completed, three chosen", () => {
  const asks = ask(MOCK);
  const of = (kind: Ask) => MOCK.filter((_word, at) => asks[at] === kind);
  assert.deepEqual(of("choose"), ["anticipate", "correspond", "assumption"]);
  assert.deepEqual(of("complete"), ["specify", "perceive", "exception"]);
  assert.deepEqual(of("write"), ["quote", "reckon", "declare", "regard", "resolve", "dispute"]);
});

test("at least half of a stop is typed whole, whatever its words, and short words are never chosen", () => {
  const road = LONG_ROAD.words.map((word) => word.word.toLowerCase());
  for (let at = 0; at + 12 <= road.length; at += 12) {
    const words = road.slice(at, at + 12);
    // Also when every one of them was forgotten last time.
    for (const step of [firstStep, (word: string) => stepAfter(word, 0, "miss", false)]) {
      const asks = ask(words, step);
      assert.ok(asks.filter((one) => one === "write").length >= 6, words.join(" "));
      assert.ok(asks.filter((one) => one === "choose").length <= 3);
      words.forEach((word, i) => {
        if (asks[i] === "choose") assert.ok(word.length > 6, word);
      });
    }
  }
  assert.deepEqual(ask(["go"]), ["write"]);
  assert.deepEqual(ask([]), []);
});

test("a word that was forgotten keeps its easier question before one that is only long", () => {
  const words = [
    "resolve",
    "dispute",
    "declare",
    "quote",
    "regard",
    "perceive",
    "specify",
    "reckon",
  ];
  const asks = ask(words, (word) => (word === "reckon" ? 1 : firstStep(word)));
  assert.equal(asks[words.indexOf("reckon")], "complete");
  assert.equal(asks.filter((one) => one === "complete").length, 2);
});

test("a word climbs as it is written, and steps down when it is forgotten or left for long", () => {
  assert.deepEqual(["quote", "specify", "anticipate"].map(firstStep), [2, 1, 0]);
  assert.equal(stepAfter("anticipate", 0, "part", false), 1);
  assert.equal(stepAfter("anticipate", 1, "part", false), 2);
  assert.equal(stepAfter("anticipate", 2, "help", true), 2);
  assert.equal(stepAfter("anticipate", 2, "miss", true), 1);
  assert.equal(stepAfter("anticipate", 1, "miss", false), 0);
  assert.equal(stepAfter("anticipate", 0, "alone", true), 2);
  assert.equal(stepAfter("quote", 1, "miss", false), 1);
  assert.equal(stepNow("anticipate", 2, 14), 2);
  assert.equal(stepNow("anticipate", 2, 15), 1);
  assert.equal(stepNow("quote", 1, 60), 1);
  assert.equal(easiest("quote"), "complete");
  assert.equal(easiest("anticipate"), "choose");
});

test("every word of the road has hard letters, never its first, and they fill it again", () => {
  for (const { word } of LONG_ROAD.words) {
    const places = hardLetters(word);
    const count = word.replace(/[^a-z]/gi, "").length;
    // «I» and «a» have nothing after their first letter: they are typed whole.
    if (count < 2) continue;
    assert.ok(places.length >= 1 && places.length <= 3, word);
    assert.ok(places.length < count, word);
    assert.ok(!places.includes(0), word);
    assert.ok(
      places.every((at) => /[a-z]/i.test(word[at]!)),
      word,
    );
    const letters = places.map((at) => word[at]).join("");
    assert.equal(fillLetters(word, places, letters), word);
  }
  const missing = (word: string) =>
    hardLetters(word)
      .map((at) => word[at])
      .join("");
  assert.deepEqual(["specify", "perceive", "friend", "knowledge", "suggestion"].map(missing), [
    "ci",
    "cei",
    "ie",
    "owe",
    "ggt",
  ]);
});

const words = (asks: Record<string, Ask>) =>
  Object.entries(asks).map(([id, one]) => ({
    id,
    ask: one,
    least: one === "choose" ? ("choose" as const) : ("complete" as const),
  }));
const drawn = (cards: readonly FinalCard[]) =>
  cards.map((card) =>
    card.step === "back" ? `${card.wordId} ${card.ask}${card.again ? "!" : ""}` : card.step,
  );
const TWELVE = words({
  a: "write", b: "choose", c: "write", d: "complete", e: "choose", f: "write",
  g: "write", h: "complete", i: "write", j: "choose", k: "write", l: "complete",
}); // prettier-ignore

test("a stop opens with a word typed whole, mixes its questions, and completes at the end what was chosen", () => {
  const cards = stopCards(TWELVE, { cover: true });
  assert.equal(cards.length, 1 + 15 + 1);
  assert.equal(cards[0]!.step, "cover");
  assert.equal(cards.at(-1)!.step, "end");
  const asked = cards.slice(1, -1);
  assert.equal(asked[0]!.ask, "write");
  assert.equal(asked.filter((card) => card.ask !== "choose").length, 12);
  for (const id of ["b", "e", "j"]) {
    const first = asked.findIndex((card) => card.wordId === id && card.ask === "choose");
    const later = asked.findIndex((card) => card.wordId === id && card.ask === "complete");
    assert.ok(later - first >= 4, `${id}: ${drawn(asked).join(", ")}`);
  }
  // Never two choices one after the other.
  asked.forEach((card, at) =>
    assert.ok(!(card.ask === "choose" && asked[at + 1]?.ask === "choose"), drawn(asked).join(", ")),
  );
  assert.deepEqual(drawn(stopCards(words({ x: "write" }), { cover: false })), ["x write", "end"]);
  assert.deepEqual(drawn(stopCards(words({ x: "complete" }), { cover: false })), [
    "x complete",
    "end",
  ]);
});

test("a word missed in a stop comes back three screens later, easier each time, and never without end", () => {
  const cards = stopCards(words({ a: "write", b: "write", c: "write", d: "write", e: "write" }), {
    cover: true,
  });
  const once = afterMiss(cards, 1, "stage");
  assert.deepEqual(drawn(once), [
    "cover",
    "a write",
    "b write",
    "c write",
    "a complete!",
    "d write",
    "e write",
    "end",
  ]);
  // A short word is completed once more at most, never chosen.
  assert.equal(comesBack(once[4]!), false);
  assert.deepEqual(afterMiss(once, 4, "stage"), once);
  // The last word comes back before the end too.
  assert.deepEqual(drawn(afterMiss(cards, 5, "stage")).slice(-3), [
    "e write",
    "e complete!",
    "end",
  ]);

  const long = stopCards([{ id: "x", ask: "write", least: "choose" }], { cover: false });
  const second = afterMiss(long, 0, "stage");
  const third = afterMiss(second, 1, "stage");
  assert.deepEqual(drawn(third), ["x write", "x complete!", "x choose!", "end"]);
  assert.equal(comesBack(third[2]!), false);
});

const answer = (on: string, kind: string, ok: boolean, source = "review"): AnswerRow => ({
  wordId: "id",
  on,
  kind,
  ok,
  source,
});

test("a completed word is no mistake and no proof; it is typed whole the next time", () => {
  const met = answer("2026-12-01", "type", true, "exam");
  const known = (...rows: AnswerRow[]) =>
    factsOf([met, ...rows], new Map([["id", "anticipate"]])).byWord.get("anticipate")!;
  // Its lesson says nothing of its spelling: it starts where a long word does.
  assert.equal(known().step, 0);
  const completed = known(answer("2026-12-06", "letters", true));
  assert.equal(completed.lastHow, "part");
  assert.equal(completed.keptOn, null);
  assert.equal(completed.won, null);
  assert.equal(completed.step, 1);
  assert.equal(squareOf(completed), "soon");
  const written = known(answer("2026-12-06", "letters", true), answer("2026-12-10", "type", true));
  assert.equal(written.keptOn, "2026-12-10");
  assert.equal(written.won, null);
  assert.equal(written.step, 2);
  assert.equal(known(answer("2026-12-06", "letters", false)).lastHow, "miss");
  assert.equal(kindOf("miss", "complete"), "letters");
  assert.equal(kindOf("part"), "letters");
  assert.equal(kindOf("miss"), "type");
});

test("a word close in meaning is no mistake, and never stands among the choices", () => {
  const close = (word: string, stage: number | null = 17) => sameSense(word, stage);
  for (const [word, other] of [
    ["reckon", "think"],
    ["resolve", "solve"],
    ["dispute", "argument"],
    ["regard", "consider"],
  ] as const) {
    assert.ok(close(word).includes(other), `${word}: ${other}`);
    assert.ok(!close(word).includes(word));
  }
  assert.deepEqual(close("umbrella", null), []);
});

test("every long word of the road has four choices of its own lessons, none of the same sense", () => {
  const none = new Set<string>();
  const short: string[] = [];
  for (const stage of LONG_ROAD.stages)
    for (const part of stage.parts)
      for (const set of part.sets)
        for (const one of set.words) {
          const word = one.word.toLowerCase();
          if (easiest(word) !== "choose") continue;
          const choices = choicesFor(
            { word, road: { stage: stage.n, part: part.n } } as unknown as OldWord,
            none,
          );
          if (!choices) {
            short.push(word);
            continue;
          }
          assert.equal(new Set(choices).size, 4, word);
          assert.ok(choices.includes(one.word), word);
          const close = sameSense(word, stage.n);
          assert.ok(!choices.some((choice) => close.includes(choice)), word);
        }
  assert.deepEqual(short, []);
});
