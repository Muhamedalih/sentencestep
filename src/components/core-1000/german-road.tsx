"use client";

import { useMemo, type ReactNode } from "react";

import { topicDrawing } from "@/components/words/word-cover-art";
import { buildGermanRoad, type GermanTopic } from "@/lib/core-1000/german-road";

import { GermanRoadContext } from "./german-road-context";

/** Everything inside walks the German words road (permission germanSame). Without a topic it is the page's own road. */
export function GermanRoad({
  topics,
  letters = false,
  children,
}: {
  topics: readonly GermanTopic[];
  letters?: boolean;
  children: ReactNode;
}) {
  const value = useMemo(() => {
    const road = buildGermanRoad(topics);
    return road ? { road, letters, draw: topicDrawing } : null;
  }, [topics, letters]);
  return <GermanRoadContext.Provider value={value}>{children}</GermanRoadContext.Provider>;
}
