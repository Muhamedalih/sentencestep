"use client";

import { useEffect, useState } from "react";
import { Mic } from "lucide-react";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { fill } from "@/lib/video-dictation/strings";
import {
  DONE_STORAGE_PREFIX,
  PART_STORAGE_PREFIX,
  parseMode,
  parseStoredPart,
  splitParts,
} from "@/lib/video-dictation/shadow";
import { shadowStrings } from "@/lib/video-dictation/shadow-strings";

/**
 * Shadowing on a library card (the "videoShadowing" permission): how many parts a long video has, the
 * part this browser reached, and a "Shadowed" mark once it was said to its end. Read from this browser
 * only; nothing is fetched. Draws nothing without the permission or for a short video never shadowed.
 */
export function VideoCardShadow({
  videoId,
  sentenceCount,
}: {
  videoId: string;
  sentenceCount: number;
}) {
  const { rollouts } = useFeatures();
  const { locale } = useLocale();
  const strings = shadowStrings(locale);
  const parts = splitParts(sentenceCount).length;
  const [reached, setReached] = useState(0);
  const [shadowed, setShadowed] = useState(false);
  useEffect(() => {
    if (!rollouts.videoShadowing) return;
    try {
      setReached(
        parseStoredPart(window.localStorage.getItem(`${PART_STORAGE_PREFIX}${videoId}`), parts),
      );
      const done = parseMode(window.localStorage.getItem(`${DONE_STORAGE_PREFIX}${videoId}`));
      setShadowed(done === "shadow" || done === "flow");
    } catch {
      // Storage is blocked: no progress shown.
    }
  }, [parts, rollouts.videoShadowing, videoId]);

  if (!rollouts.videoShadowing || (parts < 2 && !shadowed)) return null;
  return (
    <span className="flex w-full flex-col gap-1.5 pt-2">
      {parts > 1 && (
        <span className="bg-muted block h-1 overflow-hidden rounded-full" aria-hidden="true">
          <span
            className="bg-primary block h-full"
            style={{ width: `${(reached / parts) * 100}%` }}
          />
        </span>
      )}
      <span className="text-muted-foreground flex items-center justify-between gap-2 text-[11px]">
        {parts > 1 ? (
          <span dir="auto">
            {reached > 0
              ? fill(strings.partProgress, { n: reached + 1, total: parts })
              : fill(strings.partsChip, { n: parts })}
          </span>
        ) : (
          <span />
        )}
        {shadowed && (
          <span className="bg-brand-muted text-primary inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold">
            <Mic className="size-3" aria-hidden="true" />
            <span dir="auto">{strings.shadowedBadge}</span>
          </span>
        )}
      </span>
    </span>
  );
}
