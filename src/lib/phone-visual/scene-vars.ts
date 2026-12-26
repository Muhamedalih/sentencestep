import type { CSSProperties } from "react";

import { SCENE_GROUNDS } from "@/lib/phone-visual/scene-grounds";

/** Whether dark text reads on this "#rrggbb" ground (the mock-up's own rule). */
export function isLightGround(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)) as [
    number,
    number,
    number,
  ];
  return r * 0.299 + g * 0.587 + b * 0.114 > 140;
}

/**
 * An episode's drawing run on to a box's edges (permission seriesLook, the values of
 * reports/series-look-2026-12-26.html): its background `--c`, its ground `--g` and how much of the
 * drawing's height that takes `--gl` (0 to 1), the text on it `--on`, and the main button on it.
 */
export function sceneVars(seriesId: string, number: number): CSSProperties {
  const [background, line, ground] = SCENE_GROUNDS[`${seriesId}-${number}`] ?? [
    "#2b2f45",
    null,
    null,
  ];
  const light = isLightGround(background);
  return {
    "--c": background,
    "--g": ground ?? background,
    "--gl": line === null ? 0 : (200 - line) / 200,
    "--on": light ? "#2b1f1b" : "#f6f2ea",
    "--on-btn": light ? "#1b1a16" : "#f3efe4",
    "--on-btn-text": light ? "#ffffff" : "#1b1a16",
  } as CSSProperties;
}
