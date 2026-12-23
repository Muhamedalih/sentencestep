/** A locked card carries the lesson page it stands for in this attribute. */
export const UPGRADE_NEXT_ATTRIBUTE = "data-upgrade-next";
/** ...and its title in this one, which the pop-up shows («you pressed: …»). */
export const UPGRADE_TITLE_ATTRIBUTE = "data-upgrade-title";
/** On a link whose own click handler must still run when the pop-up takes the press (it only counts it). */
export const UPGRADE_COUNTS_ATTRIBUTE = "data-upgrade-counts";

/**
 * What a link to something behind Premium must carry, spread on the link itself: pressing it opens the
 * subscribe pop-up over the page (UpgradeModalHost) instead of leading to the lock page. `next` is the
 * page behind the lock (paying leads back to it) and `title` what the learner pressed; an open card,
 * or one without a title, carries nothing and stays a plain link.
 */
export function lockedPress(locked: boolean, next: string, title: string | null | undefined) {
  return locked && title
    ? { [UPGRADE_NEXT_ATTRIBUTE]: next, [UPGRADE_TITLE_ATTRIBUTE]: title }
    : {};
}
