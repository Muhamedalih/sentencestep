"use client";

import { createContext, useContext, type ReactNode } from "react";

const AuthUserContext = createContext<string | null>(null);
const CoreLevelContext = createContext<number | null>(null);
const CoreFreeContext = createContext<number | null>(null);

/**
 * Makes the signed-in user's id (resolved server-side) available to client components — see
 * useProgress, which branches on it — and the words level check result kept on their account
 * (permission core1000; null when not taken), which comes in the same sign-in token, so it costs no read.
 */
export function AuthUserProvider({
  userId,
  coreLevel = null,
  coreFree = null,
  children,
}: {
  userId: string | null;
  coreLevel?: number | null;
  coreFree?: number | null;
  children: ReactNode;
}) {
  return (
    <AuthUserContext.Provider value={userId}>
      <CoreLevelContext.Provider value={userId ? coreLevel : null}>
        <CoreFreeContext.Provider value={userId ? coreFree : null}>
          {children}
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
