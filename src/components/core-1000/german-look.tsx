"use client";

import type { ReactNode } from "react";

import { GermanLookContext } from "./german-road-context";

/** Under /learn: says whether German has the English look for this learner (see useGermanLook). */
export function GermanLook({ on, children }: { on: boolean; children: ReactNode }) {
  return <GermanLookContext.Provider value={on}>{children}</GermanLookContext.Provider>;
}
