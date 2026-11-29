import Link from "next/link";
import { ArrowLeft, ChevronRight, Lock } from "lucide-react";

import { PronunciationButton } from "@/components/learning/pronunciation-button";
import { Button } from "@/components/ui/button";
import type { SupportLocale } from "@/lib/i18n/locales";
import { splitWordHint } from "@/lib/word-lists-hint";
import type { SeriesShelf } from "@/lib/words-series/build";
import type { SeriesEpisodeWords } from "@/lib/words-series/load";
import { seriesWordsStrings } from "@/lib/words-series/strings";

const TAB_HREF = "/learn/word-lists?tab=series";
const REVIEW_HREF = "/learn/words/series-review";

/** The series tab with every finished episode: the count, one review button, then the shelves. */
export function SeriesWordsOverview({
  shelves,
  counts,
  locale,
}: {
  shelves: readonly SeriesShelf[];
  /** passage id -> how many words that episode has. */
  counts: Readonly<Record<string, number>>;
  locale: SupportLocale | null;
}) {
  const s = seriesWordsStrings(locale);
  if (shelves.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <p className="font-medium" dir="auto">
          {s.emptyHeading}
        </p>
        <p className="text-muted-foreground max-w-sm text-sm" dir="auto">
          {s.emptyBody}
        </p>
        <Button asChild>
          <Link href="/learn/passages/series">
            <span dir="auto">{s.openSeries}</span>
          </Link>
        </Button>
      </div>
    );
  }
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="border-border bg-card rounded-2xl border p-4">
        <p className="font-semibold" dir="auto">
          {s.learned(total)}
        </p>
        <Button asChild className="mt-3 w-full">
          <Link href={REVIEW_HREF} prefetch={false}>
            <span dir="auto">{s.reviewAll}</span>
          </Link>
        </Button>
      </div>
      {shelves.map((shelf) => (
        <section key={shelf.seriesId} className="mt-6">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-semibold" dir="auto">
              {shelf.title}
            </h2>
            <span className="text-muted-foreground text-xs" dir="auto">
              {s.episodesDone(shelf.finished.length, shelf.total)}
            </span>
          </div>
          <ul className="mt-2 flex flex-col gap-2">
            {shelf.finished.map((episode) => (
              <li key={episode.passageId}>
                <Link
                  href={`${TAB_HREF}&episode=${episode.passageId}`}
                  prefetch={false}
                  className="border-border bg-card hover:border-primary flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors"
                >
                  <span>
                    <span className="block font-medium" dir="auto">
                      {s.episode(episode.number)}
                    </span>
                    <span className="text-muted-foreground block text-xs" dir="auto">
                      {s.words(counts[episode.passageId] ?? 0)}
                    </span>
                  </span>
                  <ChevronRight className="text-muted-foreground size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
            {shelf.nextNumber !== null && (
              <li className="border-border text-muted-foreground flex items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-3 text-sm">
                <span dir="auto">{s.locked(shelf.nextNumber)}</span>
                <Lock className="size-4 shrink-0" aria-hidden="true" />
              </li>
            )}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** One finished episode's words: each with its sound, its line and its meaning. */
export function SeriesEpisodeView({
  seriesTitle,
  number,
  episode,
  locale,
}: {
  seriesTitle: string;
  number: number;
  episode: SeriesEpisodeWords;
  locale: SupportLocale | null;
}) {
  const s = seriesWordsStrings(locale);
  return (
    <div className="mx-auto w-full max-w-xl">
      <Link
        href={TAB_HREF}
        prefetch={false}
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm pointer-coarse:min-h-11"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span dir="auto">{s.tab}</span>
      </Link>
      <h2 className="mt-2 font-semibold" dir="auto">
        {seriesTitle} · {s.episode(number)}
      </h2>
      <ul className="divide-border border-border bg-card mt-3 divide-y rounded-2xl border px-4">
        {episode.words.map((word) => (
          <li key={word.id} className="flex items-center gap-3 py-3">
            <PronunciationButton text={word.word} audioUrl={word.audioUrl} noBrowserVoice />
            <div className="min-w-0 flex-1 text-left" dir="ltr">
              <p className="font-semibold">{word.word}</p>
              {word.contextEn && <p className="text-muted-foreground text-xs">{word.contextEn}</p>}
            </div>
            {word.hintAr && (
              <span className="max-w-[45%] text-sm" dir="auto">
                {splitWordHint(word.hintAr).term}
              </span>
            )}
          </li>
        ))}
      </ul>
      <Button asChild className="mt-4 w-full">
        <Link href={`${REVIEW_HREF}?episode=${episode.passageId}`} prefetch={false}>
          <span dir="auto">{s.reviewEpisode}</span>
        </Link>
      </Button>
    </div>
  );
}
