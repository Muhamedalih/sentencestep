import { STORY_TARGET_VOCABULARY } from "@/lib/content/story-target-vocabulary";
import type { SupportLocale } from "@/lib/i18n/locales";
import type { Lesson, VocabularyItem } from "@/types/content";

/**
 * Story word quiz — the "pick the meaning" question a Story asks right after
 * the sentence that holds one of its target words (isolated feature — safe to
 * delete this file, its test, StoryWordQuiz, and the `wordQuiz` wiring in
 * LessonSession and the lesson page, without touching anything else).
 *
 * Nothing new is authored here. Each question is one of the lesson's own
 * target words (`Lesson.vocabulary` — the curated 2-3 words, or the derived
 * ones for older stories) with its existing gloss in the learner's support
 * language (Arabic, Spanish or Turkish) as the right answer; the wrong answers
 * are glosses in that same language of other stories' curated target words
 * (STORY_TARGET_VOCABULARY). Given the same lesson it always returns the same
 * questions in the same order — no randomness, no I/O — so the server render,
 * a reload and every learner see the same quiz.
 */

export const QUIZ_OPTION_COUNT = 4;

/** The curated stories have 2-3 target words; an older story's derived list can run to six, which would be a quiz after every other sentence — so a story asks about its best three at most. */
export const MAX_QUESTIONS_PER_STORY = 3;

/** How many of the closest-in-level glosses the wrong answers are drawn from, so they read as words of the same difficulty rather than anything in the catalog. */
const NEARBY_CANDIDATES = 24;

export interface StoryWordQuizQuestion {
  /** `${lessonId}::${word}` — also the contentId the word's pronunciation clip is stored under (see "story_vocab_word" in voice-audio.ts), so the quiz plays the exact clip the words screen does. */
  id: string;
  word: string;
  /** The sentence this question follows: the first one in the story that contains `word`. */
  sentenceId: string;
  /** Meanings in the learner's support language, in display order — the right one among wrong ones. */
  options: string[];
  answerIndex: number;
}

interface PoolEntry {
  en: string;
  /** The gloss in the pool's language. */
  gloss: string;
  storyNo: number;
}

function stripPunctuation(word: string): string {
  return word.replace(/^[^\p{L}']+|[^\p{L}']+$/gu, "");
}

function storyNumber(lessonId: string): number {
  const match = /^story-(\d+)$/.exec(lessonId);
  return match ? Number(match[1]) : 0;
}

/**
 * Whether a gloss reads as a verb — a wrong answer of the same kind keeps the
 * question from being solved by its shape alone. Arabic verbs are in the form
 * "يطير", Spanish ones are infinitives ("volar", "rendirse", "pedir prestado")
 * and Turkish ones end in -mak/-mek ("uçmak", "pes etmek"). A preference only:
 * a noun of the same shape just lands in the other group.
 */
function isVerbGloss(gloss: string, locale: SupportLocale): boolean {
  if (locale === "es") return /^\p{L}+(ar|er|ir|ír)(se)?$/u.test(gloss.split(/\s+/)[0] ?? "");
  if (locale === "tr") return /(mak|mek)$/.test(gloss);
  return gloss.startsWith("ي") && gloss.length > 2;
}

/** Little words two Spanish or Turkish glosses can share without being near-synonyms ("de", "la", "etmek"). */
const FUNCTION_WORDS: Record<SupportLocale, ReadonlySet<string>> = {
  ar: new Set(),
  es: new Set([
    "de",
    "del",
    "la",
    "el",
    "los",
    "las",
    "a",
    "al",
    "en",
    "con",
    "por",
    "un",
    "una",
    "y",
    "que",
    "se",
    "sí",
    "mismo",
  ]),
  tr: new Set(["bir", "ve", "ile", "çok", "daha", "etmek", "olmak", "yapmak", "vermek", "almak"]),
};

/** Two glosses that share a word ("حنين" and "حنين للوطن", "valer la pena" and "que vale la pena") are near-synonyms: offered together, a learner who knows the word could still be marked wrong. */
function sharesWord(a: string, b: string, locale: SupportLocale): boolean {
  const skip = FUNCTION_WORDS[locale];
  const words = new Set(a.toLowerCase().split(/\s+/));
  return b
    .toLowerCase()
    .split(/\s+/)
    .some((word) => !skip.has(word) && words.has(word));
}

/** A vocabulary item's gloss in the given support language — Spanish/Turkish only when that word has one, never another language's. */
function glossFor(item: Pick<VocabularyItem, "ar" | "es" | "tr">, locale: SupportLocale): string {
  if (locale === "es") return item.es ?? "";
  if (locale === "tr") return item.tr ?? "";
  return item.ar;
}

/**
 * Every curated target word, one entry per distinct gloss in one language: two
 * English words can share one ("drops" and "fall" are both يسقط / caer /
 * düşmek), and a gloss that appears twice among the options would be two right
 * answers. Built once per language, on first use.
 */
const POOLS = new Map<SupportLocale, readonly PoolEntry[]>();

function poolFor(locale: SupportLocale): readonly PoolEntry[] {
  const cached = POOLS.get(locale);
  if (cached) return cached;
  const seen = new Set<string>();
  const entries: PoolEntry[] = [];
  for (const [lessonId, words] of Object.entries(STORY_TARGET_VOCABULARY)) {
    const storyNo = storyNumber(lessonId);
    for (const word of words) {
      const gloss = glossFor(word, locale).trim();
      if (!gloss || seen.has(gloss.toLowerCase())) continue;
      seen.add(gloss.toLowerCase());
      entries.push({ en: word.en, gloss, storyNo });
    }
  }
  POOLS.set(locale, entries);
  return entries;
}

/** FNV-1a — a tiny stable string hash, so a question's wrong answers and option order depend only on its own id. */
function hashString(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Fisher-Yates over mulberry32 — a seeded shuffle, so the same seed always gives the same order. */
function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

/**
 * Wrong answers for one word: glosses of other curated words, never the right
 * gloss itself, a near-synonym of it (see sharesWord), or another entry for
 * the same English word. Same kind
 * (verb / not) first, then the nearest in story number — i.e. in difficulty,
 * since the curated catalog is ordered by level — and a seeded pick among
 * those so different words don't all get the same three.
 */
function pickDistractors(
  word: { en: string; gloss: string },
  locale: SupportLocale,
  storyNo: number,
  seed: number,
  count: number,
): string[] {
  const wantsVerb = isVerbGloss(word.gloss, locale);
  const english = word.en.toLowerCase();
  const nearest = poolFor(locale)
    .filter(
      (entry) => entry.en.toLowerCase() !== english && !sharesWord(entry.gloss, word.gloss, locale),
    )
    .map((entry) => ({
      entry,
      rank:
        Math.abs(entry.storyNo - storyNo) +
        (isVerbGloss(entry.gloss, locale) === wantsVerb ? 0 : 1000),
    }))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, Math.max(NEARBY_CANDIDATES, count));
  return seededShuffle(nearest, seed)
    .slice(0, count)
    .map(({ entry }) => entry.gloss);
}

/**
 * One question per target word of the lesson (the first MAX_QUESTIONS_PER_STORY
 * of them — `vocabulary` is already best-first), in story order. A word that
 * never appears in the sentences, or has no usable gloss in the learner's
 * language (empty, or just the English word again), is skipped rather than
 * asked badly — a Spanish or Turkish learner is never shown Arabic; a word
 * that appears in several sentences is asked once, after the first.
 */
export function buildStoryWordQuiz(
  lesson: Pick<Lesson, "id" | "sentences" | "vocabulary">,
  locale: SupportLocale = "ar",
): StoryWordQuizQuestion[] {
  const storyNo = storyNumber(lesson.id);
  const asked = new Set<string>();
  const questions: { question: StoryWordQuizQuestion; position: number }[] = [];

  for (const item of lesson.vocabulary ?? []) {
    if (questions.length === MAX_QUESTIONS_PER_STORY) break;
    const word = item.en.trim();
    const meaning = glossFor(item, locale).trim();
    const key = word.toLowerCase();
    if (!word || !meaning || meaning.toLowerCase() === key || asked.has(key)) continue;

    const position = lesson.sentences.findIndex((candidate) =>
      candidate.en.split(/\s+/).some((raw) => stripPunctuation(raw).toLowerCase() === key),
    );
    const sentence = lesson.sentences[position];
    if (!sentence) continue;

    const id = `${lesson.id}::${item.en}`;
    const seed = hashString(id);
    const distractors = pickDistractors(
      { en: word, gloss: meaning },
      locale,
      storyNo,
      seed,
      QUIZ_OPTION_COUNT - 1,
    );
    if (distractors.length < QUIZ_OPTION_COUNT - 1) continue;

    asked.add(key);
    const options = seededShuffle([meaning, ...distractors], seed ^ 0x9e3779b9);
    questions.push({
      position,
      question: {
        id,
        word: item.en,
        sentenceId: sentence.id,
        options,
        answerIndex: options.indexOf(meaning),
      },
    });
  }

  return questions.sort((a, b) => a.position - b.position).map(({ question }) => question);
}
