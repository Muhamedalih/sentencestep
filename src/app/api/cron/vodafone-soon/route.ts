import { handleNudgeRequest } from "@/lib/email/nudges/route-handler";

/**
 * The waiting-order email: a Vodafone Cash or Binance Pay order still unpaid ten minutes after it was
 * opened gets one short "only the transfer is left". Called by GitHub's schedule (see
 * .github/workflows/cron.yml) as a fallback; the server's timer sends it on time through
 * /api/cron/session-reminders. Sends nothing until NUDGE_EMAIL_MAX_PER_RUN is set. See
 * runWaitingOrderNudge in src/lib/email/nudges/run.ts for the rules.
 */
export async function GET(request: Request) {
  return handleNudgeRequest(request, "vodafone-soon");
}

export async function POST(request: Request) {
  return handleNudgeRequest(request, "vodafone-soon");
}
