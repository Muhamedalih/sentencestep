import type { MapWordStop } from "@/lib/word-stops";

/** Where a part of a topic opens as one round of the ladder. */
export const partHref = (topicId: string, part: number) =>
  `/learn/word-lists/${topicId}?part=${part}`;

/** A grammar stop's own page. */
export const stopHref = (topicId: string, n: number) => `/learn/word-lists/${topicId}/stop/${n}`;

export type StopState = "ready" | "done" | "skipped" | "off";

/** A place on a topic's path: one of its parts, or the grammar stop after every two parts (permission wordStops). */
export type MapItem =
  { kind: "part"; index: number } | { kind: "stop"; n: number; stop: MapWordStop; after: number };

/** The topic's parts in order, with a stop after every two of them where the topic has one. */
export function pathItems(partCount: number, stops: readonly MapWordStop[] | undefined): MapItem[] {
  const items: MapItem[] = [];
  for (let index = 0; index < partCount; index += 1) {
    items.push({ kind: "part", index });
    const after = index + 1;
    const stop = after % 2 === 0 ? stops?.[after / 2 - 1] : undefined;
    if (stop) items.push({ kind: "stop", n: after / 2, stop, after });
  }
  return items;
}
