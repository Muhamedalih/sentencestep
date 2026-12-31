import type { recordBankWordAction } from "@/lib/word-bank/actions";
import type { logWordAttemptsAction } from "@/lib/core-1000/attempts";
import type { giveFreeStartAction, saveCoreLevelAction } from "@/lib/core-1000/actions";
import type { loadCoreWordClipsAction } from "@/lib/core-1000/audio-action";
import type {
  loadDeskClipsAction,
  loadDeskDayAction,
  loadHomeWordsAction,
} from "@/lib/core-1000/desk-actions";
import type { loadCoreMeaningsAction } from "@/lib/core-1000/meanings-action";
import type { fetchStreakCalendarAction } from "@/lib/features/calendar-actions";
import type { fetchHomeEngagementAction } from "@/lib/features/home-engagement-actions";
import type { fetchProgressAction } from "@/lib/progress/actions";
import type { addStudyTimeAction, loadWeekGoalAction } from "@/lib/progress-page/actions";
import type { roadSeenAction, settleRoadAction } from "@/lib/road-jump/settle-action";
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
  roadSeen: typeof roadSeenAction;
  coreLevel: typeof saveCoreLevelAction;
  freeStart: typeof giveFreeStartAction;
  deskClips: typeof loadDeskClipsAction;
  wordClips: typeof loadCoreWordClipsAction;
  meanings: typeof loadCoreMeaningsAction;
  bankWord: typeof recordBankWordAction;
  attempts: typeof logWordAttemptsAction;
  studyTime: typeof addStudyTimeAction;
  weekGoal: typeof loadWeekGoalAction;
}

export type QuietName = keyof QuietCalls;

export const QUIET_PATH = "/api/quiet";
/** More than any of these calls carries (a round's answers). */
export const QUIET_MAX_BYTES = 64 * 1024;
