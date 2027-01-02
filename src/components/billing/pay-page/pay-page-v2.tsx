import { cookies, headers } from "next/headers";

import { PaymentStatusRefresh } from "@/components/billing/payment-status-refresh";
import { getAccessState } from "@/lib/billing/access";
import { AFTER_PAYMENT_COOKIE, safeLessonPath } from "@/lib/billing/after-payment";
import { binanceClarityStrings } from "@/lib/billing/binance/clarity-strings";
import { readCardWayOut } from "@/lib/billing/pay-page/card-way-out-queries";
import {
  formatUsd,
  isAndroidUserAgent,
  maskEmail,
  orderPageQrUrl,
  premiumEndIfPaidNow,
  shortOrderNumber,
} from "@/lib/billing/pay-page/order-view";
import { encodeQr, qrPath } from "@/lib/billing/pay-page/qr";
import { simplePayStrings } from "@/lib/billing/pay-page/simple-strings";
import {
  binancePageStrings,
  egyptPageStrings,
  fill,
  paySummaryStrings,
} from "@/lib/billing/pay-page/strings";
import type { PaymentOrder } from "@/lib/billing/payments/types";
import { fallbackDictionary, getDictionary } from "@/lib/i18n/dictionary";
import { formatCount } from "@/lib/i18n/format-count";
import { formatLongDate } from "@/lib/i18n/format-date";
import { formatDayCount } from "@/lib/i18n/format-days";
import type { SupportLocale } from "@/lib/i18n/locales";
import { getSiteUrl } from "@/lib/site-url";
import { getCombinedRatingsProof } from "@/lib/stats/public-ratings";

import { AskingBackLink, BinanceOrderMarks } from "./binance-clarity";
import { BinancePayCard } from "./binance-pay-card";
import { EgyptPayCard } from "./egypt-pay-card";
import { OrderSummary, OrderSummaryCompact, PayPageFrame, TrustCard } from "./order-summary";
import type { OrderSummaryProps } from "./order-summary";
import { PayBackLink, PayHelpButton, PayHelpLine } from "./pay-bits";
import { SimpleBinanceCard, SimpleEgyptCard } from "./simple-pay-card";
import type { BinanceClarity } from "./simple-pay-card";
import { orderDaysSplit } from "@/lib/billing/wallet-gift";

/** While waiting for the transfer: the same refresh rhythm as the current pages. */
const WAIT_REFRESH = { intervalMs: 5_000, maxRefreshes: 720 };
const LATE_REFRESH = { intervalMs: 15_000, maxRefreshes: 120 };

type Method =
  | {
      kind: "binance";
      binanceId: string;
      displayName: string;
      orderCode: string;
    }
  | {
      kind: "egypt";
      walletNumber: string;
      payerPhone: string | null;
      claimedPaid: boolean;
    };

/**
 * The new Binance Pay and Vodafone Cash order pages (permission payPagesV2, the approved mock-up
 * reports/payment-trust-proposal-2026-12-17.html): an order summary like a receipt beside the steps
 * on a laptop, one column on a phone. The page under it decides the order's state exactly as before
 * (verifyAndFulfill) and draws a paid one itself (after-payment); this is the wait. Everything shown is read from
 * the order, the payment method's settings and the account; nothing here can change an order.
 */
export async function PayPageV2({
  method,
  order,
  locale,
  email,
  auto,
  lateHours,
  expired,
  simple = false,
  clarity: clarityOpen = false,
}: {
  method: Method;
  order: PaymentOrder;
  locale: SupportLocale | null;
  email: string;
  /** The payment method's "activate by itself" switch (Admin > Binance Pay / Vodafone Cash). */
  auto: boolean;
  lateHours: number;
  expired: boolean;
  /** Permission payPagesSimple: one card with the steps only. */
  simple?: boolean;
  /** Permission binanceClarity (on top of simple, Binance Pay only): the way out by card, the QR code and the question on Back. */
  clarity?: boolean;
}) {
  const s = paySummaryStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const isBinance = method.kind === "binance";
  const b = binancePageStrings(locale);
  const e = egyptPageStrings(locale);

  const [proof, access, requestHeaders] = await Promise.all([
    getCombinedRatingsProof(),
    getAccessState().catch(() => null),
    headers(),
  ]);

  const endIso = premiumEndIfPaidNow(
    access?.isPremium ? access.expiresAt : null,
    order.premium_days,
  );
  const orderNumber = isBinance ? method.orderCode : shortOrderNumber(order.reference_id);
  const amount = String(order.charge_amount);
  const unit = isBinance ? "USDT" : e.unit;
  const usd = formatUsd(order.price_usd_cents);

  const trust: OrderSummaryProps["trust"] = isBinance
    ? [
        { icon: "zap", text: auto ? b.trustActivates : b.trustActivatesManual },
        { icon: "mail", text: s.trustMail },
        { icon: "lock", text: b.trustNoSecrets },
        { icon: "life", text: s.trustLate },
      ]
    : [
        { icon: "lock", text: e.trustNoPin },
        { icon: "zap", text: auto ? e.trustActivates : e.trustActivatesManual },
        { icon: "mail", text: s.trustMail },
        { icon: "life", text: s.trustLate },
      ];

  const summary: OrderSummaryProps = {
    s,
    dir,
    days: order.premium_days,
    endDate: endIso ? formatLongDate(endIso, locale) : "",
    email: maskEmail(email),
    orderNumber,
    amount,
    unit,
    equivalent: fill(isBinance ? b.equivalent : e.equivalent, { usd }),
    once: isBinance ? b.once : e.once,
    trust,
    proof: proof
      ? { average: proof.average.toFixed(1), count: formatCount(proof.count, locale) }
      : null,
  };

  const reportContext = isBinance ? "binance" : "default";
  const header = {
    back: <PayBackLink label={s.back} />,
    help: <PayHelpButton label={s.help} context={reportContext} />,
  };

  const qrSymbol = encodeQr(orderPageQrUrl(getSiteUrl(), method.kind, order.reference_id));
  const qr = qrSymbol ? { path: qrPath(qrSymbol), size: qrSymbol.size } : null;

  if (simple) {
    const x = simplePayStrings(locale);
    // The plan days with the extra days (wallet gift, launch offer) as a green chip beside them.
    const split = orderDaysSplit(order);
    const planDays = split && split.extraDays > 0 ? split.planDays : order.premium_days;
    const giftDays = split?.extraDays ?? 0;
    const c = clarityOpen && isBinance ? binanceClarityStrings(locale) : null;
    let clarity: BinanceClarity | null = null;
    if (c) {
      const [card, cookieStore] = await Promise.all([readCardWayOut(order), cookies()]);
      const words = (locale ? getDictionary(locale) : fallbackDictionary).premium;
      clarity = {
        strings: c,
        qr,
        card: card && {
          plan: card.plan,
          line: fill(c.cardLine, {
            price: card.price,
            days: formatDayCount(words, locale, card.days),
          }),
          next: safeLessonPath(cookieStore.get(AFTER_PAYMENT_COOKIE)?.value),
          // Permission nassCard: this button opens the card page itself, so the dinar note is said here too.
          nass: card.dinars ? { locale, dinars: card.dinars, price: card.price } : null,
        },
      };
    }
    const simpleHeader = c
      ? {
          ...header,
          back: (
            <AskingBackLink label={s.back} reference={order.reference_id} dir={dir} strings={c} />
          ),
        }
      : header;
    const simpleCard =
      method.kind === "binance" ? (
        <SimpleBinanceCard
          displayName={method.displayName}
          giftDays={giftDays}
          locale={locale}
          reference={order.reference_id}
          binanceId={method.binanceId}
          amount={order.charge_amount}
          days={planDays}
          orderCode={method.orderCode}
          expired={expired}
          auto={auto}
          lateHours={lateHours}
          dir={dir}
          s={s}
          b={b}
          x={x}
          clarity={clarity}
        />
      ) : (
        <SimpleEgyptCard
          giftDays={giftDays}
          reference={order.reference_id}
          walletNumber={method.walletNumber}
          amount={order.charge_amount}
          days={planDays}
          payerPhone={method.payerPhone}
          claimedPaid={method.claimedPaid}
          expired={expired}
          auto={auto}
          lateHours={lateHours}
          canDial={isAndroidUserAgent(requestHeaders.get("user-agent"))}
          locale={locale}
          dir={dir}
          qr={qr}
          s={s}
          e={e}
          x={x}
        />
      );
    const frame = (
      <PayPageFrame
        single
        header={simpleHeader}
        summary={null}
        compact={null}
        card={simpleCard}
        trustCard={null}
        helpLine={null}
      />
    );
    return (
      <>
        {c ? <BinanceOrderMarks reference={order.reference_id}>{frame}</BinanceOrderMarks> : frame}
        <PaymentStatusRefresh {...(expired ? LATE_REFRESH : WAIT_REFRESH)} />
      </>
    );
  }

  const card =
    method.kind === "binance" ? (
      <BinancePayCard
        reference={order.reference_id}
        binanceId={method.binanceId}
        displayName={method.displayName}
        amount={order.charge_amount}
        orderCode={method.orderCode}
        expiresAt={order.link_expires_at}
        expired={expired}
        auto={auto}
        lateHours={lateHours}
        locale={locale}
        dir={dir}
        qr={qr}
        s={s}
        b={b}
      />
    ) : (
      <EgyptPayCard
        reference={order.reference_id}
        walletNumber={method.walletNumber}
        amount={order.charge_amount}
        payerPhone={method.payerPhone}
        claimedPaid={method.claimedPaid}
        expiresAt={order.link_expires_at}
        expired={expired}
        auto={auto}
        lateHours={lateHours}
        canDial={isAndroidUserAgent(requestHeaders.get("user-agent"))}
        locale={locale}
        dir={dir}
        qr={qr}
        s={s}
        e={e}
      />
    );

  return (
    <>
      <PayPageFrame
        header={header}
        summary={<OrderSummary {...summary} />}
        compact={<OrderSummaryCompact {...summary} />}
        card={card}
        trustCard={<TrustCard s={s} dir={dir} trust={trust} proof={summary.proof} />}
        helpLine={
          <PayHelpLine line={s.helpLine} link={s.helpLink} context={reportContext} dir={dir} />
        }
      />
      <PaymentStatusRefresh {...(expired ? LATE_REFRESH : WAIT_REFRESH)} />
    </>
  );
}
