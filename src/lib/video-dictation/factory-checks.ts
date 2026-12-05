import { bareWord, splitWords } from "./words";

/**
 * The four automatic checks of Admin > Video factory (the approved mock-up of 2026-12-04) and the
 * quality score. Plain functions: the check panel runs them on every edit, and the publish action runs
 * them again on the server, so a lesson that fails them can never be published.
 *
 * The evidence comes from the owner's PC (scripts/video-factory/prepare.py): the video's own manual
 * captions when it has them (the lesson's text is copied from them) and the stretches where the
 * separated voice track is loud (somebody speaks).
 */

export interface CaptionCue {
  /** Start and end in seconds, as YouTube's captions give them. */
  s: number;
  e: number;
  /** The text, cleaned the same way as the lesson's (sound tags dropped, numbers spelled). */
  t: string;
}

export interface FactoryEvidence {
  /** Where the lesson's English came from. */
  text: "captions" | "speech";
  /** With captions: the video's manual ones or YouTube's automatic ones. */
  captions?: "manual" | "auto" | null;
  /** What the Admin asked for (rows made before the choice have none: they asked for captions). */
  asked?: "captions" | "speech";
  cues?: CaptionCue[];
  /** [start, end] of every stretch where the voice track is loud. */
  speech?: [number, number][];
  /** Spots an Admin listened to and marked "OK as it is". */
  ok?: string[];
}

export interface CheckedSentence {
  id: string;
  startSeconds: number;
  endSeconds: number;
  en: string;
  starts: number[] | null;
}

export type CheckId = 1 | 2 | 3 | 4;

export interface Spot {
  /** Stable while the lesson does not change there (an "OK" is kept by it). */
  key: string;
  check: CheckId;
  /** Where to play from. */
  at: number;
  to: number;
  message: string;
  /** A spot that can only be fixed, never waved through (times out of order, a word outside its sentence). */
  blocker: boolean;
  /** Caption text that has no sentence: the panel offers to add it as a line. */
  add?: { start: number; end: number; en: string };
  /** Marked "OK as it is" by an Admin. */
  ok: boolean;
}

export interface CheckResult {
  id: CheckId;
  label: string;
  pass: boolean;
  detail: string;
}

export interface FactoryReport {
  checks: CheckResult[];
  spots: Spot[];
  /** 0..100: 100 minus the open spots' weight. */
  score: number;
  /** Publishing needs every check passed (open spots only of the kind an Admin may mark OK)… */
  passed: boolean;
}

/** The score a lesson needs before it can be published. */
export const PASS_SCORE = 90;

/** Speech this long (s) with no sentence over it is a gap. */
const GAP_SECONDS = 1.5;
/** A sentence covers this much before and after its stop times. */
const COVER_PAD = 0.3;
/** The shortest a sentence may last for each of its words (s). */
const SECONDS_PER_WORD = 0.08;
/** A word may start this far outside its sentence (rounding of the stops). */
const WORD_SLACK = 0.05;
/** Two words of one sentence this far apart (s): one of them is probably timed in the wrong place. */
const FAR_WORD = 3;

const WEIGHT: Record<CheckId, number> = { 1: 8, 2: 8, 3: 15, 4: 5 };

const round = (n: number) => Math.round(n * 100) / 100;
const tokens = (text: string) => splitWords(text).map(bareWord).filter(Boolean);

interface Token {
  word: string;
  /** For a lesson token: the sentence's index. For a caption token: the cue's index. */
  from: number;
}

/**
 * Longest common subsequence of two token lists: for each token, whether it has a partner on the other
 * side. Dynamic programming over two short lists (a few hundred to a few thousand words).
 */
function matched(a: Token[], b: Token[]): [boolean[], boolean[]] {
  const n = a.length;
  const m = b.length;
  const table = new Uint16Array((n + 1) * (m + 1));
  for (let i = n - 1; i >= 0; i -= 1)
    for (let j = m - 1; j >= 0; j -= 1)
      table[i * (m + 1) + j] =
        a[i]!.word === b[j]!.word
          ? table[(i + 1) * (m + 1) + j + 1]! + 1
          : Math.max(table[(i + 1) * (m + 1) + j]!, table[i * (m + 1) + j + 1]!);
  const inA = new Array<boolean>(n).fill(false);
  const inB = new Array<boolean>(m).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i]!.word === b[j]!.word) {
      inA[i] = true;
      inB[j] = true;
      i += 1;
      j += 1;
    } else if (table[(i + 1) * (m + 1) + j]! >= table[i * (m + 1) + j + 1]!) i += 1;
    else j += 1;
  }
  return [inA, inB];
}

/** The parts of [from, to] no interval in `cover` reaches. */
function uncovered(from: number, to: number, cover: [number, number][]): [number, number][] {
  const out: [number, number][] = [];
  let at = from;
  for (const [s, e] of cover) {
    if (e <= at) continue;
    if (s >= to) break;
    if (s > at) out.push([at, s]);
    at = Math.max(at, e);
    if (at >= to) break;
  }
  if (at < to) out.push([at, to]);
  return out;
}

export function checkFactoryLesson(
  sentences: readonly CheckedSentence[],
  evidence: FactoryEvidence | null,
): FactoryReport {
  const ok = new Set(evidence?.ok ?? []);
  const spots: Omit<Spot, "ok">[] = [];
  const cues = evidence?.text === "captions" ? (evidence.cues ?? []) : [];

  // 1 · The text is the captions' text, word for word; no word said twice in a row by mistake. Words
  // joined by a hyphen or a comma are repeated on purpose ("Chugga -chugga", "Ha -ha -ha", "No, no").
  sentences.forEach((s) => {
    const raw = splitWords(s.en).filter((word) => bareWord(word));
    const words = raw.map(bareWord);
    for (let at = 1; at < words.length; at += 1)
      if (
        words[at] === words[at - 1] &&
        words[at]!.length > 1 &&
        !/^[-‐–]/.test(raw[at]!) &&
        !/[-‐–,]$/.test(raw[at - 1]!)
      )
        spots.push({
          key: `1:repeat:${s.id}:${at}`,
          check: 1,
          at: s.startSeconds,
          to: s.endSeconds,
          message: `“${s.en}” — “${words[at]}” twice in a row`,
          blocker: false,
        });
  });
  if (cues.length > 0) {
    const mine: Token[] = sentences.flatMap((s, from) =>
      tokens(s.en).map((word) => ({ word, from })),
    );
    const theirs: Token[] = cues.flatMap((c, from) => tokens(c.t).map((word) => ({ word, from })));
    const [mineOk, theirsOk] = matched(mine, theirs);
    const extra = new Map<number, string[]>();
    mine.forEach((token, at) => {
      if (!mineOk[at]) extra.set(token.from, [...(extra.get(token.from) ?? []), token.word]);
    });
    for (const [from, words] of extra) {
      const s = sentences[from]!;
      spots.push({
        key: `1:extra:${s.id}:${words.join("+")}`,
        check: 1,
        at: s.startSeconds,
        to: s.endSeconds,
        message: `“${s.en}” — not in the captions: ${words.map((w) => `“${w}”`).join(", ")}`,
        blocker: false,
      });
    }
    const missing = new Map<number, string[]>();
    theirs.forEach((token, at) => {
      if (!theirsOk[at]) missing.set(token.from, [...(missing.get(token.from) ?? []), token.word]);
    });
    for (const [from, words] of missing) {
      const c = cues[from]!;
      const whole = words.length === tokens(c.t).length;
      spots.push({
        key: `1:missing:${round(c.s)}:${words.join("+")}`,
        check: 1,
        at: c.s,
        to: c.e,
        message: whole
          ? `${round(c.s)} — captions say “${c.t}”: no sentence has it`
          : `${round(c.s)} — captions say “${c.t}”: missing ${words.map((w) => `“${w}”`).join(", ")}`,
        blocker: false,
        ...(whole ? { add: { start: round(c.s), end: round(c.e), en: c.t } } : {}),
      });
    }
  } else if (evidence?.text !== "captions") {
    spots.push({
      key: "1:no-captions",
      check: 1,
      at: sentences[0]?.startSeconds ?? 0,
      to: sentences[0]?.endSeconds ?? 0,
      message:
        evidence?.asked === "speech"
          ? "The text was written by our speech system (as you chose): listen to it once"
          : "The video has no captions: the text was written by speech recognition",
      blocker: false,
    });
  }

  // 2 · Every stretch somebody speaks has a sentence over it.
  const cover = sentences
    .map((s): [number, number] => [s.startSeconds - COVER_PAD, s.endSeconds + COVER_PAD])
    .sort((a, b) => a[0] - b[0]);
  // With captions, a caption line is what counts as speech (the loud voice track also holds laughs,
  // shouts and singing the captions rightly leave out); without them, the voice track's loud stretches.
  const heard: [number, number][] = (
    cues.length > 0 ? cues.map((c): [number, number] => [c.s, c.e]) : [...(evidence?.speech ?? [])]
  ).sort((a, b) => a[0] - b[0]);
  const gaps: [number, number][] = [];
  // A caption stays on screen longer than it is said: with captions only a line no sentence reaches at
  // all is a gap (check 1 already asks that every caption word is in a sentence).
  if (cues.length > 0) {
    for (const [s, e] of heard)
      if (!cover.some(([a, b]) => a < e && b > s)) {
        const prev = gaps[gaps.length - 1];
        if (prev && s - prev[1] < 0.5) prev[1] = Math.max(prev[1], e);
        else gaps.push([s, e]);
      }
  } else
    for (const [s, e] of heard)
      for (const [a, b] of uncovered(s, e, cover)) {
        const prev = gaps[gaps.length - 1];
        if (prev && a - prev[1] < 0.5) prev[1] = Math.max(prev[1], b);
        else gaps.push([a, b]);
      }
  for (const [a, b] of gaps)
    if (b - a >= GAP_SECONDS)
      spots.push({
        key: `2:gap:${Math.round(a)}`,
        check: 2,
        at: a,
        to: b,
        message: `${round(a)} → ${round(b)} — speech with no sentence (${Math.round(b - a)} s)`,
        blocker: false,
      });

  // 3 · The stops are in order, never overlap, and each sentence is long enough for its words.
  sentences.forEach((s, at) => {
    const prev = sentences[at - 1];
    const count = splitWords(s.en).length;
    let problem: string | null = null;
    if (!(s.endSeconds > s.startSeconds)) problem = "ends before it starts";
    else if (prev && s.startSeconds < prev.endSeconds - 0.01)
      problem = "starts before the sentence above ends";
    else if (s.endSeconds - s.startSeconds < count * SECONDS_PER_WORD)
      problem = `too short for ${count} words`;
    if (problem)
      spots.push({
        key: `3:${s.id}`,
        check: 3,
        at: s.startSeconds,
        to: s.endSeconds,
        message: `${round(s.startSeconds)} · “${s.en}” — ${problem}`,
        blocker: true,
      });
  });

  // 4 · Every word's time is inside its sentence, in order.
  let timed = 0;
  let all = 0;
  sentences.forEach((s) => {
    const count = splitWords(s.en).length;
    all += count;
    if (!s.starts || s.starts.length !== count) {
      spots.push({
        key: `4:untimed:${s.id}`,
        check: 4,
        at: s.startSeconds,
        to: s.endSeconds,
        message: `${round(s.startSeconds)} · “${s.en}” — no word times (no word lights up)`,
        blocker: false,
      });
      return;
    }
    timed += count;
    const bad = s.starts.findIndex(
      (t, at) =>
        t < s.startSeconds - WORD_SLACK ||
        t > s.endSeconds + WORD_SLACK ||
        (at > 0 && t < s.starts![at - 1]!),
    );
    const apart = s.starts.findIndex((t, at) => at > 0 && t - s.starts![at - 1]! > FAR_WORD);
    if (bad < 0 && apart > 0)
      spots.push({
        key: `4:apart:${s.id}:${apart}`,
        check: 4,
        at: s.startSeconds,
        to: s.endSeconds,
        message: `${round(s.startSeconds)} · “${s.en}” — ${Math.round(s.starts[apart]! - s.starts[apart - 1]!)} s between “${splitWords(s.en)[apart - 1]}” and “${splitWords(s.en)[apart]}”`,
        blocker: false,
      });
    if (bad >= 0)
      spots.push({
        key: `4:outside:${s.id}`,
        check: 4,
        at: s.startSeconds,
        to: s.endSeconds,
        message: `${round(s.startSeconds)} · “${s.en}” — “${splitWords(s.en)[bad]}” is timed outside its sentence`,
        blocker: true,
      });
  });

  const done = spots.map((spot) => ({ ...spot, ok: !spot.blocker && ok.has(spot.key) }));
  const open = (id: CheckId) => done.filter((spot) => spot.check === id && !spot.ok);
  const detail = (id: CheckId, pass: string) => {
    const n = open(id).length;
    return n === 0 ? pass : `${n} to fix`;
  };
  const checks: CheckResult[] = [
    {
      id: 1,
      label: cues.length > 0 ? "Text = captions word for word" : "Text has no repeated words",
      pass: open(1).length === 0,
      detail: detail(1, "pass"),
    },
    {
      id: 2,
      label: "Every spoken part has a sentence",
      pass: open(2).length === 0,
      detail: detail(2, "pass"),
    },
    {
      id: 3,
      label: "Times in order, no overlap",
      pass: open(3).length === 0,
      detail: detail(3, "pass"),
    },
    {
      id: 4,
      label: "Words timed inside their sentence",
      pass: open(4).length === 0,
      detail: open(4).length === 0 ? `${timed}/${all}` : `${open(4).length} to fix`,
    },
  ];
  const score = Math.max(
    0,
    100 - done.filter((spot) => !spot.ok).reduce((sum, spot) => sum + WEIGHT[spot.check], 0),
  );
  return {
    checks,
    spots: done.sort((a, b) => a.at - b.at),
    score,
    passed: checks.every((check) => check.pass) && score >= PASS_SCORE,
  };
}

/** The evidence column as stored, or null when the row has none (made before the checks existed). */
export function evidenceFrom(value: unknown): FactoryEvidence | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Partial<FactoryEvidence>;
  const number = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);
  return {
    text: raw.text === "captions" ? "captions" : "speech",
    captions: raw.captions === "manual" || raw.captions === "auto" ? raw.captions : null,
    asked: raw.asked === "speech" ? "speech" : "captions",
    cues: Array.isArray(raw.cues)
      ? raw.cues.filter((c) => c && number(c.s) && number(c.e) && typeof c.t === "string")
      : [],
    speech: Array.isArray(raw.speech)
      ? raw.speech.filter(
          (p): p is [number, number] => Array.isArray(p) && number(p[0]) && number(p[1]),
        )
      : [],
    ok: Array.isArray(raw.ok) ? raw.ok.filter((k): k is string => typeof k === "string") : [],
  };
}
