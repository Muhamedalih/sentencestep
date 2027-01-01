import { getDefaultPronunciationVoiceId } from "@/lib/admin/voices-queries";
import { getWordsAccess, isFreeStartSet } from "@/lib/core-1000/free-start";
import { isCoreGroupId, placeOfGroup } from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { getEffectiveFeatures } from "@/lib/features/queries";
import type { SupportLocale } from "@/lib/i18n/locales";
import { normalizeMistakeWord } from "@/lib/mistakes/normalize";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchReviewRows, saveFsrsStates } from "@/lib/supabase/queries/learner-words";
import { resolveWordGroupPlaybackVoiceId } from "@/lib/voice/word-group-playback-voice";
import { REVIEW_ROUND_SIZE, followRow, reviewDay } from "@/lib/word-bank/fsrs";
import type { FsrsState, ReviewRow } from "@/lib/word-bank/fsrs";
import { buildLadderWords } from "@/lib/word-ladder/build";
import { loadSpellingChecks } from "@/lib/word-ladder/load";
import type { LadderWord } from "@/lib/word-ladder/types";
import { getFreeSetGroup, getWordGroupById } from "@/lib/word-lists";
import { addSentences } from "@/lib/word-sentences/load";

/** The signed-in learner the review is open to (permission wordsReview), or null. The final lesson has its own. */
export async function reviewLearner(): Promise<string | null> {
  const [features, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
  return features.rollouts.wordsReview && !features.rollouts.wordsFinal && user ? user.id : null;
}

/**
 * The learner's rows with FSRS up to date: every answer it has not taken in yet is applied, and what
 * changed is saved in one call. A failed save only means the same work next time.
 */
export async function followReviewRows(userId: string): Promise<ReviewRow[]> {
  try {
    const changed: { word: string; state: FsrsState }[] = [];
    const rows = (await fetchReviewRows(userId)).map((row) => {
      const next = followRow(row);
      if (next.changed) changed.push({ word: row.word, state: next.state });
      return { ...row, fsrs: next.state };
    });
    await saveFsrsStates(changed).catch((error: unknown) =>
      console.error("[words-review] saving the FSRS states failed", error),
    );
    return rows;
  } catch (error) {
    console.error("[words-review] reading the bank failed", error);
    return [];
  }
}

/** A topic's words as the learner may read them; of a Premium part, the free first station's (permission wordsFreeStart). */
async function readGroup(id: string, locale?: SupportLocale) {
  try {
    const group = await getWordGroupById(id, locale);
    if (!group || group.words.length > 0 || group.isFree || !isCoreGroupId(id)) return group;
    if (!(await isFreeStartSet(await getWordsAccess(), id, 1))) return group;
    const road = await getWordsRoad();
    const set = road.stages[placeOfGroup(id, road)!.stage - 1]!.parts[0]!.sets[0]!;
    return await getFreeSetGroup(
      id,
      set.words.map((word) => word.id),
      locale,
    );
  } catch {
    return undefined;
  }
}

/** Due words looked at to fill one round: some may not be readable (a topic closed since). */
const POOL = REVIEW_ROUND_SIZE + 6;

/** The words of today's next review round, each with its own topic, sound and meanings. */
export async function loadReviewWords(args: {
  userId: string;
  todayISO: string;
  locale: SupportLocale | null;
  /** The learner's rows when the caller has just read them (followReviewRows). */
  rows?: ReviewRow[];
}): Promise<LadderWord[]> {
  const day = reviewDay(
    args.rows ?? (await followReviewRows(args.userId)),
    args.todayISO,
    await getWordsRoad(),
  );
  return (await readLadderWords(day.due.slice(0, POOL), args.locale))
    .flatMap((word) => word ?? [])
    .slice(0, REVIEW_ROUND_SIZE);
}

/** Words of the bank with their topic, sound and meanings, in the order asked; null for one that cannot be read. */
export async function readLadderWords(
  items: readonly { word: string; groupId: string }[],
  locale: SupportLocale | null,
): Promise<(LadderWord | null)[]> {
  if (items.length === 0) return [];
  const groupIds = [...new Set(items.map((item) => item.groupId))];
  const [checks, defaultVoiceId, groups] = await Promise.all([
    loadSpellingChecks(),
    getDefaultPronunciationVoiceId(),
    Promise.all(groupIds.map((id) => readGroup(id, locale ?? undefined))),
  ]);
  const byGroup = new Map<string, Map<string, LadderWord>>();
  await Promise.all(
    groups.map(async (group) => {
      if (!group || group.words.length === 0) return;
      const voiceId = (await resolveWordGroupPlaybackVoiceId(group, defaultVoiceId)) ?? null;
      const topic = { id: group.id, title: group.title, voiceId };
      byGroup.set(
        group.id,
        new Map(
          (await addSentences(buildLadderWords(group.words, { ...checks, voiceId }), locale)).map(
            (word) => [normalizeMistakeWord(word.word), { ...word, topic }],
          ),
        ),
      );
    }),
  );
  return items.map((item) => byGroup.get(item.groupId)?.get(item.word) ?? null);
}
