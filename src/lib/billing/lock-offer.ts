import { trackPaywallViewed } from "@/lib/analytics/paywall";
import { safeLessonPath } from "@/lib/billing/after-payment";
import { readUpgradeModal } from "@/lib/billing/upgrade-modal-data";
import type { UpgradeModalData } from "@/lib/billing/upgrade-modal-data";
import { getEffectiveFeatures } from "@/lib/features/queries";

async function readOffer(path: string): Promise<UpgradeModalData | null> {
  try {
    const read = await readUpgradeModal({
      next: safeLessonPath(path),
      variant: "upgrade",
      ownResult: false,
    });
    return read?.data ?? null;
  } catch (error) {
    console.error("[lock-offer] could not prepare the offer of a lock page", error);
    return null;
  }
}

/**
 * A visitor met a lock page: counts it (trackPaywallViewed, at the same moment as the reads, so it adds
 * no wait) and prepares what the page draws once the redesigned subscribe pop-up is open for them
 * (permission subscribePopupV2): the very offer a press on a locked card shows (see LockedOffer), so a
 * lesson, a story, a text or a word list looks the same however its lock is met. Null (the permission is
 * closed, nothing to buy, a failed read) leaves the older lock card. `path` is the page the lock stands on.
 */
export async function getLockOffer(
  path: string,
  target: Parameters<typeof trackPaywallViewed>[0],
): Promise<UpgradeModalData | null> {
  const open = (await getEffectiveFeatures()).rollouts.subscribePopupV2;
  const [offer] = await Promise.all([
    open ? readOffer(path) : null,
    trackPaywallViewed(target, open ? "v2" : undefined),
  ]);
  return offer;
}
