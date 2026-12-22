"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import type { useCoreProgress } from "@/components/core-1000/use-core-progress";
import { useAccountLevel, useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useProgress } from "@/hooks/use-progress";
import { CORE } from "@/lib/core-1000/model";
import { readSentences, type SavedSentences } from "@/lib/first-visit/saved";
import { saveTierAction } from "@/lib/level-test/actions";
import type { Tier } from "@/lib/level-test/engine";
import { agreedTier, fiveLevel } from "@/lib/level-test/levels";
import { readTier, writeTier } from "@/lib/level-test/saved";
import { todayLocalISODate } from "@/lib/progress/streak";

const LevelTest = dynamic(() => import("./level-test"), { ssr: false });
const LevelChooser = dynamic(() => import("./level-chooser"), { ssr: false });

/** The level test is open for this learner (permission levelTest): on the Arabic interface only, so far. */
export function useLevelTestOpen(): boolean {
  const { locale } = useLocale();
  return useFeatures().rollouts.levelTest && locale === "ar";
}

/**
 * The level test over the words road (permission levelTest): at the level the learner said (asked for now
 * when they never said one), its result kept as the road's own (the stages it counted), with the
 * grammar part beside it on the account.
 */
export function LevelTestHost({
  startingLevel,
  progress,
  onClose,
}: {
  /** profiles.starting_level, or null when none was chosen. */
  startingLevel: number | null;
  progress: Pick<ReturnType<typeof useCoreProgress>, "completed" | "local" | "setLocal">;
  /** The stages counted, or null when no test was taken. */
  onClose: (passed: number | null) => void;
}) {
  const { rollouts } = useFeatures();
  const userId = useAuthUserId();
  const account = useAccountLevel();
  const { completed, local, setLocal } = progress;
  const { setStartingLevel } = useProgress();
  const [passed, setPassed] = useState<number | null>(null);
  const [placedBefore] = useState(local.passed > 0 || completed.size > 0);
  // Undefined until this browser's copy is read.
  const [tier, setTier] = useState<Tier | null | undefined>(undefined);
  const [sentences, setSentences] = useState<SavedSentences | null>(null);
  useEffect(() => {
    setSentences(readSentences(window.localStorage, userId, Date.now()));
    // Read once: moving the site's level from the report must not begin the test again.
    setTier((was) =>
      was === undefined ? agreedTier(account.tier ?? readTier(userId), startingLevel) : was,
    );
  }, [account.tier, userId, startingLevel]);

  /** The level becomes the whole site's. */
  async function moveTo(next: Tier): Promise<boolean> {
    writeTier(userId, next);
    if (userId) return saveTierAction(next, true).catch(() => false);
    setStartingLevel(fiveLevel(next).startingLevel);
    return true;
  }

  /** What the learner has (stage 0 for a new one) stays their result. */
  function later() {
    setLocal({ offered: true, offeredRoad: true, offeredTest: true, passed: local.passed });
    onClose(null);
  }

  if (tier === undefined) return null;
  if (tier === null)
    return (
      <LevelChooser
        chosen={null}
        onCancel={later}
        onDone={(next) => {
          setTier(next);
          void moveTo(next);
        }}
      />
    );
  return (
    <LevelTest
      tier={tier}
      placedBefore={placedBefore}
      // The same microphone check as the video lessons, for signed-in learners only.
      speaking={Boolean(userId) && rollouts.videoShadowing && rollouts.videoMic}
      sentences={sentences}
      onLater={later}
      onResult={(report) => {
        const counted = CORE.filter((one) => one.n <= report.passed).map((one) => one.n);
        setPassed(report.passed);
        setLocal(
          {
            passed: report.passed,
            offered: true,
            offeredRoad: true,
            offeredTest: true,
            celebrated: [...new Set([...local.celebrated, ...counted])],
          },
          { passed: report.passed, grammar: report.grammar, day: todayLocalISODate() },
        );
      }}
      onMove={moveTo}
      onRoad={() => onClose(passed)}
    />
  );
}
