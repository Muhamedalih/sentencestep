/**
 * The subscribe reminder (permission subscribeReminder): the Black Friday pop-up's frame without a
 * sale, inviting a free learner to subscribe at their country's normal prices. Kept free of
 * server-only imports so the pop-up and the admin page can both read it.
 */

import { subscribeReminderForCountry } from "./upgrade-modal-audience";

/** Marks the pop-up's own presses in analytics (Admin > Subscribe reminder reads them). */
export const SUBSCRIBE_REMINDER_SOURCE = "subscribe_reminder";

/** The day the pop-up was first built: Admin > Subscribe reminder counts from here. */
export const SUBSCRIBE_REMINDER_SINCE = "2026-12-02T00:00:00.000Z";

/**
 * Whether the pop-up is for this visitor right now: the permission reaches them, they are not in
 * Egypt (the rule the upgrade pop-up had until 2026-12-09) and the Black Friday sale is not running (its own
 * pop-up has the place then). The redesigned pop-up (`v2`, permission subscribePopupV2) opens in Egypt
 * too, where it says that Vodafone Cash is there (the owner's call, 2026-12-22).
 */
export function subscribeReminderOpen(
  open: boolean,
  country: string | null,
  blackFridayOn: boolean,
  v2 = false,
): boolean {
  return open && !blackFridayOn && (v2 || subscribeReminderForCountry(country));
}
