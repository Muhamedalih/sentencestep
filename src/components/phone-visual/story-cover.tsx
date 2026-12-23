"use client";

import { useFeatures } from "@/components/providers/feature-provider";

import { storyPicture } from "./sections/story-picture";

/** A story's own drawing, filling its frame. Loaded on demand: the drawings are a file of their own. */
export function StoryCover({ title, level }: { title: string; level: number }) {
  const { rollouts } = useFeatures();
  return storyPicture(title, level, rollouts.storyCoversNew).picture;
}
