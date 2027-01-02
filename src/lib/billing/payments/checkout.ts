import { randomUUID } from "node:crypto";

import type { PaymentProvider } from "@/lib/billing/payment-provider";
import type { ResolvedPricingCountry } from "@/lib/billing/geo-pricing";
import type { PlanId } from "@/lib/billing/plans";
import { formatUsd, quotePrice, tierForCountry } from "@/lib/billing/pricing";
import type { PricingTier } from "@/lib/billing/pricing";

import {
  LINK_EXPIRES_IN,
  LINK_TTL_MS,
  MAX_FAILURE_DETAIL_CHARS,
  MAX_ORDERS_PER_HOUR,
  MIN_REUSABLE_LINK_LIFE_MS,
} from "./constants";
import type { PaymentAlert } from "./fulfillment";
import type { PaymentOrder, PaymentOrderInsert, PaymentOrderPatch } from "./types";

export interface CheckoutStore {
  findReusableOrder(query: {
    userId: string;
    provider: string;
    providerEnv: "live" | "test";
    pricingTier: PricingTier;
    /** The plan's length: an open link is only reused for the same plan, never another one's. */
    premiumDays: number;
    expiringAfter: Date;
  }): Promise<PaymentOrder | null>;
  /** Orders that got (or are still getting) a provider link; one whose link could never be created is not counted. */
  countRecentOrders(userId: string, since: Date): Promise<number>;
  insertOrder(order: PaymentOrderInsert): Promise<PaymentOrder>;
  updateOrder(orderId: string, patch: PaymentOrderPatch): Promise<void>;
}

export interface CheckoutDeps {
  provider: PaymentProvider;
  store: CheckoutStore;
  report: (alert: PaymentAlert) => void | Promise<void>;
  now?: () => Date;
  newId?: () => string;
  /**
   * Asked just before a NEW order would be opened, and never when an order that is still open is handed back,
   * so a limit can stop a new order without stopping a learner from returning to the one they already have.
   * Not set for Wayl.
   */
  allowNewOrder?: () => Promise<boolean>;
  /** The day's rate for a provider whose currency follows it (Vodafone Cash, Egyptian pounds): the price is quoted at it. */
  ratePerUsd?: number;
}

export interface CheckoutInput {
  userId: string;
  /** Resolved on the server from the hosting platform's geolocation — never from client input. */
  country: ResolvedPricingCountry;
  /** The canonical site origin, never a request header. */
  origin: string;
  /** Validated against the known plan ids by the caller; the price comes from the server's own table. */
  plan: PlanId;
  /** Launch-offer days, decided on the server for this moment: added to the plan's days, never to the price. */
  bonusDays?: number;
  /** The Black Friday discount in percent (0 or 50), decided on the server for this moment: lowers the price. */
  discountPercent?: number;
  /** A price list chosen on the server for this moment (the Black Friday sale puts everyone on Tier B); otherwise the country's. */
  tier?: PricingTier;
}

export type CheckoutResult =
  | { ok: true; url: string; reused: boolean }
  | { ok: false; error: "rate_limited" | "provider_unavailable" | "not_allowed" };

/**
 * Starts a payment: prices it on the server, stores the complete immutable
 * order snapshot, then asks the provider for a hosted checkout link. The USD
 * price is converted to the provider's currency with the fixed rate only here,
 * immediately before the link is created. Clicking Pay again while a link is
 * still open hands back the same link instead of creating another order.
 */
export async function createCheckout(
  deps: CheckoutDeps,
  input: CheckoutInput,
): Promise<CheckoutResult> {
  const { provider, store } = deps;
  const now = (deps.now ?? (() => new Date()))();
  const newId = deps.newId ?? randomUUID;
  const origin = input.origin.replace(/\/+$/, "");

  const tier = input.tier ?? tierForCountry(input.country.country);
  const quote = quotePrice(tier, provider.settlementCurrency, input.plan, input.bonusDays ?? 0, {
    ratePerUsd: deps.ratePerUsd,
    discountPercent: input.discountPercent ?? 0,
  });

  const reusable = await store.findReusableOrder({
    userId: input.userId,
    provider: provider.name,
    providerEnv: provider.environment,
    pricingTier: tier,
    premiumDays: quote.premiumDays,
    expiringAfter: new Date(now.getTime() + MIN_REUSABLE_LINK_LIFE_MS),
  });
  if (
    reusable?.checkout_url &&
    reusable.charge_amount === quote.amount &&
    reusable.premium_days === quote.premiumDays
  ) {
    return { ok: true, url: reusable.checkout_url, reused: true };
  }

  if (deps.allowNewOrder && !(await deps.allowNewOrder())) {
    return { ok: false, error: "not_allowed" };
  }

  const recentOrders = await store.countRecentOrders(
    input.userId,
    new Date(now.getTime() - 60 * 60 * 1000),
  );
  if (recentOrders >= MAX_ORDERS_PER_HOUR) return { ok: false, error: "rate_limited" };

  const id = newId();
  const referenceId = `ss_${id.replace(/-/g, "")}`;

  const order = await store.insertOrder({
    id,
    user_id: input.userId,
    reference_id: referenceId,
    provider: provider.name,
    provider_env: provider.environment,
    pricing_tier: tier,
    pricing_country: input.country.country,
    pricing_country_source: input.country.source,
    price_usd_cents: quote.usdCents,
    fx_rate_per_usd: quote.fxRatePerUsd,
    charge_amount: quote.amount,
    charge_currency: quote.currency,
    premium_days: quote.premiumDays,
    status: "created",
  });

  // Wayl charges in dinars; naming the dollar price in the product line is
  // what lets the buyer match it to what they saw here, whichever currency
  // Wayl's page shows. Nass words its own line (see describeOrder in nass.ts).
  const description =
    provider.describeOrder?.(quote) ??
    `SentenceStep Premium (${quote.premiumDays} days) - ${formatUsd(quote.usdCents)}`;

  try {
    const created = await provider.createPayment({
      referenceId: order.reference_id,
      amount: quote.amount,
      currency: quote.currency,
      description,
      webhookUrl: `${origin}/api/billing/webhook/${provider.name}`,
      redirectUrl: `${origin}/billing/return`,
      expiresIn: LINK_EXPIRES_IN,
    });

    await store.updateOrder(order.id, {
      status: "pending",
      provider_payment_id: created.providerPaymentId,
      checkout_url: created.checkoutUrl,
      link_expires_at: new Date(now.getTime() + LINK_TTL_MS).toISOString(),
    });

    return { ok: true, url: created.checkoutUrl, reused: false };
  } catch (error) {
    const detail = error instanceof Error ? error.message : "unknown error";
    await deps.report({ code: "checkout_link_creation_failed", referenceId, detail });
    // The adapter has already stripped its key and secret from this text, so
    // keeping it on the order makes a failed link diagnosable from the row alone.
    await store
      .updateOrder(order.id, {
        status: "failed",
        failure_reason: `link_creation_failed: ${detail}`.slice(0, MAX_FAILURE_DETAIL_CHARS),
      })
      .catch(() => undefined);
    return { ok: false, error: "provider_unavailable" };
  }
}
