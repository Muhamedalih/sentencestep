import assert from "node:assert/strict";
import test from "node:test";

import { videoLessons } from "@/data/videos";
import { videoKinds } from "@/data/videos/kinds";

import {
  arrangeLessons,
  decodeStored,
  encodeStored,
  flattenSections,
  homeKind,
  moveVideo,
  sameIds,
  sameSections,
  sanitizeArrangement,
  shiftSection,
  shiftVideo,
  withoutVideo,
} from "./arrange";
import type { VideoSection } from "./arrange";
import { arrangeVideoLessons } from "./content";
import {
  clampOffset,
  MAX_OFFSET_SECONDS,
  MAX_PLAY_SAMPLES,
  MAX_STOPS_PER_REPORT,
  MIN_OFFSET_SECONDS,
  overshootOf,
  sanitizeDeviceReport,
  sendsDeviceReport,
} from "./device-diag";
import {
  meaningInSentence,
  pickReviewWords,
  recordMissedWord,
  REVIEW_WORDS_MAX,
  wordsInVideo,
} from "./finish-summary";
import type { MissedWord } from "./finish-summary";
import { applyTimings, sanitizeTimings, timingsKey, timingsOf } from "./timings";
import {
  documentCookieHasVideoNewsSeen,
  isVideoNewsSeen,
  VIDEO_NEWS_COOKIE,
  videoNewsCookie,
} from "./news";
import {
  isSameVideo,
  APPLE_AUDIO_AHEAD_SECONDS,
  initialLead,
  isAppleWebKit,
  MAX_LEAD_SECONDS,
  nextLead,
  platformBias,
  resumePosition,
  APPLE_RESUME_LEAD_SECONDS,
  nextRate,
  isSilentGap,
  replayPosition,
  waveLevel,
  segmentTick,
  START_LEAD_SECONDS,
  stopTime,
} from "./segments";
import {
  cuesToSentences,
  parseTimestamp,
  parseTranscript,
  splitSentences,
} from "./transcript-import";
import { VIDEO_KINDS } from "./types";
import type { VideoKind, VideoLesson, VideoLevel } from "./types";
import { validateVideoLesson } from "./validate";
import { localizedSentenceRow } from "./localize";
import { bareWord, splitWords } from "./words";

test("words: split on whitespace and match a word without its punctuation", () => {
  assert.deepEqual(splitWords("  Could I have a glass of water,  please? "), [
    "Could",
    "I",
    "have",
    "a",
    "glass",
    "of",
    "water,",
    "please?",
  ]);
  assert.equal(bareWord("water,"), "water");
  assert.equal(bareWord("“Hello!”"), "hello");
  assert.equal(bareWord("don’t"), "don't");
});

test("parseTimestamp reads the formats YouTube and subtitle files use", () => {
  assert.equal(parseTimestamp("0:03"), 3);
  assert.equal(parseTimestamp("1:05"), 65);
  assert.equal(parseTimestamp("1:02:03"), 3723);
  assert.equal(parseTimestamp("0:03.5"), 3.5);
  assert.equal(parseTimestamp("00:00:03,250"), 3.25);
  assert.equal(parseTimestamp("1:75"), null);
  assert.equal(parseTimestamp("abc"), null);
});

test("parseTranscript: a time on its own line, then the text", () => {
  const cues = parseTranscript(
    [
      "Transcript",
      "0:00",
      "[Music]",
      "0:03",
      "Welcome to the show.",
      "0:07",
      "Today we",
      "learn an idiom.",
    ].join("\r\n"),
  );
  assert.deepEqual(cues, [
    { startSeconds: 3, endSeconds: 7, text: "Welcome to the show." },
    { startSeconds: 7, endSeconds: null, text: "Today we learn an idiom." },
  ]);
});

test("parseTranscript: a time and the text on one line, in any order", () => {
  const cues = parseTranscript("0:05 second cue\n0:01 first cue\n");
  assert.deepEqual(
    cues.map((cue) => [cue.startSeconds, cue.endSeconds, cue.text]),
    [
      [1, 5, "first cue"],
      [5, null, "second cue"],
    ],
  );
});

test("parseTranscript: a .vtt file keeps its own end times and drops tags", () => {
  const vtt = [
    "WEBVTT",
    "",
    "00:00:01.000 --> 00:00:03.500",
    "<c>Hello</c> there.",
    "",
    "00:00:04.000 --> 00:00:06.000",
    "How are you?",
  ].join("\n");
  assert.deepEqual(parseTranscript(vtt), [
    { startSeconds: 1, endSeconds: 3.5, text: "Hello there." },
    { startSeconds: 4, endSeconds: 6, text: "How are you?" },
  ]);
});

test("splitSentences: leaves numbers, abbreviations and quotes alone", () => {
  assert.deepEqual(
    splitSentences("Hello there. How are you? I am fine!").map((span) => span.text),
    ["Hello there.", "How are you?", "I am fine!"],
  );
  assert.deepEqual(
    splitSentences("Mr. Smith paid 3.5 dollars. Then he left.").map((span) => span.text),
    ["Mr. Smith paid 3.5 dollars.", "Then he left."],
  );
  assert.deepEqual(
    splitSentences('He said "stop." Then he ran.').map((span) => span.text),
    ['He said "stop."', "Then he ran."],
  );
  assert.deepEqual(
    splitSentences("No ending here").map((span) => span.text),
    ["No ending here"],
  );
});

test("cuesToSentences: merges cues into sentences, spreads time inside a cue and keeps to the clip", () => {
  const cues = parseTranscript(
    [
      "0:02",
      "Welcome to English in a Minute.",
      "0:06",
      "Today we learn",
      "0:09",
      "an idiom. It is easy!",
      "0:14",
      "Ready?",
    ].join("\n"),
  );
  const sentences = cuesToSentences(cues, {
    clipStartSeconds: 0,
    clipEndSeconds: 16,
    idPrefix: "demo",
  });
  assert.deepEqual(
    sentences.map((sentence) => sentence.en),
    ["Welcome to English in a Minute.", "Today we learn an idiom.", "It is easy!", "Ready?"],
  );
  assert.equal(sentences[0]?.id, "demo-s1");
  assert.equal(sentences[0]?.startSeconds, 2);
  // "Today we learn an idiom." runs from the start of its cue to part-way through the next one.
  assert.equal(sentences[1]?.startSeconds, 6);
  const middle = sentences[1]?.endSeconds ?? 0;
  assert.ok(middle > 9 && middle < 14, `the sentence ends inside the third cue (${middle})`);
  for (let i = 1; i < sentences.length; i++) {
    assert.ok(
      (sentences[i]?.startSeconds ?? 0) >= (sentences[i - 1]?.endSeconds ?? 0),
      "sentences never overlap",
    );
  }

  const clipped = cuesToSentences(cues, {
    clipStartSeconds: 6,
    clipEndSeconds: 12,
    idPrefix: "demo",
  });
  assert.ok(clipped.length > 0);
  for (const sentence of clipped) {
    assert.ok(
      sentence.startSeconds >= 6 && sentence.endSeconds <= 12,
      "every sentence is inside the clip",
    );
  }
});

test("segmentTick: a stale read right after a seek never stops the sentence", () => {
  let sawBefore = false;
  // The playhead still says 9.0 for a moment after a seek back to 4.2; the sentence ends at 6.0.
  let tick = segmentTick(sawBefore, 9.0, 6.0);
  assert.equal(tick.stop, false);
  sawBefore = tick.sawBefore;
  tick = segmentTick(sawBefore, 4.2, 6.0);
  assert.equal(tick.stop, false);
  sawBefore = tick.sawBefore;
  tick = segmentTick(sawBefore, 5.95, 6.0);
  assert.equal(tick.stop, false);
  tick = segmentTick(tick.sawBefore, 6.02, 6.0);
  assert.equal(tick.stop, true);
});

test("replay, slow button and the ad check", () => {
  assert.equal(replayPosition(10), 9.8);
  assert.equal(replayPosition(0.1), 0);
  assert.equal(nextRate(1), 0.75);
  assert.equal(nextRate(0.75), 0.5);
  assert.equal(nextRate(0.5), 1);
  assert.equal(nextRate(2), 1);
  assert.equal(isSameVideo(60, 60), true);
  assert.equal(isSameVideo(59.2, 60), true);
  assert.equal(isSameVideo(15, 60), false);
  assert.equal(isSameVideo(0, 60), false);
  assert.equal(isSameVideo(Number.NaN, 60), false);
});

test("nextLead: a late stop asks for an earlier one, an early stop for a later one, and it settles", () => {
  // A device that always stops 0.12 s after the time it is asked for.
  let lead = START_LEAD_SECONDS;
  for (let i = 0; i < 12; i++) {
    const stoppedAt = 10 - lead + 0.12;
    lead = nextLead(lead, stoppedAt, 10);
  }
  assert.ok(Math.abs(lead - 0.12) < 0.005, `settled at ${lead}`);
  // A stop that came 0.1 s early gives the lead back.
  assert.ok(nextLead(0.12, 9.9, 10) < 0.12);
  // Never negative, never more than the cap.
  assert.equal(nextLead(0, 9.5, 10), 0);
  assert.equal(nextLead(0.7, 11.2, 10), MAX_LEAD_SECONDS);
  assert.equal(nextLead(0.5, 11.4, 10), MAX_LEAD_SECONDS);
  // A reading far from the end (an ad, a seek) changes nothing.
  assert.equal(nextLead(0.1, 14, 10), 0.1);
  assert.equal(nextLead(0.1, Number.NaN, 10), 0.1);
});

test("nextLead: a slow browser that stops 0.6 s late is caught within three stops", () => {
  let lead = START_LEAD_SECONDS;
  for (let i = 0; i < 4; i++) lead = nextLead(lead, 10 - lead + 0.6, 10);
  assert.ok(Math.abs(lead - 0.6) < 0.05, `settled at ${lead}`);
});

test("isAppleWebKit: Safari, any browser on an iPhone or iPad, and an iPad asking for the desktop site; not Chrome or Firefox", () => {
  const safariMac =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15";
  const iPad =
    "Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
  const chromeIOS =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/125.0 Mobile/15E148 Safari/604.1";
  const chromeAndroid =
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36";
  const chromeWindows =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";
  const firefox = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:126.0) Gecko/20100101 Firefox/126.0";
  assert.equal(isAppleWebKit(safariMac, 0), true);
  assert.equal(isAppleWebKit(iPad, 5), true);
  assert.equal(isAppleWebKit(chromeIOS, 5), true);
  // iPadOS asking for the desktop site presents itself as a Mac with a touch screen.
  assert.equal(isAppleWebKit(safariMac, 5), true);
  assert.equal(isAppleWebKit(chromeAndroid, 5), false);
  assert.equal(isAppleWebKit(chromeWindows, 0), false);
  assert.equal(isAppleWebKit(firefox, 0), false);
});

test("initialLead: what the device learned before wins, else the start", () => {
  assert.equal(initialLead(null), START_LEAD_SECONDS);
  assert.equal(initialLead(0.31), 0.31);
  assert.equal(initialLead(0), 0);
  assert.equal(initialLead(5), MAX_LEAD_SECONDS);
  assert.equal(initialLead(Number.NaN), START_LEAD_SECONDS);
  assert.equal(initialLead(-1), START_LEAD_SECONDS);
});

test("platformBias: Apple's sound runs ahead of the player's clock, so its stops are always asked earlier; nobody else's", () => {
  assert.equal(platformBias(true), APPLE_AUDIO_AHEAD_SECONDS);
  assert.equal(platformBias(false), 0);
  // The learned delay is measured against the end minus the bias, so a stop that rests on the asked time reads as no delay.
  const end = 20;
  const asked = end - platformBias(true) - START_LEAD_SECONDS;
  const learned = nextLead(START_LEAD_SECONDS, asked + 0.03, end - platformBias(true));
  assert.ok(Math.abs(learned - START_LEAD_SECONDS) < 1e-9);
});

test("device report: a good one is kept, rounded and bounded; a malformed one is refused", () => {
  const stop = {
    end: 3.257,
    lead: 0.4,
    trigger: 2.87123,
    event: 3.1,
    rest: 3.4712,
    maxGapMs: 42.6,
    pauseMs: 88.4,
    devPlus: 0.04,
    devMinus: -0.31,
  };
  const good = {
    videoId: "pistol-shrimp",
    userAgent: "Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) Safari/604.1",
    touchPoints: 5,
    apple: true,
    learnedLead: 0.31234,
    offset: 0.1,
    expectedDuration: 54.004,
    seenDuration: null,
    adReadings: 0,
    needsTaps: 1,
    playMs: [210, 5000.4],
    stops: [stop],
  };
  const clean = sanitizeDeviceReport(good);
  assert.ok(clean);
  assert.equal(clean.learnedLead, 0.312);
  assert.equal(clean.expectedDuration, 54);
  assert.deepEqual(clean.playMs, [210, 5000]);
  assert.deepEqual(clean.stops[0], {
    end: 3.26,
    lead: 0.4,
    trigger: 2.871,
    event: 3.1,
    rest: 3.471,
    maxGapMs: 43,
    pauseMs: 88,
    devPlus: 0.04,
    devMinus: -0.31,
  });
  assert.equal(overshootOf(clean.stops[0]!), 0.211);

  const many = { ...good, stops: Array.from({ length: 60 }, () => stop) };
  assert.equal(sanitizeDeviceReport(many)?.stops.length, MAX_STOPS_PER_REPORT);
  const manyPlays = { ...good, playMs: Array.from({ length: 60 }, () => 100) };
  assert.equal(sanitizeDeviceReport(manyPlays)?.playMs.length, MAX_PLAY_SAMPLES);
  assert.equal(sanitizeDeviceReport({ ...good, userAgent: "x".repeat(500) })?.userAgent.length, 200);
  assert.equal(sanitizeDeviceReport({ ...good, stops: [{ ...stop, devPlus: 900 }] })?.stops[0]?.devPlus, 120);

  assert.equal(sanitizeDeviceReport(null), null);
  assert.equal(sanitizeDeviceReport({ ...good, videoId: "" }), null);
  assert.equal(sanitizeDeviceReport({ ...good, learnedLead: Number.NaN }), null);
  assert.equal(sanitizeDeviceReport({ ...good, seenDuration: "54" }), null);
  assert.equal(sanitizeDeviceReport({ ...good, stops: "none" }), null);
  assert.equal(sanitizeDeviceReport({ ...good, playMs: [Number.NaN] }), null);
  assert.equal(sanitizeDeviceReport({ ...good, stops: [{ end: 1, lead: 0, trigger: 1 }] }), null);
});

test("device report: every Apple browser sends it, an Admin's device too, and one visit in ten of the others", () => {
  assert.equal(sendsDeviceReport(true, false, 0.99), true);
  assert.equal(sendsDeviceReport(false, true, 0.99), true);
  assert.equal(sendsDeviceReport(false, false, 0.05), true);
  assert.equal(sendsDeviceReport(false, false, 0.1), false);
  assert.equal(sendsDeviceReport(false, false, 0.99), false);
});

test("offset: the Admin's by-ear offset stays in its range and on a hundredth", () => {
  assert.equal(clampOffset(0.123), 0.12);
  assert.equal(clampOffset(5), MAX_OFFSET_SECONDS);
  assert.equal(clampOffset(-5), MIN_OFFSET_SECONDS);
  assert.equal(clampOffset(Number.NaN), 0);
  assert.equal(clampOffset(0), 0);
});

test("resumePosition: Apple's video is put a little before the next sentence's first word (a seek wakes the sound), other browsers play on", () => {
  // Paused half a second before the end of sentence 1 (16.0); sentence 2 begins at 16.5 (no silence between).
  assert.equal(resumePosition(16.5, 16.0, true), 16.5 - APPLE_RESUME_LEAD_SECONDS);
  assert.equal(resumePosition(16.5, 16.0, false), null);
  // Even when the video is already exactly there, the seek is made.
  assert.equal(resumePosition(16.4, 16.0, true), 16.4 - APPLE_RESUME_LEAD_SECONDS);
  // A video that is later than the point goes back to it; a long silence before the sentence is left alone.
  assert.equal(resumePosition(16.5, 17.2, true), 16.5 - APPLE_RESUME_LEAD_SECONDS);
  assert.equal(resumePosition(30, 16.0, true), null);
  // Never before the start of the video.
  assert.equal(resumePosition(0.3, 1, true), 0);
  assert.equal(resumePosition(Number.NaN, 3, true), null);
});

test("stopTime: the lead moves a stop earlier but never before the sentence has begun to be heard", () => {
  assert.equal(stopTime(5, 9, 0.3), 8.7);
  assert.equal(stopTime(5, 5.5, 0.8), 5.25);
  assert.equal(stopTime(5, 9, 0), 9);
});

const sample: VideoLesson = {
  id: "sample",
  youtubeId: "DLi2txV9IVc",
  title: "Sample",
  channel: "Sample channel",
  channelUrl: "https://www.youtube.com/@sample",
  level: "A2",
  durationSeconds: 60,
  clipStartSeconds: 0,
  clipEndSeconds: 60,
  textSource: "public-domain",
  sourceNote: "test",
  sentences: [
    {
      id: "sample-s1",
      startSeconds: 2,
      endSeconds: 5,
      en: "Hello, my friend.",
      ar: "مرحباً يا صديقي.",
      wordTranslations: [
        { en: "Hello", ar: "مرحباً" },
        { en: "my", ar: "يا" },
        { en: "friend", ar: "صديقي" },
      ],
    },
    {
      id: "sample-s2",
      startSeconds: 5,
      endSeconds: 8,
      en: "How are you?",
      ar: "كيف حالك؟",
      wordTranslations: [
        { en: "How", ar: "كيف" },
        { en: "are", ar: "حالك" },
        { en: "you", ar: "أنت" },
      ],
    },
  ],
};

test("validateVideoLesson accepts a sound video", () => {
  assert.deepEqual(validateVideoLesson(sample), []);
});

test("validateVideoLesson catches shifted meanings, overlaps and a clip that runs past the video", () => {
  const shifted: VideoLesson = {
    ...sample,
    sentences: [
      {
        ...sample.sentences[0]!,
        wordTranslations: [
          { en: "my", ar: "يا" },
          { en: "Hello", ar: "مرحباً" },
          { en: "friend", ar: "صديقي" },
        ],
      },
      { ...sample.sentences[1]!, startSeconds: 4 },
    ],
    clipEndSeconds: 70,
  };
  const problems = validateVideoLesson(shifted);
  assert.ok(problems.some((p) => p.includes("meaning 1 is for")));
  assert.ok(problems.some((p) => p.includes("overlaps")));
  assert.ok(problems.some((p) => p.includes("runs past the video")));

  const missing: VideoLesson = {
    ...sample,
    sentences: [{ ...sample.sentences[0]!, wordTranslations: [{ en: "Hello", ar: "مرحباً" }] }],
  };
  assert.ok(validateVideoLesson(missing).some((p) => p.includes("1 meanings for 3 words")));
});

test("every video listed in src/data/videos is sound", () => {
  const ids = new Set<string>();
  for (const lesson of videoLessons) {
    assert.deepEqual(validateVideoLesson(lesson), [], lesson.id);
    assert.equal(ids.has(lesson.id), false, `${lesson.id} is listed twice`);
    ids.add(lesson.id);
  }
});

// ---- The library's arrangement: sections by kind (comedy first), and what an Admin saved ----

/** A bare video for the arrangement tests: only what arrangeLessons reads. */
function bare(id: string, level: VideoLevel, clipSeconds: number): VideoLesson {
  return {
    id,
    youtubeId: "aaaaaaaaaaa",
    title: id,
    channel: "channel",
    channelUrl: "https://www.youtube.com/@channel",
    level,
    durationSeconds: 100,
    clipStartSeconds: 0,
    clipEndSeconds: clipSeconds,
    textSource: "public-domain",
    sourceNote: "",
    sentences: [],
  };
}

const idsOf = (sections: readonly VideoSection[], kind: VideoKind): string[] =>
  sections.find((section) => section.kind === kind)?.ids ?? [];

test("news: the «جديد» line is remembered by one cookie of a year, read back from document.cookie, Secure only on https", () => {
  assert.equal(VIDEO_NEWS_COOKIE, "ss_video_news");
  assert.equal(isVideoNewsSeen("1"), true);
  for (const other of [undefined, null, "", "0", "true"]) {
    assert.equal(isVideoNewsSeen(other), false, String(other));
  }

  const plain = videoNewsCookie(false);
  assert.match(plain, /^ss_video_news=1; /);
  assert.match(plain, /Max-Age=31536000/);
  assert.match(plain, /Path=\//);
  assert.match(plain, /SameSite=Lax/);
  assert.equal(/Secure/.test(plain), false);
  assert.match(videoNewsCookie(true), /; Secure$/);

  assert.equal(documentCookieHasVideoNewsSeen("a=1; ss_video_news=1; b=2"), true);
  assert.equal(documentCookieHasVideoNewsSeen("ss_video_news=1"), true);
  assert.equal(documentCookieHasVideoNewsSeen("xss_video_news=1; ss_video_news=0"), false);
  assert.equal(documentCookieHasVideoNewsSeen(""), false);
});

test("arrange: with nothing saved the sections follow the default order, comedy first", () => {
  const sections = arrangeVideoLessons(videoLessons, null);
  assert.deepEqual(
    sections.map((section) => section.kind),
    [...VIDEO_KINDS],
  );
  assert.equal(sections[0]?.kind, "comedy");
  // Every video appears exactly once.
  const all = flattenSections(sections);
  assert.equal(all.length, videoLessons.length);
  assert.equal(new Set(all).size, videoLessons.length);
});

test("arrange: inside a section the easiest video comes first (level, then length)", () => {
  const rank = { A1: 0, A2: 1, B1: 2, B2: 3 } as const;
  const byId = new Map(videoLessons.map((lesson) => [lesson.id, lesson]));
  const length = (lesson: VideoLesson) => lesson.clipEndSeconds - lesson.clipStartSeconds;
  for (const section of arrangeVideoLessons(videoLessons, null)) {
    const lessons = section.ids.map((id) => byId.get(id) as VideoLesson);
    for (let index = 1; index < lessons.length; index += 1) {
      const before = lessons[index - 1] as VideoLesson;
      const after = lessons[index] as VideoLesson;
      assert.ok(
        rank[before.level] < rank[after.level] ||
          (rank[before.level] === rank[after.level] && length(before) <= length(after)),
        `${before.id} should not come before ${after.id} in ${section.kind}`,
      );
    }
  }
});

test("kinds: every entry names a real kind", () => {
  // An id that is not a prepared video is allowed on purpose: lessons are published one at a time, so
  // kinds.ts can list a video this branch does not have yet (the arrangement ignores ids it does not know).
  for (const [id, kind] of Object.entries(videoKinds)) {
    assert.ok((VIDEO_KINDS as readonly string[]).includes(kind), `${id}: unknown kind ${kind}`);
  }
});

test("arrange: a video with no entry in the kinds lands in the other section", () => {
  const lessons = [bare("a", "A2", 30), bare("b", "B1", 40)];
  const sections = arrangeLessons(lessons, { a: "comedy" }, null);
  assert.deepEqual(idsOf(sections, "comedy"), ["a"]);
  assert.deepEqual(idsOf(sections, "other"), ["b"]);
});

test("arrange: a saved arrangement sets the order of the sections and of the videos", () => {
  const lessons = [
    bare("a", "A2", 30),
    bare("b", "B1", 40),
    bare("c", "B1", 20),
    bare("d", "B2", 50),
  ];
  const kinds = { a: "comedy", b: "comedy", c: "animals", d: "animals" } as const;
  const sections = arrangeLessons(lessons, kinds, {
    sections: [
      { kind: "animals", ids: ["d", "c", "a"] },
      { kind: "comedy", ids: ["b"] },
    ],
  });
  // The saved sections come first in the saved order, the other kinds follow in the default order.
  assert.deepEqual(
    sections.map((section) => section.kind),
    ["animals", "comedy", "science", "motivation", "english", "other"],
  );
  assert.deepEqual(idsOf(sections, "animals"), ["d", "c", "a"]);
  assert.deepEqual(idsOf(sections, "comedy"), ["b"]);
});

test("arrange: a video the saved arrangement does not mention goes to the end of its own section", () => {
  const lessons = [
    bare("old", "B1", 30),
    bare("fresh-easy", "A2", 10),
    bare("fresh-hard", "B2", 10),
  ];
  const kinds = { old: "comedy", "fresh-easy": "comedy", "fresh-hard": "comedy" } as const;
  const sections = arrangeLessons(lessons, kinds, {
    sections: [{ kind: "comedy", ids: ["old"] }],
  });
  assert.deepEqual(idsOf(sections, "comedy"), ["old", "fresh-easy", "fresh-hard"]);
});

test("arrange: a saved id this viewer cannot open, an unknown id and a repeated id are skipped", () => {
  const lessons = [bare("a", "A2", 30), bare("b", "B1", 30)];
  const sections = arrangeLessons(
    lessons,
    {},
    {
      sections: [
        { kind: "comedy", ids: ["hidden-trial", "b", "b"] },
        { kind: "animals", ids: ["b", "a"] },
      ],
    },
  );
  assert.deepEqual(idsOf(sections, "comedy"), ["b"]);
  assert.deepEqual(idsOf(sections, "animals"), ["a"]);
});

test("arrange: an empty saved section keeps its place", () => {
  const lessons = [bare("a", "A2", 30)];
  const sections = arrangeLessons(
    lessons,
    { a: "comedy" },
    {
      sections: [
        { kind: "science", ids: [] },
        { kind: "comedy", ids: ["a"] },
      ],
    },
  );
  assert.deepEqual(
    sections.slice(0, 2).map((section) => section.kind),
    ["science", "comedy"],
  );
});

test("arrange: the next video follows the sections, then the next section", () => {
  const sections: VideoSection[] = [
    { kind: "comedy", ids: ["x", "y"] },
    { kind: "english", ids: [] },
    { kind: "animals", ids: ["z"] },
  ];
  assert.deepEqual(flattenSections(sections), ["x", "y", "z"]);
});

test("arrange: what a browser sends is checked, and what is wrong is refused whole", () => {
  const known = new Set(["a", "b", "c"]);
  assert.deepEqual(
    sanitizeArrangement({ sections: [{ kind: "comedy", ids: ["a", "gone", "b", "a"] }] }, known),
    { sections: [{ kind: "comedy", ids: ["a", "b"] }] },
  );
  // A video listed in two sections stays in the first.
  assert.deepEqual(
    sanitizeArrangement(
      {
        sections: [
          { kind: "comedy", ids: ["a"] },
          { kind: "animals", ids: ["a", "c"] },
        ],
      },
      known,
    ),
    {
      sections: [
        { kind: "comedy", ids: ["a"] },
        { kind: "animals", ids: ["c"] },
      ],
    },
  );
  for (const bad of [
    null,
    "comedy",
    {},
    { sections: "comedy" },
    { sections: [null] },
    { sections: [{ kind: "nonsense", ids: [] }] },
    { sections: [{ kind: "comedy", ids: "a" }] },
    { sections: [{ kind: "comedy", ids: [1] }] },
    // The same kind twice.
    {
      sections: [
        { kind: "comedy", ids: [] },
        { kind: "comedy", ids: [] },
      ],
    },
    // More sections than there are kinds.
    { sections: [...VIDEO_KINDS, "comedy"].map((kind) => ({ kind, ids: [] })) },
    // An absurd list of ids.
    { sections: [{ kind: "comedy", ids: Array.from({ length: 1001 }, () => "a") }] },
  ]) {
    assert.equal(sanitizeArrangement(bad, known), null, JSON.stringify(bad).slice(0, 80));
  }
});

test("delete: a deleted video is in no section, for a saved order and for the default order alike", () => {
  const lessons = [bare("a", "A2", 30), bare("b", "B1", 30), bare("c", "B1", 40)];
  const kinds = { a: "comedy", b: "comedy", c: "animals" } as const;
  // With an order saved: the deleted id is skipped wherever it is listed, the others keep their places.
  const saved = arrangeLessons(lessons, kinds, {
    sections: [{ kind: "comedy", ids: ["b", "a"] }],
    removed: ["a"],
  });
  assert.deepEqual(idsOf(saved, "comedy"), ["b"]);
  assert.deepEqual(flattenSections(saved).sort(), ["b", "c"]);
  // With no order saved (only the deleted list): every other video is placed by default, the deleted one is not.
  const bareList = arrangeLessons(lessons, kinds, { sections: [], removed: ["b"] });
  assert.deepEqual(idsOf(bareList, "comedy"), ["a"]);
  assert.deepEqual(flattenSections(bareList).sort(), ["a", "c"]);
  // "Next video" never lands on a deleted video.
  assert.equal(flattenSections(bareList).includes("b"), false);
  // Nothing deleted (or the field missing) changes nothing.
  assert.deepEqual(
    arrangeLessons(lessons, kinds, { sections: [], removed: [] }),
    arrangeLessons(lessons, kinds, null),
  );
});

test("delete: what a browser sends as the deleted list is checked like the rest", () => {
  const known = new Set(["a", "b", "c"]);
  // Unknown and repeated ids are dropped; a deleted video is taken out of every section; the list is left out when empty.
  assert.deepEqual(
    sanitizeArrangement(
      { sections: [{ kind: "comedy", ids: ["a", "b"] }], removed: ["b", "gone", "b", "c"] },
      known,
    ),
    { sections: [{ kind: "comedy", ids: ["a"] }], removed: ["b", "c"] },
  );
  assert.deepEqual(
    sanitizeArrangement({ sections: [{ kind: "comedy", ids: ["a"] }], removed: [] }, known),
    { sections: [{ kind: "comedy", ids: ["a"] }] },
  );
  assert.deepEqual(
    sanitizeArrangement({ sections: [{ kind: "comedy", ids: ["a"] }], removed: null }, known),
    { sections: [{ kind: "comedy", ids: ["a"] }] },
  );
  for (const bad of [
    { sections: [], removed: "a" },
    { sections: [], removed: [1] },
    { sections: [], removed: Array.from({ length: 1001 }, () => "a") },
  ]) {
    assert.equal(sanitizeArrangement(bad, known), null, JSON.stringify(bad).slice(0, 60));
  }
});

test("delete: the deleted list is stored inside the one list of sections and comes back out of it", () => {
  const known = new Set(["a", "b", "c"]);
  const arrangement = {
    sections: [
      { kind: "comedy" as const, ids: ["a"] },
      { kind: "animals" as const, ids: ["c"] },
    ],
    removed: ["b"],
  };
  const stored = encodeStored(arrangement);
  assert.deepEqual(stored, [...arrangement.sections, { kind: "removed", ids: ["b"] }]);
  assert.deepEqual(sanitizeArrangement(decodeStored(stored), known), arrangement);
  // Nothing deleted: the stored list is exactly the sections, as it was before deleting existed.
  assert.deepEqual(encodeStored({ sections: arrangement.sections }), arrangement.sections);
  assert.deepEqual(sanitizeArrangement(decodeStored(arrangement.sections), known), {
    sections: arrangement.sections,
  });
  // Only the deleted videos (a reset that keeps them) reads as "default order, these are deleted".
  assert.deepEqual(
    sanitizeArrangement(decodeStored(encodeStored({ sections: [], removed: ["b"] })), known),
    {
      sections: [],
      removed: ["b"],
    },
  );
  // Anything that is not a list is handed on so the check refuses it, and a broken deleted entry is refused whole.
  assert.equal(sanitizeArrangement(decodeStored("comedy"), known), null);
  assert.equal(sanitizeArrangement(decodeStored(null), known), null);
  assert.equal(sanitizeArrangement(decodeStored([{ kind: "removed", ids: "b" }]), known), null);
});

test("delete: the screen's helpers take a video out, bring it back to its default section, and compare", () => {
  const start: VideoSection[] = [
    { kind: "comedy", ids: ["a", "b"] },
    { kind: "animals", ids: ["c"] },
  ];
  assert.deepEqual(withoutVideo(start, "b"), [
    { kind: "comedy", ids: ["a"] },
    { kind: "animals", ids: ["c"] },
  ]);
  assert.deepEqual(withoutVideo(start, "zzz"), start);
  assert.deepEqual(start[0]?.ids, ["a", "b"]);
  assert.equal(homeKind(start, "c"), "animals");
  assert.equal(homeKind(start, "unknown"), "other");
  assert.equal(sameIds(["a", "b"], ["b", "a"]), true);
  assert.equal(sameIds(["a"], ["a", "b"]), false);
  assert.equal(sameIds([], []), true);
});

test("arrange: moving a video changes only that video's place", () => {
  const start: VideoSection[] = [
    { kind: "comedy", ids: ["a", "b", "c"] },
    { kind: "animals", ids: ["d", "e"] },
  ];
  // To another section, at a place among ITS videos, and to the end.
  assert.deepEqual(moveVideo(start, "a", "animals", 1), [
    { kind: "comedy", ids: ["b", "c"] },
    { kind: "animals", ids: ["d", "a", "e"] },
  ]);
  assert.deepEqual(moveVideo(start, "a", "animals"), [
    { kind: "comedy", ids: ["b", "c"] },
    { kind: "animals", ids: ["d", "e", "a"] },
  ]);
  // Inside its own section the place counts the OTHER videos: a to the end, c to the front.
  assert.deepEqual(moveVideo(start, "a", "comedy", 2)[0]?.ids, ["b", "c", "a"]);
  assert.deepEqual(moveVideo(start, "c", "comedy", 0)[0]?.ids, ["c", "a", "b"]);
  // A place past the end is the end; a kind that is not there changes nothing; the input is never touched.
  assert.deepEqual(moveVideo(start, "d", "comedy", 99)[0]?.ids, ["a", "b", "c", "d"]);
  assert.deepEqual(moveVideo(start, "d", "other"), start);
  assert.deepEqual(start[0]?.ids, ["a", "b", "c"]);
});

test("arrange: the arrows move a video or a section one step, and stop at the ends", () => {
  const start: VideoSection[] = [
    { kind: "comedy", ids: ["a", "b", "c"] },
    { kind: "animals", ids: ["d"] },
  ];
  assert.deepEqual(shiftVideo(start, "b", -1)[0]?.ids, ["b", "a", "c"]);
  assert.deepEqual(shiftVideo(start, "b", 1)[0]?.ids, ["a", "c", "b"]);
  assert.deepEqual(shiftVideo(start, "a", -1), start);
  assert.deepEqual(shiftVideo(start, "c", 1), start);
  assert.deepEqual(shiftVideo(start, "d", 1), start);
  assert.deepEqual(
    shiftSection(start, "animals", -1).map((section) => section.kind),
    ["animals", "comedy"],
  );
  assert.deepEqual(shiftSection(start, "comedy", -1), start);
  assert.deepEqual(shiftSection(start, "animals", 1), start);
});

test("arrange: two lists of sections are the same arrangement only when nothing differs", () => {
  const a: VideoSection[] = [{ kind: "comedy", ids: ["x", "y"] }];
  assert.equal(sameSections(a, [{ kind: "comedy", ids: ["x", "y"] }]), true);
  assert.equal(sameSections(a, [{ kind: "comedy", ids: ["y", "x"] }]), false);
  assert.equal(sameSections(a, [{ kind: "animals", ids: ["x", "y"] }]), false);
});

test("timings: what an Admin moved by hand replaces the file's times, and a bad row changes nothing", () => {
  const lesson = videoLessons[0]!;
  const same = timingsOf(lesson.sentences);
  assert.deepEqual(sanitizeTimings(same, lesson), same);

  const moved = same.map((timing, at) =>
    at === 0 ? { ...timing, endSeconds: timing.endSeconds + 0.126 } : timing,
  );
  const applied = applyTimings(lesson, moved);
  assert.equal(
    applied.sentences[0]!.endSeconds,
    Math.round((same[0]!.endSeconds + 0.126) * 100) / 100,
  );
  assert.equal(applied.sentences[0]!.en, lesson.sentences[0]!.en);

  // Nothing saved, a different video's row, a shorter list, a sentence under 0.3 s, stops out of order.
  assert.equal(applyTimings(lesson, null), lesson);
  assert.equal(applyTimings(lesson, same.slice(1)), lesson);
  assert.equal(
    applyTimings(
      lesson,
      same.map((t) => ({ ...t, id: "other" })),
    ),
    lesson,
  );
  assert.equal(
    applyTimings(
      lesson,
      same.map((t, at) => (at === 0 ? { ...t, endSeconds: t.startSeconds + 0.1 } : t)),
    ),
    lesson,
  );
  if (same.length > 1)
    assert.equal(
      applyTimings(
        lesson,
        same.map((t, at) => (at === 1 ? { ...t, endSeconds: same[0]!.endSeconds } : t)),
      ),
      lesson,
    );
});

test("parseVideoTrackReport: a known video opened or finished is kept, anything else is dropped", async () => {
  const { parseVideoTrackReport } = await import("./tracking");
  const known = new Set(["ducks-in-the-rain"]);
  assert.deepEqual(
    parseVideoTrackReport({ event: "started", videoId: "ducks-in-the-rain" }, known),
    {
      event: "started",
      videoId: "ducks-in-the-rain",
    },
  );
  assert.deepEqual(
    parseVideoTrackReport(
      { event: "finished", videoId: "ducks-in-the-rain", accuracy: 0.9349 },
      known,
    ),
    { event: "finished", videoId: "ducks-in-the-rain", accuracy: 0.93 },
  );
  assert.equal(parseVideoTrackReport({ event: "started", videoId: "not-a-video" }, known), null);
  assert.equal(
    parseVideoTrackReport({ event: "watched", videoId: "ducks-in-the-rain" }, known),
    null,
  );
  assert.equal(
    parseVideoTrackReport({ event: "finished", videoId: "ducks-in-the-rain" }, known),
    null,
  );
  for (const accuracy of [-0.1, 1.5, Number.NaN, "0.9"]) {
    assert.equal(
      parseVideoTrackReport({ event: "finished", videoId: "ducks-in-the-rain", accuracy }, known),
      null,
    );
  }
  assert.equal(parseVideoTrackReport(null, known), null);
  assert.equal(parseVideoTrackReport("started", known), null);
});

test("timings: the editor tells an edit that was not saved from times everyone already plays", () => {
  const lesson = videoLessons[0]!;
  const saved = timingsKey(lesson.sentences);
  // The same times, whatever the float noise below a hundredth of a second, are not an edit.
  const noise = lesson.sentences.map((s) => ({ ...s, endSeconds: s.endSeconds + 0.001 }));
  assert.equal(timingsKey(noise), saved);
  // A real nudge (one stop 0.05 s later, or one start 0.05 s earlier) is an edit.
  const later = lesson.sentences.map((s, at) =>
    at === 0 ? { ...s, endSeconds: s.endSeconds + 0.05 } : s,
  );
  assert.notEqual(timingsKey(later), saved);
  const earlier = lesson.sentences.map((s, at) =>
    at === 0 ? { ...s, startSeconds: Math.max(0, s.startSeconds - 0.05) } : s,
  );
  if (lesson.sentences[0]!.startSeconds > 0.05) assert.notEqual(timingsKey(earlier), saved);
  // What the editor saves is what everyone then loads: the saved times applied back give the same key.
  assert.equal(timingsKey(applyTimings(lesson, timingsOf(later)).sentences), timingsKey(later));
});

test("finish screen: a mistyped word keeps its first meaning and counts every wrong letter", () => {
  const missed = new Map<string, MissedWord>();
  recordMissedWord(missed, "breaking", "اقتحام");
  recordMissedWord(missed, "got", "لدينا");
  recordMissedWord(missed, "breaking", "كسر");
  recordMissedWord(missed, "exit", "");
  recordMissedWord(missed, "exit", "خروج");
  assert.deepEqual(missed.get("breaking"), {
    word: "breaking",
    meaning: "اقتحام",
    hits: 2,
    order: 0,
  });
  assert.deepEqual(missed.get("exit"), { word: "exit", meaning: "خروج", hits: 2, order: 2 });
  assert.equal(missed.get("got")?.order, 1);
});

test("finish screen: at most four words, most wrong letters first, then longer, then earlier", () => {
  const word = (w: string, hits: number, order: number): MissedWord => ({
    word: w,
    meaning: "",
    hits,
    order,
  });
  const picked = pickReviewWords([
    word("talk", 1, 0),
    word("got", 1, 1),
    word("like", 1, 2),
    word("breaking", 1, 3),
    word("entering", 1, 4),
    word("wrong", 1, 5),
    word("exit", 3, 6),
    word("wounds", 1, 7),
  ]);
  assert.equal(REVIEW_WORDS_MAX, 4);
  assert.deepEqual(
    picked.map((item) => item.word),
    ["exit", "breaking", "entering", "wounds"],
  );
  assert.deepEqual(pickReviewWords([], 4), []);
  assert.deepEqual(pickReviewWords([word("one", 1, 0)], 0), []);
});

test("finish screen: a word's meaning comes from its own sentence, and the words typed are counted", () => {
  const gibbons = videoLessons.find((lesson) => lesson.id === "gibbons-howls");
  assert.ok(gibbons);
  const second = gibbons.sentences[1]!;
  assert.equal(meaningInSentence(second, "breaking"), "اقتحام");
  assert.equal(meaningInSentence(second, "looks"), "يبدو");
  assert.equal(meaningInSentence(second, "absent"), "");
  assert.equal(wordsInVideo(gibbons.sentences), 53);
});

test("a wait of half a second or more before the first word is a silence", () => {
  assert.equal(isSilentGap(10, 9), true);
  assert.equal(isSilentGap(10, 8), true);
  assert.equal(isSilentGap(10, 9.5), true);
  assert.equal(isSilentGap(10, 9.4), true);
  assert.equal(isSilentGap(10, 9.6), false);
  assert.equal(isSilentGap(10, 9.8), false);
  assert.equal(isSilentGap(10, 10.5), false);
  assert.equal(isSilentGap(10, Number.NaN), false);
});

test("the wave rises smoothly as the speech comes near and stays in range", () => {
  assert.equal(waveLevel(10), waveLevel(2));
  assert.ok(waveLevel(0) > waveLevel(0.7));
  assert.ok(waveLevel(0.7) > waveLevel(1.4));
  assert.ok(waveLevel(-1) <= 1 && waveLevel(Infinity) > 0);
});

test("the training words: the mistyped ones first, then the longest, each word once, letters only", async () => {
  const { buildTrainingWords } = await import("./finish-summary");
  const sentence = (en: string, pairs: [string, string][]) => ({
    id: en,
    startSeconds: 0,
    endSeconds: 1,
    en,
    ar: "",
    wordTranslations: pairs.map(([word, ar]) => ({ en: word, ar })),
  });
  const sentences = [
    sentence("Where is the hand?", [
      ["Where", "أين"],
      ["is", "هو"],
      ["the", ""],
      ["hand?", "اليد"],
    ]),
    sentence("Nice hand, 2024!", [
      ["Nice", "أحسنت"],
      ["hand,", ""],
      ["2024!", ""],
    ]),
    sentence("Wonderful day", [
      ["Wonderful", "رائع"],
      ["day", "يوم"],
    ]),
  ];
  const words = buildTrainingWords(sentences, ["nice"], 8).map((item) => item.word);
  assert.deepEqual(words, ["nice", "wonderful", "where", "hand", "the", "day"]);
  assert.equal(buildTrainingWords(sentences, [], 2).length, 2);
  const hand = buildTrainingWords(sentences, [], 8).find((item) => item.word === "hand");
  assert.equal(hand?.meaning, "اليد");
});

test("every sentence of every lesson has a Spanish and a Turkish row with one meaning per word", () => {
  // Without a row the page quietly shows that learner Arabic. `yvl i18n` writes the rows of a new lesson.
  const missing: string[] = [];
  for (const lesson of videoLessons) {
    for (const sentence of lesson.sentences) {
      for (const locale of ["es", "tr"] as const) {
        const row = localizedSentenceRow(sentence.id, splitWords(sentence.en).length, locale);
        if (!row || !row.text.trim() || row.words.some((word) => !word.trim())) missing.push(`${locale}:${sentence.id}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});
