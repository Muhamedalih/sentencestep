import { firstParam } from "@/lib/billing/after-payment";

/**
 * How a press on Home's Premium strip is counted. The strip's button is a plain link, so the press is
 * counted where it lands: the link carries one fixed word, and the plans page and the upgrade pop-up
 * both write it on their UPGRADE_VIEWED event. No extra write is made, and a visitor without an account
 * is counted too.
 */
export const STRIP_SOURCE = "home_strip";
export const STRIP_UPGRADE_HREF = `/upgrade?src=${STRIP_SOURCE}`;

/**
 * The button on the first page of a Premium series episode (permission episodeLockSale) is counted the
 * same way, under its own word; Admin > Episode lock reads these.
 */
export const EPISODE_LOCK_SOURCE = "episode_lock";

/**
 * A free learner's press on «Continue to episode N now» under the series wait (permission
 * seriesFreeGoOn), counted under its own word.
 */
export const GO_ON_SOURCE = "episode_go_on";

/** `{ src }` for a plans-page address opened by the strip or the episode page, otherwise nothing (any other word is never stored). */
export function parseStripSource(src: string | string[] | undefined): {
  src?: typeof STRIP_SOURCE | typeof EPISODE_LOCK_SOURCE | typeof GO_ON_SOURCE;
} {
  const word = firstParam(src);
  return word === STRIP_SOURCE || word === EPISODE_LOCK_SOURCE || word === GO_ON_SOURCE
    ? { src: word }
    : {};
}
