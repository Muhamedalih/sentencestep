"use client";

import { createContext, useContext, type ReactNode } from "react";

const AuthUserContext = createContext<string | null>(null);
const CoreLevelContext = createContext<number | null>(null);

/**
 * Makes the signed-in user's id (resolved server-side) available to client components — see
 * useProgress, which branches on it — and the words level check result kept on their account
 * (permission core1000; null when not taken), which comes in the same sign-in token, so it costs no read.
 */
export function AuthUserProvider({
  userId,
  coreLevel = null,
  children,
}: {
  userId: string | null;
  coreLevel?: number | null;
  children: ReactNode;
}) {
  return (
    <AuthUserContext.Provider value={userId}>
      <CoreLevelContext.Provider value={userId ? coreLevel : null}>
        {children}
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
