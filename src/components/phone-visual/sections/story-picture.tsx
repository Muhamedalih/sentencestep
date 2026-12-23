import type { CSSProperties } from "react";

import { FALLBACK_PALETTE, PALETTES, storyScene } from "@/components/stories/story-cover-scenes";

/** A story's own drawing, with the colours it is drawn in; a story without one keeps its level's colour. */
export function storyPicture(title: string, level: number, newCovers: boolean) {
  const scene = storyScene(title, newCovers);
  const tones = scene?.palette ?? PALETTES[FALLBACK_PALETTE[level] ?? "green"]!;
  const vars = {
    "--wc-bg": tones.bg,
    "--wc-tint": tones.tint,
    "--wc-ink": tones.ink,
    "--wc-main": tones.main,
    "--wc-alt": tones.alt,
    "--wc-soft": tones.soft,
    "--wc-pop": tones.pop,
    background: tones.bg,
  } as CSSProperties;
  return {
    background: tones.bg,
    picture: (
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        style={vars}
        aria-hidden="true"
      >
        {scene?.draw()}
      </svg>
    ),
  };
}
