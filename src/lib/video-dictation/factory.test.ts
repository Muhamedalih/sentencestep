import assert from "node:assert/strict";
import test from "node:test";

import { lessonFromRow, mergeLessons, tidyStops } from "./factory";
import {
  carryStarts,
  parseQueueRequest,
  parseSentenceEdits,
  secondsFrom,
  youtubeIdFrom,
} from "./factory-input";
import type { VideoLesson } from "./types";

const lesson = {
  id: "gas-problem",
  youtubeId: "K9kga9c0u2I",
  title: "Gas Problem",
  channel: "NASA",
  channelUrl: "https://www.youtube.com/@nasa",
  level: "A2",
  durationSeconds: 102,
  clipStartSeconds: 0,
  clipEndSeconds: 87,
  textSource: "trial",
  sourceNote: "test",
  sentences: [
    {
      id: "gas-problem-s1",
      startSeconds: 0.67,
      endSeconds: 3.42,
      en: "The Earth's atmosphere is a mixture of gases.",
      ar: "",
      wordTranslations: [],
    },
    {
      id: "gas-problem-s2",
      startSeconds: 3.72,
      endSeconds: 5.78,
      en: "Some are known as greenhouse gases.",
      ar: "",
      wordTranslations: [],
    },
  ],
};
const starts = {
  "gas-problem-s1": [0.82, 1, 1.4, 1.9, 2.2, 2.3, 2.7, 2.9],
  "gas-problem-s2": [3.9, 4.2, 4.4, 4.6, 5.1, 9],
};

test("a factory row becomes a lesson with empty meanings and its word starts", () => {
  const made = lessonFromRow({ lesson, word_starts: starts, audience: "admins" });
  assert.ok(made);
  assert.equal(made.audience, "admins");
  const [s1, s2] = made.lesson.sentences;
  assert.equal(s1!.wordTranslations.length, 8);
  assert.equal(s1!.wordTranslations[1]!.en, "Earth's");
  assert.deepEqual(s1!.wordStarts, starts["gas-problem-s1"]);
  // Six starts for six words, but the last one is out of order? No: 9 > 5.1, so it is kept.
  assert.equal(s2!.wordStarts?.length, 6);
});

test("starts that do not fit the words are dropped, and a broken row is no lesson", () => {
  const made = lessonFromRow({
    lesson,
    word_starts: { "gas-problem-s1": [1, 2], "gas-problem-s2": [5, 4, 4.4, 4.6, 5.1, 5.2] },
    audience: "everyone",
  });
  assert.ok(made);
  assert.equal(made.audience, "everyone");
  assert.equal(made.lesson.sentences[0]!.wordStarts, undefined);
  assert.equal(made.lesson.sentences[1]!.wordStarts, undefined);
  assert.equal(lessonFromRow({ lesson: null, word_starts: null, audience: "admins" }), null);
  assert.equal(
    lessonFromRow({
      lesson: { ...lesson, youtubeId: "bad" },
      word_starts: null,
      audience: "admins",
    }),
    null,
  );
  const overlapping = {
    ...lesson,
    sentences: [lesson.sentences[0], { ...lesson.sentences[1], startSeconds: 2 }],
  };
  assert.equal(lessonFromRow({ lesson: overlapping, word_starts: null, audience: "admins" }), null);
});

test("the library lists Admins-only factory lessons only for viewers the permission is open to", () => {
  const files = [{ ...lesson, id: "file-lesson" } as VideoLesson];
  const admins = lessonFromRow({ lesson, word_starts: null, audience: "admins" })!;
  const everyone = lessonFromRow({
    lesson: { ...lesson, id: "open-one" },
    word_starts: null,
    audience: "everyone",
  })!;
  const clash = lessonFromRow({
    lesson: { ...lesson, id: "file-lesson" },
    word_starts: null,
    audience: "everyone",
  })!;
  assert.deepEqual(
    mergeLessons(files, [admins, everyone, clash], false).map((l) => l.id),
    ["file-lesson", "open-one"],
  );
  assert.deepEqual(
    mergeLessons(files, [admins, everyone, clash], true).map((l) => l.id),
    ["file-lesson", "gas-problem", "open-one"],
  );
});

test("youtube links, times and the queue request", () => {
  assert.equal(youtubeIdFrom("https://www.youtube.com/watch?v=K9kga9c0u2I&t=3"), "K9kga9c0u2I");
  assert.equal(youtubeIdFrom("https://youtu.be/K9kga9c0u2I"), "K9kga9c0u2I");
  assert.equal(youtubeIdFrom("https://youtube.com/shorts/VNCwhMv1X3Q?si=x"), "VNCwhMv1X3Q");
  assert.equal(youtubeIdFrom(" -CD9unyq7T8 "), "-CD9unyq7T8");
  assert.equal(youtubeIdFrom("https://example.com/K9kga9c0u2I1"), null);
  assert.equal(secondsFrom("1:05"), 65);
  assert.equal(secondsFrom(""), null);
  assert.equal(secondsFrom("abc"), undefined);
  assert.deepEqual(
    parseQueueRequest({ link: "https://youtu.be/K9kga9c0u2I", level: "A2", from: "", to: "1:20" }),
    {
      youtubeId: "K9kga9c0u2I",
      level: "A2",
      from: null,
      to: 80,
      textFrom: "captions",
    },
  );
  assert.equal(
    parseQueueRequest({ link: "K9kga9c0u2I", level: "B1", textFrom: "speech" })?.textFrom,
    "speech",
  );
  assert.equal(parseQueueRequest({ link: "K9kga9c0u2I", level: "B1", textFrom: "ai" }), null);
  assert.equal(parseQueueRequest({ link: "K9kga9c0u2I", level: "C1" }), null);
  assert.equal(parseQueueRequest({ link: "K9kga9c0u2I", level: "B1", from: "50", to: "10" }), null);
});

test("sentence edits keep only this lesson's sentences and starts that fit the words", () => {
  const edits = parseSentenceEdits(
    [
      {
        id: "gas-problem-s1",
        en: "  The Earth's  air is a mixture of gases. ",
        wordStarts: starts["gas-problem-s1"],
      },
      {
        id: "gas-problem-s2",
        en: "Some are greenhouse gases.",
        wordStarts: starts["gas-problem-s2"],
      },
    ],
    lesson.sentences,
  );
  assert.ok(edits);
  assert.equal(edits[0]!.en, "The Earth's air is a mixture of gases.");
  assert.deepEqual(edits[0]!.wordStarts, starts["gas-problem-s1"]);
  // Four words now, six starts: the starts are dropped.
  assert.equal(edits[1]!.wordStarts, null);
  assert.equal(parseSentenceEdits([{ id: "other", en: "x" }], lesson.sentences), null);
  assert.equal(parseSentenceEdits([{ id: "gas-problem-s1", en: "   " }], lesson.sentences), null);
});

test("a removed sentence is read as removed, whatever its text", () => {
  const edits = parseSentenceEdits([{ id: "gas-problem-s1", remove: true }], lesson.sentences);
  assert.deepEqual(edits, [{ id: "gas-problem-s1", en: "", wordStarts: null, remove: true }]);
  assert.equal(parseSentenceEdits([{ id: "elsewhere-s1", remove: true }], lesson.sentences), null);
});

test("edited text keeps the times of the words kept and places new words between them", () => {
  const sentence = { startSeconds: 27.97, endSeconds: 30 };
  // "Oh," was never said: dropping it keeps the other words' own times.
  assert.deepEqual(
    carryStarts(
      ["Oh,", "playtime,", "that's", "nice."],
      [28, 28.5, 29, 29.4],
      ["Playtime,", "that's", "nice."],
      sentence,
    ),
    [28.5, 29, 29.4],
  );
  // A word changed: it sits between its neighbours.
  assert.deepEqual(
    carryStarts(["a", "b", "c"], [28, 29, 30], ["a", "x", "c"], sentence),
    [28, 29, 30],
  );
  assert.equal(carryStarts(["a"], null, ["b"], sentence), null);
});

test("tidyStops ends a sentence where the next one starts and the last one with the clip", () => {
  const tidy = tidyStops({
    ...(lesson as VideoLesson),
    sentences: [
      { ...lesson.sentences[0]!, startSeconds: 1, endSeconds: 3.9 },
      { ...lesson.sentences[1]!, startSeconds: 3.8, endSeconds: 88.4 },
    ],
  });
  assert.equal(tidy.sentences[0]!.endSeconds, 3.8);
  assert.equal(tidy.sentences[1]!.endSeconds, 87);
});

import { checkFactoryLesson } from "./factory-checks";

test("checks: a lesson that matches its captions and covers the speech passes", () => {
  const report = checkFactoryLesson(
    [
      { id: "a", startSeconds: 1, endSeconds: 3, en: "Help me now!", starts: [1.1, 1.5, 2] },
      { id: "b", startSeconds: 3, endSeconds: 5, en: "It's my daughter!", starts: [3.1, 3.5, 4] },
    ],
    {
      text: "captions",
      cues: [
        { s: 1, e: 3, t: "Help me now!" },
        { s: 3, e: 5, t: "It's my daughter!" },
      ],
      speech: [[1, 4.8]],
    },
  );
  assert.equal(report.score, 100);
  assert.equal(report.passed, true);
});

test("checks: repeated words, a missing caption line and a speech gap are spots", () => {
  const report = checkFactoryLesson(
    [
      {
        id: "a",
        startSeconds: 1,
        endSeconds: 3,
        en: "It's my My daughter!",
        starts: [1, 1.5, 2, 2.5],
      },
    ],
    {
      text: "captions",
      cues: [
        { s: 1, e: 3, t: "It's my daughter!" },
        { s: 10, e: 12, t: "It's the king!" },
      ],
      speech: [],
    },
  );
  assert.equal(report.passed, false);
  assert.ok(report.spots.some((s) => s.key.startsWith("1:repeat:")));
  const missing = report.spots.find((s) => s.add);
  assert.deepEqual(missing?.add, { start: 10, end: 12, en: "It's the king!" });
  assert.ok(report.spots.some((s) => s.check === 2));
});

test("checks: words joined by a hyphen or a comma are repeated on purpose, not a spot", () => {
  const report = checkFactoryLesson(
    [
      { id: "a", startSeconds: 1, endSeconds: 3, en: "Chugga -chugga -ha!", starts: [1, 1.5, 2] },
      {
        id: "b",
        startSeconds: 4,
        endSeconds: 6,
        en: "Junket, junket, junket.",
        starts: [4, 4.5, 5],
      },
    ],
    { text: "speech", cues: [], speech: [] },
  );
  assert.ok(!report.spots.some((s) => s.key.startsWith("1:repeat:")));
});

test("checks: overlapping stops are blockers; OK marks clear only the others", () => {
  const sentences = [
    { id: "a", startSeconds: 1, endSeconds: 4, en: "One two three.", starts: [1, 2, 3] },
    { id: "b", startSeconds: 3, endSeconds: 6, en: "Four five six.", starts: [3.2, 4, 5] },
  ];
  const report = checkFactoryLesson(sentences, { text: "speech", ok: ["1:no-captions", "3:b"] });
  const spot = report.spots.find((s) => s.check === 3);
  assert.equal(spot?.blocker, true);
  assert.equal(spot?.ok, false);
  assert.equal(report.passed, false);
  assert.equal(report.spots.find((s) => s.key === "1:no-captions")?.ok, true);
});
