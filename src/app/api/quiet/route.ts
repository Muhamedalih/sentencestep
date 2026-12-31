import { NextResponse } from "next/server";

import { isSameOrigin } from "@/lib/admin/same-origin";
import { logWordAttemptsAction } from "@/lib/core-1000/attempts";
import { giveFreeStartAction, saveCoreLevelAction } from "@/lib/core-1000/actions";
import { loadCoreWordClipsAction } from "@/lib/core-1000/audio-action";
import {
  loadDeskClipsAction,
  loadDeskDayAction,
  loadHomeWordsAction,
} from "@/lib/core-1000/desk-actions";
import { loadCoreMeaningsAction } from "@/lib/core-1000/meanings-action";
import { fetchStreakCalendarAction } from "@/lib/features/calendar-actions";
import { fetchHomeEngagementAction } from "@/lib/features/home-engagement-actions";
import { fetchProgressAction } from "@/lib/progress/actions";
import { addStudyTimeAction, loadWeekGoalAction } from "@/lib/progress-page/actions";
import { QUIET_MAX_BYTES } from "@/lib/quiet-calls/names";
import { runQuietCall, type QuietHandlers } from "@/lib/quiet-calls/run";
import { roadSeenAction, settleRoadAction } from "@/lib/road-jump/settle-action";
import { readBodyCapped } from "@/lib/security/read-body";
import { recordBankWordAction } from "@/lib/word-bank/actions";
import { fetchWordProgressAction } from "@/lib/word-progress/actions";

/**
 * The calls a phone's section makes by itself as it opens (see quietCall): the very functions the Server
 * Actions run, each with its own checks of who is asking, reached without Next's router queue. Next checks
 * by itself that a Server Action comes from the site's own pages; here the route does.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HANDLERS: QuietHandlers = {
  deskDay: loadDeskDayAction,
  homeWords: loadHomeWordsAction,
  homeEngagement: fetchHomeEngagementAction,
  progress: fetchProgressAction,
  streakCalendar: fetchStreakCalendarAction,
  wordProgress: fetchWordProgressAction,
  settleRoad: settleRoadAction,
  roadSeen: roadSeenAction,
  coreLevel: saveCoreLevelAction,
  freeStart: giveFreeStartAction,
  deskClips: loadDeskClipsAction,
  wordClips: loadCoreWordClipsAction,
  meanings: loadCoreMeaningsAction,
  bankWord: recordBankWordAction,
  attempts: logWordAttemptsAction,
  studyTime: addStudyTimeAction,
  weekGoal: loadWeekGoalAction,
};

export async function POST(request: Request) {
  const { status, body } = isSameOrigin(request)
    ? await runQuietCall(HANDLERS, await readBodyCapped(request, QUIET_MAX_BYTES))
    : { status: 403, body: { error: "forbidden" } };
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
