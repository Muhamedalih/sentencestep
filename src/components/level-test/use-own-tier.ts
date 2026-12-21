"use client";

import { useState } from "react";

import { useAccountLevel, useAuthUserId } from "@/components/providers/auth-user-provider";
import { saveTierAction } from "@/lib/level-test/actions";
import type { Tier } from "@/lib/level-test/engine";
import { agreedTier } from "@/lib/level-test/levels";
import { writeTier } from "@/lib/level-test/saved";

/** The signed-in learner's level among the five (permission levelTest), and changing it for the whole site. */
export function useOwnTier(startingLevel: number | null) {
  const userId = useAuthUserId();
  const account = useAccountLevel();
  const [picked, setPicked] = useState<Tier | null>(null);
  const [failed, setFailed] = useState(false);
  const tier = picked ?? agreedTier(account.tier, startingLevel);

  async function pick(next: Tier): Promise<boolean> {
    const before = picked;
    setPicked(next);
    setFailed(false);
    const saved = await saveTierAction(next, true).catch(() => false);
    if (saved) writeTier(userId, next);
    else {
      setPicked(before);
      setFailed(true);
    }
    return saved;
  }

  return { tier, pick, failed };
}
