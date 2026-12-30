"use client";

import { TopicPicture } from "@/components/words/map/map-parts";
import { StagePartArt } from "@/components/words/word-cover-scenes-stages";

import { useWordsRoad } from "./use-words-road";

/** A part's picture: its stage's drawing, or on the German road the topic's own cover. Fills its parent. */
export function PartArt({ stage, part }: { stage: number; part: number }) {
  const { stages, order } = useWordsRoad();
  const cover = stages[stage - 1]?.parts[part - 1]?.cover;
  return cover ? (
    <TopicPicture topic={cover} />
  ) : (
    <StagePartArt stage={stage} part={part} order={order} />
  );
}
