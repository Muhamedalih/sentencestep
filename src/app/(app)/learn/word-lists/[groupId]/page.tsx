import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { VocabularyPractice } from "@/components/learning/vocabulary-practice";
import { CoreSetRound } from "@/components/core-1000/core-set-round";
import { LadderGroup } from "@/components/words/ladder/ladder-group";
import { WordGroupLockScreen } from "@/components/learning/word-group-lock-screen";
import { WordGroupUnavailable } from "@/components/learning/word-group-unavailable";
import { isAdmin } from "@/lib/admin/access";
import { getDefaultPronunciationVoiceId } from "@/lib/admin/voices-queries";
import { hasPremiumAccess } from "@/lib/billing/access";
import { GermanRoad } from "@/components/core-1000/german-road";
import { buildGermanRoad, germanPart } from "@/lib/core-1000/german-road";
import { hasGermanSame, loadGermanTopics } from "@/lib/core-1000/german-road-server";
import { languageOfContentId } from "@/lib/learn-language";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { getWordsAccess, isFreeStartSet } from "@/lib/core-1000/free-start";
import { sixMonthPrice } from "@/lib/core-1000/free-end-price";
import { isCoreGroupId, placeOfGroup, setOfHref } from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { getCurrentUser } from "@/lib/supabase/auth";
import { buildLadderWords } from "@/lib/word-ladder/build";
import { loadSpellingChecks } from "@/lib/word-ladder/load";
import { getFreeSetGroup, getWordGroupById } from "@/lib/word-lists";
import {
  getLearnerToday,
  getSmartWordsAccess,
  getWordsRedesignEnabled,
} from "@/lib/word-mastery/access";
import { selectWeakWords } from "@/lib/word-mastery/dashboard";
import { readMasteryStates } from "@/lib/word-mastery/queue";
import { practiceScope, practiceVisitKey, selectContinueWords } from "@/lib/word-mastery/schedule";
import type { SmartPracticeConfig } from "@/lib/word-mastery/smart";
import { lookupCachedAudioUrl } from "@/lib/voice/voice-audio";
import { resolveWordGroupPlaybackVoiceId } from "@/lib/voice/word-group-playback-voice";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { addSentences } from "@/lib/word-sentences/load";
import { loadLessonReview } from "@/lib/words-final/load";

/**
 * Full-screen practice route, deliberately outside the "(dashboard)" route
 * group — same reasoning as /learn/[mode]/[lessonId]: no header/sidebar
 * chrome competing with the exercise. force-dynamic for the same
 * stale-premium-cache reason documented on that route and on
 * /learn/word-lists's list page.
 */
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ groupId: string }>;
}): Promise<Metadata> {
  const { groupId } = await params;
  const group = await getWordGroupById(groupId);
  return pageMetadata("Word Lists", { name: group?.title });
}

/**
 * `?scope=resume` (the card's Continue, for a group the learner has part-finished)
 * opens the same practice at the first block with a word not finished yet, and
 * `?scope=all` practices every word of the group instead of only the ones that
 * are new or due, and `?scope=weak` (the redesigned word wall's button) only the
 * ones the learner has met but not secured. They only matter while "Smart word
 * practice" is open to the visitor (an admin preview, or On for everyone) —
 * otherwise they are ignored and the page is the practice it always was; `weak`
 * additionally needs the redesign to be open, and is Continue without it.
 *
 * This page is rendered again after every answer (each answer is reported with a
 * Server Action that revalidates, and Next answers such an action with a fresh
 * render of the page it was called from), and a Continue visit's word list is
 * worked out from the schedule those answers change. So the practice must not
 * follow what this page returns while it runs: VocabularyPractice keeps the
 * words, the mode and the "all caught up" outcome of the visit it opened with,
 * and the `key` below says which visit that is.
 */
export default async function WordGroupPracticePage({
  params,
  searchParams,
}: {
  params: Promise<{ groupId: string }>;
  searchParams: Promise<{
    scope?: string;
    round?: string;
    part?: string;
    set?: string;
    review?: string;
    station?: string;
    more?: string;
  }>;
}) {
  const { groupId } = await params;
  const {
    scope: rawScope,
    round: rawRound,
    part: rawPart,
    set: rawSet,
    review: rawReview,
    station: rawStation,
    more: rawMore,
  } = await searchParams;
  // The redesign is admin-controlled (see getWordsRedesignEnabled); `weak` is part of it.
  const redesign = await getWordsRedesignEnabled();
  const requestedScope = practiceScope(rawScope);
  const scope = requestedScope === "weak" && !redesign ? "continue" : requestedScope;
  const locale = await getLocale();
  let group = await getWordGroupById(groupId, locale ?? undefined);
  if (!group) notFound();

  // A part of «الأساس»: an admin may look at it as a learner who has not paid, and one set of the
  // learner's own stage can be free (permission wordsFreeStart). Only that set's words are read.
  const wordsAccess = !group.isFree && isCoreGroupId(group.id) ? await getWordsAccess() : null;
  let freeStart = false;
  if (
    wordsAccess &&
    !wordsAccess.premium &&
    (await isFreeStartSet(wordsAccess, groupId, Number(rawSet)))
  ) {
    const road = await getWordsRoad();
    const set = road.stages[placeOfGroup(groupId, road)!.stage - 1]!.parts[0]!.sets[0]!;
    group = await getFreeSetGroup(
      groupId,
      set.words.map((word) => word.id),
      locale ?? undefined,
    );
    if (!group) notFound();
    freeStart = true;
  }
  const canAccess =
    freeStart ||
    (wordsAccess
      ? wordsAccess.premium
      : group.isFree || (await Promise.all([hasPremiumAccess(), isAdmin()])).some(Boolean));
  if (!canAccess) {
    return (
      <div className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-4 pt-8 pb-28 sm:px-6 sm:py-14">
        <WordGroupLockScreen
          group={group}
          locale={locale}
          returnPath={`/learn/word-lists/${group.id}`}
        />
      </div>
    );
  }

  // canAccess only confirms the page-level gate; the words themselves are
  // separately protected by the database's own row-level security (see
  // fetchWordGroupById's doc comment), which can come back empty even when
  // canAccess is true — render that honestly instead of a broken "0 / 0"
  // practice session.
  if (group.words.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <WordGroupUnavailable title={group.title} />
      </div>
    );
  }

  // Word Lists as rounds of four words (the wordLadder permission): the topic's own screen, and the
  // five-step round it opens, replace Practice for the people the permission is open to. Everyone
  // else keeps the practice below, which is also the comparison.
  const features = await getEffectiveFeatures();
  if (features.rollouts.wordLadder) {
    const [user, todayISO, checks, defaultVoiceId] = await Promise.all([
      getCurrentUser(),
      getLearnerToday(),
      loadSpellingChecks(),
      getDefaultPronunciationVoiceId(),
    ]);
    const voiceId = await resolveWordGroupPlaybackVoiceId(group, defaultVoiceId);
    const ladderWords = await addSentences(
      buildLadderWords(group.words, { ...checks, voiceId }),
      locale,
    );
    // A German topic is a part of the German road (permission germanSame): the same round of five.
    const germanTopics =
      rawSet && languageOfContentId(group.id) === "de" && (await hasGermanSame())
        ? await loadGermanTopics(locale)
        : [];
    const road = germanTopics.length > 0 ? buildGermanRoad(germanTopics) : null;
    const own = road ? germanPart(road, group.id) : null;
    if (own) {
      const ownSet = /^\d{1,2}$/.test(rawSet ?? "") ? Number(rawSet) : 1;
      const premium = (await Promise.all([hasPremiumAccess(), isAdmin()])).some(Boolean);
      return (
        <GermanRoad topics={germanTopics}>
          <CoreSetRound
            key={`${group.id}:${ownSet}:${rawReview === "1" ? "review" : "learn"}:${rawMore ?? ""}`}
            group={{
              id: group.id,
              title: group.title,
              supportTitle: group.supportTitle ?? (locale ? group.titleAr : undefined),
              level: group.level,
            }}
            words={ladderWords}
            stage={own.stage}
            part={own.n}
            set={ownSet}
            review={rawReview === "1"}
            freeOnly={!premium}
            voiceId={voiceId ?? null}
            bankFeed={Boolean(user) && features.rollouts.wordBank}
            todayISO={todayISO}
          />
        </GermanRoad>
      );
    }
    // A part of «الأساس» (permission core1000) is played one set of five at a time, from its road.
    const wordsRoad = await getWordsRoad();
    const core = placeOfGroup(group.id, wordsRoad);
    if (core && features.rollouts.core1000) {
      const coreSet = /^[1-5]$/.test(rawSet ?? "") ? Number(rawSet) : 1;
      // The old words the lesson starts with (permission wordsFinal). A lesson opens without them too.
      const setWords =
        setOfHref(wordsRoad.stages[core.stage - 1]?.parts[core.part - 1], coreSet)?.words ?? [];
      const finalReview =
        features.rollouts.wordsFinal && user && !freeStart
          ? await loadLessonReview({
              userId: user.id,
              todayISO,
              locale,
              stage: core.stage,
              fresh: new Set(setWords.map((word) => word.word.toLowerCase())),
              again: rawReview === "1",
            }).catch((error: unknown) => {
              console.error("[words-final] the lesson's old words could not be read", error);
              return null;
            })
          : null;
      return (
        <CoreSetRound
          // «ابدأ جولة جديدة» opens the part's next set on this same page (only ?set= changes), so the
          // set is the key: the round starts fresh instead of keeping the finished one on screen.
          key={`${group.id}:${coreSet}:${rawReview === "1" ? "review" : "learn"}:${rawMore ?? ""}`}
          group={{
            id: group.id,
            title: group.title,
            supportTitle: group.supportTitle ?? (locale ? group.titleAr : undefined),
            level: group.level,
          }}
          words={ladderWords}
          stage={core.stage}
          part={core.part}
          set={coreSet}
          review={rawReview === "1"}
          freeStart={freeStart}
          freePrice={freeStart ? await sixMonthPrice() : null}
          premium={features.rollouts.wordActs && (wordsAccess ?? (await getWordsAccess())).premium}
          voiceId={voiceId ?? null}
          bankFeed={Boolean(user) && features.rollouts.wordBank}
          todayISO={todayISO}
          finalReview={finalReview}
        />
      );
    }
    return (
      <LadderGroup
        group={{
          id: group.id,
          title: group.title,
          supportTitle: group.supportTitle ?? (locale ? group.titleAr : undefined),
          level: group.level,
        }}
        words={ladderWords}
        voiceId={voiceId ?? null}
        bankFeed={Boolean(user) && features.rollouts.wordBank}
        todayISO={todayISO}
        // The picture beside the words (permission wordsSplit): the topic's own cover.
        split={features.rollouts.wordsSplit ? { coverUrl: group.coverUrl ?? null } : undefined}
        // A round picked on the topic's word page (?round=N).
        initialRound={/^\d{1,2}$/.test(rawRound ?? "") ? Number(rawRound) : undefined}
        // A part of five words tapped on the phone's words map (?part=N, permission phoneTwoMaps).
        initialPart={
          features.rollouts.phoneTwoMaps && /^[1-9]\d?$/.test(rawPart ?? "")
            ? Number(rawPart)
            : undefined
        }
        // A station of the words road (permission wordsOneRoad): only the words not known yet.
        station={rawStation === "1" && features.rollouts.wordsOneRoad && features.rollouts.core1000}
      />
    );
  }

  // Smart word practice: the visitor's own switch (Off / Admin preview / On),
  // resolved once. When it is open and the learner has an account, "Continue"
  // asks only the words that are due or not met yet — the first ones that are
  // not locked in, instead of word 1 every time.
  const access = await getSmartWordsAccess();
  // Which visit this is: another group, or Practice all instead of Continue, is
  // a different visit and starts fresh. Being rendered again after an answer is
  // the same visit and must not (see above).
  const visitKey = practiceVisitKey(group.id, scope);
  let practiceWords = group.words;
  let smart: SmartPracticeConfig | null = null;
  if (access.enabled) {
    smart = { spaced: access.spaced };
    if (access.spaced && access.userId && (scope === "continue" || scope === "weak")) {
      const [states, today] = await Promise.all([
        readMasteryStates(access.userId),
        getLearnerToday(),
      ]);
      const picked =
        scope === "weak"
          ? selectWeakWords(group.words, states)
          : selectContinueWords(group.words, states, today).words;
      if (picked.length === 0) {
        const dueDates = group.words
          .map((word) => states.get(word.id)?.dueOn)
          .filter((dueOn): dueOn is string => dueOn !== undefined)
          .sort();
        // Shown by the practice itself, not returned from here: a render of this
        // page that finds everything done after the learner's own last answer
        // must not replace the practice they are looking at.
        return (
          <VocabularyPractice
            key={visitKey}
            group={{ ...group, words: [] }}
            caughtUp={{ nextDueISO: dueDates[0] ?? null }}
          />
        );
      }
      practiceWords = picked;
    }
  }

  // Shared with Normal lessons & Mistake Review, isolated from
  // Stories/Conversation's own default (see word-list-voice-generation.ts's
  // own doc comment).
  // The group's own voice (word_groups.voice_id) once all its words are
  // ready in it, else the site default — see resolveWordGroupPlaybackVoiceId.
  const defaultVoiceId = await resolveWordGroupPlaybackVoiceId(
    group,
    await getDefaultPronunciationVoiceId(),
  );

  // Same fix as LessonPage's identical pre-resolution: only the first
  // word, cache-only, so a miss just leaves the word to resolve on demand
  // exactly as before.
  const firstWord = practiceWords[0];
  const words =
    firstWord && !firstWord.audioUrl && defaultVoiceId
      ? [
          {
            ...firstWord,
            audioUrl: await lookupCachedAudioUrl(firstWord.targetWord, defaultVoiceId),
          },
          ...practiceWords.slice(1),
        ]
      : practiceWords;

  return (
    <VocabularyPractice
      key={visitKey}
      group={{ ...group, words }}
      defaultVoiceId={defaultVoiceId}
      smart={smart}
      groupWordIds={group.words.map((word) => word.id)}
      redesign={redesign}
      resume={scope === "resume"}
    />
  );
}
