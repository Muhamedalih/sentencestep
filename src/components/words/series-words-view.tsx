import Link from "next/link";
import { ArrowLeft, ChevronDown, Lock } from "lucide-react";

import { PronunciationButton } from "@/components/learning/pronunciation-button";
import { PAPER } from "@/components/home-cards/palette";
import { Button } from "@/components/ui/button";
import type { SupportLocale } from "@/lib/i18n/locales";
import { SERIES_ART } from "@/lib/passages/series-art";
import type { PassageWord } from "@/lib/passages/types";
import { cn } from "@/lib/utils";
import { splitWordHint } from "@/lib/word-lists-hint";
import type { SeriesShelf } from "@/lib/words-series/build";
import type { SeriesEpisodeWords } from "@/lib/words-series/load";
import { seriesWordsStrings, type SeriesWordsStrings } from "@/lib/words-series/strings";

const TAB_HREF = "/learn/word-lists?tab=series";
const REVIEW_HREF = "/learn/words/series-review";

/** The series tab with every finished episode: the words card, then one folding row per series. */
export function SeriesWordsOverview({
  shelves,
  words,
  locale,
  wide = false,
}: {
  shelves: readonly SeriesShelf[];
  /** passage id -> that finished episode's words. */
  words: Readonly<Record<string, readonly PassageWord[]>>;
  locale: SupportLocale | null;
  /** Permission laptopVisual: as wide as the words' other tabs from md: up, two series a row and an open one across both. */
  wide?: boolean;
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
  const finished = shelves.flatMap((shelf) => shelf.finished);
  const total = finished.reduce((sum, episode) => sum + (words[episode.passageId]?.length ?? 0), 0);
  // The fan shows the words of the episode finished last.
  const latest = [...finished].sort((a, b) => b.completedAt.localeCompare(a.completedAt))[0];
  const fan = (latest ? (words[latest.passageId] ?? []) : []).slice(0, HAND.length);
  return (
    <div className={cn("mx-auto w-full max-w-2xl", wide && "md:max-w-none")}>
      <WordsCard total={total} fan={fan} s={s} />
      <div
        className={cn(
          "mt-5 flex flex-col gap-2.5",
          wide &&
            "lg:grid lg:grid-flow-dense lg:grid-cols-2 lg:gap-3.5 lg:[&>details[open]]:col-span-2",
        )}
      >
        {shelves.map((shelf, index) => (
          <SeriesRow key={shelf.seriesId} shelf={shelf} words={words} open={index === 0} s={s} />
        ))}
      </div>
    </div>
  );
}

/** How the four paper cards sit in the hand (as on the Home words card): their turn, and how far each is lowered. */
const HAND = [
  { rotate: "-5deg", drop: "0.6rem" },
  { rotate: "-1.5deg", drop: "-0.1rem" },
  { rotate: "2deg", drop: "0.15rem" },
  { rotate: "5.5deg", drop: "0.9rem" },
] as const;

/** The card at the top: how many series words the learner has, the review button, and a fan of paper word cards. */
function WordsCard({
  total,
  fan,
  s,
}: {
  total: number;
  fan: readonly PassageWord[];
  s: SeriesWordsStrings;
}) {
  return (
    <section
      dir="ltr"
      aria-label={s.cardLabel}
      className="relative isolate flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-[#17181c] px-6 py-6 text-left text-white sm:min-h-[14.75rem] sm:flex-row sm:items-center sm:justify-between sm:px-8"
    >
      <span
        className="absolute top-4 right-4 z-10 rounded-lg border border-[#2f5a43] bg-[#1d3328] px-2.5 py-1 text-xs font-semibold text-[#b9e6c8]"
        dir="auto"
      >
        {s.cardTag}
      </span>
      <div className="relative z-10 flex min-w-0 flex-col gap-4">
        <span
          className="text-[13px] font-semibold tracking-[0.08em] text-white/55 uppercase"
          dir="auto"
        >
          {s.cardLabel}
        </span>
        <p className="flex items-baseline gap-3">
          <span className="text-6xl leading-none font-extrabold tracking-tight tabular-nums">
            {total}
          </span>
          <span className="text-[15px] text-white/60" dir="auto">
            {s.cardCollected}
          </span>
        </p>
        <p className="text-sm text-white/55" dir="auto">
          {s.cardLine}
        </p>
        <Link
          href={REVIEW_HREF}
          prefetch={false}
          className="inline-flex h-10 w-fit items-center rounded-[11px] bg-white px-5 text-[14.5px] font-bold text-slate-900 transition-colors outline-none hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/70"
        >
          <span dir="auto">{s.reviewAll}</span>
        </Link>
      </div>
      {fan.length > 0 && (
        <div
          className="pointer-events-none flex shrink-0 justify-center pb-3 sm:pe-2 sm:pt-6 sm:pb-0"
          aria-hidden="true"
        >
          {fan.map((word, i) => {
            const hand = HAND[i]!;
            const meaning = word.hintAr ? shortMeaning(word.hintAr) : "";
            return (
              <span
                key={word.id}
                className="-ms-4 flex h-[5.75rem] w-[6.25rem] min-w-0 flex-col justify-between rounded-[10px] p-3 first:ms-0 max-sm:[&:nth-child(4)]:hidden"
                style={{
                  background: PAPER.sheet,
                  boxShadow: PAPER.wordShadow,
                  color: PAPER.ink,
                  rotate: hand.rotate,
                  translate: `0 ${hand.drop}`,
                }}
              >
                <span className="truncate text-[0.95rem] leading-tight font-bold tracking-tight">
                  {word.word}
                </span>
                {meaning && (
                  <span
                    dir="rtl"
                    className="line-clamp-2 text-left text-[0.8rem] leading-snug"
                    style={{ color: PAPER.wordMeaning }}
                  >
                    {meaning}
                  </span>
                )}
              </span>
            );
          })}
        </div>
      )}
    </section>
  );
}

/** One series: its cover, level and progress; it opens on its words, shelved by episode. */
function SeriesRow({
  shelf,
  words,
  open,
  s,
}: {
  shelf: SeriesShelf;
  words: Readonly<Record<string, readonly PassageWord[]>>;
  open: boolean;
  s: SeriesWordsStrings;
}) {
  const count = shelf.finished.reduce(
    (sum, episode) => sum + (words[episode.passageId]?.length ?? 0),
    0,
  );
  const done = new Set(shelf.finished.map((episode) => episode.number));
  return (
    <details open={open} className="group border-border bg-card overflow-hidden rounded-2xl border">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-2.5 [&::-webkit-details-marker]:hidden">
        <span className="size-11 shrink-0 overflow-hidden rounded-[10px]">
          <svg
            viewBox="20 120 160 160"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="block size-full"
            dangerouslySetInnerHTML={{ __html: SERIES_ART[shelf.seriesId] ?? "" }}
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold" dir="auto">
            {shelf.title}
          </span>
          <span className="text-muted-foreground mt-0.5 flex items-center gap-2 text-xs">
            <span className="border-border rounded-md border px-1.5 text-[11px]" dir="ltr">
              {shelf.level}
            </span>
            <span dir="auto">{s.episodesDone(shelf.finished.length, shelf.total)}</span>
          </span>
          <span className="mt-1.5 flex max-w-40 gap-[3px]" aria-hidden="true">
            {Array.from({ length: shelf.total }, (_, i) => (
              <i
                key={i}
                className={`h-1 flex-1 rounded-sm ${done.has(i + 1) ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </span>
        </span>
        <span className="min-w-9 text-center">
          <span className="block text-lg leading-tight font-bold tabular-nums">{count}</span>
          <span className="text-muted-foreground block text-[10px]" dir="auto">
            {s.wordsUnit}
          </span>
        </span>
        <ChevronDown
          className="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="px-3 pb-3">
        {shelf.finished.map((episode) => {
          const list = words[episode.passageId] ?? [];
          return (
            <div key={episode.passageId} className="mt-3">
              <div className="text-muted-foreground mb-1.5 flex justify-between text-xs">
                <span dir="auto">{s.episode(episode.number)}</span>
                <span dir="auto">{s.words(list.length)}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {list.map((word) => (
                  <li
                    key={word.id}
                    className="border-border bg-background/40 flex items-center gap-1 rounded-[10px] border py-1 ps-1 pe-2.5"
                  >
                    <PronunciationButton
                      text={word.word}
                      audioUrl={word.audioUrl}
                      noBrowserVoice
                      className="size-7"
                    />
                    <span className="flex flex-col leading-tight">
                      <span className="text-sm font-semibold">{word.word}</span>
                      {word.hintAr && (
                        <span className="text-muted-foreground text-[11px]" dir="auto">
                          {shortMeaning(word.hintAr)}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        {shelf.nextNumber !== null && (
          <div className="border-border text-muted-foreground mt-3 flex items-center justify-between gap-3 rounded-[10px] border border-dashed px-3 py-2 text-xs">
            <span dir="auto">{s.locked(shelf.nextNumber)}</span>
            <Lock className="size-3.5 shrink-0" aria-hidden="true" />
          </div>
        )}
        <Button asChild variant="outline" size="sm" className="mt-3 w-full">
          <Link href={`${REVIEW_HREF}?series=${shelf.seriesId}`} prefetch={false}>
            <span dir="auto">{s.reviewSeries(shelf.title)}</span>
          </Link>
        </Button>
      </div>
    </details>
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

/** A word's short meaning, without the full stop it is written with. */
function shortMeaning(hint: string): string {
  return splitWordHint(hint).term.replace(/[.،]\s*$/, "");
}
