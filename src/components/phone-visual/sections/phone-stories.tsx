"use client";

import { useMemo, useState } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useProgress } from "@/hooks/use-progress";
import { cefrTierCode, difficultyForLevel, type Difficulty } from "@/lib/levels";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { getLessonResume } from "@/lib/progress/lesson-resume";
import type { Lesson } from "@/types/content";

import { LevelTiles } from "../levels";
import { SectionTabs } from "../section-tabs";
import { NextHero, PvCard, pv } from "../ui";
import { HeroWait } from "./hero-wait";
import { storyPicture } from "./story-picture";

const TIERS: readonly Difficulty[] = ["beginner", "intermediate", "advanced", "expert"];

/** The stories on a phone (permission phoneVisual): the levels, the story to write next, then the rest. */
export function PhoneStories({
  lessons,
  isPremiumUser,
  openTodayId,
  coverTitles,
  initialTier,
}: {
  lessons: Lesson[];
  isPremiumUser: boolean;
  openTodayId: string | null;
  coverTitles: Record<string, string>;
  initialTier: Difficulty;
}) {
  const { locale } = useLocale();
  const { rollouts } = useFeatures();
  const { isCompleted, isLoaded } = useProgress();
  const all = phoneVisualStrings(locale);
  const [picked, setPicked] = useState<Difficulty>(initialTier);

  const byTier = useMemo(() => {
    const map = new Map<Difficulty, Lesson[]>();
    for (const lesson of [...lessons].sort((a, b) => a.order - b.order)) {
      const tier = difficultyForLevel(lesson.level);
      map.set(tier, [...(map.get(tier) ?? []), lesson]);
    }
    return map;
  }, [lessons]);
  const tiers = TIERS.filter((tier) => byTier.has(tier));
  const active = byTier.has(picked) ? picked : (tiers[0] ?? picked);
  const shown = byTier.get(active) ?? [];

  const done = (lesson: Lesson) => isLoaded && isCompleted("stories", lesson.id);
  const opens = (lesson: Lesson) =>
    lesson.isFree || isPremiumUser || lesson.id === openTodayId || done(lesson);
  const reached = (lesson: Lesson) => (isLoaded ? getLessonResume("stories", lesson.id) : null);
  const left = shown.filter((lesson) => !done(lesson));
  const next =
    left.find((lesson) => opens(lesson) && reached(lesson) !== null) ??
    left.find(opens) ??
    left[0] ??
    shown[0];
  const at = next ? reached(next) : null;
  const art = (lesson: Lesson) =>
    storyPicture(coverTitles[lesson.id] ?? lesson.title, lesson.level, rollouts.storyCoversNew);

  const hero = next && art(next);
  return (
    <>
      <SectionTabs active="stories" />
      <div className={pv.page}>
        <LevelTiles
          items={tiers.map((tier) => {
            const list = byTier.get(tier) ?? [];
            return {
              key: tier,
              name: all.levels[(TIERS.indexOf(tier) + 1) as 1 | 2 | 3 | 4],
              code: cefrTierCode(tier),
              done: list.filter(done).length,
              total: list.length,
            };
          })}
          current={active}
          label={all.levels.label}
          onPick={(key) => setPicked(key as Difficulty)}
        />
        {!isLoaded ? (
          <HeroWait />
        ) : (
          next &&
          hero && (
            <NextHero
              key={next.id}
              label={all.upNext}
              background={hero.background}
              picture={hero.picture}
              eye={left.length === 0 ? all.levelDone : opens(next) ? all.upNext : all.locked}
              title={next.title}
              sub={next.supportTitle}
              button={
                left.length === 0
                  ? all.stories.again
                  : !opens(next)
                    ? all.openAll
                    : at !== null
                      ? all.stories.goOn(at + 1)
                      : all.stories.start
              }
              href={`/learn/stories/${next.id}`}
              upgradeTitle={opens(next) ? undefined : next.title}
            />
          )
        )}
        <div className={pv.grid}>
          {shown
            .filter((lesson) => lesson !== next || !isLoaded)
            .map((lesson) => (
              <PvCard
                key={lesson.id}
                href={`/learn/stories/${lesson.id}`}
                upgradeTitle={opens(lesson) ? undefined : lesson.title}
                picture={art(lesson).picture}
                title={lesson.title}
                sub={lesson.supportTitle}
                done={done(lesson)}
                locked={!opens(lesson)}
                doneLabel={all.done}
                lockedLabel={all.locked}
              />
            ))}
        </div>
      </div>
    </>
  );
}
