"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Search, Star, X } from "lucide-react";

import { PAPER } from "@/components/home-cards/palette";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { ReviewHeads } from "@/components/saves/review-heads";
import { SavedWordDialog } from "@/components/saves/saved-word-dialog";
import { SavesFrame, SavesTabs } from "@/components/saves/saves-frame";
import { WordShelf } from "@/components/saves/word-shelf";
import { useRemovableWords } from "@/hooks/use-removable-words";
import { savesStrings, textDirOf } from "@/lib/cards/saves-strings";
import {
  dealColumns,
  searchWords,
  shelfKey,
  shelveWords,
  type ShelfLesson,
  type ShelfWord,
} from "@/lib/cards/shelves";
import { cn } from "@/lib/utils";

/** Words a shelf shows before «show all», and shelves the page shows before «show more». */
const WORDS_SHOWN = 6;
const SHELVES_SHOWN = 12;

/** Columns of shelves: three on a wide screen, two on a narrower one (a phone stacks them all, whatever this says). */
function useColumnCount(): number {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1180px)");
    const update = () => setCount(wide.matches ? 3 : 2);
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, []);
  return count;
}

/**
 * «محفوظاتي», the words: every word the learner saved with the star, under the story or lesson it was
 * met in, with that story's own picture, and on top what is waiting for review. A word opens its card
 * (SavedWordDialog); its star takes it out, with a few seconds to take that back.
 */
export function SavedWordsPage({
  initialWords,
  lessons,
  sentenceCount,
  voiceId,
}: {
  /** Newest first. */
  initialWords: readonly ShelfWord[];
  /** By `shelfKey`. A lesson no longer in the library is absent. */
  lessons: Record<string, ShelfLesson>;
  sentenceCount: number;
  voiceId: string | null;
}) {
  const { t, locale } = useLocale();
  const s = savesStrings(locale);
  const dir = textDirOf(locale);
  const { words, pending, remove, undo } = useRemovableWords(initialWords);
  const reduceMotion = useReducedMotion();
  const barMotion = useFeatures().rollouts.microMotion && !reduceMotion;
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [shelfLimit, setShelfLimit] = useState(SHELVES_SHOWN);
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const [openWord, setOpenWord] = useState<ShelfWord | null>(null);
  const columnCount = useColumnCount();

  const searching = query.trim() !== "";
  const shelves = useMemo(() => shelveWords(searchWords(words, query)), [words, query]);
  const columns = dealColumns(
    searching ? shelves : shelves.slice(0, shelfLimit),
    columnCount,
    WORDS_SHOWN,
  );

  const lessonOf = (item: Pick<ShelfWord, "mode" | "lessonId" | "lessonTitle">): ShelfLesson =>
    lessons[shelfKey(item.mode, item.lessonId)] ?? {
      title: item.lessonTitle,
      supportTitle: null,
      level: 1,
      illustrationUrl: null,
      coverTitle: item.lessonTitle,
    };

  return (
    <SavesFrame
      title={t.nav.mySaves}
      back={s.back}
      beside={
        <>
          {words.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (searchOpen) setQuery("");
                setSearchOpen(!searchOpen);
              }}
              aria-expanded={searchOpen}
              aria-label={searchOpen ? s.closeSearch : s.search}
              className="text-muted-foreground ms-auto -me-2.5 grid size-11 place-items-center rounded-full md:hidden"
            >
              {searchOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Search className="size-5" aria-hidden="true" />
              )}
            </button>
          )}
          <SavesTabs active="words" words={words.length} sentences={sentenceCount} labels={s} />
          {words.length > 0 && (
            <label
              className={cn(
                "border-border bg-card focus-within:border-primary order-last flex h-11 items-center gap-2.5 rounded-xl border px-3.5 max-md:w-full md:ms-auto md:w-[260px] dark:bg-[#141519]",
                !searchOpen && "max-md:hidden",
              )}
            >
              <Search className="text-muted-foreground size-[18px] shrink-0" aria-hidden="true" />
              {/* 16px on phones: Safari zooms the page into a smaller field. */}
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={s.search}
                aria-label={s.search}
                className="placeholder:text-muted-foreground h-full min-w-0 flex-1 bg-transparent text-base outline-none md:text-sm"
              />
            </label>
          )}
        </>
      }
    >
      {words.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center md:py-24">
          <span
            aria-hidden="true"
            className="mb-8 grid h-[124px] w-[146px] -rotate-3 place-items-center rounded-[11px]"
            style={{ background: PAPER.sheet, boxShadow: PAPER.wordShadow }}
          >
            <Star className="fill-primary text-primary size-11" />
          </span>
          <h2 className="text-xl font-semibold" dir={dir}>
            {t.myCards.emptyHeading}
          </h2>
          <p className="text-muted-foreground mt-2 max-w-sm text-[15px] leading-relaxed" dir={dir}>
            {t.myCards.emptyBody}
          </p>
          <Link
            href="/learn/stories"
            className="bg-primary text-primary-foreground mt-6 flex h-12 items-center rounded-[13px] px-6 text-[15px] font-bold"
          >
            <span dir="auto">{s.browseStories}</span>
          </Link>
        </div>
      ) : (
        <>
          {!searching && <ReviewHeads words={words} lessonOf={lessonOf} />}
          {shelves.length === 0 && (
            <p className="text-muted-foreground py-16 text-center text-[15px]" dir={dir}>
              {s.noMatch}
            </p>
          )}
          {/* On a phone the columns dissolve and every shelf takes its place in the reading order. */}
          <div
            className={cn(
              "mt-7 flex flex-col gap-7 md:grid md:items-start md:gap-6",
              columnCount === 3 ? "md:grid-cols-3" : "md:grid-cols-2",
            )}
          >
            {columns.map((column, index) => (
              <div key={index} className="contents md:grid md:min-w-0 md:gap-6">
                {column.map(({ shelf, order }) => (
                  <WordShelf
                    key={shelf.key}
                    shelf={shelf}
                    order={order}
                    lesson={lessonOf(shelf)}
                    wordsShown={
                      searching || expanded.has(shelf.key) ? shelf.words.length : WORDS_SHOWN
                    }
                    onShowAll={() => setExpanded((current) => new Set(current).add(shelf.key))}
                    onOpen={setOpenWord}
                    onRemove={remove}
                  />
                ))}
              </div>
            ))}
          </div>
          {!searching && shelves.length > shelfLimit && (
            <button
              type="button"
              onClick={() => setShelfLimit(shelfLimit + SHELVES_SHOWN)}
              className="border-border hover:bg-muted mx-auto mt-8 flex h-11 items-center rounded-[13px] border px-6 text-sm font-semibold"
            >
              <span dir="auto">{s.moreShelves}</span>
            </button>
          )}
          <div className="mt-8 flex md:justify-end">
            <a
              href="/api/cards/export"
              download
              title={t.myCards.exportHint}
              className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center gap-2 text-[13px]"
            >
              <Download className="size-4" aria-hidden="true" />
              <span dir="auto">{t.myCards.exportAnki}</span>
            </a>
          </div>
        </>
      )}

      {openWord && (
        <SavedWordDialog
          word={openWord}
          lesson={lessonOf(openWord)}
          canOpenLesson={shelfKey(openWord.mode, openWord.lessonId) in lessons}
          voiceId={voiceId}
          onRemove={() => {
            remove(openWord);
            setOpenWord(null);
          }}
          onClose={() => setOpenWord(null)}
        />
      )}

      <AnimatePresence>
        {pending && (
          <motion.div
            key="undo"
            role="status"
            // Permission microMotion (13 animated undo): the bar rises from the bottom and sinks away.
            initial={barMotion ? { opacity: 0, y: 24 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={barMotion ? { opacity: 0, y: 24 } : undefined}
            transition={{ type: "spring", stiffness: 420, damping: 36 }}
            className="border-border bg-popover fixed inset-x-4 bottom-20 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-xl border py-1 ps-4 pe-1 shadow-lg md:bottom-6"
          >
            <span className="text-sm" dir={dir}>
              {t.myCards.cardRemoved}
            </span>
            <button
              type="button"
              onClick={undo}
              className="text-primary h-11 rounded-lg px-4 text-sm font-semibold"
            >
              <span dir="auto">{t.myCards.undoRemove}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </SavesFrame>
  );
}
