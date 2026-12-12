import "server-only";

import { cookies } from "next/headers";

import { loadStreakCalendar } from "@/lib/features/home-engagement";
import { localISODateInTimeZone, TIMEZONE_COOKIE } from "@/lib/features/learner-date";
import type { EffectiveFeatures } from "@/lib/features/config";
import { addDays } from "@/lib/features/streak-freeze";
import {
  awayDaysSince,
  buildLines,
  pickSentence,
  type NotebookData,
  type NotebookLine,
} from "@/lib/notebook/model";
import { liveStreakDays } from "@/lib/progress/streak";
import { fetchStreak } from "@/lib/supabase/queries/progress";
import { createClient } from "@/lib/supabase/server";

/** At most this many lessons / episodes are read for their sentences (one per day is all a line needs). */
const MAX_SOURCES = 40;

/** The learner-local day of a timestamp, in the time zone the browser left in its cookie (UTC without one). */
function localDay(timestamp: string, timeZone: string | undefined): string {
  return localISODateInTimeZone(timeZone, new Date(timestamp)) ?? timestamp.slice(0, 10);
}

type Source = { kind: "lesson" | "passage"; id: string; at: string };

/**
 * One sentence for each practised day from `fromISO` on: from the latest lesson attempt or series
 * episode of that day. Four small reads, all on the learner's own rows; any failure only leaves the
 * lines without their sentence.
 */
async function loadDaySentences(
  userId: string,
  fromISO: string,
  timeZone: string | undefined,
): Promise<Map<string, string>> {
  const sentences = new Map<string, string>();
  try {
    const supabase = await createClient();
    // A day earlier in UTC, so a learner east of UTC keeps the first morning of the window.
    const since = `${addDays(fromISO, -1)}T00:00:00Z`;
    const [attempts, passages] = await Promise.all([
      supabase
        .from("lesson_attempts")
        .select("lesson_id, created_at")
        .eq("user_id", userId)
        .gte("created_at", since)
        .order("created_at", { ascending: false })
        .limit(400),
      supabase
        .from("passage_progress")
        .select("passage_id, updated_at")
        .eq("user_id", userId)
        .gte("updated_at", since),
    ]);

    // The latest source of each day.
    const byDay = new Map<string, Source>();
    const consider = (source: Source) => {
      const day = localDay(source.at, timeZone);
      if (day < fromISO) return;
      const current = byDay.get(day);
      if (!current || current.at < source.at) byDay.set(day, source);
    };
    for (const row of attempts.data ?? []) {
      consider({ kind: "lesson", id: row.lesson_id, at: row.created_at });
    }
    for (const row of passages.data ?? []) {
      consider({ kind: "passage", id: row.passage_id, at: row.updated_at });
    }
    if (byDay.size === 0) return sentences;

    const days = [...byDay.entries()].sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, MAX_SOURCES);
    const lessonIds = [
      ...new Set(days.filter(([, s]) => s.kind === "lesson").map(([, s]) => s.id)),
    ];
    const passageIds = [
      ...new Set(days.filter(([, s]) => s.kind === "passage").map(([, s]) => s.id)),
    ];

    const [lessonRows, sectionRows] = await Promise.all([
      lessonIds.length
        ? supabase.from("sentences").select("lesson_id, en").in("lesson_id", lessonIds)
        : Promise.resolve({ data: [] as { lesson_id: string; en: string }[] }),
      passageIds.length
        ? supabase.from("passage_sections").select("id, passage_id").in("passage_id", passageIds)
        : Promise.resolve({ data: [] as { id: string; passage_id: string }[] }),
    ]);
    const sectionToPassage = new Map(
      (sectionRows.data ?? []).map((row) => [row.id, row.passage_id]),
    );
    const passageLines = sectionToPassage.size
      ? await supabase
          .from("passage_sentences")
          .select("section_id, en")
          .in("section_id", [...sectionToPassage.keys()])
      : { data: [] as { section_id: string; en: string }[] };

    const textsBySource = new Map<string, string[]>();
    const add = (key: string, text: string) => {
      const list = textsBySource.get(key);
      if (list) list.push(text);
      else textsBySource.set(key, [text]);
    };
    for (const row of lessonRows.data ?? []) add(`lesson:${row.lesson_id}`, row.en);
    for (const row of passageLines.data ?? []) {
      const passageId = sectionToPassage.get(row.section_id);
      if (passageId) add(`passage:${passageId}`, row.en);
    }

    for (const [day, source] of days) {
      const picked = pickSentence(textsBySource.get(`${source.kind}:${source.id}`) ?? [], day);
      if (picked) sentences.set(day, picked);
    }
  } catch (error) {
    console.error("[notebook] loadDaySentences failed", error);
  }
  return sentences;
}

/**
 * «دفتري» for a signed-in learner: the last `windowDays` days as lines, the streak, and this month's
 * saved pages (the streak freezes). Null when the streak calendar is closed, the learner's day is not
 * known yet (no time-zone cookie: the browser's very first visit), or the read fails: the card is
 * simply not drawn then.
 */
export async function loadNotebook(
  userId: string,
  features: EffectiveFeatures,
  windowDays: number,
): Promise<NotebookData | null> {
  try {
    const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
    const todayISO = localISODateInTimeZone(timeZone);
    if (!todayISO) return null;
    const fromISO = addDays(todayISO, -(windowDays - 1));
    const [calendar, streak, sentences] = await Promise.all([
      loadStreakCalendar(userId, fromISO, todayISO, todayISO, features),
      fetchStreak(userId),
      loadDaySentences(userId, fromISO, timeZone),
    ]);
    if (!calendar) return null;
    const lines = buildLines(calendar.days, sentences, fromISO, todayISO);
    const awayDays = awayDaysSince(streak?.lastActiveDate ?? null, todayISO);
    let lastWritten: NotebookLine | undefined;
    if (awayDays !== null && streak?.lastActiveDate) {
      const day = streak.lastActiveDate;
      lastWritten = {
        day,
        kind: "written",
        sentence: (await loadDaySentences(userId, day, timeZone)).get(day),
        isToday: false,
      };
    }
    return {
      lines,
      days: streak ? liveStreakDays(streak, todayISO) : 0,
      longest: streak?.longestStreak ?? 0,
      freezesRemaining: calendar.freezesRemaining,
      monthlyFreezes: calendar.monthlyFreezes,
      awayDays,
      lastWritten,
    };
  } catch (error) {
    console.error("[notebook] loadNotebook failed", error);
    return null;
  }
}
