"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

import type { Tier } from "@/lib/level-test/engine";
import type { SavedTest } from "@/lib/level-test/saved";
import type { SavedRoad } from "@/lib/road-jump/place";

const AuthUserContext = createContext<string | null>(null);
const CoreLevelContext = createContext<number | null>(null);
const CoreFreeContext = createContext<number | null>(null);

/** What the account keeps of the five levels and the level test (permission levelTest). */
export interface AccountLevel {
  tier: Tier | null;
  test: SavedTest | null;
}
const NO_LEVEL: AccountLevel = { tier: null, test: null };
const AccountLevelContext = createContext<AccountLevel>(NO_LEVEL);
const AccountRoadContext = createContext<SavedRoad | null>(null);

/**
 * Makes the signed-in user's id (resolved server-side) available to client components — see
 * useProgress, which branches on it — and the words level check result kept on their account
 * (permission core1000; null when not taken), which comes in the same sign-in token, so it costs no read.
 */
export function AuthUserProvider({
  userId,
  coreLevel = null,
  coreFree = null,
  tier = null,
  test = null,
  road = null,
  children,
}: {
  userId: string | null;
  coreLevel?: number | null;
  coreFree?: number | null;
  tier?: Tier | null;
  test?: SavedTest | null;
  road?: SavedRoad | null;
  children: ReactNode;
}) {
  const level = useMemo<AccountLevel>(
    () => (userId ? { tier, test } : NO_LEVEL),
    [userId, tier, test],
  );
  return (
    <AuthUserContext.Provider value={userId}>
      <CoreLevelContext.Provider value={userId ? coreLevel : null}>
        <CoreFreeContext.Provider value={userId ? coreFree : null}>
          <AccountLevelContext.Provider value={level}>
            <AccountRoadContext.Provider value={userId ? road : null}>
              {children}
            </AccountRoadContext.Provider>
          </AccountLevelContext.Provider>
        </CoreFreeContext.Provider>
      </CoreLevelContext.Provider>
    </AuthUserContext.Provider>
  );
}

export function useAuthUserId(): string | null {
  return useContext(AuthUserContext);
}

/** The words level check result on the signed-in learner's account, or null. */
export function useAccountCoreLevel(): number | null {
  return useContext(CoreLevelContext);
}

/** The «الأساس» stage whose first set is free for the signed-in learner (permission wordsFreeStart), or null. */
export function useAccountCoreFree(): number | null {
  return useContext(CoreFreeContext);
}

/** The level the signed-in learner chose among the five, and their level test, as the account keeps them. */
export function useAccountLevel(): AccountLevel {
  return useContext(AccountLevelContext);
}

/** The signed-in learner's place on the words road as the account keeps it (permission wordsJumps); null: not worked out yet. */
export function useAccountRoad(): SavedRoad | null {
  return useContext(AccountRoadContext);
}
