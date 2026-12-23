"use server";

import { isCoreGroupId } from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { REVIEW_ROUND_SIZE, reviewDay } from "@/lib/word-bank/fsrs";
import { followReviewRows, reviewLearner } from "@/lib/word-bank/review-load";
import type { ReviewCardData, ReviewResult } from "@/lib/word-bank/review-types";
import { getLearnerToday } from "@/lib/word-mastery/access";

/** Today's review for the words road (permission wordsReview). Quiet: null on any failure. */
export async function loadReviewCardAction(): Promise<ReviewCardData | null> {
  try {
    const userId = await reviewLearner();
    if (!userId) return null;
    const todayISO = await getLearnerToday();
    const day = reviewDay(await followReviewRows(userId), todayISO, await getWordsRoad());
    const done = day.reviewed >= REVIEW_ROUND_SIZE || (day.reviewed > 0 && day.due.length === 0);
    if (!done && day.due.length === 0) return null;
    const round = done ? [] : day.due.slice(0, REVIEW_ROUND_SIZE);
    return {
      todayISO,
      count: round.length,
      words: round.slice(0, 4).map((item) => ({
        word: item.word,
        lastOn: item.state.lastOn,
        missed: item.lastOutcome === "missed",
        topicId: isCoreGroupId(item.groupId) ? null : item.groupId,
      })),
      // Words left over today are asked tomorrow.
      nextOn: day.due.length > 0 ? null : day.nextOn,
    };
  } catch (error) {
    console.error("[words-review] the card failed", error);
    return null;
  }
}

/** After a review round: when each of its words comes back. */
export async function finishReviewAction(words: unknown): Promise<ReviewResult | null> {
  try {
    if (!Array.isArray(words)) return null;
    const userId = await reviewLearner();
    if (!userId) return null;
    const asked = new Set(
      words.filter((word) => typeof word === "string").slice(0, REVIEW_ROUND_SIZE),
    );
    const todayISO = await getLearnerToday();
    const rows = await followReviewRows(userId);
    const dueOn: Record<string, string> = {};
    for (const row of rows) if (asked.has(row.word) && row.fsrs) dueOn[row.word] = row.fsrs.dueOn;
    const more = reviewDay(rows, todayISO, await getWordsRoad()).due.length > 0;
    return { todayISO, dueOn, more };
  } catch (error) {
    console.error("[words-review] the finish failed", error);
    return null;
  }
}
