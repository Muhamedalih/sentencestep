import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  AfterPaymentPage,
  type AfterPaymentState,
} from "@/components/billing/after-payment/after-payment-page";
import { AFTER_PAYMENT_COOKIE, safeLessonPath } from "@/lib/billing/after-payment";
import { BINANCE_PAY_PROVIDER } from "@/lib/billing/binance/constants";
import { EGYPT_WALLET_PROVIDER } from "@/lib/billing/egypt-wallet/constants";
import { readFirstPayment } from "@/lib/billing/payments/first-payment";
import { verifyAndFulfill } from "@/lib/billing/payments/fulfillment";
import type { FulfillmentOutcome } from "@/lib/billing/payments/fulfillment";
import { getNassRuntime, getPaymentRuntime } from "@/lib/billing/payments/runtime";
import type { PaymentRuntime } from "@/lib/billing/payments/runtime";
import type { PaymentOrder } from "@/lib/billing/payments/types";
import { NASS_PROVIDER } from "@/lib/billing/providers/nass-contract";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getCurrentUser } from "@/lib/supabase/auth";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Payment");

// Rendered per request: the outcome is whatever the payment provider reports
// right now, and the page re-renders itself while a payment is confirming.
export const dynamic = "force-dynamic";

const MAX_REFERENCE_LENGTH = 255;

async function loadOrder(
  runtime: PaymentRuntime,
  userId: string,
  referenceId: string | undefined,
): Promise<PaymentOrder | null> {
  if (referenceId) {
    return runtime.store.getOrderForUser(referenceId, userId);
  }
  // The provider normally appends our reference to the return URL; if it did
  // not, the learner's most recent order is the one they just paid for.
  return runtime.store.getLatestOrderForUser(userId, runtime.provider.name);
}

/**
 * Where the payment provider sends the learner back after checkout. Nothing
 * in the URL is trusted: the order is looked up scoped to the signed-in
 * learner, and whether premium is granted is decided by asking the provider's
 * own API (the same verifyAndFulfill the webhook and the reconcile job use),
 * so this page, the webhook and the job can all run in any order or at once.
 */
export default async function BillingReturnPage({
  searchParams,
}: {
  searchParams: Promise<{ referenceId?: string | string[] }>;
}) {
  const [user, locale, params] = await Promise.all([getCurrentUser(), getLocale(), searchParams]);
  if (!user) redirect("/login?next=/upgrade");

  const t = locale ? getDictionary(locale) : fallbackDictionary;
  const rawReference = Array.isArray(params.referenceId)
    ? params.referenceId[0]
    : params.referenceId;
  const referenceId =
    rawReference && rawReference.length <= MAX_REFERENCE_LENGTH ? rawReference : undefined;

  let runtime: PaymentRuntime | null = null;
  try {
    runtime = getPaymentRuntime() ?? getNassRuntime();
  } catch (error) {
    console.error("[payments] return page: payment storage is not configured", error);
  }

  let outcome: FulfillmentOutcome = { outcome: "unknown_reference" };
  let order: PaymentOrder | null = null;
  if (runtime) {
    try {
      order = await loadOrder(runtime, user.id, referenceId);
      // A Binance Pay order has its own page (below); only card orders are asked about here, each at the
      // company it was opened with (Wayl or Nass).
      const owner = order?.provider === NASS_PROVIDER ? getNassRuntime() : runtime;
      if (order && owner && order.provider === owner.provider.name) {
        outcome = await verifyAndFulfill(owner, order.reference_id, "return_page");
      }
    } catch (error) {
      // Provider or database hiccup: the learner may well have paid, so show
      // "confirming" rather than an error. The reconcile job settles it.
      console.error("[payments] return page verification failed", error);
      if (order) outcome = { outcome: "pending" };
    }
  }
  // Someone sent here with a Binance Pay order (a link from a report, a bookmark) is taken to that order's own page.
  if (order?.provider === BINANCE_PAY_PROVIDER) {
    redirect(`/billing/binance/${encodeURIComponent(order.reference_id)}`);
  }
  if (order?.provider === EGYPT_WALLET_PROVIDER) {
    redirect(`/billing/egypt/${encodeURIComponent(order.reference_id)}`);
  }

  return (
    <AfterPaymentPage
      state={await stateOf(outcome, order, runtime, user.id)}
      locale={locale}
      homeLabel={t.marketing.homeLinkAriaLabel}
    />
  );
}

async function stateOf(
  outcome: FulfillmentOutcome,
  order: PaymentOrder | null,
  runtime: PaymentRuntime | null,
  userId: string,
): Promise<AfterPaymentState> {
  switch (outcome.outcome) {
    case "fulfilled":
    case "already_fulfilled":
      return {
        kind: "paid",
        first: runtime && order ? await readFirstPayment(runtime.store, userId, order) : null,
        premiumUntil: outcome.premiumUntil ?? order?.premium_period_end ?? null,
        // The lesson the learner was stopped at when they opened the upgrade page, if any (see
        // startCheckout); the button goes there instead of to the dashboard.
        backTo: safeLessonPath((await cookies()).get(AFTER_PAYMENT_COOKIE)?.value),
      };
    case "pending":
      return { kind: "pending" };
    case "closed":
      return { kind: "failed" };
    case "needs_review":
      return { kind: "review" };
    default:
      return { kind: "missing" };
  }
}
