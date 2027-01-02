"use client";

import { Fragment, useActionState, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpenCheck,
  Check,
  Gem,
  Gift,
  Info,
  Lock,
  RefreshCcwDot,
  Sparkles,
  Star,
  TrendingDown,
  Users,
  Zap,
} from "lucide-react";

import { useClarityPlans } from "@/components/app/clarity-moments";
import { PayStrip } from "@/components/auth/in-app-browser-strip";
import { BinanceMark } from "@/components/billing/binance-mark";
import { BinanceReportPrompt } from "@/components/billing/binance-report-prompt";
import { NassCardNote } from "@/components/billing/nass-card-note";
import { ReportPaymentProblem } from "@/components/billing/report-payment-problem";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { upgradeSignInHref } from "@/lib/billing/after-payment";
import { premiumBenefits } from "@/lib/billing/benefits";
import { binanceNeedText } from "@/lib/billing/binance/need";
import { startCheckout } from "@/lib/billing/checkout-actions";
import type { CheckoutActionState } from "@/lib/billing/checkout-actions";
import { egyptStrings } from "@/lib/billing/egypt-wallet/strings";
import {
  BINANCE_PAY_METHOD,
  CARD_METHODS,
  EGYPT_WALLET_METHOD,
  IRAQI_WALLET_METHODS,
} from "@/lib/billing/pay-methods";
import type { PlanView } from "@/lib/billing/plan-views";
import type { PlanId } from "@/lib/billing/plans";
import { nassCardStrings } from "@/lib/billing/nass-card-strings";
import { giftChipText } from "@/lib/billing/wallet-gift";
import { formatDayCount } from "@/lib/i18n/format-days";
import { isSupportLocale } from "@/lib/i18n/locales";
import type { StripDecision } from "@/lib/in-app-strip/strip";
import { cn } from "@/lib/utils";

const initialState: CheckoutActionState = {};

const PLAN_NAME_KEYS = { "1m": "plan1m", "3m": "plan3m", "6m": "plan6m" } as const;

interface CheckoutCardProps {
  /** Prepared on the server for the visitor's tier: every figure is already formatted, in USD. */
  plans: PlanView[];
  /** Signed-in visitors get the checkout form; everyone else a sign-in link. */
  signedIn: boolean;
  /** A current Premium learner adding days: no benefit list, and the days stack. */
  extend?: boolean;
  /** True once the Passages section is open to everyone: the benefit list then says a subscriber gets all of it. */
  passagesOpen?: boolean;
  /**
   * The running launch offer (no end date is shown: the owner ends it from the admin page).
   * `bonusDays` is the one number every plan gets, or null when the plans get different numbers
   * (the banner then speaks in general terms and each plan's chip carries its own).
   */
  offerNotice?: { bonusDays: number | null } | null;
  /** Real aggregate figures, already rounded and formatted, or null; a field is null when too small to quote. */
  socialProof?: {
    learners: string | null;
    lessons: string | null;
    rating: { average: string; count: string } | null;
  } | null;
  /** The cheapest price per month across the plans (e.g. "$1.17"), quoted in the comparison line; left out when absent. */
  fromMonthly?: string;
  /**
   * True while the payment partner's page is asked to show dollars. Then a short,
   * positive note is enough; when it will show dinars instead, the longer
   * heads-up about another currency is kept.
   */
  waylShowsDollars?: boolean;
  /** True for a visitor in Iraq, who is shown the Iraqi wallets beside cards. Everyone else is shown cards only, so nobody is promised a way to pay they cannot use. */
  showIraqiWallets?: boolean;
  /** A lesson page (already checked with safeLessonPath) the learner was stopped at: sent with the form so the confirmation page can lead back to it. Never read for anything about the payment. */
  afterPaymentPath?: string | null;
  /** True when the "binancePay" switch is open for this visitor: a signed-in learner then chooses between card or wallet and Binance Pay (USDT) before the one pay button. The server re-checks the switch when the form is posted. */
  binancePayOpen?: boolean;
  /** True when the "egyptWallet" permission is open for this visitor AND our location check says Egypt (or an admin is previewing): a third tile, Vodafone Cash, priced in whole Egyptian pounds. The server re-checks both when the form is posted. */
  egyptWalletOpen?: boolean;
  /** True for a visitor whose country is Egypt: Vodafone Cash starts chosen (still free to change). */
  preferEgyptWallet?: boolean;
  /** Set (see decidePayStrip) for a learner inside Facebook's or Instagram's browser: the "finish your payment in your browser" strip then shows above the Pay button while paying by card. */
  payStrip?: StripDecision | null;
  /** Permission walletGift: free days per plan for Vodafone Cash and Binance Pay, shown as a green chip on those two tiles. The server decides the days again when the order is created. */
  walletGift?: Readonly<Record<PlanId, number>> | null;
  /** Permission binanceClarity: a line under the ways to pay says what Binance Pay takes, while it is chosen. */
  binanceClarity?: boolean;
}

/**
 * The /upgrade purchase card: the one place a price is shown (USD only), the
 * plan choice, what the purchase is and is not, and what to expect from the
 * payment partner's page, all before the button. On a phone a pay bar stays at
 * the bottom of the screen while the button itself is out of view. The form
 * only ever submits a plan id; the server decides the price.
 */
export function CheckoutCard({
  plans,
  signedIn,
  extend = false,
  passagesOpen = false,
  offerNotice = null,
  socialProof = null,
  fromMonthly,
  waylShowsDollars = false,
  showIraqiWallets = false,
  afterPaymentPath = null,
  binancePayOpen = false,
  egyptWalletOpen = false,
  preferEgyptWallet = false,
  payStrip = null,
  walletGift = null,
  binanceClarity = false,
}: CheckoutCardProps) {
  const { t, locale } = useLocale();
  const formId = useId();
  const payAreaRef = useRef<HTMLDivElement>(null);
  const [state, formAction, pending] = useActionState(startCheckout, initialState);
  useClarityPlans(pending, state.error);
  // How the learner chose to pay (only asked while Binance Pay is on offer; otherwise it is always the card).
  const [method, setMethod] = useState<"card" | "binance" | "egypt">(
    signedIn && egyptWalletOpen && preferEgyptWallet ? "egypt" : "card",
  );
  const [selectedId, setSelectedId] = useState<PlanId>(
    () => (plans.find((plan) => plan.preselected) ?? plans[0])!.id,
  );
  const [payAreaVisible, setPayAreaVisible] = useState(true);
  const selected = plans.find((plan) => plan.id === selectedId) ?? plans[0]!;
  const daysLabel = String(selected.days);
  const giftDays = walletGift?.[selected.id] ?? 0;
  const giftChip =
    giftDays > 0 ? (
      <span
        className="shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-500"
        dir="auto"
      >
        {giftChipText(locale, giftDays)}
      </span>
    ) : null;

  // The phone's pay bar shows only while the real button is off screen, so the
  // two are never visible together.
  useEffect(() => {
    const target = payAreaRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setPayAreaVisible(entry?.isIntersecting ?? true),
      { threshold: 0.1 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Back from the payment partner's page can restore this page frozen on
  // "Redirecting…" with a dead button; a fresh load gives a working one.
  const pendingRef = useRef(false);
  useEffect(() => {
    pendingRef.current = pending;
  }, [pending]);
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted && pendingRef.current) window.location.reload();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const cardMethods = showIraqiWallets ? [...CARD_METHODS, ...IRAQI_WALLET_METHODS] : CARD_METHODS;
  // Iraqi wallets are for a buyer in Iraq only, so on Nass's side nobody else reads "or wallet" either.
  const cardTileTitle =
    selected.dinars && !showIraqiWallets
      ? nassCardStrings(locale).cardTitle
      : t.binancePay.cardTileTitle;
  // Someone who can pay chooses between the two in the tiles; a visitor who cannot yet (not signed in) is
  // still shown, in the list under the button, that Binance Pay is accepted.
  const showMethodChoice = signedIn && (binancePayOpen || egyptWalletOpen);
  const acceptedMethods = [
    ...cardMethods,
    ...(binancePayOpen ? [BINANCE_PAY_METHOD] : []),
    ...(egyptWalletOpen ? [EGYPT_WALLET_METHOD] : []),
  ];
  const paysByCard = !showMethodChoice || method === "card";
  const egyptText = egyptStrings(locale);
  const payLabel = paysByCard
    ? t.premium.payCta.replace("{price}", selected.price).replace("{days}", daysLabel)
    : method === "egypt"
      ? egyptText.payCta.replace("{amount}", selected.egp)
      : t.binancePay.payCta.replace("{amount}", selected.usdt);
  const showRating = !extend && socialProof?.rating;
  const showSocialProof =
    !extend && socialProof && (socialProof.learners || socialProof.lessons || socialProof.rating);

  return (
    <>
      <Card className="border-primary/25 gap-0 overflow-hidden rounded-2xl py-0 shadow-lg">
        <div className="relative overflow-hidden bg-[linear-gradient(135deg,oklch(0.44_0.2_273),oklch(0.33_0.17_287))] px-6 pt-6 pb-7 text-white">
          <div className="relative flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-transparent bg-white/15 text-white backdrop-blur-sm">
                <Sparkles aria-hidden="true" />
                {extend ? t.premium.extendHeading : t.common.premium}
              </Badge>
              <Badge className="border-white/25 bg-white/10 text-white">
                {t.premium.oneTimeBadge}
              </Badge>
            </div>

            <div aria-live="polite">
              <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span
                  dir="ltr"
                  className="text-5xl leading-none font-semibold tracking-tight tabular-nums"
                >
                  {selected.price}
                </span>
                {selected.was && (
                  <span
                    dir="ltr"
                    className="text-2xl text-white/60 tabular-nums line-through decoration-[#ff4d3d]"
                  >
                    {selected.was.price}
                  </span>
                )}
                <span className="text-sm font-medium tracking-wide text-white/80">USD</span>
              </p>
              <p className="mt-2 text-sm text-white/85" dir="auto">
                {t.premium.accessForDays.replace("{days}", daysLabel)}
                <span aria-hidden="true"> · </span>
                {t.premium.perDayCaption.replace("{amount}", selected.perDay)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 px-6 py-6">
          {!extend && fromMonthly && (
            <p
              className="bg-success/10 text-foreground flex items-start gap-2.5 rounded-lg px-3.5 py-3 text-sm"
              dir="auto"
            >
              <TrendingDown className="text-success mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{t.premium.compareLine.replace("{amount}", fromMonthly)}</span>
            </p>
          )}

          <form id={formId} action={formAction} className="flex flex-col gap-5">
            {afterPaymentPath && <input type="hidden" name="next" value={afterPaymentPath} />}
            {offerNotice && (
              <p
                className="bg-success/12 border-success/30 text-foreground flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm font-medium"
                dir="auto"
              >
                <Gift className="text-success mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {offerNotice.bonusDays === null
                    ? t.premium.launchOfferBannerPerPlan
                    : t.premium.launchOfferBanner.replace(
                        "{days}",
                        formatDayCount(t.premium, locale, offerNotice.bonusDays),
                      )}
                </span>
              </p>
            )}

            <fieldset className="flex flex-col gap-4">
              <legend className="text-muted-foreground mb-3 text-xs font-semibold tracking-wide uppercase">
                {t.premium.choosePlanHeading}
              </legend>
              {plans.map((plan) => {
                const checked = plan.id === selectedId;
                return (
                  <label key={plan.id} className="relative block cursor-pointer">
                    <input
                      type="radio"
                      name="plan"
                      value={plan.id}
                      checked={checked}
                      onChange={() => setSelectedId(plan.id)}
                      className="peer sr-only"
                    />
                    <div
                      className={cn(
                        "bg-card flex items-center gap-3.5 rounded-xl border-2 px-4 py-3.5 transition-all duration-200",
                        "peer-focus-visible:ring-ring peer-focus-visible:ring-offset-background peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2",
                        checked
                          ? "border-primary bg-primary/5 shadow-sm"
                          : plan.badge === "recommended"
                            ? "border-success/60 hover:border-primary/50"
                            : "border-border hover:border-primary/40",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                          checked ? "border-primary bg-primary" : "border-muted-foreground/40",
                        )}
                      >
                        {checked && (
                          <Check className="text-primary-foreground size-3" strokeWidth={4} />
                        )}
                      </span>

                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-sm font-semibold">
                          {t.premium[PLAN_NAME_KEYS[plan.id]]}
                        </span>
                        <span className="text-muted-foreground text-xs" dir="auto">
                          {t.premium.perMonthCaption.replace("{amount}", plan.perMonth)}
                          {plan.savingsPercent !== null && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="text-success font-medium">
                                {t.premium.saveBadge.replace(
                                  "{percent}",
                                  String(plan.savingsPercent),
                                )}
                              </span>
                            </>
                          )}
                        </span>
                      </span>

                      <span className="flex shrink-0 flex-col items-end gap-1">
                        <span dir="ltr" className="text-lg leading-none font-semibold tabular-nums">
                          {plan.was && (
                            <span className="text-muted-foreground me-1.5 text-sm font-normal line-through decoration-[#ff4d3d]">
                              {plan.was.price}
                            </span>
                          )}
                          {plan.price}
                        </span>
                        {plan.bonusDays > 0 && (
                          <span
                            dir="auto"
                            className="bg-success/12 border-success/30 dark:text-success rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-emerald-700"
                          >
                            {t.premium.launchOfferChip.replace(
                              "{days}",
                              formatDayCount(t.premium, locale, plan.bonusDays),
                            )}
                          </span>
                        )}
                      </span>
                    </div>

                    {plan.badge === "recommended" && (
                      <span className="bg-success text-success-foreground ring-background absolute start-4 -top-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm ring-2">
                        <Star className="size-3 fill-current" aria-hidden="true" />
                        {t.premium.recommendedBadge}
                      </span>
                    )}
                    {plan.badge === "best-value" && (
                      <span className="bg-success text-success-foreground ring-background absolute start-4 -top-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm ring-2">
                        <Gem className="size-3" aria-hidden="true" />
                        {t.premium.bestValueBadge}
                      </span>
                    )}
                  </label>
                );
              })}
            </fieldset>

            {extend && (
              <p className="text-muted-foreground flex items-start gap-2.5 text-sm" dir="auto">
                <Check className="text-success mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{t.premium.extendStackNote.replace("{days}", daysLabel)}</span>
              </p>
            )}

            {showMethodChoice && (
              <fieldset className="flex flex-col gap-2.5">
                <legend className="text-muted-foreground mb-3 text-xs font-semibold tracking-wide uppercase">
                  {t.binancePay.methodHeading}
                </legend>

                <label className="relative block cursor-pointer">
                  <input
                    type="radio"
                    name="method"
                    value="card"
                    checked={method === "card"}
                    onChange={() => setMethod("card")}
                    className="peer sr-only"
                  />
                  <div
                    className={cn(
                      "bg-card flex items-center gap-3 rounded-xl border-2 px-4 py-3 transition-all duration-200",
                      "peer-focus-visible:ring-ring peer-focus-visible:ring-offset-background peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2",
                      method === "card"
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/40",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                        method === "card"
                          ? "border-primary bg-primary"
                          : "border-muted-foreground/40",
                      )}
                    >
                      {method === "card" && (
                        <Check className="text-primary-foreground size-3" strokeWidth={4} />
                      )}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="text-sm font-semibold">{cardTileTitle}</span>
                      <span className="text-muted-foreground text-xs">
                        {cardMethods.map((name, index) => (
                          <Fragment key={name}>
                            {index > 0 && " · "}
                            <bdi dir="ltr">{name}</bdi>
                          </Fragment>
                        ))}
                      </span>
                    </span>
                  </div>
                </label>

                {binancePayOpen && (
                  <label className="relative block cursor-pointer">
                    <input
                      type="radio"
                      name="method"
                      value="binance"
                      checked={method === "binance"}
                      onChange={() => setMethod("binance")}
                      className="peer sr-only"
                    />
                    <div
                      className={cn(
                        "flex items-center gap-3 rounded-xl border-2 bg-[oklch(0.12_0.008_265)] px-4 py-3 text-white transition-all duration-200",
                        "peer-focus-visible:ring-ring peer-focus-visible:ring-offset-background peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2",
                        method === "binance"
                          ? "border-primary shadow-sm"
                          : "border-white/10 hover:border-white/25",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                          method === "binance" ? "border-primary bg-primary" : "border-white/40",
                        )}
                      >
                        {method === "binance" && (
                          <Check className="text-primary-foreground size-3" strokeWidth={4} />
                        )}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-sm font-semibold">
                          <bdi dir="ltr">{BINANCE_PAY_METHOD}</bdi>
                        </span>
                        <span className="text-xs text-white/70" dir="auto">
                          {t.binancePay.tileCaption}
                        </span>
                      </span>
                      {giftChip}
                      <BinanceMark className="size-6 shrink-0 text-[#F0B90B]" />
                    </div>
                  </label>
                )}

                {egyptWalletOpen && (
                  <label className="relative block cursor-pointer">
                    <input
                      type="radio"
                      name="method"
                      value="egypt"
                      checked={method === "egypt"}
                      onChange={() => setMethod("egypt")}
                      className="peer sr-only"
                    />
                    <div
                      className={cn(
                        "bg-card flex items-center gap-3 rounded-xl border-2 px-4 py-3 transition-all duration-200",
                        "peer-focus-visible:ring-ring peer-focus-visible:ring-offset-background peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2",
                        method === "egypt"
                          ? "border-primary bg-primary/5 shadow-sm"
                          : "border-border hover:border-primary/40",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                          method === "egypt"
                            ? "border-primary bg-primary"
                            : "border-muted-foreground/40",
                        )}
                      >
                        {method === "egypt" && (
                          <Check className="text-primary-foreground size-3" strokeWidth={4} />
                        )}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-sm font-semibold">
                          <bdi dir="ltr">{EGYPT_WALLET_METHOD}</bdi>
                        </span>
                        <span className="text-muted-foreground text-xs" dir="auto">
                          {egyptText.tileCaption}
                        </span>
                      </span>
                      {giftChip}
                    </div>
                  </label>
                )}
                {binanceClarity && method === "binance" && (
                  <p
                    className="text-foreground/85 flex items-start gap-1.5 text-[13px] leading-[1.65]"
                    dir="auto"
                  >
                    <Info
                      className="text-muted-foreground mt-[3px] size-[15px] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{binanceNeedText(locale, selected.usdt)}</span>
                  </p>
                )}
              </fieldset>
            )}

            {signedIn && paysByCard && selected.dinars && (
              <NassCardNote
                locale={locale}
                dinars={selected.dinars}
                price={selected.price}
                className="mx-1"
              />
            )}
            {signedIn && paysByCard && !selected.dinars && (
              <p
                className="bg-muted text-muted-foreground flex items-start gap-2.5 rounded-lg px-3.5 py-3 text-xs leading-relaxed"
                dir="auto"
              >
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {waylShowsDollars
                    ? t.premium.paymentPartnerNoteShort
                    : t.premium.paymentPartnerNote}
                </span>
              </p>
            )}

            {signedIn && paysByCard && payStrip && <PayStrip decision={payStrip} />}

            <div ref={payAreaRef} className="flex flex-col gap-2">
              {signedIn ? (
                <Button type="submit" size="lg" disabled={pending} className="w-full">
                  {!pending && <Lock aria-hidden="true" />}
                  {/* dir="auto": an Arabic label that carries Latin words (USDT, Binance Pay) reads in the right order only when it is laid out right to left. */}
                  <span dir="auto">{pending ? t.premium.redirecting : payLabel}</span>
                </Button>
              ) : (
                <Button asChild size="lg" className="w-full">
                  <Link href={upgradeSignInHref(afterPaymentPath)}>
                    {t.premium.signInToUpgrade}
                  </Link>
                </Button>
              )}
              {state?.error && (
                <p
                  role="alert"
                  className="bg-danger/10 text-danger rounded-lg px-3 py-2 text-center text-sm"
                  dir="auto"
                >
                  {state.error}
                </p>
              )}
              {signedIn && (
                <p className="text-muted-foreground text-center text-xs leading-relaxed" dir="auto">
                  {t.premium.termsNoticePrefix}
                  <Link
                    href={locale && isSupportLocale(locale) ? `/${locale}/terms` : "/terms"}
                    prefetch={false}
                    className="text-foreground underline underline-offset-2"
                  >
                    {t.premium.termsNoticeLink}
                  </Link>
                  {t.premium.termsNoticeSuffix}
                </p>
              )}
            </div>

            {showSocialProof && socialProof && (
              <ul className="text-foreground/80 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium">
                {socialProof.learners && (
                  <li className="inline-flex items-center gap-1.5">
                    <Users className="text-primary size-3.5" aria-hidden="true" />
                    {t.premium.socialProofLearners.replace("{count}", socialProof.learners)}
                  </li>
                )}
                {socialProof.lessons && (
                  <li className="inline-flex items-center gap-1.5">
                    <BookOpenCheck className="text-primary size-3.5" aria-hidden="true" />
                    {t.premium.socialProofLessons.replace("{count}", socialProof.lessons)}
                  </li>
                )}
                {showRating && socialProof.rating && (
                  <li className="inline-flex items-center gap-1.5">
                    <Star className="text-accent size-3.5 fill-current" aria-hidden="true" />
                    {t.premium.socialProofRating
                      .replace("{rating}", socialProof.rating.average)
                      .replace("{count}", socialProof.rating.count)}
                  </li>
                )}
              </ul>
            )}

            <ul className="text-muted-foreground flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
              <li className="inline-flex items-center gap-1.5">
                <Lock className="size-3.5" aria-hidden="true" />
                {t.premium.trustSecure}
              </li>
              <li className="inline-flex items-center gap-1.5">
                <RefreshCcwDot className="size-3.5" aria-hidden="true" />
                {t.premium.trustNoRenewal}
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Zap className="size-3.5" aria-hidden="true" />
                {t.premium.trustInstant}
              </li>
            </ul>

            {!showMethodChoice && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px]">
                <span className="text-muted-foreground">{t.premium.acceptedMethodsLabel}</span>
                {acceptedMethods.map((name) => (
                  <span
                    key={name}
                    dir="ltr"
                    className="border-border text-foreground/80 rounded-md border px-2 py-0.5 font-medium"
                  >
                    {name}
                  </span>
                ))}
              </div>
            )}

            {signedIn && paysByCard && (
              <p className="text-muted-foreground/80 text-center text-[11px] leading-relaxed">
                {t.premium.paymentDetailsCaption}
              </p>
            )}
          </form>

          {signedIn &&
            (showMethodChoice && method === "binance" ? (
              <BinanceReportPrompt />
            ) : (
              <div className="-mt-3 flex justify-center">
                <ReportPaymentProblem />
              </div>
            ))}

          {!extend && (
            <>
              <ul className="border-border flex flex-col gap-3 border-t pt-6">
                {premiumBenefits(t.premium, passagesOpen).map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm">
                    <span className="bg-success/15 text-success mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
                      <Check className="size-3.5" aria-hidden="true" strokeWidth={3} />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="border-border border-t pt-5">
                <h2 className="text-muted-foreground mb-3 text-xs font-semibold tracking-wide uppercase">
                  {t.premium.checkoutStepsHeading}
                </h2>
                <ol className="flex flex-col gap-3">
                  {t.premium.checkoutSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm">
                      <span className="bg-brand-muted text-primary flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
                        {index + 1}
                      </span>
                      <span className="pt-0.5">{step.replace("{days}", daysLabel)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>
      </Card>

      {!payAreaVisible && (
        <div
          className="border-border bg-background/95 animate-in fade-in slide-in-from-bottom-4 fixed inset-x-0 bottom-0 z-40 border-t px-4 pt-3 backdrop-blur-md duration-200 sm:hidden"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto flex max-w-lg items-center gap-3">
            <div className="min-w-0 flex-1" dir="auto">
              <p className="truncate text-sm font-semibold">
                <span dir="ltr">{selected.price}</span>
                <span aria-hidden="true"> · </span>
                {formatDayCount(t.premium, locale, selected.days)}
              </p>
              <p className="text-muted-foreground truncate text-xs">
                {t.premium[PLAN_NAME_KEYS[selected.id]]}
              </p>
            </div>
            {signedIn ? (
              <Button type="submit" form={formId} size="lg" disabled={pending}>
                {!pending && <Lock aria-hidden="true" />}
                {pending ? t.premium.redirecting : t.premium.payShort}
              </Button>
            ) : (
              <Button asChild size="lg">
                <Link href={upgradeSignInHref(afterPaymentPath)}>
                  {t.premium.signInToUpgradeShort}
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
