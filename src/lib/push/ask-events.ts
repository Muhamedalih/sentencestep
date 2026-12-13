/**
 * The notification ask's places and answers, as recorded in analytics_events (event PUSH_ASK) and read
 * by Admin > Notifications.
 * - series: the bell's cord at the end of a series episode.
 * - session / opener / welcome: the slide on the «Tomorrow» card (end of a lesson, end of the first
 *   lesson, Home after signing up).
 * - settings: the switch in Settings.
 */
export const PUSH_ASK_PLACES = ["series", "session", "opener", "welcome", "settings"] as const;
export type PushAskPlace = (typeof PUSH_ASK_PLACES)[number];

/** shown: the ask was on screen with the browser's question still open. later: «Not now». */
export const PUSH_ASK_RESULTS = ["shown", "granted", "denied", "error", "later"] as const;
export type PushAskResult = (typeof PUSH_ASK_RESULTS)[number];
