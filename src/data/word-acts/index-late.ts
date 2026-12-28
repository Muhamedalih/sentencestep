import type { Pic } from "./kit";

/** The pictures of the second half of the road, stages 18 to 30 (see index.ts, which adds them). */
export const LATE_PARTS: Readonly<
  Record<string, () => Promise<{ PICS: Readonly<Record<string, Pic>> }>>
> = {
  "core-18-1": () => import("./parts/s18p1"),
  "core-18-2": () => import("./parts/s18p2"),
  "core-18-3": () => import("./parts/s18p3"),
  "core-18-4": () => import("./parts/s18p4"),
};
