import { NextResponse } from "next/server";

import { isValidCronAuth } from "@/lib/cron/auth";
import { nudgeLanguage } from "@/lib/email/nudges/copy";
import {
  runAbandonedCheckoutNudge,
  runDayOneNudge,
  runReminderNudge,
  runSessionReminders,
  runWaitingOrderNudge,
  sendNudgePreview,
} from "@/lib/email/nudges/run";
import { getRequestOrigin } from "@/lib/request-origin";
import { runTonightSentence } from "@/lib/tonight/run";

const EMAIL_SHAPE = /^[^\s<>@"]+@[^\s<>@"]+\.[^\s<>@"]+$/;

/**
 * The request side of the nudge crons, shared so the routes stay identical: the same bearer
 * check as every other cron (fails closed without CRON_SECRET), then one of
 *   - the run itself (GET or POST from the scheduler),
 *   - `?dry=1`: counts who would be emailed, sends and writes nothing,
 *   - `?preview=<address>&lang=<ar|es|tr|en>`: sends one sample to that address (for the checkout
 *     reminder, `&help=vodafone` or `&help=binance` shows the stalled-checkout wording),
 *   - for the checkout reminder only, `?audience=blocked` (with or without `dry=1`): the one-off to
 *     learners who pressed Pay at least twice in the last two weeks and never paid.
 * Learner addresses are never part of any response.
 */
export async function handleNudgeRequest(
  request: Request,
  kind: "day-one" | "abandoned" | "reminder" | "session-reminder" | "vodafone-soon",
): Promise<NextResponse> {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 501 });
  }
  if (!isValidCronAuth(request.headers.get("authorization") ?? "", cronSecret)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const params = new URL(request.url).searchParams;
  const origin = getRequestOrigin(request);

  try {
    const preview = params.get("preview");
    if (preview) {
      if (!EMAIL_SHAPE.test(preview)) {
        return NextResponse.json({ error: "preview must be an email address." }, { status: 400 });
      }
      const result = await sendNudgePreview({
        kind,
        to: preview,
        language: nudgeLanguage(params.get("lang")),
        origin,
        help:
          params.get("help") === "vodafone" || params.get("help") === "binance"
            ? (params.get("help") as "vodafone" | "binance")
            : null,
      });
      return NextResponse.json(result);
    }

    if (kind === "abandoned") {
      const summary = await runAbandonedCheckoutNudge({
        origin,
        now: new Date(),
        dryRun: params.get("dry") === "1",
        audience: params.get("audience") === "blocked" ? "blocked" : "recent",
      });
      return NextResponse.json(summary);
    }

    const run =
      kind === "day-one"
        ? runDayOneNudge
        : kind === "reminder"
          ? runReminderNudge
          : kind === "vodafone-soon"
            ? runWaitingOrderNudge
            : runSessionReminders;
    const dryRun = params.get("dry") === "1";
    const summary = await run({ origin, now: new Date(), dryRun });
    if (kind !== "session-reminder") return NextResponse.json(summary);

    // The server's own timer calls the session reminders every five minutes, while GitHub's schedule
    // can be hours late, so the waiting-order email rides on the same call to go out on time. The
    // ledger keeps a learner from getting it twice, and a failure here never fails the reminders.
    const waitingOrders = await runWaitingOrderNudge({ origin, now: new Date(), dryRun }).catch(
      (error: unknown) => {
        console.error("[cron:waiting-order-nudge] failed", error);
        return { error: "The waiting-order run failed." };
      },
    );
    // «جملة الليلة» rides on the same call too: each learner's slot is twenty past their evening hour,
    // and its own ledger keeps it to one a day. A failure here never fails the reminders.
    const tonight = await runTonightSentence({ now: new Date(), dryRun }).catch(
      (error: unknown) => {
        console.error("[cron:tonight-sentence] failed", error);
        return { error: "The tonight run failed." };
      },
    );
    return NextResponse.json({ ...summary, waitingOrders, tonight });
  } catch (error) {
    console.error(`[cron:${kind}-nudge] failed`, error);
    return NextResponse.json({ error: "The run failed." }, { status: 500 });
  }
}
