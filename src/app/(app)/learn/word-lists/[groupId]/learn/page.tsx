import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { VocabularyLearn } from "@/components/learning/vocabulary-learn";
import { VocabularyLearnBatches } from "@/components/words/vocabulary-learn-batches";
import { WordGroupLockScreen } from "@/components/learning/word-group-lock-screen";
import { WordGroupUnavailable } from "@/components/learning/word-group-unavailable";
import { isAdmin } from "@/lib/admin/access";
import { getDefaultPronunciationVoiceId } from "@/lib/admin/voices-queries";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { getWordGroupById } from "@/lib/word-lists";
import { getSmartWordsAccess, getWordsRedesignEnabled } from "@/lib/word-mastery/access";
import { lookupCachedAudioUrl } from "@/lib/voice/voice-audio";
import { resolveWordGroupPlaybackVoiceId } from "@/lib/voice/word-group-playback-voice";
import { pageMetadata } from "@/lib/i18n/page-metadata";

/**
 * Full-screen Learn (flashcard/study) route for one word group — the
 * chooser's other destination alongside the practice route one level up
 * (.../[groupId]). Same "no header/sidebar chrome" reasoning as that route;
 * see its own doc comment. Deliberately its own page rather than a query
 * param on the practice route: the two are different exercises (browse vs.
 * recall), not two view states of the same screen, so keeping the access
 * gating duplicated-but-simple here reads clearer than one page branching
 * on a `mode` param to decide which of two very different bodies to render.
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

export default async function WordGroupLearnPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  // With the wordLadder permission a topic has one screen (its rounds), so Learn leads there.
  if ((await getEffectiveFeatures()).rollouts.wordLadder) redirect(`/learn/word-lists/${groupId}`);
  const locale = await getLocale();
  const group = await getWordGroupById(groupId, locale ?? undefined);
  if (!group) notFound();

  const canAccess =
    group.isFree || (await Promise.all([hasPremiumAccess(), isAdmin()])).some(Boolean);
  if (!canAccess) {
    return (
      <div className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-4 pt-8 pb-28 sm:px-6 sm:py-14">
        <WordGroupLockScreen
          group={group}
          locale={locale}
          returnPath={`/learn/word-lists/${group.id}/learn`}
        />
      </div>
    );
  }

  if (group.words.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <WordGroupUnavailable title={group.title} />
      </div>
    );
  }

  // The group's own voice (word_groups.voice_id) once all its words are
  // ready in it, else the site default — see resolveWordGroupPlaybackVoiceId.
  const defaultVoiceId = await resolveWordGroupPlaybackVoiceId(
    group,
    await getDefaultPronunciationVoiceId(),
  );

  // Same fix as the Practice route's identical pre-resolution
  // (../page.tsx): only the first word, cache-only, so a miss just leaves
  // the word to resolve on demand exactly as before.
  const firstWord = group.words[0];
  const words =
    firstWord && !firstWord.audioUrl && defaultVoiceId
      ? [
          {
            ...firstWord,
            audioUrl: await lookupCachedAudioUrl(firstWord.targetWord, defaultVoiceId),
          },
          ...group.words.slice(1),
        ]
      : group.words;

  // The redesigned Learn (batches of five, swipe, "I know it / still learning") is
  // admin-controlled; everyone else keeps the flashcard walk they know.
  if (await getWordsRedesignEnabled()) {
    const access = await getSmartWordsAccess();
    return (
      <VocabularyLearnBatches
        group={{ ...group, words }}
        defaultVoiceId={defaultVoiceId}
        spaced={access.spaced}
      />
    );
  }

  return <VocabularyLearn group={{ ...group, words }} defaultVoiceId={defaultVoiceId} />;
}
