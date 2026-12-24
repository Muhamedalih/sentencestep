import { NextResponse } from "next/server";

import { isValidCronAuth } from "@/lib/cron/auth";
import { nudgeLanguage } from "@/lib/email/nudges/copy";
import { runPaymentNotReceived } from "@/lib/email/nudges/not-received";
import {
  runAbandonedCheckoutNudge,
  runCheckoutGift,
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
 *     learners who pressed Pay at least twice in the last two weeks and never paid,
 *   - on the same route, `?audience=gift-week` (with or without `dry=1`): the checkout gift email to
 *     everyone who left a payment unfinished in the last seven days (`&gift=1` with preview: a sample).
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
        gift: params.get("gift") === "1",
        help:
          params.get("help") === "vodafone" || params.get("help") === "binance"
            ? (params.get("help") as "vodafone" | "binance")
            : null,
      });
      return NextResponse.json(result);
    }

    if (kind === "abandoned" && params.get("audience") === "gift-week") {
      return NextResponse.json(
        await runCheckoutGift({
          origin,
          now: new Date(),
          dryRun: params.get("dry") === "1",
          audience: "week",
        }),
      );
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
    // The checkout gift email goes first: whoever gets it is left out of the plain waiting-order email.
    const checkoutGift =
      kind === "session-reminder" || kind === "vodafone-soon"
        ? await runCheckoutGift({ origin, now: new Date(), dryRun, audience: "soon" }).catch(
            (error: unknown) => {
              console.error("[cron:checkout-gift] failed", error);
              return { error: "The checkout gift run failed." };
            },
          )
        : undefined;
    const summary = await run({ origin, now: new Date(), dryRun });
    if (kind !== "session-reminder") {
      return NextResponse.json(checkoutGift ? { ...summary, checkoutGift } : summary);
    }

    // The server's own timer calls the session reminders every five minutes, while GitHub's schedule
    // can be hours late, so the waiting-order email rides on the same call to go out on time. The
    // ledger keeps a learner from getting it twice, and a failure here never fails the reminders.
    const waitingOrders = await runWaitingOrderNudge({ origin, now: new Date(), dryRun }).catch(
      (error: unknown) => {
        console.error("[cron:waiting-order-nudge] failed", error);
        return { error: "The waiting-order run failed." };
      },
    );
    // Whoever said they paid while no money came is told so, on the same call (once per order).
    const notReceived = await runPaymentNotReceived({ origin, now: new Date(), dryRun }).catch(
      (error: unknown) => {
        console.error("[cron:payment-not-received] failed", error);
        return { error: "The payment-not-received run failed." };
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
    return NextResponse.json({ ...summary, checkoutGift, waitingOrders, notReceived, tonight });
  } catch (error) {
    console.error(`[cron:${kind}-nudge] failed`, error);
    return NextResponse.json({ error: "The run failed." }, { status: 500 });
  }
}
