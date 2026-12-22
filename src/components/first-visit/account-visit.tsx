"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname, useSearchParams } from "next/navigation";

import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useProgress } from "@/hooks/use-progress";
import { rememberSkippedOpener } from "@/hooks/use-skipped-openers";
import { OBJECTS, OBJECT_WORDS } from "@/lib/first-visit/content";
import type { TargetLanguage } from "@/lib/learn-language";
import type { Tier } from "@/lib/level-test/engine";
import { fiveLevel, isTier } from "@/lib/level-test/levels";
import { writeTier } from "@/lib/level-test/saved";
import { openingLessonIdFor } from "@/lib/progress/starting-level";
import { readProgress } from "@/lib/progress/store";
import { setStartingLevelAction } from "@/lib/supabase/profile-actions";

import { startClock } from "./parts";
import { warm } from "./sound";
import styles from "./first-visit.module.css";

const Cover = () => <div className={styles.layer} />;
const Steps = dynamic(() => import("./steps"), { ssr: false, loading: Cover });

/** Longer than this and the site opens without the visit. */
const PATIENCE_MS = 8000;

/**
 * The first visit for someone who made their account before it, from the first screen (permission
 * firstVisit): everything a visitor without an account goes through after the first screen, kept on the
 * account. A new account is sent to /learn?visit=1 (see NEW_ACCOUNT_PATH), and to /learn?tier=N when its
 * level is known already, from a visit finished inside an app's browser. Nobody else ever sees it: not a
 * visitor whose level or lessons are in this browser, waiting to move to the account, nor an account
 * that has any. In Arabic only, like the visit.
 */
export function AccountVisit({ learn }: { learn: TargetLanguage }) {
  const userId = useAuthUserId();
  const { locale } = useLocale();
  const open = useFeatures().rollouts.firstVisit;
  const params = useSearchParams();
  const known = Number(params.get("tier"));
  const tier = isTier(known) ? known : null;
  const asked = usePathname() === "/learn" && (tier !== null || params.get("visit") === "1");
  const mine = asked && open && userId !== null && locale === "ar";
  const [stage, setStage] = useState<"wait" | "in" | "done">("wait");

  const finish = useCallback(() => {
    setStage("done");
    window.history.replaceState(null, "", "/learn");
  }, []);
  // Before the first paint, and before useProgress moves what this browser holds to the account.
  useLayoutEffect(() => {
    if (!asked) return;
    const here = readProgress();
    const started = here.startingLevel !== null || here.completions.length > 0;
    if (mine && !started) setStage("in");
    else finish();
  }, [asked, mine, finish]);

  if (!mine || stage === "done") return null;
  if (stage === "wait") return <Cover />;
  return <Visit userId={userId} learn={learn} tier={tier} onDone={finish} />;
}

function Visit({
  userId,
  learn,
  tier,
  onDone,
}: {
  userId: string;
  learn: TargetLanguage;
  tier: Tier | null;
  onDone: () => void;
}) {
  const { isLoaded, completions, startingLevel } = useProgress();
  const [begun, setBegun] = useState(false);
  const fresh = completions.length === 0 && startingLevel === null;

  useEffect(() => {
    if (begun) return;
    if (!isLoaded) {
      const timer = setTimeout(onDone, PATIENCE_MS);
      return () => clearTimeout(timer);
    }
    if (!fresh) return onDone();
    setBegun(true);
    if (tier === null) {
      startClock();
      warm(OBJECTS.map((name) => OBJECT_WORDS[learn][name].clip));
      return;
    }
    const { startingLevel: level, difficulty } = fiveLevel(tier);
    if (learn === "en") writeTier(userId, tier);
    rememberSkippedOpener(openingLessonIdFor(difficulty, learn));
    const enter = () => window.location.replace("/learn");
    setStartingLevelAction(level).then(enter, enter);
  }, [begun, isLoaded, fresh, tier, learn, userId, onDone]);

  if (!begun || tier !== null) return <Cover />;
  return <Steps fromDoor learn={learn} account={userId} />;
}
