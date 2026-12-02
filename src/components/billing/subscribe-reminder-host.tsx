"use client";

import { TimedPopupHost } from "@/components/billing/timed-popup-host";
import type { UpgradeModalRequest } from "@/components/billing/upgrade-modal";

const REQUEST: UpgradeModalRequest = {
  search: "?src=subscribe_reminder",
  next: null,
  title: null,
  fallbackHref: null,
  variant: "subscribeReminder",
};

/**
 * The subscribe reminder (permission subscribeReminder): the Black Friday pop-up's frame at normal
 * prices, opened in the middle of the screen when the site is opened (once per visit) and a moment
 * after any lesson is finished. Mounted only where the permission reaches the visitor, outside Egypt
 * and while no Black Friday sale runs; a learner with Premium gets nothing.
 */
export function SubscribeReminderHost() {
  return (
    <TimedPopupHost
      request={REQUEST}
      shownKey="ss-subscribe-reminder-shown"
      noneKey="ss-subscribe-reminder-none"
    />
  );
}
