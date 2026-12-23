import type { SupportLocale } from "@/lib/i18n/locales";

// --- Level progression: levels (per mode) roll up into named tiers. ---
//
// Tiers are a display concept only — which lessons belong to a *level* is
// still driven by LessonUnit.level (see src/data/units.ts). This table just
// says which levels count as "Beginner" vs "Intermediate" vs "Advanced", so
// growing a mode from 3 levels to 9 is a one-line edit here, not a UI change.

export type Difficulty = "beginner" | "intermediate" | "advanced" | "expert";

interface TierConfig {
  tier: Difficulty;
  label: string;
  labelAr: string;
  labelEs: string;
  labelTr: string;
  /** Levels up to and including this number belong to the tier. */
  maxLevel: number;
}

const TIERS: TierConfig[] = [
  {
    tier: "beginner",
    label: "Beginner",
    labelAr: "مبتدئ",
    labelEs: "Principiante",
    labelTr: "Başlangıç",
    maxLevel: 1,
  },
  {
    tier: "intermediate",
    label: "Intermediate",
    labelAr: "متوسط",
    labelEs: "Intermedio",
    labelTr: "Orta Seviye",
    maxLevel: 2,
  },
  {
    tier: "advanced",
    label: "Advanced",
    labelAr: "متقدم",
    labelEs: "Avanzado",
    labelTr: "İleri Seviye",
    maxLevel: 3,
  },
  {
    // Above Advanced (C1): today only Stories has a level 4, so nothing else in the app reaches it.
    tier: "expert",
    label: "Expert",
    labelAr: "خبير",
    labelEs: "Experto",
    labelTr: "Uzman",
    maxLevel: Infinity,
  },
];

const FALLBACK_TIER = TIERS[TIERS.length - 1] as TierConfig;

export function difficultyForLevel(level: number): Difficulty {
  return (TIERS.find((tier) => level <= tier.maxLevel) ?? FALLBACK_TIER).tier;
}

export function tierLabel(difficulty: Difficulty): {
  label: string;
  labelAr: string;
  labelEs: string;
  labelTr: string;
} {
  const config = TIERS.find((tier) => tier.tier === difficulty) ?? FALLBACK_TIER;
  return {
    label: config.label,
    labelAr: config.labelAr,
    labelEs: config.labelEs,
    labelTr: config.labelTr,
  };
}

/**
 * Picks the tier label for the given support locale — never English, since
 * the tier badge is always learner-support text, not lesson content. A
 * switch with an exhaustiveness check rather than a locale === "ar" ? ... :
 * ... ternary on purpose: TierConfig only has labelAr/labelEs fields (no
 * generic per-locale map), so there's no safe value to fall back to for a
 * locale this config doesn't have a field for — better to fail loudly (and,
 * since `locale` is typed SupportLocale, to fail to *compile* the moment a
 * third locale is added) than to silently return the wrong language.
 */
export function tierSupportLabel(difficulty: Difficulty, locale: SupportLocale): string {
  const config = tierLabel(difficulty);
  switch (locale) {
    case "ar":
      return config.labelAr;
    case "es":
      return config.labelEs;
    case "tr":
      return config.labelTr;
    default: {
      const exhaustive: never = locale;
      throw new Error(`tierSupportLabel: unhandled locale "${exhaustive}"`);
    }
  }
}

/**
 * Level titles follow "<name> — <CEFR code>" (e.g. "متقدم — B2+" — see
 * src/data/units.ts). Rendered as one opaque string inside a dir="rtl"
 * element, the trailing CEFR code's own "+"/"-" has no strong character
 * after it, so the Unicode bidi algorithm falls back to the surrounding
 * RTL paragraph direction for it — visually reordering "B2+" as "+B2"
 * (the same class of bug already fixed elsewhere in this codebase by
 * isolating a numeric/symbol fragment in its own dir="ltr" span, e.g.
 * stories-library.tsx's CEFR_BY_TIER badge). Splitting the code out lets
 * the caller render it in its own dir="ltr" span instead, without
 * affecting titles that don't follow this convention (code is null then,
 * and the original string renders completely unchanged).
 */
/**
 * The CEFR codes the levels are shown with under the "cefrLevels" permission: what the lessons really
 * are, with no overlap and no C1 we have no content for. Beginner A1–A2, Intermediate B1, Advanced B2,
 * and the Stories' level 4 (rare words, still B2) B2+.
 */
const CEFR_LEVEL_CODES: Record<number, string> = { 1: "A1–A2", 2: "B1", 3: "B2", 4: "B2+" };

/** A level's CEFR code under "cefrLevels" (levels past 4 read as 4, below 1 as 1). */
export function cefrLevelCode(level: number): string {
  return CEFR_LEVEL_CODES[Math.min(Math.max(Math.round(level), 1), 4)]!;
}

/** A level of the words road: its fourth, unlike the Stories', is C1 words (permission wordsLongRoad). */
export function roadLevelCode(level: number): string {
  return level === 4 ? "C1" : cefrLevelCode(level);
}

/** The same code for a tier ("expert" is the Stories' level 4). */
export function cefrTierCode(difficulty: Difficulty): string {
  const level = { beginner: 1, intermediate: 2, advanced: 3, expert: 4 }[difficulty];
  return cefrLevelCode(level);
}

/**
 * The short CEFR label of a course level for chips and strips: "Beginner A1" → "A1", "Intermediate A2-B1" →
 * "A2–B1". A title without a code is returned whole.
 */
export function levelCodeOf(title: string): string {
  const { code } = splitLevelTitle(title);
  if (code) return code;
  const match = title.match(/[ABC][12](?:s*[-–]s*[ABC][12])?s*$/);
  return match ? match[0].replace(/s*[-–]s*/, "–") : title;
}

export function splitLevelTitle(title: string): { label: string; code: string | null } {
  const separator = " — ";
  const index = title.lastIndexOf(separator);
  if (index === -1) return { label: title, code: null };
  return { label: title.slice(0, index), code: title.slice(index + separator.length) };
}

/** Average words-per-minute a learner types at while still reading/absorbing new sentences — deliberately slower than free-typing speed. */
const LEARNING_WPM = 20;

/** Rough reading+typing time for a lesson (or any other typed unit — e.g. a book section — with the same shape), derived from its content rather than authored per lesson. */
export function estimateMinutes(unit: { sentences: { en: string }[] }): number {
  const words = unit.sentences.reduce(
    (total, sentence) => total + sentence.en.split(/\s+/).length,
    0,
  );
  return minutesForWords(words);
}

/** Minutes for a lesson of this many words at the learning pace (never less than one). */
export function minutesForWords(words: number): number {
  return Math.max(1, Math.round(words / LEARNING_WPM));
}
