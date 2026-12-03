/**
 * Word times for Video lessons: when every word of every sentence starts, in seconds of the whole YouTube
 * video, written to src/data/videos/word-times.json ({ sentenceId: [start of word 1, word 2, ...] }). The
 * Listen screen lights the word being said from these; a sentence with no entry lights no word at all
 * (a guessed light is worse than none).
 *
 * Sources, both real measurements of the voice (never a guess from the length of the words):
 * - YouTube's automatic captions as the official embed showed them during `yvl capture`
 *   (<id>.capture.json): they appear one word at a time, each at the moment that word starts. Over 30
 *   lessons the voice rises 0.04 s after the word appears (scripts: lag check in the report), so the
 *   appearance time is the word's start.
 * - The forced aligner of scripts/video-prep/prepare.mjs (<id>.draft.json) for a video whose own file we
 *   hold (ours, public domain).
 *
 * The lesson's words are matched to the source words in order (a misheard word is matched to the word
 * heard in its place, which starts at the same moment). A sentence gets its times only when every word is
 * timed directly or sits in a gap of at most 2 words and 0.9 s between two timed words, the times only go
 * forward, the first starts at most 0.4 s before the sentence and the last before its end. Anything else is left out and listed.
 *
 * usage: npx tsx scripts/video-prep/word-times.ts [--drafts C:/Looma-tools/video-prep/drafts] [--check]
 *   --check: write nothing, fail when the file on disk differs from what would be written.
 */
import fs from "node:fs";
import path from "node:path";

import { videoLessons } from "../../src/data/videos/index";
import type { VideoLesson } from "../../src/lib/video-dictation/types";
// @ts-expect-error plain .mjs helper of the youtube-video-lessons skill (no types)
import { voicedIntervals } from "../../.claude/skills/youtube-video-lessons/scripts/lib/envelope.mjs";

type Run = { s: number; e: number };

const args = process.argv.slice(2);
const flag = (name: string) => {
  const at = args.indexOf(name);
  return at >= 0 ? (args[at + 1] ?? "") : undefined;
};
const DRAFTS =
  flag("--drafts") ?? process.env.VIDEO_PREP_DRAFTS ?? "C:/Looma-tools/video-prep/drafts";
// Admins only for now (permission "videoPcWordTimes"); word-times.json keeps the captions-only times.
const OUT = path.resolve("src/data/videos/word-times-pc.json");

type Ev = { t: number; w: string; solo: boolean };

const norm = (w: string) =>
  w
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/[^a-z0-9']/g, "")
    .replace(/'/g, "");

/** Every word as it first appeared in the roll-up captions, with the moment it appeared. */
function captionEvents(caps: [number, string][]): Ev[] {
  const out: Ev[] = [];
  let prev: string[] = [];
  for (const [t, text] of caps) {
    // Speaker marks (">>") and line marks ("/") are not words.
    const words = text.split(/\s+/).map(norm).filter(Boolean);
    let keep = 0;
    for (let k = Math.min(prev.length, words.length); k > 0; k--) {
      let same = true;
      for (let i = 0; i < k; i++)
        if (prev[prev.length - k + i] !== words[i]) {
          same = false;
          break;
        }
      if (same) {
        keep = k;
        break;
      }
    }
    const added = words.slice(keep);
    added.forEach((w, at) => out.push({ t, w, solo: added.length === 1 || at === 0 }));
    prev = words;
  }
  return out;
}

/** A source that times each word itself: one event per appended word, and most appear alone. */
function wordByWord(ev: Ev[]): boolean {
  if (ev.length < 10) return false;
  const solo = ev.filter((e) => e.solo).length / ev.length;
  // Lines of a manual track appear whole: the first word counts as solo, the rest do not.
  const alone = ev.filter((e, i) => e.solo && ev[i + 1]?.t !== e.t).length / ev.length;
  return solo >= 0.8 && alone >= 0.6;
}

function similar(a: string, b: string): number {
  if (a === b) return 2;
  if (!a || !b) return -1;
  // A near hearing (earns/urns, 40/forty is a miss): edit distance under a third of the longer word.
  const m = a.length;
  const n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array<number>(n).fill(0)]);
  for (let j = 0; j <= n; j++) d[0]![j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i]![j] = Math.min(
        d[i - 1]![j]! + 1,
        d[i]![j - 1]! + 1,
        d[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
  return d[m]![n]! <= Math.max(1, Math.floor(Math.max(m, n) / 3)) ? 1 : 0;
}

/**
 * Global alignment of the lesson words with the source words (Needleman-Wunsch). A pair is kept as
 * "the same spoken slot" when the words are equal or close, or when both sides have exactly one word
 * between two kept pairs (a misheard word in its place).
 */
function align(lesson: string[], source: Ev[]): (number | null)[] {
  const m = lesson.length;
  const n = source.length;
  const GAP = -1;
  const score = new Float64Array((m + 1) * (n + 1));
  const move = new Uint8Array((m + 1) * (n + 1));
  const at = (i: number, j: number) => i * (n + 1) + j;
  for (let i = 1; i <= m; i++) {
    score[at(i, 0)] = i * GAP;
    move[at(i, 0)] = 1;
  }
  for (let j = 1; j <= n; j++) {
    score[at(0, j)] = j * GAP;
    move[at(0, j)] = 2;
  }
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) {
      const s = similar(lesson[i - 1]!, source[j - 1]!.w);
      const diag = score[at(i - 1, j - 1)]! + (s === 2 ? 2 : s === 1 ? 1 : -1.5);
      const up = score[at(i - 1, j)]! + GAP;
      const left = score[at(i, j - 1)]! + GAP;
      if (diag >= up && diag >= left) {
        score[at(i, j)] = diag;
        move[at(i, j)] = 0;
      } else if (up >= left) {
        score[at(i, j)] = up;
        move[at(i, j)] = 1;
      } else {
        score[at(i, j)] = left;
        move[at(i, j)] = 2;
      }
    }
  const pairs: [number, number, number][] = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    const mv = move[at(i, j)];
    if (i > 0 && j > 0 && mv === 0) {
      pairs.push([i - 1, j - 1, similar(lesson[i - 1]!, source[j - 1]!.w)]);
      i--;
      j--;
    } else if (i > 0 && (j === 0 || mv === 1)) i--;
    else j--;
  }
  pairs.reverse();
  const out: (number | null)[] = Array(m).fill(null);
  for (const [li, sj, s] of pairs) if (s >= 1) out[li] = sj;
  // A one-for-one swap between two kept pairs is the same slot, heard differently.
  for (let k = 0; k < pairs.length; k++) {
    const [li, sj, s] = pairs[k]!;
    if (s >= 1) continue;
    const before = pairs[k - 1];
    const after = pairs[k + 1];
    if (
      before &&
      after &&
      before[0] === li - 1 &&
      before[1] === sj - 1 &&
      after[0] === li + 1 &&
      after[1] === sj + 1 &&
      before[2] >= 1 &&
      after[2] >= 1
    )
      out[li] = sj;
  }
  return out;
}

type Result = {
  times: Record<string, number[]>;
  missing: { id: string; why: string }[];
  words: number;
};

function timeLesson(lesson: VideoLesson, source: Ev[], voice: Run[] | null): Result {
  const flat: { sid: string; si: number; wi: number; w: string }[] = [];
  lesson.sentences.forEach((s, si) =>
    s.en
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w, wi) => flat.push({ sid: s.id, si, wi, w: norm(w) })),
  );
  const matched = align(
    flat.map((f) => f.w),
    source,
  );
  const result: Result = { times: {}, missing: [], words: 0 };
  lesson.sentences.forEach((sentence, si) => {
    const idx = flat.map((f, k) => ({ f, k })).filter(({ f }) => f.si === si);
    const direct = idx.map(({ k }) => {
      const sj = matched[k];
      // A word that appeared together with others has only the group's moment: not its own start.
      return sj === null || sj === undefined || !source[sj]!.solo ? null : source[sj]!.t;
    });
    const timed = check(sentence.startSeconds, sentence.endSeconds, direct);
    const why =
      typeof timed === "string" || !voice ? timed : heard(timed, sentence.endSeconds, voice);
    if (typeof why === "string") {
      result.missing.push({ id: sentence.id, why });
      return;
    }
    result.times[sentence.id] = why.map((t) => Math.round(t * 100) / 100);
    result.words += why.length;
  });
  return result;
}

/** The finished times of one sentence, or why it gets none. */
function check(start: number, end: number, direct: (number | null)[]): number[] | string {
  const n = direct.length;
  if (n === 0) return "no words";
  const known = direct
    .map((t, i) => ({ t, i }))
    .filter((x): x is { t: number; i: number } => x.t !== null);
  if (!known.length) return "no word timed";
  if (known[0]!.i !== 0) return `first word not timed (${known[0]!.i} untimed at the start)`;
  const out = [...direct] as (number | null)[];
  for (let k = 0; k < known.length; k++) {
    const a = known[k]!;
    const b = known[k + 1];
    if (!b) {
      const tail = n - 1 - a.i;
      if (tail > 2) return `${tail} words untimed at the end`;
      // The last words: spread over at most 0.25 s each, never past the sentence end.
      for (let g = 1; g <= tail; g++)
        out[a.i + g] = Math.min(a.t + g * 0.25, end - 0.05 * (tail - g + 1));
      break;
    }
    if (b.t < a.t) return `times go backwards at word ${b.i + 1}`;
    const gap = b.i - a.i - 1;
    if (gap > 2) return `${gap} words in a row untimed (words ${a.i + 2}-${b.i})`;
    if (gap > 0 && b.t - a.t > 0.9 + 0.3 * gap)
      return `a ${(b.t - a.t).toFixed(2)} s hole over ${gap} untimed word(s)`;
    for (let g = 1; g <= gap; g++) out[a.i + g] = a.t + ((b.t - a.t) * g) / (gap + 1);
  }
  const times = out as number[];
  for (let i = 1; i < n; i++)
    if (times[i]! < times[i - 1]!) return `times go backwards at word ${i + 1}`;
  if (times[0]! < start - 0.4)
    return `first word ${times[0]!.toFixed(2)} before the sentence start ${start}`;
  if (times[n - 1]! > end - 0.05)
    return `last word ${times[n - 1]!.toFixed(2)} after the sentence end ${end}`;
  return times;
}

const voicedIn = (voice: Run[], a: number, b: number) =>
  voice.reduce((sum, r) => sum + Math.max(0, Math.min(r.e, b) - Math.max(r.s, a)), 0);

/**
 * The times against the measured sound (the loudness of the voice band the capture recorded every 20 ms):
 * the voice comes on within 0.35 s of every word's start (a word that begins with s, p, t, f or h is quiet
 * in the voice band until its vowel), and no word starts long after a run of voice began that no earlier
 * word explains. A word that appears in a silence (a caption shown late, after the voice already stopped)
 * fails, and so does its sentence: no light rather than a wrong one.
 */
function heard(times: number[], end: number, voice: Run[]): number[] | string {
  for (let i = 0; i < times.length; i++) {
    const t = times[i]!;
    if (voicedIn(voice, t, t + 0.35) < 0.06)
      return `word ${i + 1} at ${t.toFixed(2)} lands in a silence`;
    // Started too late: the voice of this word was already going for a while with no word lit since.
    const run = voice.find((r) => r.s <= t && t < r.e);
    if (run && i > 0 && run.s > times[i - 1]! + 0.05 && t - run.s > 0.45)
      return `word ${i + 1} at ${t.toFixed(2)} is ${(t - run.s).toFixed(2)} s after its sound began`;
  }
  return times;
}

function sourceFor(
  lesson: VideoLesson,
): { kind: string; events: Ev[]; voice: Run[] | null } | null {
  const draft = path.join(DRAFTS, `${lesson.id}.draft.json`);
  if (fs.existsSync(draft)) {
    const d = JSON.parse(fs.readFileSync(draft, "utf8")) as {
      units?: { words: { w: string; s: number }[] }[];
    };
    if (d.units?.length) {
      const events = d.units.flatMap((u) =>
        u.words.map((w) => ({ t: w.s, w: norm(w.w), solo: true })),
      );
      // The draft must be of the lesson's own sentences (prepare.mjs --units-from), not an old transcription.
      const draftText = d.units.map((u) => u.words.map((w) => norm(w.w)).join(" ")).join(" ");
      const lessonText = lesson.sentences
        .map((s) =>
          s.en
            .split(/\s+/)
            .map(norm)
            .filter((w) => /[a-z']/.test(w))
            .join(" "),
        )
        .join(" ");
      if (draftText === lessonText) return { kind: "aligner", events, voice: null };
    }
  }
  const capture = path.join(DRAFTS, `${lesson.id}.capture.json`);
  if (fs.existsSync(capture)) {
    const c = JSON.parse(fs.readFileSync(capture, "utf8")) as {
      caps: [number, string][];
      samples: [number, number, number][];
    };
    const events = captionEvents(c.caps);
    const voice = (voicedIntervals(c.samples) as { intervals: Run[] }).intervals;
    if (wordByWord(events)) return { kind: "captions", events, voice };
    return null;
  }
  return null;
}

/**
 * The PC aligner's times for the lesson's own sentences (scripts/video-factory/retime.py, <id>.align.json):
 * wav2vec2 forced alignment of each sentence's exact text inside its window, on the voice separated from
 * the music by Demucs. It is the first source: it is closer to the voice than the automatic captions. The
 * same checks apply; on top, a word the aligner had to stretch over more than 1.6 s or squeeze under
 * one frame (0.02 s) is a word it did not really find, and that sentence falls back to the captions or gets no light.
 */
function alignerTimes(lesson: VideoLesson): Result | null {
  const file = path.join(DRAFTS, `${lesson.id}.align.json`);
  if (!fs.existsSync(file)) return null;
  const d = JSON.parse(fs.readFileSync(file, "utf8")) as {
    sentences: Record<string, { text: string; starts: (number | null)[]; ends: (number | null)[] }>;
  };
  const out: Result = { times: {}, missing: [], words: 0 };
  for (const sentence of lesson.sentences) {
    const a = d.sentences[sentence.id];
    const n = sentence.en.split(/\s+/).filter(Boolean).length;
    let why: number[] | string;
    if (!a || a.text !== sentence.en) why = "aligned text differs from the lesson (run retime.py again)";
    else if (a.starts.length !== n) why = "word count differs";
    else {
      const bad = a.starts.findIndex((s, i) => {
        const e = a.ends[i];
        return s !== null && e !== null && e !== undefined && (e - s > 1.6 || e - s < 0.015);
      });
      why =
        bad >= 0
          ? `word ${bad + 1} not really found (${(a.ends[bad]! - a.starts[bad]!).toFixed(2)} s long)`
          : check(sentence.startSeconds, sentence.endSeconds, a.starts);
    }
    if (typeof why === "string") out.missing.push({ id: sentence.id, why });
    else {
      out.times[sentence.id] = why.map((t) => Math.round(t * 100) / 100);
      out.words += why.length;
    }
  }
  return out;
}

const all: Record<string, number[]> = {};
let totalWords = 0;
let timedWords = 0;
const report: string[] = [];
for (const lesson of videoLessons) {
  const words = lesson.sentences.reduce((n, s) => n + s.en.split(/\s+/).filter(Boolean).length, 0);
  totalWords += words;
  const pc = alignerTimes(lesson);
  const source = sourceFor(lesson);
  const fallback = source && (!pc || pc.missing.length) ? timeLesson(lesson, source.events, source.voice) : null;
  if (!pc && !fallback) {
    report.push(`${lesson.id.padEnd(44)} -- no word-by-word source (manual caption lines or none)`);
    continue;
  }
  const times: Record<string, number[]> = {};
  const missing: string[] = [];
  let fromFallback = 0;
  for (const s of lesson.sentences) {
    const t = pc?.times[s.id] ?? fallback?.times[s.id];
    if (t) {
      times[s.id] = t;
      timedWords += t.length;
      if (!pc?.times[s.id]) fromFallback++;
      continue;
    }
    const why = [
      pc && `PC aligner: ${pc.missing.find((m) => m.id === s.id)?.why}`,
      fallback && `${source!.kind}: ${fallback.missing.find((m) => m.id === s.id)?.why}`,
    ].filter(Boolean);
    missing.push(`    left out ${s.id}: ${why.join(" / ")}`);
  }
  Object.assign(all, times);
  const kind = pc ? (fromFallback ? `PC+${source!.kind}` : "PC") : source!.kind;
  report.push(
    `${lesson.id.padEnd(44)} ${kind.padEnd(16)} ${Object.keys(times).length}/${lesson.sentences.length} sentences`,
  );
  report.push(...missing);
}
console.log(report.join("\n"));
console.log(
  `\n${Object.keys(all).length} sentences timed, ${timedWords} of ${totalWords} words (${((timedWords / totalWords) * 100).toFixed(0)}%)`,
);

const sorted = Object.fromEntries(
  Object.keys(all)
    .sort()
    .map((k) => [k, all[k]!]),
);
const text = `${JSON.stringify(sorted)
  .replace(/^\{/, "{\n  ")
  .replace(/\],"/g, '],\n  "')
  .replace(/\]\}$/, "]\n}")}\n`;
if (args.includes("--check")) {
  const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (now !== text) {
    console.error("word-times.json is out of date: run npx tsx scripts/video-prep/word-times.ts");
    process.exit(1);
  }
  console.log("word-times.json is up to date");
} else {
  fs.writeFileSync(OUT, text);
  console.log(`written ${OUT}`);
}
