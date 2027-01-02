import {
  BASE_PLAN_ID,
  BEST_VALUE_PLAN_ID,
  getPlan,
  PLANS,
  RECOMMENDED_PLAN_ID,
  perMonthCents,
  planPriceCents,
  savingsPercent,
} from "./plans";
import type { PlanId, PricingTier } from "./plans";
import { blackFridayCoversPlan, discountedUsdCents } from "./black-friday";
import { formatDinars, formatUsd, formatUsdExact, formatUsdPerDay, quotePrice } from "./pricing";

/**
 * What /upgrade shows for one plan: every figure already formatted, in USD
 * only, on the server. The client card receives these strings and nothing
 * else, so no price table, exchange rate or provider detail is shipped to it.
 * The one exception is `dinars`, for a buyer whose card button leads to Nass.
 */
export interface PlanView {
  id: PlanId;
  /** The days the learner gets: the plan's own plus any launch-offer bonus. */
  days: number;
  /** The launch-offer bonus days included in `days`; 0 when there is no offer. */
  bonusDays: number;
  /** The whole price, e.g. "$4". */
  price: string;
  /** The same price as a plain number of USDT, e.g. "4" (one USDT is one dollar), for the Binance Pay button. */
  usdt: string;
  /** The same price in whole Egyptian pounds, e.g. "200", for the Vodafone Cash button (only shown in Egypt). */
  egp: string;
  /** The price per 30 days, e.g. "$1.33". */
  perMonth: string;
  /** The price per day over all the days they get, e.g. "$0.04". */
  perDay: string;
  /** Whole percent cheaper per day than the one-month plan; null for the one-month plan. */
  savingsPercent: number | null;
  badge: "recommended" | "best-value" | null;
  preselected: boolean;
  /** The Black Friday sale: the full figures before the discount (shown struck through); null when this plan is not on sale. */
  was: { price: string; usdt: string; egp: string; perMonth: string } | null;
  /**
   * The amount Nass's card page shows and charges for this plan, e.g. "IQD 3,040". Only there when this
   * visitor's card button leads to Nass (see cardGoesToNass); the note above the pay button is drawn from it.
   */
  dinars?: string;
}

function saleSavingsPercent(cents: number, days: number, baseCents: number, baseDays: number) {
  const percent = Math.round((1 - cents / days / (baseCents / baseDays)) * 100);
  return percent > 0 ? percent : null;
}

/** Launch-offer bonus days: one number for every plan, or one for each plan. */
export type PlanBonusDays = number | Readonly<Record<PlanId, number>>;

export function buildPlanViews(
  tier: PricingTier,
  bonus: PlanBonusDays = 0,
  options: { egpRatePerUsd?: number; discountPercent?: number; cardInDinars?: boolean } = {},
): PlanView[] {
  return PLANS.map((plan) => {
    const fullCents = planPriceCents(tier, plan.id);
    // The Black Friday price, exactly as the checkout quotes it (see black-friday.ts).
    const percent = blackFridayCoversPlan(plan.id) ? (options.discountPercent ?? 0) : 0;
    const cents = discountedUsdCents(fullCents, percent);
    const bonusDays = typeof bonus === "number" ? bonus : bonus[plan.id];
    const egpOf = (discountPercent: number) =>
      String(
        quotePrice(tier, "EGP", plan.id, 0, {
          ratePerUsd: options.egpRatePerUsd,
          discountPercent,
        }).amount,
      );
    return {
      id: plan.id,
      days: plan.days + bonusDays,
      bonusDays,
      price: formatUsd(cents),
      usdt: String(discountedUsdCents(fullCents, percent, true) / 100),
      egp: egpOf(percent),
      // The plan's own comparison figures ignore the bonus, so they stay the same with or without an offer.
      perMonth: formatUsdExact(
        percent > 0 ? Math.round((cents * 30) / plan.days) : perMonthCents(tier, plan.id),
      ),
      perDay: formatUsdPerDay(cents, plan.days + bonusDays),
      // During the sale the saving is measured from the sale price against the full one-month price.
      savingsPercent:
        percent > 0
          ? saleSavingsPercent(
              cents,
              plan.days,
              planPriceCents(tier, BASE_PLAN_ID),
              getPlan(BASE_PLAN_ID).days,
            )
          : savingsPercent(tier, plan.id),
      badge:
        plan.id === RECOMMENDED_PLAN_ID
          ? "recommended"
          : plan.id === BEST_VALUE_PLAN_ID
            ? "best-value"
            : null,
      preselected: plan.id === RECOMMENDED_PLAN_ID,
      was:
        percent > 0
          ? {
              price: formatUsd(fullCents),
              usdt: String(fullCents / 100),
              egp: egpOf(0),
              perMonth: formatUsdExact(perMonthCents(tier, plan.id)),
            }
          : null,
      // The same quote the checkout asks Nass for, so the two figures can never differ.
      ...(options.cardInDinars && {
        dinars: formatDinars(
          quotePrice(tier, "IQD", plan.id, 0, { discountPercent: percent }).amount,
        ),
      }),
    };
  });
}

/** The lowest per-month price across the plans, e.g. "$1.17": the "from" figure shown beside locked content. */
export function cheapestPerMonth(tier: PricingTier): string {
  return formatUsdExact(Math.min(...PLANS.map((plan) => perMonthCents(tier, plan.id))));
}
