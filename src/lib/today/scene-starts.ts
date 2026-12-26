import clipStarts from "@/data/passages/clip-starts.json";
import type { Scene } from "@/lib/today/scene";

/**
 * Where, inside its existing recording, the typed part of a line starts (permission sceneTypedPart).
 * Measured once per recording by scripts/measure-clip-starts.ts: the recording's file name -> how many
 * letters stand before the typed part -> the second it starts at. Keyed by the FILE, so a line
 * narrated again (a new file) simply plays whole until it is measured. Server only: the table never
 * reaches the browser, only the scene's own few numbers do.
 */
export type ClipStarts = Record<string, Record<string, number>>;

/** The file name of a recording, without its folder, its ending or anything after it. */
export function clipName(audioUrl: string): string {
  return audioUrl
    .split(/[?#]/)[0]!
    .split("/")
    .pop()!
    .replace(/\.[a-z0-9]+$/i, "");
}

export function clipStartOf(
  audioUrl: string | null,
  before: string,
  starts: ClipStarts = clipStarts,
): number | undefined {
  if (!audioUrl || before.length === 0) return undefined;
  return starts[clipName(audioUrl)]?.[before.length];
}

/** The scene with each partly typed line's start in its recording, where it is known. */
export function withClipStarts(scene: Scene, starts: ClipStarts = clipStarts): Scene {
  return {
    ...scene,
    steps: scene.steps.map((step) => {
      const startAt = clipStartOf(step.line.audioUrl, step.before, starts);
      return startAt === undefined ? step : { ...step, startAt };
    }),
  };
}
