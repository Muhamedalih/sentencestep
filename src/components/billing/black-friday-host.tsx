"use client";

import { TimedPopupHost } from "@/components/billing/timed-popup-host";
import type { UpgradeModalRequest } from "@/components/billing/upgrade-modal";

const REQUEST: UpgradeModalRequest = {
  search: "?src=black_friday",
  next: null,
  title: null,
  fallbackHref: null,
  variant: "blackFriday",
};

/**
 * The Black Friday pop-up (permission blackFriday): opens in the middle of the screen when the site is
 * opened (once per visit) and a moment after any lesson is finished. Mounted only while the sale runs
 * and the permission reaches the visitor, so it costs nothing otherwise.
 */
export function BlackFridayHost() {
  return (
    <TimedPopupHost
      request={REQUEST}
      shownKey="ss-black-friday-shown"
      noneKey="ss-black-friday-none"
    />
  );
}
