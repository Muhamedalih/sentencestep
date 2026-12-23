import type { recordBankWordAction } from "@/lib/word-bank/actions";
import type { logWordAttemptsAction } from "@/lib/core-1000/attempts";
import type { loadDeskDayAction, loadHomeWordsAction } from "@/lib/core-1000/desk-actions";
import type { fetchStreakCalendarAction } from "@/lib/features/calendar-actions";
import type { fetchHomeEngagementAction } from "@/lib/features/home-engagement-actions";
import type { fetchProgressAction } from "@/lib/progress/actions";
import type { settleRoadAction } from "@/lib/road-jump/settle-action";
import type { fetchWordProgressAction } from "@/lib/word-progress/actions";

/** The calls a phone's pages make by themselves (permission phoneVisual), each with the server function it runs. */
export interface QuietCalls {
  deskDay: typeof loadDeskDayAction;
  homeWords: typeof loadHomeWordsAction;
  homeEngagement: typeof fetchHomeEngagementAction;
  progress: typeof fetchProgressAction;
  streakCalendar: typeof fetchStreakCalendarAction;
  wordProgress: typeof fetchWordProgressAction;
  settleRoad: typeof settleRoadAction;
  bankWord: typeof recordBankWordAction;
  attempts: typeof logWordAttemptsAction;
}

export type QuietName = keyof QuietCalls;

export const QUIET_PATH = "/api/quiet";
/** More than any of these calls carries (a round's answers). */
export const QUIET_MAX_BYTES = 64 * 1024;
