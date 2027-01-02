"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

import { track } from "@/lib/analytics/track";
import {
  AFTER_PAYMENT_COOKIE,
  AFTER_PAYMENT_MAX_AGE_SECONDS,
  safeLessonPath,
} from "@/lib/billing/after-payment";
import { resolvePricingCountry } from "@/lib/billing/geo-pricing";
import {
  BLACK_FRIDAY_GRACE_MS,
  BLACK_FRIDAY_PERCENT,
  BLACK_FRIDAY_SOURCE,
  blackFridayCoversPlan,
  blackFridayPercent,
  tierDuringSale,
} from "@/lib/billing/black-friday";
import { SUBSCRIBE_REMINDER_SOURCE } from "@/lib/billing/subscribe-reminder";
import { getCheckoutGiftDays } from "@/lib/billing/checkout-gift-store";
import { bonusDaysForCheckout } from "@/lib/billing/launch-offer";
import { getLaunchOffer } from "@/lib/billing/launch-offer-queries";
import { walletGiftDays } from "@/lib/billing/wallet-gift";
import { BINANCE_ORDER_CARD_SOURCE } from "@/lib/billing/pay-methods";
import { isPlanId } from "@/lib/billing/plans";
import { tierForCountry } from "@/lib/billing/pricing";
import { MAX_ORDERS_PER_PERSON_PER_DAY } from "@/lib/billing/binance/constants";
import { orderLimitReason } from "@/lib/billing/binance/limits";
import type { OrderLimitReason } from "@/lib/billing/binance/limits";
import { createBinancePayStore } from "@/lib/billing/binance/store";
import { getCardRuntime } from "@/lib/billing/payments/card-runtime";
import { createCheckout } from "@/lib/billing/payments/checkout";
import { EGYPT_COUNTRY } from "@/lib/billing/egypt-wallet/constants";
import { createEgyptWalletStore } from "@/lib/billing/egypt-wallet/store";
import { effectiveRate } from "@/lib/billing/egypt-wallet/rate";
import { egyptStrings } from "@/lib/billing/egypt-wallet/strings";
import { getBinancePayRuntime, getEgyptWalletRuntime } from "@/lib/billing/payments/runtime";
import type { PaymentRuntime } from "@/lib/billing/payments/runtime";
import { isAdmin } from "@/lib/admin/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { fallbackDictionary, getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getSiteUrl } from "@/lib/site-url";
import { getCurrentUser } from "@/lib/supabase/auth";

export interface CheckoutActionState {
  error?: string;
}

/**
 * Starts a real checkout once a payment provider is configured (see
 * provider-registry.ts — until then this returns the honest "not connected"
 * state). The price is decided entirely on the server: the country comes from
 * the hosting platform's geolocation, never from the form, and the form only
 * ever names a plan, which must be one of the known plan ids (a price or a
 * number of days sent by a client is never read). Launch-offer bonus days are
 * likewise read from the server's own settings at this moment. The callback URLs come from
 * the configured site origin, never from a request header. This never
 * redirects to a fake success page or grants access on its own — only a
 * payment verified with the provider's own API ever does (see
 * src/lib/billing/payments/fulfillment.ts).
 */
export async function startCheckout(
  _prevState: CheckoutActionState | null,
  formData: FormData,
): Promise<CheckoutActionState> {
  const locale = await getLocale();
  const t = locale ? getDictionary(locale) : fallbackDictionary;

  const plan = formData.get("plan");
  if (!isPlanId(plan)) return { error: t.premium.checkoutTryAgain };
  // Which button was pressed. Anything but "binance" or "egypt" is the card button, so a
  // form posted by hand can only ever choose between the real ways to pay.
  const chosen = formData.get("method");
  const method = chosen === "binance" ? "binance" : chosen === "egypt" ? "egypt" : "card";

  const country = resolvePricingCountry(await headers());
  // Decided here, on the server, for this moment — never from the form.
  // Plus the wallet gift (permission walletGift): free days for Vodafone Cash and Binance Pay only.
  // Plus the checkout gift promised by email to a learner who had not finished a payment.
  const user = await getCurrentUser();
  const bonusDays =
    bonusDaysForCheckout(await getLaunchOffer(), new Date(), plan) +
    walletGiftDays((await getEffectiveFeatures()).rollouts.walletGift, method, plan) +
    (await getCheckoutGiftDays(user?.id))[plan];
  // The Black Friday half price (permission blackFriday, while the sale runs): decided here, never from the form.
  const saleOn =
    blackFridayPercent(
      (await getEffectiveFeatures()).rollouts.blackFriday,
      new Date(),
      BLACK_FRIDAY_GRACE_MS,
    ) > 0;
  const discountPercent = saleOn && blackFridayCoversPlan(plan) ? BLACK_FRIDAY_PERCENT : 0;
  // During the sale every country is on the same price list (see black-friday.ts).
  const tier = tierDuringSale(saleOn, tierForCountry(country.country));

  if (user) {
    // Tracked here (server-side, on real submission) rather than from a
    // client onClick handler — a click that never reaches the server isn't
    // a reliable product signal.
    await track(
      {
        name: "UPGRADE_CTA_CLICKED",
        category: "PREMIUM",
        properties: {
          plan,
          tier,
          bonusDays,
          method,
          ...(discountPercent > 0 ? { discountPercent } : {}),
          // Pressed in the Black Friday pop-up (its form carries this): counted on Admin > Black Friday.
          ...(formData.get("src") === BLACK_FRIDAY_SOURCE ? { src: BLACK_FRIDAY_SOURCE } : {}),
          // Pressed in the subscribe reminder pop-up: counted on Admin > Subscribe reminder.
          ...(formData.get("src") === SUBSCRIBE_REMINDER_SOURCE
            ? { src: SUBSCRIBE_REMINDER_SOURCE }
            : {}),
          // Pressed on a Binance Pay order ("No USDT? By card").
          ...(formData.get("src") === BINANCE_ORDER_CARD_SOURCE
            ? { src: BINANCE_ORDER_CARD_SOURCE }
            : {}),
        },
      },
      user.id,
    );
  }

  let runtime: PaymentRuntime | null;
  try {
    if (method === "binance") {
      // The button is only drawn for visitors the "binancePay" switch reaches; this
      // re-checks it on the server, so a hand-made post can't open a Binance order.
      if (!(await getEffectiveFeatures()).binancePay.enabled) {
        return { error: t.premium.checkoutNotConnected };
      }
      runtime = getBinancePayRuntime();
    } else if (method === "egypt") {
      // Offered only to visitors our own location check places in Egypt (an admin, while the permission
      // is on "Admins only", from anywhere, to try it). Re-checked here so a hand-made post can't open one.
      const open = (await getEffectiveFeatures()).rollouts.egyptWallet;
      if (!open || (country.country !== EGYPT_COUNTRY && !(await isAdmin()))) {
        return { error: t.premium.checkoutNotConnected };
      }
      runtime = getEgyptWalletRuntime();
    } else {
      runtime = await getCardRuntime();
    }
  } catch (error) {
    console.error("[payments] checkout: payment storage is not configured", error);
    return { error: t.premium.checkoutNotConnected };
  }
  if (!runtime) return { error: t.premium.checkoutNotConnected };

  if (!user) return { error: t.premium.checkoutSignIn };

  // The two limits on opening a NEW Binance Pay order (see limits.ts): a pause for everyone and a
  // number per learner. They are asked only when a new order would be opened, so a learner can
  // always go back to the order they already have. A pause is never a surprise charge.
  const limit: { reason: OrderLimitReason | null } = { reason: null };
  const environment = runtime.provider.environment;
  const allowNewOrder =
    method === "egypt"
      ? async () => {
          const store = createEgyptWalletStore();
          const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
          const [settings, ordersInLastDay, ordersByThisLearnerInLastDay] = await Promise.all([
            store.getSettings(),
            store.countOrdersSince(since, environment),
            store.countUserOrdersSince(user.id, since, environment),
          ]);
          // No wallet number set: the page could not tell anyone where to send the money.
          if (settings.walletNumber === "") {
            limit.reason = "paused_today";
            return false;
          }
          limit.reason = orderLimitReason({
            dailyOrderCap: settings.dailyOrderCap,
            ordersInLastDay,
            ordersByThisLearnerInLastDay,
          });
          return limit.reason === null;
        }
      : method === "binance"
        ? async () => {
            const store = createBinancePayStore();
            const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
            const [settings, ordersInLastDay, ordersByThisLearnerInLastDay] = await Promise.all([
              store.getSettings(),
              store.countOrdersSince(since, environment),
              store.countUserOrdersSince(user.id, since, environment),
            ]);
            limit.reason = orderLimitReason({
              dailyOrderCap: settings.dailyOrderCap,
              ordersInLastDay,
              ordersByThisLearnerInLastDay,
            });
            return limit.reason === null;
          }
        : undefined;

  let result;
  try {
    // Vodafone Cash is priced in pounds at the day's rate (stored once a day, read here from one row).
    const ratePerUsd =
      method === "egypt"
        ? effectiveRate(await createEgyptWalletStore().getSettings()).rate
        : undefined;
    result = await createCheckout(
      { ...runtime, allowNewOrder, ratePerUsd },
      {
        userId: user.id,
        country,
        origin: getSiteUrl(),
        plan,
        bonusDays,
        discountPercent,
        tier,
      },
    );
  } catch (error) {
    console.error("[payments] checkout failed", error);
    return { error: t.premium.checkoutTryAgain };
  }

  if (!result.ok) {
    if (result.error === "not_allowed" && method === "egypt") {
      const s = egyptStrings(locale);
      return { error: limit.reason === "personal_limit" ? s.limitReached : s.pausedToday };
    }
    if (result.error === "not_allowed") {
      return {
        error:
          limit.reason === "personal_limit"
            ? t.binancePay.limitReached.replace("{count}", String(MAX_ORDERS_PER_PERSON_PER_DAY))
            : t.binancePay.pausedToday,
      };
    }
    return {
      error:
        result.error === "rate_limited"
          ? t.premium.checkoutTooManyAttempts
          : t.premium.checkoutTryAgain,
    };
  }

  // Only now that a checkout exists: remember the lesson the learner was stopped
  // at (if the form carried a real lesson path), or forget an older one, so the
  // confirmation page leads back to the right place. The cookie never touches the
  // payment itself — see after-payment.ts.
  const cookieStore = await cookies();
  const afterPaymentPath = safeLessonPath(formData.get("next"));
  if (afterPaymentPath) {
    cookieStore.set(AFTER_PAYMENT_COOKIE, afterPaymentPath, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: AFTER_PAYMENT_MAX_AGE_SECONDS,
    });
  } else {
    cookieStore.delete(AFTER_PAYMENT_COOKIE);
  }

  redirect(result.url);
}
