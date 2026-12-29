"use server";

import {
  DESK_REVIEW_SIZE,
  type DeskDay,
  type HomeQuestion,
  type HomeWords,
} from "@/lib/core-1000/desk-day";
import { isCoreGroupId } from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { normalizeMistakeWord } from "@/lib/mistakes/normalize";
import { easyWordFirst } from "@/lib/phone-visual/head-start";
import { lookupTopicWordClips } from "@/lib/voice/topic-word-clips";
import type { TopicWord } from "@/lib/voice/topic-word-pick";
import { reviewDay, type ReviewRow } from "@/lib/word-bank/fsrs";
import { followReviewRows, loadReviewWords, reviewLearner } from "@/lib/word-bank/review-load";
import { getLearnerToday } from "@/lib/word-mastery/access";
import { finalLearner, loadFinalDay, readFinalRows } from "@/lib/words-final/load";

/** Whether this visitor has the words page with a guide: the laptop's (wordsDesk) or the phone's (phoneVisual). */
async function deskOpen(): Promise<boolean> {
  const { rollouts } = await getEffectiveFeatures();
  return rollouts.wordsDesk || rollouts.phoneVisual;
}

/** The signed-in learner that page is open to, with their review; null otherwise. */
async function deskLearner(): Promise<string | null> {
  return (await deskOpen()) ? reviewLearner() : null;
}

/** The words first met on a day. */
const metOn = (rows: readonly ReviewRow[], todayISO: string): string[] =>
  rows.filter((row) => row.firstSeenOn === todayISO).map((row) => row.word);

/** The learner's day for the plan beside the road (permission wordsDesk). Quiet: null on any failure. */
export async function loadDeskDayAction(): Promise<DeskDay | null> {
  try {
    // Permission wordsFinal: the old words come back inside the lessons, and the road has their stops.
    const finalId = (await deskOpen()) ? await finalLearner() : null;
    if (finalId) {
      const todayISO = await getLearnerToday();
      const { rows, day } = await loadFinalDay(finalId, todayISO);
      return { todayISO, review: null, metToday: metOn(rows, todayISO), final: day };
    }
    const userId = await deskLearner();
    if (!userId) return null;
    const todayISO = await getLearnerToday();
    const rows = await followReviewRows(userId);
    const day = reviewDay(rows, todayISO, await getWordsRoad());
    const due = day.due.slice(0, DESK_REVIEW_SIZE);
    const clips = await readClips(due);
    const words = due.map((item, index) => ({
      word: item.word,
      lastOn: item.state.lastOn,
      missed: item.lastOutcome === "missed",
      topicId: isCoreGroupId(item.groupId) ? null : item.groupId,
      audioUrl: clips[index] ?? null,
    }));
    return {
      todayISO,
      review: words.length > 0 || day.reviewed > 0 ? { reviewed: day.reviewed, words } : null,
      metToday: metOn(rows, todayISO),
    };
  } catch (error) {
    console.error("[words-desk] reading the day failed", error);
    return null;
  }
}

/**
 * The words box of Home (permission wordsDesk): what is left of the day's five words to review, each with
 * its meaning and two wrong ones. No question once five were reviewed today, wherever that was.
 */
export async function loadHomeWordsAction(): Promise<HomeWords | null> {
  try {
    // Permission wordsFinal: a word is asked again in its lesson, typed, never on Home.
    const finalId = (await deskOpen()) ? await finalLearner() : null;
    if (finalId) {
      const todayISO = await getLearnerToday();
      const met = metOn(await readFinalRows(finalId), todayISO).length;
      return { todayISO, done: 0, met, questions: [] };
    }
    const userId = await deskLearner();
    if (!userId) return null;
    const [todayISO, locale] = await Promise.all([getLearnerToday(), getLocale()]);
    const rows = await followReviewRows(userId);
    const done = Math.min(
      DESK_REVIEW_SIZE,
      reviewDay(rows, todayISO, await getWordsRoad()).reviewed,
    );
    const met = metOn(rows, todayISO).length;
    if (done >= DESK_REVIEW_SIZE) return { todayISO, done, met, questions: [] };
    const due = (await loadReviewWords({ userId, todayISO, locale, rows }))
      .filter((word) => word.meaningOptions.length >= 3)
      .slice(0, DESK_REVIEW_SIZE - done);
    // Permission headStart: the day opens with an easy word. Once one was answered, the order is the usual.
    const easyFirst = done === 0 && (await getEffectiveFeatures()).rollouts.headStart;
    const missed = new Set(
      rows.filter((row) => row.lastOutcome === "missed").map((row) => row.word),
    );
    const words = easyFirst
      ? easyWordFirst(due, (word) => missed.has(normalizeMistakeWord(word.word)))
      : due;
    const clips = await readClips(
      words.map((word) => ({ word: word.word, groupId: word.topic?.id ?? null })),
    );
    const questions = words.map((word, index): HomeQuestion => {
      const wrong = word.meaningOptions.filter((option) => option !== word.term).slice(0, 2);
      return {
        id: word.id,
        word: word.word,
        term: word.term,
        options: word.meaningOptions.filter(
          (option) => option === word.term || wrong.includes(option),
        ),
        sentence: word.sentence,
        topicId: word.topic?.id ?? "",
        topicTitle: word.topic?.title ?? "",
        audioUrl: word.audioUrl ?? clips[index] ?? null,
      };
    });
    return { todayISO, done, met, questions };
  } catch (error) {
    console.error("[words-desk] reading Home's words failed", error);
    return null;
  }
}

/** The words' ready clips, in order; none when they cannot be read: a word is then silent, the box still opens. */
async function readClips(words: readonly TopicWord[]): Promise<(string | null)[]> {
  try {
    return await lookupTopicWordClips(words);
  } catch (error) {
    console.error("[words-desk] reading the words' clips failed", error);
    return [];
  }
}

/** The clips of the words listed beside the road: word -> url. `topic`: the German topic they are from. */
export async function loadDeskClipsAction(
  words: unknown,
  topic?: unknown,
): Promise<Record<string, string>> {
  try {
    if (!Array.isArray(words) || !(await deskOpen())) return {};
    const german = typeof topic === "string" && /^de-[a-z0-9-]{1,40}$/.test(topic) ? topic : null;
    const spelling = german ? /^[\p{L}' -]{1,40}$/u : /^[a-z' -]{1,40}$/;
    const asked = words
      .filter((word): word is string => typeof word === "string" && spelling.test(word))
      .slice(0, DESK_REVIEW_SIZE);
    const clips = await readClips(asked.map((word) => ({ word, groupId: german })));
    return Object.fromEntries(
      asked.flatMap((word, index) => (clips[index] ? [[word, clips[index]]] : [])),
    );
  } catch (error) {
    console.error("[words-desk] reading the clips failed", error);
    return {};
  }
}
