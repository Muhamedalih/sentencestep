"use client";

import type { ReactNode } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

import { usePhoneLesson } from "./context";

/** The sentence's own tools: above it at the side, or in the phone lesson's row above the keyboard (permission phoneVisual). */
export function ToolsRow({
  tag,
  className,
  children,
}: {
  /** What stands in the row beside the settings; it stays above the sentence on a phone too. */
  tag?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const lesson = usePhoneLesson();
  const inBar = lesson?.slot ? createPortal(children, lesson.slot) : null;
  return (
    <>
      {inBar}
      <div
        className={cn(
          "relative mb-4 flex items-center justify-end gap-2",
          className,
          lesson && (lesson.laptop ? "empty:hidden" : "max-md:empty:hidden"),
          lesson?.phone && !inBar && "max-md:hidden",
          // Until its place in the line on top is there: the sentence does not jump when it moves.
          lesson?.laptop && !inBar && "md:hidden",
        )}
      >
        {tag}
        {!inBar && children}
      </div>
    </>
  );
}
