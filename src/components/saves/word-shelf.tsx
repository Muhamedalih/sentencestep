"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { SavedCover, SentenceWithWord } from "@/components/saves/saved-cover";
import { savesStrings, textDirOf } from "@/lib/cards/saves-strings";
import { splitAtWord, type Shelf, type ShelfLesson, type ShelfWord } from "@/lib/cards/shelves";
import { cn } from "@/lib/utils";

const FOLD = { duration: 0.22, ease: [0.3, 0.7, 0.4, 1] } as const;

/** The small green mark of a word that waits for review today. */
export function DueDot() {
  return <i aria-hidden="true" className="bg-success block size-[7px] shrink-0 rounded-full" />;
}

/**
 * One story or lesson with the words saved from it: a small picture beside the title on a phone, a card
 * under its cover from md: up. A word opens its card, its star takes it out of the saved words.
 */
export function WordShelf({
  shelf,
  order,
  lesson,
  wordsShown,
  onShowAll,
  onOpen,
  onRemove,
}: {
  shelf: Shelf;
  /** Its place in the reading order: on a phone the columns dissolve and this puts the shelves back in it. */
  order: number;
  lesson: ShelfLesson;
  wordsShown: number;
  onShowAll: () => void;
  onOpen: (word: ShelfWord) => void;
  onRemove: (word: ShelfWord) => void;
}) {
  const { t, locale } = useLocale();
  const s = savesStrings(locale);
  const dir = textDirOf(locale);
  const words = shelf.words.slice(0, wordsShown);
  const reduced = useReducedMotion();
  const fold = useFeatures().rollouts.microMotion && !reduced;
  return (
    <section
      aria-label={lesson.title}
      style={{ order }}
      className="md:border-border md:bg-card min-w-0 md:overflow-hidden md:rounded-2xl md:border md:dark:border-[#202227] md:dark:bg-[#141519]"
    >
      <div className="flex items-center gap-3 max-md:mb-1.5 md:block">
        <span className="relative block h-[46px] w-[60px] shrink-0 overflow-hidden rounded-[10px] md:h-[190px] md:w-full md:rounded-none">
          <SavedCover
            mode={shelf.mode}
            lessonId={shelf.lessonId}
            lesson={lesson}
            sizes="(min-width: 768px) 400px, 120px"
          />
        </span>
        <span className="min-w-0 flex-1 md:flex md:items-baseline md:justify-between md:gap-3 md:px-[18px] md:pt-4 md:pb-1.5">
          <h2 className="truncate text-[15.5px] font-semibold md:text-base">{lesson.title}</h2>
          {lesson.supportTitle && (
            <span
              className="text-muted-foreground mt-0.5 block truncate text-left text-[13px] md:mt-0 md:max-w-[50%] md:shrink-0"
              dir={dir}
            >
              {lesson.supportTitle}
            </span>
          )}
        </span>
        <span className="text-muted-foreground shrink-0 text-[13px] md:hidden" dir={dir}>
          {s.words(shelf.words.length)}
        </span>
      </div>
      <ul className="divide-border/70 divide-y md:px-[18px] md:pb-2">
        <AnimatePresence initial={false}>
          {words.map((word) => (
            <motion.li
              key={word.word}
              // Permission microMotion (13 animated undo): a removed word fades and folds away, the
              // words under it rise; Undo unfolds it again in its own place.
              initial={fold ? { opacity: 0, height: 0 } : false}
              animate={{ opacity: 1, height: "auto" }}
              exit={fold ? { opacity: 0, height: 0 } : undefined}
              transition={FOLD}
              className={cn("flex items-center", fold && "overflow-hidden")}
            >
              <button
                type="button"
                onClick={() => onOpen(word)}
                aria-haspopup="dialog"
                className="group focus-visible:ring-ring flex min-w-0 flex-1 items-center gap-3 rounded-md py-[13px] text-left outline-none focus-visible:ring-2"
              >
                <span className="min-w-0 flex-1">
                  <span className="font-quote group-hover:text-primary flex items-center gap-2 text-xl leading-[1.25] font-semibold transition-colors">
                    <span
                      className={cn("min-w-0 break-words", word.word.length > 11 && "text-[17px]")}
                    >
                      {word.word}
                    </span>
                    {word.isDue && (
                      <>
                        <DueDot />
                        <span className="sr-only">{t.myCards.dueTag}</span>
                      </>
                    )}
                  </span>
                  <span className="text-muted-foreground mt-1 block truncate text-[13px]">
                    <SentenceWithWord parts={splitAtWord(word.sentenceEn, word.wordIndex)} />
                  </span>
                </span>
                <span
                  className="text-foreground/85 line-clamp-2 max-w-[42%] text-base leading-snug font-medium"
                  dir={dir}
                >
                  {word.meaning}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onRemove(word)}
                aria-label={`${t.myCards.removeCard}: ${word.word}`}
                title={t.myCards.removeCard}
                className="focus-visible:ring-ring -me-3 grid size-11 shrink-0 place-items-center rounded-full outline-none focus-visible:ring-2"
              >
                <Star className="fill-primary text-primary size-[19px]" aria-hidden="true" />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {words.length < shelf.words.length && (
        <button
          type="button"
          onClick={onShowAll}
          className="text-primary flex min-h-11 items-center text-[13.5px] font-semibold md:mb-2 md:px-[18px]"
        >
          <span dir="auto">{s.showAll(shelf.words.length)}</span>
        </button>
      )}
    </section>
  );
}
