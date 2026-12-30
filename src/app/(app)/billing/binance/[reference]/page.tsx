import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import {
  AfterPaymentPage,
  type AfterPaymentState,
} from "@/components/billing/after-payment/after-payment-page";
import { BinancePayInstructions } from "@/components/billing/binance-pay-instructions";
import { BinanceReportPrompt } from "@/components/billing/binance-report-prompt";
import { PayPageV2 } from "@/components/billing/pay-page/pay-page-v2";
import { PaymentStatusRefresh } from "@/components/billing/payment-status-refresh";
import { BackButton } from "@/components/layout/back-button";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AFTER_PAYMENT_COOKIE, safeLessonPath } from "@/lib/billing/after-payment";
import { BINANCE_PAY_PROVIDER } from "@/lib/billing/binance/constants";
import type { BinancePaySettings } from "@/lib/billing/binance/settings";
import { createBinancePayStore } from "@/lib/billing/binance/store";
import { signInPathForOrder } from "@/lib/billing/pay-page/order-view";
import { readFirstPayment } from "@/lib/billing/payments/first-payment";
import { verifyAndFulfill } from "@/lib/billing/payments/fulfillment";
import type { FulfillmentOutcome } from "@/lib/billing/payments/fulfillment";
import { getBinancePayRuntime } from "@/lib/billing/payments/runtime";
import type { PaymentRuntime } from "@/lib/billing/payments/runtime";
import type { PaymentOrder } from "@/lib/billing/payments/types";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { getCurrentUser } from "@/lib/supabase/auth";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Pay with Binance Pay");

// Rendered per request: what it shows is whatever the database says about this
// order right now, and it re-renders itself while the transfer is awaited.
export const dynamic = "force-dynamic";

const MAX_REFERENCE_LENGTH = 255;
/** While waiting for the transfer: look again every few seconds for about an hour, then every so often for a while after. */
const WAIT_REFRESH = { intervalMs: 5_000, maxRefreshes: 720 };
const LATE_REFRESH = { intervalMs: 15_000, maxRefreshes: 120 };

/**
 * Where a learner who chose "Pay with Binance Pay" lands: the Binance ID to send
 * to, the amount and the order code, each with a copy button, and then the page
 * simply waits. Nothing in the URL is trusted: the order is looked up scoped to
 * the signed-in learner, and Premium is only ever granted by verifyAndFulfill
 * (the same path as every other payment) once the relay has linked a transfer
 * that carries this order's code. Visiting this page can grant nothing by itself.
 */
export default async function BinancePayPage({
  params,
  searchParams,
}: {
  params: Promise<{ reference: string }>;
  searchParams: Promise<{ qr?: string | string[] }>;
}) {
  const [user, locale, { reference }, query] = await Promise.all([
    getCurrentUser(),
    getLocale(),
    params,
    searchParams,
  ]);
  // Opened from the QR code of the new page (permission payPagesV2): back to this order after signing in.
  if (!user) redirect(signInPathForOrder("binance", reference, query.qr === "1"));
  if (reference.length > MAX_REFERENCE_LENGTH) redirect("/upgrade");

  const t = locale ? getDictionary(locale) : fallbackDictionary;

  let runtime: PaymentRuntime | null = null;
  try {
    runtime = getBinancePayRuntime();
  } catch (error) {
    console.error("[binance] payment page: payment storage is not configured", error);
  }

  let order: PaymentOrder | null = null;
  let outcome: FulfillmentOutcome = { outcome: "unknown_reference" };
  if (runtime) {
    try {
      order = await runtime.store.getOrderForUser(reference, user.id);
      if (order && order.provider !== BINANCE_PAY_PROVIDER) order = null;
      if (order) outcome = await verifyAndFulfill(runtime, order.reference_id, "return_page");
    } catch (error) {
      // A database hiccup: the learner may well have paid, so keep waiting rather than show an error.
      console.error("[binance] payment page verification failed", error);
      if (order) outcome = { outcome: "pending" };
    }
  }

  let settings: BinancePaySettings | null = null;
  let orderCode: string | null = null;
  if (order) {
    try {
      const store = createBinancePayStore();
      [settings, orderCode] = await Promise.all([
        store.getSettings(),
        store.getIntentCode(order.id),
      ]);
    } catch (error) {
      console.error("[binance] payment page could not read the settings", error);
    }
  }

  // Permission payPagesV2: the new order page (summary beside the steps), admins first.
  // Permission payPagesSimple (on top of it): one card with the steps only while waiting.
  // Permission binanceClarity (on top of both): the way out by card, the QR code, the question on Back.
  const { payPagesV2, payPagesSimple, binanceClarity } = (await getEffectiveFeatures()).rollouts;
  // The back control is only offered while the transfer is awaited: the other screens have their own way on.
  const shell = (content: ReactNode, withBack = false) => (
    <div className="mx-auto flex max-w-2xl flex-col gap-8 px-6 py-16 sm:py-24">
      <Link href="/learn" className="self-center" aria-label={t.marketing.homeLinkAriaLabel}>
        <Logo />
      </Link>
      <div className="mx-auto flex w-full max-w-lg flex-col gap-2">
        {withBack && (
          <BackButton
            label={t.binancePay.back}
            fallbackHref="/upgrade"
            className="-ms-2 self-start"
          />
        )}
        <Card className="w-full">{content}</Card>
      </div>
    </div>
  );

  if (!runtime || !settings || settings.binanceId === "") {
    return shell(
      <CardHeader className="items-center text-center">
        <CardTitle className="text-xl">{t.binancePay.pageTitle}</CardTitle>
        <CardDescription>{t.binancePay.notConfigured}</CardDescription>
        <Button asChild variant="outline" className="mt-3">
          <Link href="/upgrade">{t.premium.backToLearning}</Link>
        </Button>
      </CardHeader>,
    );
  }
  if (!order || !orderCode || outcome.outcome === "unknown_reference") redirect("/upgrade");

  const after = (state: AfterPaymentState) => (
    <AfterPaymentPage
      state={state}
      locale={locale}
      homeLabel={t.marketing.homeLinkAriaLabel}
      reportContext="binance"
    />
  );
  if (outcome.outcome === "fulfilled" || outcome.outcome === "already_fulfilled")
    return after({
      kind: "paid",
      first: await readFirstPayment(runtime.store, user.id, order),
      premiumUntil: outcome.premiumUntil ?? order.premium_period_end ?? null,
      backTo: safeLessonPath((await cookies()).get(AFTER_PAYMENT_COOKIE)?.value),
    });
  if (outcome.outcome === "needs_review") return after({ kind: "review" });
  // Closed for a reason other than running out of time: cancelled or failed.
  if (outcome.outcome === "closed" && outcome.status !== "expired")
    return after({ kind: "failed" });

  // Still waiting for the transfer: inside the order's hour, or past it (a late transfer with the code still counts).
  const expired =
    outcome.outcome === "closed" ||
    (order.link_expires_at !== null && Date.parse(order.link_expires_at) < Date.now());

  if (payPagesV2)
    return (
      <PayPageV2
        method={{
          kind: "binance",
          binanceId: settings.binanceId,
          displayName: settings.displayName,
          orderCode,
        }}
        order={order}
        locale={locale}
        email={user.email}
        auto={settings.autoActivate}
        lateHours={settings.latePaymentHours}
        expired={expired}
        simple={payPagesSimple}
        clarity={binanceClarity}
      />
    );

  return shell(
    <>
      <CardHeader className="items-center text-center">
        <CardTitle className="text-xl">{t.binancePay.pageTitle}</CardTitle>
        <p className="text-sm font-medium" dir="auto">
          {t.premium.accessForDays.replace("{days}", String(order.premium_days))}
        </p>
        <CardDescription>{t.binancePay.pageIntro}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <BinancePayInstructions
          reference={order.reference_id}
          binanceId={settings.binanceId}
          displayName={settings.displayName}
          amount={order.charge_amount}
          orderCode={orderCode}
          expiresAt={order.link_expires_at}
          expired={expired}
        />
        <BinanceReportPrompt defaultCategory="paid_not_active" />
        {expired && (
          <div className="flex justify-center">
            <Button asChild variant="outline">
              <Link href="/upgrade">{t.binancePay.startNewOrder}</Link>
            </Button>
          </div>
        )}
        <PaymentStatusRefresh {...(expired ? LATE_REFRESH : WAIT_REFRESH)} />
      </CardContent>
    </>,
    true,
  );
}
