"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";

import { LessonIllustration } from "@/components/learning/lesson-illustration";
import { useFeatures } from "@/components/providers/feature-provider";
import { FALLBACK_PALETTE, PALETTES, storyScene } from "@/components/stories/story-cover-scenes";
import type { ShelfLesson } from "@/lib/cards/shelves";

/**
 * The picture of the story or lesson a word was saved from, filling its (relative) parent: a story's own
 * drawing, as on its cover in Stories; a lesson's picture, or its scene. Decorative: the title is always
 * written beside it. `sizes` is the width it is drawn at, for a lesson's photo.
 */
export function SavedCover({
  mode,
  lessonId,
  lesson,
  sizes,
}: {
  mode: "normal" | "stories";
  lessonId: string;
  lesson: ShelfLesson;
  sizes: string;
}) {
  const { rollouts } = useFeatures();

  if (mode === "normal") {
    return (
      <span aria-hidden="true" className="absolute inset-0 block">
        {lesson.illustrationUrl ? (
          <Image src={lesson.illustrationUrl} alt="" fill sizes={sizes} className="object-cover" />
        ) : (
          <LessonIllustration
            mode="normal"
            lessonId={lessonId}
            title={lesson.title}
            className="absolute inset-0 size-full rounded-none border-0 shadow-none"
          />
        )}
      </span>
    );
  }

  const scene = storyScene(lesson.coverTitle, rollouts.storyCoversNew);
  const tones = scene?.palette ?? PALETTES[FALLBACK_PALETTE[lesson.level] ?? "green"]!;
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 block"
      style={
        {
          "--wc-bg": tones.bg,
          "--wc-tint": tones.tint,
          "--wc-ink": tones.ink,
          "--wc-main": tones.main,
          "--wc-alt": tones.alt,
          "--wc-soft": tones.soft,
          "--wc-pop": tones.pop,
          background: tones.bg,
        } as CSSProperties
      }
    >
      {scene ? (
        <svg
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full"
        >
          {scene.draw()}
        </svg>
      ) : (
        <span className="absolute inset-0 flex items-center justify-center">
          <span
            className="flex aspect-square h-3/5 items-center justify-center rounded-full"
            style={{ background: "var(--wc-tint)" }}
          >
            <BookOpen className="size-1/2" strokeWidth={1.5} style={{ color: "var(--wc-main)" }} />
          </span>
        </span>
      )}
    </span>
  );
}

/** A saved word's sentence with the word itself drawn stronger. */
export function SentenceWithWord({
  parts,
}: {
  /** See `splitAtWord`. */
  parts: { before: string; word: string; after: string };
}) {
  return (
    <>
      {parts.before}
      {parts.word && <b className="text-foreground font-semibold">{parts.word}</b>}
      {parts.after}
    </>
  );
}
