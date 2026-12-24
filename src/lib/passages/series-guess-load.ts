import { cookies } from "next/headers";

import type {
  EpisodeSale,
  PassageSeriesStages,
  SeriesAsk,
  SeriesPreview,
} from "@/components/passages/series-stage-props";
import { PASSAGE_SEEDS } from "@/data/passages";
import esTable from "@/data/passages/i18n/es.json";
import trTable from "@/data/passages/i18n/tr.json";
import { SERIES_GUESSES, type SeriesGuess } from "@/data/passages/series-guesses";
import { localISODateInTimeZone, TIMEZONE_COOKIE } from "@/lib/features/learner-date";
import type { SupportLocale } from "@/lib/i18n/locales";
import { guessAfter, guessAnsweredBy, opensTomorrow } from "@/lib/passages/series-guess";
import { episodeOf } from "@/lib/passages/series";
import type { PassageProgress } from "@/lib/passages/types";
import { reminderSendsPerRun } from "@/lib/session-end/reminder";

function remindersOn(): boolean {
  return reminderSendsPerRun(process.env.SESSION_REMINDER_MAX_PER_RUN) > 0;
}

function askFor(guess: SeriesGuess, locale: SupportLocale | null, tomorrow: boolean): SeriesAsk {
  const asked = episodeOf(guess.after, null)!;
  return {
    guess,
    place: { title: asked.seriesTitle, number: asked.number, total: asked.total },
    question: asked.next,
    questionSupport: locale ? episodeOf(guess.after, locale)!.next : null,
    tomorrow,
    canRemind: remindersOn(),
  };
}

/** How many lines of the next episode its page shows: two read, the third fades. */
const SALE_LINES = 3;

/**
 * The first page of a series episode, for the end of the one before it when the learner cannot open it
 * yet (permission episodeLockSale). From the authored episode, so nothing is read from the database;
 * the lines' support is the learner's language (Spanish and Turkish from their translation lists,
 * where the list's own order is: title, hook, the first part's title, then its lines). Null for an
 * episode that is not in a series.
 */
export function episodeSaleFor(
  passageId: string,
  locale: SupportLocale | null,
  price: string,
): EpisodeSale | null {
  const seed = PASSAGE_SEEDS.find((entry) => entry.slug === passageId);
  const place = episodeOf(passageId, null);
  if (!seed || !place) return null;
  const table =
    locale === "es" || locale === "tr"
      ? ({ es: esTable, tr: trTable } as Record<"es" | "tr", Record<string, string[]>>)[locale][
          passageId
        ]
      : undefined;
  const lines = (seed.sections[0]?.lines ?? []).slice(0, SALE_LINES).map((line, index) => ({
    who: line.who ?? null,
    text: line.en,
    support: locale === "ar" ? line.ar : (table?.[3 + index] ?? null),
  }));
  return {
    number: place.number,
    title: seed.title,
    titleSupport: locale === "ar" ? seed.titleAr : (table?.[0] ?? seed.title),
    lines,
    price,
    next: `/learn/passages/${passageId}`,
  };
}

/**
 * Every guess with both its ends, for the admin's quick try on the Passages page. The lines come from
 * the authored episodes (Arabic only: it is the admin's own tool).
 */
export function seriesPreviews(
  locale: SupportLocale | null,
  /** With the next episode's first page (permission episodeLockSale) for these Premium episodes, at this price. */
  sale?: { premium: ReadonlySet<string>; price: string } | null,
): SeriesPreview[] {
  return SERIES_GUESSES.flatMap((guess) => {
    const next = episodeOf(guess.next, null);
    const line = PASSAGE_SEEDS.find((seed) => seed.slug === guess.next)?.sections[
      guess.reveal.section
    ]?.lines[guess.reveal.line];
    if (!next || !line) return [];
    return [
      {
        ask: {
          ...askFor(guess, locale, true),
          sale: sale?.premium.has(guess.next)
            ? episodeSaleFor(guess.next, locale, sale.price)
            : null,
        },
        place: { title: next.seriesTitle, number: next.number, total: next.total },
        line: line.en,
        lineSupport: locale === "ar" ? line.ar : null,
      },
    ];
  });
}

/**
 * What «What happens next?» (permission seriesGuess) shows on one passage for one signed-in learner,
 * or null for a passage that is in no series. Days are the learner's own (their timezone cookie).
 * Server only.
 */
export async function seriesStagesFor(args: {
  passageId: string;
  locale: SupportLocale | null;
  progress: readonly PassageProgress[];
  /** Permission seriesAskAgain: the question comes at every finish, a next episode already started or not. */
  askAgain?: boolean;
}): Promise<PassageSeriesStages | null> {
  const { passageId, locale, progress, askAgain = false } = args;
  const here = episodeOf(passageId, null);
  if (!here) return null;

  const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const dayOf = (iso: string) =>
    localISODateInTimeZone(timeZone, new Date(iso)) ?? iso.slice(0, 10);
  const todayISO = dayOf(new Date().toISOString());
  const of = (id: string) => progress.find((entry) => entry.passageId === id);
  const ask = (guess: SeriesGuess, tomorrow: boolean) => askFor(guess, locale, tomorrow);

  const answered = guessAnsweredBy(passageId);
  const closed =
    answered &&
    opensTomorrow({
      previousCompletedAt: of(answered.after)?.completedAt,
      sectionsDone: of(passageId)?.sectionsDone ?? 0,
      todayISO,
      dayOf,
    })
      ? ask(answered, true)
      : null;

  const asking = guessAfter(passageId);
  const next = asking ? of(asking.next) : undefined;
  const finished = of(passageId)?.completedAt;
  const nextStarted = Boolean(next?.completedAt || next?.sectionsDone);
  const after =
    asking && (askAgain || !nextStarted)
      ? {
          // Finished now, or earlier today: the next one waits for midnight. Finished before: it is open.
          ...ask(asking, !nextStarted && (!finished || dayOf(finished) === todayISO)),
          askAgain,
        }
      : null;

  return {
    after,
    answers: answered
      ? {
          guess: answered,
          place: { title: here.seriesTitle, number: here.number, total: here.total },
        }
      : null,
    closed,
  };
}
