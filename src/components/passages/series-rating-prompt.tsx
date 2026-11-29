"use client";

import { useEffect, useState } from "react";

import { RatingModal } from "@/components/learning/rating-modal";
import { hasRatedSeries, markRatedSeries } from "@/lib/feedback/rating-storage";

/** How long the finished lines' screen is left alone before the question appears. */
const SHOW_AFTER_MS = 900;

/**
 * The series' own rating card: once, when a learner has written an episode's lines and before they go
 * on to its words (where most stop, so asking later would miss them). Shown once per browser whatever
 * they do with it, like PassageRatingPrompt, and kept apart from it.
 */
export function SeriesRatingPrompt({ passageId }: { passageId: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hasRatedSeries()) return;
    const timer = window.setTimeout(() => {
      markRatedSeries();
      setVisible(true);
    }, SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <RatingModal open={visible} onOpenChange={setVisible} lessonId={passageId} mode="series" />
  );
}
