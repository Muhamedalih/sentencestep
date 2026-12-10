"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { Star, X } from "lucide-react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { PronunciationButton } from "@/components/learning/pronunciation-button";
import { useLocale } from "@/components/providers/locale-provider";
import { SavedCover, SentenceWithWord } from "@/components/saves/saved-cover";
import { savedWordClipAction } from "@/lib/cards/actions";
import { savesStrings, textDirOf } from "@/lib/cards/saves-strings";
import { splitAtWord, type ShelfLesson, type ShelfWord } from "@/lib/cards/shelves";

/**
 * One saved word opened: the picture of the place it was met, the word with its meaning and its sound,
 * its sentence, the way back to the story or lesson, and the star that takes it out. A sheet from the
 * bottom on a phone, a card in the middle of the screen from md: up. Closed by its button, the page
 * behind it or Escape; the focus goes back to the row it came from.
 */
export function SavedWordDialog({
  word,
  lesson,
  canOpenLesson,
  voiceId,
  onRemove,
  onClose,
}: {
  word: ShelfWord;
  lesson: ShelfLesson;
  /** False for a lesson that is no longer in the library: its words stay, the link would lead nowhere. */
  canOpenLesson: boolean;
  voiceId: string | null;
  onRemove: () => void;
  onClose: () => void;
}) {
  const { t, locale } = useLocale();
  const s = savesStrings(locale);
  const dir = textDirOf(locale);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [clip, setClip] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    savedWordClipAction(word.word)
      .then((url) => {
        if (!cancelled) setClip(url);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [word.word]);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const stops = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href],button:not(:disabled)",
      );
      const first = stops?.[0];
      const last = stops?.[stops.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/65 md:items-center"
      dir="ltr"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <LockBodyScroll />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={word.word}
        className="bg-card text-foreground max-h-[92dvh] w-full overflow-y-auto rounded-t-[26px] md:w-[440px] md:rounded-[22px] dark:bg-[#191b20]"
      >
        <div className="relative h-[230px] overflow-hidden">
          <SavedCover
            mode={word.mode}
            lessonId={word.lessonId}
            lesson={lesson}
            sizes="(min-width: 768px) 440px, 100vw"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={s.close}
            className="focus-visible:ring-ring absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-[rgba(14,15,17,0.72)] text-white outline-none focus-visible:ring-2"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="px-[22px] pt-6 pb-[calc(1.6rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-quote text-[32px] leading-[1.15] font-bold break-words md:text-4xl">
                {word.word}
              </p>
              <p className="text-foreground/80 mt-2 text-left text-[19px]" dir={dir}>
                {word.meaning}
              </p>
            </div>
            <PronunciationButton
              text={word.word}
              audioUrl={clip}
              kokoroVoiceId={voiceId}
              resetKey={word.word}
              {...(word.sentenceId
                ? {
                    contentType: "sentence_word" as const,
                    contentId: `${word.sentenceId}::${word.word}`,
                  }
                : {})}
              className="bg-primary/15 text-primary hover:bg-primary/25 hover:text-primary size-[52px] shrink-0 rounded-full"
            />
          </div>
          <p className="border-border text-muted-foreground font-quote mt-5 mb-6 border-t pt-5 text-[19px] leading-normal font-medium">
            <SentenceWithWord parts={splitAtWord(word.sentenceEn, word.wordIndex)} />
          </p>
          <div className="flex gap-2.5">
            {canOpenLesson && (
              <Link
                href={`/learn/${word.mode}/${word.lessonId}`}
                prefetch={false}
                className="bg-primary text-primary-foreground focus-visible:ring-ring flex h-12 flex-1 items-center justify-center rounded-[13px] px-4 text-[15px] font-bold outline-none focus-visible:ring-2"
              >
                <span dir="auto">{word.mode === "stories" ? s.openStory : s.openLesson}</span>
              </Link>
            )}
            <button
              type="button"
              onClick={onRemove}
              aria-label={`${t.myCards.removeCard}: ${word.word}`}
              title={t.myCards.removeCard}
              className="bg-muted focus-visible:ring-ring flex h-12 items-center justify-center gap-2 rounded-[13px] px-5 text-[15px] font-bold outline-none focus-visible:ring-2"
            >
              <Star className="fill-primary text-primary size-[18px]" aria-hidden="true" />
              <span dir="auto">{s.saved}</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
