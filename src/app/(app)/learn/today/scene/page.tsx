import { redirect } from "next/navigation";

import { SceneLines } from "@/components/today/scene/scene-lines";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { tomorrowEpisode } from "@/lib/passages/tomorrow";
import { getCurrentUser } from "@/lib/supabase/auth";
import { loadTodayScene } from "@/lib/today/scene-load";
import { loadSceneWordClips } from "@/lib/today/scene-word-clips";
import { sceneWordMeanings } from "@/lib/today/scene-word-meanings";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// Which passage is today's is read live, per learner.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Today's scene");

/**
 * The second step of the day's scene (permission "dailyScene"): today's passage with some of its
 * lines to type as Stories' sentences are typed (see SceneLines). The lesson shell, full screen with no side menu: the
 * screen is a stage for the one line being typed. A day with no scene goes on to the words.
 */
export default async function TodayScenePage({
  searchParams,
}: {
  searchParams: Promise<{ episode?: string }>;
}) {
  const [features, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
  if (!features.rollouts.dailyScene || !user) redirect("/learn");

  const { episode } = await searchParams;
  const today = await loadTodayScene(user.id, features, episode);
  if (!today) redirect("/learn/today/go?step=words");

  const wordClips = await loadSceneWordClips(today.passage.id, today.scene);
  // The screenplay (permission sceneScript) shows each typed word's meaning: only this scene's lines are sent.
  const wordMeanings = features.rollouts.sceneScript
    ? sceneWordMeanings(today.scene, await getLocale())
    : {};

  return (
    <div className="lesson-shell bg-background text-foreground min-h-svh w-full">
      <SceneLines
        key={today.passage.id}
        passageId={today.passage.id}
        scene={today.scene}
        title={today.passage.title}
        wordClips={wordClips}
        wordMeanings={wordMeanings}
        // The lines done, the picture of the next episode opens by another third (permission tomorrowPicture).
        tomorrow={
          features.rollouts.tomorrowPicture && features.rollouts.seriesGuess
            ? tomorrowEpisode(today.passage.id)
            : null
        }
      />
    </div>
  );
}
