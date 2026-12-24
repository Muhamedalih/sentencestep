import { redirect } from "next/navigation";

import { SceneWords } from "@/components/today/scene/scene-words";
import { SceneWordsCalm } from "@/components/today/scene/scene-words-calm";
import { TodayWordsRunner } from "@/components/today/today-words-runner";
import { getDefaultPronunciationVoiceId } from "@/lib/admin/voices-queries";
import { fetchTodayWordsAction } from "@/lib/features/daily-session-actions";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { dayStepHref } from "@/lib/passages/tomorrow";
import { getCurrentUser } from "@/lib/supabase/auth";
import { WORDS_PER_ROUND } from "@/lib/today/plan";
import { sceneReviewWords, sceneWordCards } from "@/lib/today/scene";
import { loadTodayScene } from "@/lib/today/scene-load";
import { withoutBank } from "@/lib/today/session-words";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// What is due changes by the minute, and it is per learner.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Today's session");

/**
 * The words step of Today's session ("Today's session (new Home)" permission): five words — the
 * target words of today's story and today's passage and nothing else, whether the two are read yet
 * or not. "5 more words" is a further round of the day's words the first round left. Nothing to do
 * — or the permission closed, or signed out — goes on to the finish screen (or Home) instead of an
 * empty screen.
 */
export default async function TodayWordsPage({
  searchParams,
}: {
  searchParams: Promise<{ more?: string; episode?: string }>;
}) {
  const [features, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
  if (!features.rollouts.todaySession || !user) redirect("/learn");

  // "5 more words" (`?more=1`) is a further round: only the day's words that the first round left.
  const { more, episode } = await searchParams;

  // A scene day (permission dailyScene): the words of the scene's lines, in three moves.
  const scene = await loadTodayScene(user.id, features, episode);
  if (scene) {
    if (more === "1") redirect("/learn/today/end");
    const reviews = sceneReviewWords(scene.passage, scene.scene);
    const cards = sceneWordCards(scene.passage.id, scene.scene);
    // The end of this same episode (permission tomorrowPicture; only an admin's choice of it is listened to).
    const endHref = features.rollouts.tomorrowPicture
      ? dayStepHref("end", scene.passage.id)
      : undefined;
    // The words bank remembers them only for a learner it is open to.
    const kept = features.rollouts.wordBank ? reviews : reviews.map(withoutBank);
    // Permission sceneWordsCalm: no typing (meet and say it, pick it, match it).
    return features.rollouts.sceneWordsCalm ? (
      <SceneWordsCalm key={scene.passage.id} cards={cards} reviews={kept} endHref={endHref} />
    ) : (
      <SceneWords key={scene.passage.id} cards={cards} reviews={kept} endHref={endHref} />
    );
  }

  const words = await fetchTodayWordsAction(WORDS_PER_ROUND, more === "1");
  if (words.length === 0) redirect("/learn/today/end");

  return <TodayWordsRunner words={words} defaultVoiceId={await getDefaultPronunciationVoiceId()} />;
}
