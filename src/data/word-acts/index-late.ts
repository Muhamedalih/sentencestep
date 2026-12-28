import type { Pic } from "./kit";

/** The pictures of the second half of the road, stages 18 to 30 (see index.ts, which adds them). */
export const LATE_PARTS: Readonly<
  Record<string, () => Promise<{ PICS: Readonly<Record<string, Pic>> }>>
> = {
  "core-18-1": () => import("./parts/s18p1"),
  "core-18-2": () => import("./parts/s18p2"),
  "core-18-3": () => import("./parts/s18p3"),
  "core-18-4": () => import("./parts/s18p4"),
  "core-19-1": () => import("./parts/s19p1"),
  "core-19-2": () => import("./parts/s19p2"),
  "core-19-3": () => import("./parts/s19p3"),
  "core-19-4": () => import("./parts/s19p4"),
  "core-20-1": () => import("./parts/s20p1"),
  "core-20-2": () => import("./parts/s20p2"),
  "core-20-3": () => import("./parts/s20p3"),
  "core-20-4": () => import("./parts/s20p4"),
  "core-21-1": () => import("./parts/s21p1"),
  "core-21-2": () => import("./parts/s21p2"),
  "core-21-3": () => import("./parts/s21p3"),
  "core-21-4": () => import("./parts/s21p4"),
  "core-22-1": () => import("./parts/s22p1"),
  "core-22-2": () => import("./parts/s22p2"),
  "core-22-3": () => import("./parts/s22p3"),
  "core-22-4": () => import("./parts/s22p4"),
  "core-23-1": () => import("./parts/s23p1"),
  "core-23-2": () => import("./parts/s23p2"),
  "core-23-3": () => import("./parts/s23p3"),
  "core-23-4": () => import("./parts/s23p4"),
  "core-24-1": () => import("./parts/s24p1"),
  "core-24-2": () => import("./parts/s24p2"),
  "core-24-3": () => import("./parts/s24p3"),
  "core-24-4": () => import("./parts/s24p4"),
  "core-25-1": () => import("./parts/s25p1"),
  "core-25-2": () => import("./parts/s25p2"),
  "core-25-3": () => import("./parts/s25p3"),
  "core-25-4": () => import("./parts/s25p4"),
};
