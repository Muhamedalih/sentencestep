"use client";

import Link from "next/link";

import { PAPER } from "@/components/home-cards/palette";
import { useLocale } from "@/components/providers/locale-provider";
import { SavedCover } from "@/components/saves/saved-cover";
import { DueDot } from "@/components/saves/word-shelf";
import { savesStrings, textDirOf } from "@/lib/cards/saves-strings";
import type { ShelfLesson, ShelfWord } from "@/lib/cards/shelves";
import { cn } from "@/lib/utils";

/** How the paper cards sit in the hand (the Home words card's own angles). */
const HAND = [
  { rotate: "-5deg", drop: "10px" },
  { rotate: "-1.5deg", drop: "-2px" },
  { rotate: "2deg", drop: "3px" },
  { rotate: "5.5deg", drop: "15px" },
] as const;

/**
 * What waits for review, on top of the saved words: on a phone the picture and the first of the words,
 * from md: up the count of all of them beside a hand of paper cards. With nothing due it shows the
 * words saved last and offers to practise them all.
 */
export function ReviewHeads({
  words,
  lessonOf,
}: {
  /** Every saved word, newest first; never empty. */
  words: readonly ShelfWord[];
  lessonOf: (word: ShelfWord) => ShelfLesson;
}) {
  const { locale } = useLocale();
  const s = savesStrings(locale);
  const dir = textDirOf(locale);
  const due = words.filter((word) => word.isDue);
  const lead = due.length > 0 ? due : words;
  const first = lead[0];
  if (!first) return null;
  const status = due.length > 0 ? s.due(due.length) : s.nothingDue;
  const href = due.length > 0 ? "/learn/cards/review" : "/learn/cards/review?scope=all";
  const action = due.length > 0 ? s.review : s.practise;

  return (
    <>
      <section className="bg-card overflow-hidden rounded-[20px] md:hidden dark:bg-[#191b20]">
        <div className="relative h-44">
          <SavedCover
            mode={first.mode}
            lessonId={first.lessonId}
            lesson={lessonOf(first)}
            sizes="100vw"
          />
        </div>
        <div className="flex items-center justify-between gap-3 py-4 ps-[18px] pe-4">
          <div className="min-w-0">
            <p className="font-quote truncate text-[30px] leading-[1.2] font-bold">{first.word}</p>
            <p className="text-foreground/80 mt-1 text-left text-sm" dir={dir}>
              {status}
            </p>
          </div>
          <Link
            href={href}
            prefetch={false}
            className="bg-primary text-primary-foreground flex h-12 shrink-0 items-center rounded-[13px] px-6 text-[15px] font-bold"
          >
            <span dir="auto">{action}</span>
          </Link>
        </div>
      </section>

      <section className="border-border bg-card hidden min-h-[228px] items-center justify-between gap-6 overflow-hidden rounded-[18px] border px-8 py-7 md:flex xl:pe-[72px] dark:border-[#202227] dark:bg-[#121319]">
        <div className="min-w-0">
          <p className="text-muted-foreground text-left text-sm font-semibold" dir={dir}>
            {s.yourWords}
          </p>
          <p className="mt-3.5 mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <b className="text-7xl leading-none font-extrabold tabular-nums">{words.length}</b>
            <span className="text-muted-foreground flex items-center gap-2 text-[15px]">
              {due.length > 0 && <DueDot />}
              <span dir={dir}>{status}</span>
            </span>
          </p>
          <Link
            href={href}
            prefetch={false}
            className="bg-foreground text-background hover:bg-foreground/90 focus-visible:ring-ring inline-flex h-11 items-center rounded-[13px] px-6 text-[15px] font-bold outline-none focus-visible:ring-2"
          >
            <span dir="auto">{due.length > 0 ? s.reviewNow : s.practise}</span>
          </Link>
        </div>
        <div className="hidden shrink-0 lg:flex" aria-hidden="true">
          {lead.slice(0, HAND.length).map((word, i) => (
            <span
              key={word.word}
              className={cn(
                "-ms-[18px] flex h-[124px] w-[146px] flex-col rounded-[11px] p-4 first:ms-0",
                i === 3 && "max-xl:hidden",
              )}
              style={{
                background: PAPER.sheet,
                boxShadow: PAPER.wordShadow,
                color: PAPER.ink,
                rotate: HAND[i]!.rotate,
                translate: `0 ${HAND[i]!.drop}`,
              }}
            >
              {/* The next card covers this one's last 18px, so its lines stop short of it. */}
              <b className="font-quote max-w-[104px] truncate text-xl leading-[1.25] font-bold">
                {word.word}
              </b>
              <span
                className="mt-1 max-w-[104px] truncate text-left text-sm"
                dir={dir}
                style={{ color: PAPER.wordMeaning }}
              >
                {word.meaning}
              </span>
              <span
                className="mt-auto max-w-[100px] truncate text-[11px]"
                style={{ color: PAPER.wordMeaning }}
              >
                {word.lessonTitle}
              </span>
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
