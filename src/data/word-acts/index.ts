import { LATE_PARTS } from "./index-late";
import type { Pic } from "./kit";

/**
 * The word pictures (permission wordActs), one file per part of the road, loaded only when a round needs
 * it. A word that is not drawn yet is shown by its letters alone. How to draw one: docs/word-acts.md.
 */
export const PICTURE_PARTS: Readonly<
  Record<string, () => Promise<{ PICS: Readonly<Record<string, Pic>> }>>
> = {
  "core-01-1": () => import("./parts/s01p1"),
  "core-01-2": () => import("./parts/s01p2"),
  "core-01-3": () => import("./parts/s01p3"),
  "core-01-4": () => import("./parts/s01p4"),
  "core-02-1": () => import("./parts/s02p1"),
  "core-02-2": () => import("./parts/s02p2"),
  "core-02-3": () => import("./parts/s02p3"),
  "core-02-4": () => import("./parts/s02p4"),
  "core-03-1": () => import("./parts/s03p1"),
  "core-03-2": () => import("./parts/s03p2"),
  "core-03-3": () => import("./parts/s03p3"),
  "core-03-4": () => import("./parts/s03p4"),
  "core-04-1": () => import("./parts/s04p1"),
  "core-04-2": () => import("./parts/s04p2"),
  "core-04-3": () => import("./parts/s04p3"),
  "core-04-4": () => import("./parts/s04p4"),
  "core-05-1": () => import("./parts/s05p1"),
  "core-05-2": () => import("./parts/s05p2"),
  "core-05-3": () => import("./parts/s05p3"),
  "core-05-4": () => import("./parts/s05p4"),
  "core-06-1": () => import("./parts/s06p1"),
  "core-06-2": () => import("./parts/s06p2"),
  "core-06-3": () => import("./parts/s06p3"),
  "core-06-4": () => import("./parts/s06p4"),
  "core-07-1": () => import("./parts/s07p1"),
  "core-07-2": () => import("./parts/s07p2"),
  "core-07-3": () => import("./parts/s07p3"),
  "core-07-4": () => import("./parts/s07p4"),
  "core-08-1": () => import("./parts/s08p1"),
  "core-08-2": () => import("./parts/s08p2"),
  "core-08-3": () => import("./parts/s08p3"),
  "core-08-4": () => import("./parts/s08p4"),
  "core-09-1": () => import("./parts/s09p1"),
  "core-09-2": () => import("./parts/s09p2"),
  "core-09-3": () => import("./parts/s09p3"),
  "core-09-4": () => import("./parts/s09p4"),
  "core-10-1": () => import("./parts/s10p1"),
  "core-10-2": () => import("./parts/s10p2"),
  "core-10-3": () => import("./parts/s10p3"),
  "core-10-4": () => import("./parts/s10p4"),
  "core-11-1": () => import("./parts/s11p1"),
  "core-11-2": () => import("./parts/s11p2"),
  "core-11-3": () => import("./parts/s11p3"),
  "core-11-4": () => import("./parts/s11p4"),
  ...LATE_PARTS,
};
