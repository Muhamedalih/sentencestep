import assert from "node:assert/strict";
import test from "node:test";

import {
  flowIndexAt,
  nextIndex,
  nextMode,
  parseMode,
  parseStoredPart,
  partOf,
  splitParts,
  spokenMinutes,
  recordSeconds,
} from "./shadow";
import { lessonNames, readingSkips } from "./reading-skip";
import { scoreSpeech, speechTokens, wordMatch } from "./speech-score";
import {
  keepBestReading,
  listenFinishSummary,
  readFinishSummary,
  type ReadAttempt,
} from "./mode-finish";
import type { VideoSentence } from "./types";

test("a short video is one part; a long one is cut into even parts", () => {
  assert.deepEqual(splitParts(0), []);
  assert.deepEqual(splitParts(12), [{ start: 0, end: 12 }]);
  assert.deepEqual(splitParts(14), [{ start: 0, end: 14 }]);
  assert.deepEqual(
    splitParts(23).map((part) => part.end - part.start),
    [12, 11],
  );
  assert.deepEqual(
    splitParts(48).map((part) => part.end - part.start),
    [10, 10, 10, 9, 9],
  );
  const parts = splitParts(48);
  assert.equal(parts.at(-1)?.end, 48);
  assert.equal(partOf(parts, 0), 0);
  assert.equal(partOf(parts, 10), 1);
  assert.equal(partOf(parts, 47), 4);
});

test("modes are read safely and cycle in order; an old Mix is read as Shadow", () => {
  assert.equal(parseMode("flow"), "flow");
  assert.equal(parseMode("mix"), "shadow");
  assert.equal(parseMode("x"), null);
  assert.equal(parseMode(null), null);
  assert.equal(nextMode("shadow"), "flow");
  assert.equal(nextMode("flow"), "write");
  assert.equal(nextMode("write"), "shadow");
});

test("a stored part outside the video starts at the first part", () => {
  assert.equal(parseStoredPart("2", 5), 2);
  assert.equal(parseStoredPart("5", 5), 0);
  assert.equal(parseStoredPart("-1", 5), 0);
  assert.equal(parseStoredPart("x", 5), 0);
  assert.equal(parseStoredPart(null, 5), 0);
});

test("the microphone listens twice the sentence and three seconds more, 6 to 30 seconds", () => {
  assert.equal(recordSeconds(10, 12), 7);
  assert.equal(recordSeconds(10, 10.5), 6);
  assert.equal(recordSeconds(0, 20), 30);
});

test("flow shows the last sentence that has begun", () => {
  const list = [{ startSeconds: 2 }, { startSeconds: 5 }, { startSeconds: 9 }];
  assert.equal(flowIndexAt(list, 0), 0);
  assert.equal(flowIndexAt(list, 4.9), 0);
  assert.equal(flowIndexAt(list, 5), 1);
  assert.equal(flowIndexAt(list, 100), 2);
  assert.equal(flowIndexAt(list, 100, 0, 2), 1);
  assert.equal(flowIndexAt(list, 0, 1), 1);
  assert.equal(flowIndexAt([], 3), -1);
});

test("next sentence stays inside the part, or follows the hard list", () => {
  const part = { start: 10, end: 20 };
  assert.equal(nextIndex(10, part, null), 11);
  assert.equal(nextIndex(19, part, null), null);
  assert.equal(nextIndex(3, part, [3, 7, 15]), 7);
  assert.equal(nextIndex(15, part, [3, 7, 15]), null);
  assert.equal(nextIndex(5, part, [3, 7, 15]), 7);
});

test("spoken minutes never show zero after speaking", () => {
  assert.equal(spokenMinutes(0), 0);
  assert.equal(spokenMinutes(5), 1);
  assert.equal(spokenMinutes(150), 3);
});

test("speech tokens drop punctuation and say small numbers", () => {
  assert.deepEqual(speechTokens("Don't stop, it's 42%!"), [
    "dont",
    "stop",
    "its",
    "forty",
    "two",
    "percent",
  ]);
  assert.deepEqual(speechTokens("a well-known 7"), ["a", "well", "known", "seven"]);
  assert.deepEqual(speechTokens("Don’t"), ["dont"]);
});

test("a long word may be a letter off; a short word must be exact", () => {
  assert.equal(wordMatch("book", "book"), "ok");
  assert.equal(wordMatch("books", "book"), "close");
  assert.equal(wordMatch("travelled", "traveled"), "close");
  assert.equal(wordMatch("a", "the"), null);
  assert.equal(wordMatch("cat", "cut"), "close");
  assert.equal(wordMatch("house", "horse"), "close");
  assert.equal(wordMatch("weather", "whether"), "close");
  assert.equal(wordMatch("inside", "outside"), null);
});

test("a sentence read right passes with every word ok", () => {
  const result = scoreSpeech(
    "The weather was cold, so we stayed inside.",
    "the weather was cold so we stayed inside",
  );
  assert.equal(result.score, 100);
  assert.equal(result.pass, true);
  assert.ok(result.marks.every((mark) => mark === "ok"));
});

test("missed words are marked where they are and lower the score", () => {
  const result = scoreSpeech("I went to the market yesterday", "I went to market");
  assert.deepEqual(result.marks, ["ok", "ok", "ok", "missed", "ok", "missed"]);
  assert.equal(result.score, 67);
  assert.equal(result.pass, false);
});

test("extra words and restarts cost nothing", () => {
  const result = scoreSpeech("We stayed inside", "um we we stayed uh inside");
  assert.equal(result.score, 100);
});

test("a wrong word in its place is missed, a near one is half", () => {
  const swapped = scoreSpeech("She reads books every night", "she reads books every day");
  assert.deepEqual(swapped.marks, ["ok", "ok", "ok", "ok", "missed"]);
  const near = scoreSpeech("She reads books every night", "she read book every night");
  assert.deepEqual(near.marks, ["ok", "close", "close", "ok", "ok"]);
  assert.equal(near.score, 80);
  assert.equal(near.pass, true);
});

test("nothing heard scores zero; numbers match their words", () => {
  assert.equal(scoreSpeech("Hello there", "").score, 0);
  assert.equal(scoreSpeech("I have 3 cats", "I have three cats").score, 100);
  assert.deepEqual(scoreSpeech("a well-known place", "a well place").marks, ["ok", "missed", "ok"]);
});

test("names and sounds are left out of reading aloud", () => {
  const lists = {
    common: new Set([
      "so",
      "told",
      "me",
      "the",
      "magic",
      "word",
      "is",
      "will",
      "come",
      "look",
      "at",
      "this",
      "wait",
    ]),
    names: new Set(["sarah", "don", "brown"]),
  };
  // Sounds, a name inside the sentence, a magic word; "I", "A", contractions and small words stay.
  assert.deepEqual(readingSkips("Oh, so Sarah told me: abracadabra!", lists), [0, 2, 5]);
  assert.deepEqual(readingSkips("Hmm... I don't know, mm, a putt.", lists), [0, 4]);
  assert.deepEqual(readingSkips("Ooooh, look at this! Uh-huh.", lists), [0, 4]);
  // A capital at the start says nothing: only a name list (or the video's own names) makes it a name.
  assert.deepEqual(readingSkips("Will come. Zorblax said so.", lists), []);
  assert.deepEqual(readingSkips("Sarah, wait. Kiki is magic.", lists), [0]);
  assert.deepEqual(readingSkips("Kiki, wait.", lists, new Set(["kiki"])), [0]);
  // Inside the sentence an unknown capitalised word is a name; words in capitals and short words are not.
  assert.deepEqual(readingSkips("I told Kiki and GPS the Sun.", lists), [2]);
  assert.deepEqual([...lessonNames(["I told Kiki.", "Kiki, wait."], lists)], ["kiki"]);
});

test("a skipped word is not scored, and a sentence of sounds only passes", () => {
  const skipped = scoreSpeech("Oh, Sarah told me", "told me", [0, 1]);
  assert.deepEqual(skipped.marks, ["skip", "skip", "ok", "ok"]);
  assert.equal(skipped.score, 100);
  assert.equal(scoreSpeech("Oh, Sarah told me", "Sara told me", [0, 1]).score, 100);
  assert.equal(scoreSpeech("Oh, Sarah told me", "", [0, 1]).pass, false);
  const sounds = scoreSpeech("Ah!", "", [0]);
  assert.deepEqual(sounds, { marks: ["skip"], score: 100, pass: true });
});

function modeSentence(id: string, en: string): VideoSentence {
  return {
    id,
    startSeconds: 0,
    endSeconds: 1,
    en,
    ar: "",
    wordTranslations: en.split(" ").map((word) => ({ en: word, ar: `m-${word}` })),
  };
}

test("Read aloud's finish page keeps the best reading and lists the words said wrong", () => {
  const sentences = [
    modeSentence("a", "Empaths feel feelings"),
    modeSentence("b", "Tom said hello."),
  ];
  const best = new Map<number, ReadAttempt>();
  keepBestReading(best, 0, { score: 40, marks: ["missed", "ok", "close"] });
  keepBestReading(best, 0, { score: 67, marks: ["missed", "ok", "ok"] });
  keepBestReading(best, 0, { score: 30, marks: ["missed", "missed", "ok"] });
  keepBestReading(best, 1, { score: 100, marks: ["skip", "ok", "ok"] });
  // A reading with nothing to say counts for nothing.
  keepBestReading(best, 2, { score: 100, marks: ["skip"] });
  assert.equal(best.size, 2);
  const summary = readFinishSummary(sentences, [0, 1], best);
  assert.equal(summary.accuracy, 84);
  assert.equal(summary.words, 5);
  assert.equal(summary.cleanWords, 4);
  assert.deepEqual(
    summary.reviewWords.map((item) => [item.word, item.meaning]),
    [["empaths", "m-Empaths"]],
  );
  assert.deepEqual(readFinishSummary(sentences, [1], new Map()).accuracy, 0);
});

test("Listen's finish page has no accuracy and offers the words of the hard sentences", () => {
  const sentences = [
    modeSentence("a", "the quiet river"),
    modeSentence("b", "beautiful mountains"),
  ];
  const plain = listenFinishSummary(sentences, [0, 1], new Set());
  assert.equal(plain.accuracy, null);
  assert.equal(plain.words, 5);
  assert.deepEqual(plain.missedWords, []);
  assert.equal(plain.reviewWords[0]?.word, "beautiful");
  const hard = listenFinishSummary(sentences, [0, 1], new Set([0]));
  assert.deepEqual(
    hard.reviewWords.map((item) => item.word),
    ["quiet", "river"],
  );
});
