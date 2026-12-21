"use client";

import { useEffect } from "react";

import { saveTierAction } from "@/lib/level-test/actions";
import { readTier, writeTier } from "@/lib/level-test/saved";

/**
 * The level a visitor chose among the five before signing up (permission fiveLevels) goes to the account
 * that signs in on this browser without one, once. The stored level itself moves with the guest's
 * progress as it always did.
 */
export function TierClaim({ userId }: { userId: string }) {
  useEffect(() => {
    const mine = readTier(userId);
    const guest = mine ? null : readTier(null);
    const tier = mine ?? guest;
    if (!tier) return;
    if (guest) {
      writeTier(userId, guest);
      writeTier(null, null);
    }
    void saveTierAction(tier, false).catch(() => undefined);
  }, [userId]);
  return null;
}
