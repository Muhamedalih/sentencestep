/**
 * The end of a series' first season (permission seasonEnd): when the second season of each series
 * starts, the series a learner can try while waiting, and the time left. Pure and small, so the
 * finish page and Home's corner can both use it in the browser.
 */

import type { SupportLocale } from "@/lib/i18n/locales";
import { PASSAGE_SERIES, type PassageSeries } from "@/lib/passages/series";
import { PASSAGE_LEVELS, type PassageLevel } from "@/lib/passages/types";

/**
 * When the second season of each series starts (09:00 Baghdad), or null while no date is set (the
 * screens then say «soon»). The dates are the 30-day plan's (2026-12-03): they must be confirmed
 * before the permission is opened to learners.
 */
export const SEASON_TWO_STARTS: Record<string, string | null> = {
  "red-book": "2026-12-10T06:00:00Z",
  "painted-house": "2026-12-14T06:00:00Z",
  "seven-days-of-snow": "2026-12-19T06:00:00Z",
  "the-seventh-lock": "2026-12-23T06:00:00Z",
};

/** What the finish page of a season's last episode shows; built on the server (seasonEndFor). */
export interface SeasonEnd {
  seriesId: string;
  seriesTitle: string;
  level: PassageLevel;
  episodes: number;
  /** The scenes of the season's episodes together. */
  scenes: number;
  /** The words the season's episodes bring together. */
  words: number;
  /** When the second season starts, or null while it has no date. */
  startsAt: string | null;
  /** The first episode of the nearest other level's series (free for everyone), or null. */
  neighbour: { seriesId: string; passageId: string; title: string; level: PassageLevel } | null;
}

/** The second season's start, if it has a date that is still ahead. */
export function seasonTwoStart(seriesId: string, now: Date): Date | null {
  const iso = SEASON_TWO_STARTS[seriesId];
  if (!iso) return null;
  const at = new Date(iso);
  return at.getTime() > now.getTime() ? at : null;
}

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/** Whole days, hours, minutes and seconds until `at` (never below zero). */
export function timeLeft(at: Date, now: Date): TimeLeft {
  const total = Math.max(0, Math.floor((at.getTime() - now.getTime()) / 1000));
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** The series of the next level up, or of the level below for the last level. */
export function neighbourSeries(seriesId: string): PassageSeries | null {
  const own = PASSAGE_SERIES.find((series) => series.id === seriesId);
  if (!own) return null;
  const index = PASSAGE_LEVELS.indexOf(own.level);
  const levelOf = (at: number) => PASSAGE_LEVELS[at];
  for (const at of [index + 1, index - 1]) {
    const level = levelOf(at);
    const found = level ? PASSAGE_SERIES.find((series) => series.level === level) : undefined;
    if (found && found.episodes.length > 0) return found;
  }
  return null;
}

/** The series a passage is the last written episode of, when the season is complete. */
export function seasonFinaleOf(passageId: string): PassageSeries | null {
  return (
    PASSAGE_SERIES.find(
      (series) =>
        series.episodes.length === series.total &&
        series.episodes[series.episodes.length - 1]?.passageId === passageId,
    ) ?? null
  );
}

const INTL_TAG: Record<SupportLocale, string> = { ar: "ar-u-nu-latn", es: "es", tr: "tr" };

/** «Thursday 10 December», in Baghdad time and the learner's language. */
export function startDayLabel(at: Date, locale: SupportLocale | null | undefined): string {
  return new Intl.DateTimeFormat(locale ? INTL_TAG[locale] : "en", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Asia/Baghdad",
  }).format(at);
}

/** «9:00 صباحاً» / «9:00 AM»: the hour it starts, in Baghdad time. */
export function startTimeLabel(at: Date, locale: SupportLocale | null | undefined): string {
  if (locale === "ar") {
    const parts = new Intl.DateTimeFormat("en", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Baghdad",
    }).formatToParts(at);
    const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
    return `${part("hour")}:${part("minute")} ${part("dayPeriod") === "AM" ? "صباحاً" : "مساءً"}`;
  }
  return new Intl.DateTimeFormat(locale ? INTL_TAG[locale] : "en", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Baghdad",
  }).format(at);
}
