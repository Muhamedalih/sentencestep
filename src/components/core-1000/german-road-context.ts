"use client";

import { createContext, useContext, type ReactNode } from "react";

import type { WordsRoad } from "@/lib/core-1000/model";
import type { Palette } from "@/components/words/word-cover-kit";

export interface GermanRoadValue {
  road: WordsRoad;
  /** The letters lesson is open to this learner (permission germanZero). */
  letters: boolean;
  /** A topic's own drawing. It comes with the German road, so that no English page loads the topics' drawings for it. */
  draw: (title: string, level: number) => { tones: Palette; scene: ReactNode };
}

export const GermanRoadContext = createContext<GermanRoadValue | null>(null);

export const useGermanRoad = (): GermanRoadValue | null => useContext(GermanRoadContext);

export const GermanLookContext = createContext(false);

/** This learner has German with the English look (permission germanSame): no series and no English-only tab is named. */
export const useGermanLook = (): boolean => useContext(GermanLookContext);
