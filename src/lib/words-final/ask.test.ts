import assert from "node:assert/strict";
import { test } from "node:test";

import { LONG_ROAD } from "@/lib/core-1000/model";
import type { OldWord } from "@/lib/words-final/pick";
import {
  askEach,
  easiest,
  fillLetters,
  fillPlaces,
  firstStep,
  hardLetters,
  leadOf,
  shownWithLead,
  stepAfter,
  stepNow,
  withoutLead,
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

test("a stop of twelve: eight words typed whole, two completed, two chosen", () => {
  const asks = ask(MOCK);
  const of = (kind: Ask) => MOCK.filter((_word, at) => asks[at] === kind);
  assert.deepEqual(of("choose"), ["anticipate", "assumption"]);
  assert.deepEqual(of("complete"), ["correspond", "exception"]);
  assert.equal(of("write").length, 8);
});

test("two thirds of a stop are typed whole, whatever its words, and short words are never chosen", () => {
  const road = LONG_ROAD.words.map((word) => word.word.toLowerCase());
  for (let at = 0; at + 12 <= road.length; at += 12) {
    const words = road.slice(at, at + 12);
    // Also when every one of them was forgotten last time.
    for (const step of [firstStep, (word: string) => stepAfter(word, 0, "miss", false)]) {
      const asks = ask(words, step);
      assert.ok(asks.filter((one) => one === "write").length >= 8, words.join(" "));
      assert.ok(asks.filter((one) => one === "choose").length <= 2);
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
  assert.equal(asks.filter((one) => one === "complete").length, 1);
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

/** What stands in the empty places after each letter typed. */
const typing = (word: string, typed: string, from = 0) => {
  const places = hardLetters(word);
  let text = places
    .slice(0, from)
    .map((at) => word[at])
    .join("");
  return Array.from(typed, (letter) => {
    const read = fillPlaces(word, places, text + letter, from);
    text = read.text;
    return read.right ? `${read.letters}!` : read.letters;
  });
};

test("the missing letters go into their places, however the learner types the word", () => {
  // impl_ca__on: only what is missing.
  assert.deepEqual(typing("implication", "iti"), ["i", "it", "iti!"]);
  // The whole word from its start: nothing but a right letter is ever seen in a place.
  assert.deepEqual(typing("implication", "implicati"), [...Array(7).fill("i"), "it", "iti!"]);
  // Through the letters that stand there already.
  assert.deepEqual(typing("implication", "icati"), ["i", "i", "i", "it", "iti!"]);
  assert.deepEqual(typing("implication", "IMPL ica").at(-1), "i");
  // A wrong letter stands in its own place, and the ones after it in theirs.
  assert.deepEqual(typing("implication", "ati"), ["a", "at", "ati"]);
  assert.deepEqual(typing("implication", "implacation").at(-1), "ati");
  assert.deepEqual(typing("implication", "acati").at(-1), "ati");
  assert.deepEqual(typing("implication", "ixi"), ["i", "ix", "ixi"]);
  // More than there is room for is not taken.
  assert.equal(fillPlaces("implication", hardLetters("implication"), "atiqqq").text, "ati");
  // Letters that were given stay, whether the rest or the whole word is typed after them.
  assert.equal(typing("implication", "ti", 1).at(-1), "iti!");
  assert.equal(typing("implication", "implicati", 1).at(-1), "iti!");
  assert.equal(typing("implication", "x", 1).at(-1), "ix");
  assert.equal(fillPlaces("implication", hardLetters("implication"), "x", 1).letters, "x");
});

test("every word of the road is right typed by its missing letters or whole, and wrong with one letter changed", () => {
  for (const { word } of LONG_ROAD.words) {
    const places = hardLetters(word);
    if (word.replace(/[^a-z]/gi, "").length < 2) continue;
    const letters = places.map((at) => word[at]).join("");
    for (const typed of [letters, word, word.toUpperCase()]) {
      const seen = typing(word, typed);
      assert.ok(seen.includes(`${letters.toLowerCase()}!`), `${word}: ${typed} ${seen.join(" ")}`);
      for (const one of seen)
        assert.ok(letters.toLowerCase().startsWith(one.replace("!", "")), `${word}: ${one}`);
    }
    const wrong = `${letters.slice(0, -1)}${letters.at(-1) === "z" ? "x" : "z"}`;
    assert.ok(!fillPlaces(word, places, wrong).right, word);
    assert.equal(fillPlaces(word, places, "").letters, "");
  }
});

test("a missed word shows its first letters when it comes back, and may be typed from its start", () => {
  assert.deepEqual(["quote", "deduce", "attribute", "go"].map(leadOf), ["qu", "de", "att", "g"]);
  assert.equal(withoutLead("deduce", "de", "ded"), "ded");
  assert.equal(withoutLead("deduce", "de", "dede"), "de");
  assert.equal(withoutLead("add", "a", "aa"), "a");
  assert.equal(withoutLead("mamma", "ma", "mam"), "mam");
  assert.equal(withoutLead("deduce", "", "dd"), "dd");
  // Typed again from its start, the letters that stand there never show twice.
  let text = "cl";
  const seen = Array.from("clarify", (letter) => {
    text = withoutLead("clarify", "cl", text + letter);
    return shownWithLead("clarify", "cl", text);
  });
  assert.deepEqual(seen, ["cl", "cl", "cla", "clar", "clari", "clarif", "clarify"]);
  assert.equal(shownWithLead("deduce", "de", "ded"), "ded");
  assert.equal(shownWithLead("clarify", "", "x"), "x");
});

test("whole words are asked more often than hard letters, also when many are missed", () => {
  const asks = ask(MOCK);
  let cards = stopCards(
    MOCK.map((id, at) => ({ id, ask: asks[at]!, least: easiest(id) })),
    { cover: true },
  );
  // Every word typed whole is missed at its first go.
  for (let at = 0; at < cards.length; at++)
    if (cards[at]!.ask === "write" && !cards[at]!.again) cards = afterMiss(cards, at, "stage");
  const count = (kind: Ask) => cards.filter((card) => card.ask === kind).length;
  assert.deepEqual([count("write"), count("complete"), count("choose")], [16, 4, 2]);
});

const words = (asks: Record<string, Ask>) =>
  Object.entries(asks).map(([id, one]) => ({
    id,
    ask: one,
    least: one === "choose" ? ("choose" as const) : ("complete" as const),
  }));
const drawn = (cards: readonly FinalCard[]) =>
  cards.map((card) =>
    card.step === "back"
      ? `${card.wordId} ${card.ask}${card.lead ? "+" : ""}${card.again ? "!" : ""}`
      : card.step,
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
    "a write+!",
    "d write",
    "e write",
    "end",
  ]);
  // Missed with its first letters there too: its hard letters, and then another day.
  const twice = afterMiss(once, 4, "stage");
  assert.deepEqual(drawn(twice).slice(-2), ["a complete+!", "end"]);
  assert.equal(comesBack(twice.at(-2)!), false);
  assert.deepEqual(afterMiss(twice, twice.length - 2, "stage"), twice);
  // The last word comes back before the end too.
  assert.deepEqual(drawn(afterMiss(cards, 5, "stage")).slice(-3), ["e write", "e write+!", "end"]);

  const long = stopCards([{ id: "x", ask: "complete", least: "choose" }], { cover: false });
  const second = afterMiss(long, 0, "stage");
  assert.deepEqual(drawn(second), ["x complete", "x choose!", "end"]);
  assert.equal(comesBack(second[1]!), false);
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
  const close = (word: string) => sameSense(word, null);
  for (const [word, other] of [
    ["reckon", "think"],
    ["resolve", "solve"],
    ["dispute", "argument"],
    ["regard", "consider"],
  ] as const) {
    assert.ok(close(word).includes(other), `${word}: ${other}`);
    assert.ok(!close(word).includes(word));
  }
  assert.deepEqual(close("umbrella"), []);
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
            { word, road: { core: one, stage: stage.n, part: part.n } } as unknown as OldWord,
            none,
            LONG_ROAD,
          );
          if (!choices) {
            short.push(word);
            continue;
          }
          assert.equal(new Set(choices).size, 4, word);
          assert.ok(choices.includes(one.word), word);
          const close = sameSense(word, one);
          assert.ok(!choices.some((choice) => close.includes(choice)), word);
        }
  assert.deepEqual(short, []);
});
