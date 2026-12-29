"use client";

import { useState } from "react";

import { LessonIllustration } from "@/components/learning/lesson-illustration";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useCurrentLesson } from "@/hooks/use-current-lesson";
import { useProgress } from "@/hooks/use-progress";
import type { LessonCounts } from "@/lib/content";
import { getLessonsByLevel, getLevels } from "@/lib/content-helpers";
import { cefrLevelCode, minutesForWords } from "@/lib/levels";
import { countDone, pathStations } from "@/lib/path/path-model";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { getLessonResume } from "@/lib/progress/lesson-resume";
import type { LessonUnit } from "@/types/content";

import { LevelTiles } from "../levels";
import { SectionTabs } from "../section-tabs";
import { NextHero, PvCard, pv } from "../ui";

const FRAME = "absolute inset-0 size-full rounded-none border-0 shadow-none";

function LessonPicture({ lesson }: { lesson: LessonUnit }) {
  return (
    <LessonIllustration
      mode="normal"
      lessonId={lesson.id}
      title={lesson.title}
      illustrationUrl={lesson.illustrationUrl}
      className={FRAME}
    />
  );
}

/** The daily lessons on a phone (permission phoneVisual): the lesson to do now, what is ahead, then the finished ones. */
export function PhoneLessons({
  units,
  lessonStats,
  isPremiumUser,
  initialLevel,
}: {
  units: LessonUnit[];
  lessonStats: Record<string, LessonCounts>;
  isPremiumUser: boolean;
  initialLevel: number;
}) {
  const { locale } = useLocale();
  const all = phoneVisualStrings(locale);
  const { rollouts } = useFeatures();
  const progress = useProgress();
  const { isLoaded, completedIds, currentLesson } = useCurrentLesson(
    units,
    isPremiumUser,
    progress,
  );
  const [picked, setPicked] = useState<number | null>(null);
  const levels = getLevels(units);
  const level = picked ?? (levels.includes(initialLevel) ? initialLevel : (levels[0] ?? 1));
  const stationsOf = (value: number) =>
    pathStations(getLessonsByLevel(units, value), completedIds, currentLesson?.id, isPremiumUser);
  const stations = stationsOf(level);
  const left = stations.filter((station) => station.state !== "done");
  const next =
    left.find((station) => station.state === "current") ??
    left.find((station) => station.state === "open") ??
    left[0] ??
    stations[0];
  const at = isLoaded && next ? getLessonResume("normal", next.lesson.id) : null;
  const minutesOf = (lesson: LessonUnit) =>
    minutesForWords(lessonStats[`normal:${lesson.id}`]?.words ?? 0);
  const rest = [
    ...left.filter((station) => station !== next),
    ...stations.filter((station) => station.state === "done" && station !== next),
  ];

  return (
    <>
      <SectionTabs active="lessons" />
      <div className={pv.page}>
        <LevelTiles
          items={levels.map((value) => {
            const list = stationsOf(value);
            return {
              key: String(value),
              name: all.levels[Math.min(Math.max(value, 1), 4) as 1 | 2 | 3 | 4],
              code: cefrLevelCode(value),
              done: countDone(list),
              total: list.length,
            };
          })}
          current={String(level)}
          label={all.levels.label}
          onPick={(key) => setPicked(Number(key))}
        />
        {/* Permission levelNames: most English lessons of the first level tell a story in the past. */}
        {rollouts.levelNames && level === 1 && next && !next.lesson.id.startsWith("de-") && (
          <p className={pv.levelNote} dir="auto">
            {all.lessons.knowsPast}
          </p>
        )}
        {next && (
          <NextHero
            key={next.lesson.id}
            waiting={!isLoaded}
            label={all.upNext}
            background="#2b2f45"
            picture={<LessonPicture lesson={next.lesson} />}
            eye={
              left.length === 0
                ? all.levelDone
                : [
                    next.state === "locked" ? all.locked : all.upNext,
                    all.lessons.at(stations.indexOf(next) + 1, stations.length),
                  ].join(" · ")
            }
            title={next.lesson.title}
            sub={next.lesson.supportTitle}
            button={
              left.length === 0
                ? all.lessons.again
                : next.state === "locked"
                  ? all.openAll
                  : at !== null
                    ? all.stories.goOn(at + 1)
                    : all.lessons.start
            }
            href={`/learn/normal/${next.lesson.id}`}
            upgradeTitle={next.state === "locked" ? next.lesson.title : undefined}
          />
        )}
        <div className={pv.grid}>
          {rest.map(({ lesson, state }) => (
            <PvCard
              key={lesson.id}
              href={`/learn/normal/${lesson.id}`}
              picture={<LessonPicture lesson={lesson} />}
              title={lesson.title}
              sub={lesson.supportTitle}
              aside={state === "done" ? undefined : all.minutes(minutesOf(lesson))}
              done={state === "done"}
              locked={state === "locked"}
              doneLabel={all.done}
              lockedLabel={all.locked}
              upgradeTitle={state === "locked" ? lesson.title : undefined}
            />
          ))}
        </div>
      </div>
    </>
  );
}
