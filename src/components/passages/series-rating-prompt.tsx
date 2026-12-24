"use client";

import { useEffect, useState } from "react";

import { RatingModal } from "@/components/learning/rating-modal";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { hasRatedSeries, markRatedSeries } from "@/lib/feedback/rating-storage";

/** How long the finished lines' screen is left alone before the question appears. */
const SHOW_AFTER_MS = 900;

/**
 * The series' own rating card: once, when a learner has written an episode's lines and before they go
 * on to its words (where most stop, so asking later would miss them). A learner whose episode does not
 * go on to the lines (a free one of another level than theirs, opened from the shelf) is asked on the
 * episode's finish page instead (see PassageReader). Shown once per account on a browser whatever they
 * do with it, like PassageRatingPrompt, and kept apart from it.
 */
export function SeriesRatingPrompt({
  passageId,
  show = true,
  delayMs = SHOW_AFTER_MS,
}: {
  passageId: string;
  /** False while the screen it belongs to is not at its end yet (the episode's finish page). */
  show?: boolean;
  delayMs?: number;
}) {
  const [visible, setVisible] = useState(false);
  const userId = useAuthUserId();

  useEffect(() => {
    if (!show || hasRatedSeries(userId)) return;
    const timer = window.setTimeout(() => {
      markRatedSeries(userId);
      setVisible(true);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [userId, show, delayMs]);

  return (
    <RatingModal open={visible} onOpenChange={setVisible} lessonId={passageId} mode="series" />
  );
}
