"use server";

import { getDefaultPronunciationVoiceId } from "@/lib/admin/voices-queries";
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
import { CORE_FEMALE_VOICE_ID } from "@/lib/voice/german-voice-pair";
import { lookupCachedWordAudioUrls } from "@/lib/voice/voice-audio";
import { reviewDay } from "@/lib/word-bank/fsrs";
import { followReviewRows, loadReviewWords, reviewLearner } from "@/lib/word-bank/review-load";
import { getLearnerToday } from "@/lib/word-mastery/access";

/** Whether this visitor has the words page with a guide: the laptop's (wordsDesk) or the phone's (phoneVisual). */
async function deskOpen(): Promise<boolean> {
  const { rollouts } = await getEffectiveFeatures();
  return rollouts.wordsDesk || rollouts.phoneVisual;
}

/** The signed-in learner that page is open to, with their review; null otherwise. */
async function deskLearner(): Promise<string | null> {
  return (await deskOpen()) ? reviewLearner() : null;
}

/** The learner's day for the plan beside the road (permission wordsDesk). Quiet: null on any failure. */
export async function loadDeskDayAction(): Promise<DeskDay | null> {
  try {
    const userId = await deskLearner();
    if (!userId) return null;
    const todayISO = await getLearnerToday();
    const rows = await followReviewRows(userId);
    const day = reviewDay(rows, todayISO, await getWordsRoad());
    const words = day.due.slice(0, DESK_REVIEW_SIZE).map((item) => ({
      word: item.word,
      lastOn: item.state.lastOn,
      missed: item.lastOutcome === "missed",
      topicId: isCoreGroupId(item.groupId) ? null : item.groupId,
    }));
    return {
      todayISO,
      review: words.length > 0 || day.reviewed > 0 ? { reviewed: day.reviewed, words } : null,
      metToday: rows.filter((row) => row.firstSeenOn === todayISO).map((row) => row.word),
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
    const userId = await deskLearner();
    if (!userId) return null;
    const [todayISO, locale] = await Promise.all([getLearnerToday(), getLocale()]);
    const rows = await followReviewRows(userId);
    const done = Math.min(
      DESK_REVIEW_SIZE,
      reviewDay(rows, todayISO, await getWordsRoad()).reviewed,
    );
    const met = rows.filter((row) => row.firstSeenOn === todayISO).length;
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
    const clips = await readClips(words.map((word) => word.word));
    const questions = words.map((word): HomeQuestion => {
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
        audioUrl: word.audioUrl ?? clips[word.word] ?? null,
      };
    });
    return { todayISO, done, met, questions };
  } catch (error) {
    console.error("[words-desk] reading Home's words failed", error);
    return null;
  }
}

/** Ready clips of a few words, by word: the words' own woman's voice, else the site's voice. Nothing is generated. */
async function readClips(words: readonly string[]): Promise<Record<string, string>> {
  if (words.length === 0) return {};
  const found = await lookupCachedWordAudioUrls(
    new Map(words.map((word) => [word, word])),
    CORE_FEMALE_VOICE_ID,
  );
  const rest = words.filter((word) => !found[word]);
  const voice = rest.length > 0 ? await getDefaultPronunciationVoiceId() : null;
  if (!voice) return found;
  return {
    ...(await lookupCachedWordAudioUrls(new Map(rest.map((word) => [word, word])), voice)),
    ...found,
  };
}

/** The clips of the words listed beside the road: word -> url. */
export async function loadDeskClipsAction(words: unknown): Promise<Record<string, string>> {
  try {
    if (!Array.isArray(words) || !(await deskOpen())) return {};
    const asked = words
      .filter((word): word is string => typeof word === "string" && /^[a-z' -]{1,40}$/.test(word))
      .slice(0, DESK_REVIEW_SIZE);
    return await readClips([...new Set(asked)]);
  } catch (error) {
    console.error("[words-desk] reading the clips failed", error);
    return {};
  }
}
