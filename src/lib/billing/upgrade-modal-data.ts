import { headers } from "next/headers";

import { isAdmin } from "@/lib/admin/access";
import { getAccessState } from "@/lib/billing/access";
import { EGYPT_COUNTRY } from "@/lib/billing/egypt-wallet/constants";
import { effectiveRate } from "@/lib/billing/egypt-wallet/rate";
import { createEgyptWalletStore } from "@/lib/billing/egypt-wallet/store";
import { getGateProgress } from "@/lib/billing/gate-progress";
import { isOfferActive, offerBonusDaysByPlan } from "@/lib/billing/launch-offer";
import { getLaunchOffer } from "@/lib/billing/launch-offer-queries";
import {
  BLACK_FRIDAY_ENDS_AT,
  blackFridayPercent,
  blackFridayRunning,
  tierDuringSale,
} from "@/lib/billing/black-friday";
import { subscribeReminderOpen } from "@/lib/billing/subscribe-reminder";
import { buildPlanViews } from "@/lib/billing/plan-views";
import type { PlanView } from "@/lib/billing/plan-views";
import { cardGoesToNass } from "@/lib/billing/payments/card-runtime";
import { tierForCountry } from "@/lib/billing/pricing";
import { resolveViewerCountry } from "@/lib/billing/viewer-country";
import { isBinancePayConfigured, isEgyptWalletConfigured } from "@/lib/billing/provider-registry";
import { getEffectiveFeatures, isFeaturePublished } from "@/lib/features/queries";
import type { PlanId } from "@/lib/billing/plans";
import { WALLET_GIFT_DAYS } from "@/lib/billing/wallet-gift";
import { formatCount } from "@/lib/i18n/format-count";
import { getLocale } from "@/lib/i18n/get-locale";
import { getLearnLanguage } from "@/lib/learn-language-server";
import { decidePayStrip } from "@/lib/in-app-strip/strip";
import type { StripDecision } from "@/lib/in-app-strip/strip";
import type { GateProgress } from "@/lib/progress/honest-numbers";
import { libraryFor } from "@/lib/stats/library-counts";
import type { LibraryCounts } from "@/lib/stats/library-counts";
import { getLibraryTotals } from "@/lib/stats/library-counts-queries";
import { getCombinedRatingsProof } from "@/lib/stats/public-ratings";
import { getCurrentUser } from "@/lib/supabase/auth";

/** What the redesigned subscribe pop-up (permission subscribePopupV2) adds to the figures below. */
export interface SubscribePopupV2Data {
  /** How much there is and how much of it is free; null while it cannot be counted, or for a learner of German. */
  counts: LibraryCounts | null;
  /** What the learner has written so far; null for a visitor, a beginner, or when a word round's own result is shown. */
  progress: GateProgress | null;
  /** Only for someone in Egypt (or an admin's Egypt view), while Vodafone Cash is open: a row says it is there. */
  egypt: boolean;
}

/** Everything the upgrade pop-up draws, prepared on the server for this visitor: the figures are already formatted. */
export interface UpgradeModalData {
  signedIn: boolean;
  plans: PlanView[];
  /** The real rating over every section; null when too small to quote or switched off. */
  rating: { average: string; count: string } | null;
  /** True once the Passages section is open to everyone: the benefit list then names it. */
  passagesOpen: boolean;
  binancePayOpen: boolean;
  egyptWalletOpen: boolean;
  /** Permission walletGift: free days per plan for Vodafone Cash and Binance Pay (decided again on the server at checkout). */
  walletGift: Readonly<Record<PlanId, number>> | null;
  /** Permission binanceClarity: a line above the button says what Binance Pay takes, while it is chosen. */
  binanceClarity: boolean;
  /** True for a visitor whose country is Egypt: Vodafone Cash starts chosen (still free to change). */
  preferEgyptWallet: boolean;
  /** Vodafone Cash on offer (a visitor in Egypt, or an admin): the pop-up says so in a clear box (prices stay in dollars). */
  egyptWalletNote: boolean;
  /** True for a visitor in Iraq, who is shown the Iraqi wallets beside cards. */
  showIraqiWallets: boolean;
  payStrip: StripDecision | null;
  /** The lesson page the learner was stopped at (already checked), so the page after paying can lead back. */
  next: string | null;
  /** The Black Friday sale while it reaches this visitor: its percent and when it ends (ISO); null otherwise. */
  sale: { percent: number; endsAt: string } | null;
  /** The redesigned subscribe reminder, for whoever its permission reaches; null draws the first one. */
  popupV2: SubscribePopupV2Data | null;
}

/** The day's pound rate of the Vodafone Cash tile (one stored row); undefined when it cannot be read. */
async function readEgpRate(): Promise<number | undefined> {
  try {
    return effectiveRate(await createEgyptWalletStore().getSettings()).rate;
  } catch (error) {
    console.error("[egypt-wallet] upgrade pop-up: could not read the day's rate", error);
    return undefined;
  }
}

export type UpgradeModalVariant = "upgrade" | "blackFriday" | "subscribeReminder";

/**
 * The figures of the upgrade pop-up (permission upgradeModal) and of the lock pages that show the same
 * offer (see lock-offer.ts), read only when one of them is drawn. Every read starts at the same moment
 * (the pop-up used to wait for four reads one after the other before its button appeared). It returns
 * null whenever the offer should not be shown, and the press then goes to the plans page as it always
 * did: the permission is closed for this visitor, the visitor already has Premium (the extend flow
 * lives on the page), or the whole site is free for now. Prices, plan ids and the ways to pay are the
 * ones the plans page builds; paying goes through the same checkout action. Nothing is counted here.
 */
export async function readUpgradeModal({
  next,
  variant,
  ownResult,
}: {
  /** The lesson page the learner was stopped at, already checked (safeLessonPath). */
  next: string | null;
  variant: UpgradeModalVariant;
  /** A word round's own result is in the pop-up already, so the learner's progress is not read. */
  ownResult: boolean;
}): Promise<{ data: UpgradeModalData; userId: string | null } | null> {
  const requestHeaders = await headers();
  const { country } = await resolveViewerCountry(requestHeaders);
  // A visitor in Egypt is shown Vodafone Cash, so its rate is read together with everything else;
  // anyone else only reads it when an admin previews that tile from another country (below).
  const earlyRate = country === EGYPT_COUNTRY && isEgyptWalletConfigured() ? readEgpRate() : null;
  // The learner's own numbers are several reads, so they start at once too (they never throw).
  const ownProgress = variant === "blackFriday" || ownResult ? null : getGateProgress();

  const [
    user,
    access,
    locale,
    features,
    storedOffer,
    passagesOpen,
    ratings,
    // Permission nassCard: this visitor's card page shows dinars, so the pop-up says which figure to expect.
    cardInDinars,
  ] = await Promise.all([
    getCurrentUser(),
    getAccessState(),
    getLocale(),
    getEffectiveFeatures(),
    getLaunchOffer(),
    isFeaturePublished("passages"),
    getCombinedRatingsProof(),
    cardGoesToNass(),
  ]);
  const discountPercent = blackFridayPercent(features.rollouts.blackFriday, new Date());
  // One look for the pop-up that opens by itself, a press on something locked, and a lock page.
  const v2 = variant !== "blackFriday" && features.rollouts.subscribePopupV2;
  // The Black Friday pop-up opens this same window even where the upgrade pop-up is closed (Egypt).
  const open =
    variant === "blackFriday"
      ? discountPercent > 0
      : variant === "subscribeReminder"
        ? subscribeReminderOpen(
            features.rollouts.subscribeReminder,
            country,
            features.rollouts.blackFriday && blackFridayRunning(new Date()),
            v2,
          )
        : features.rollouts.upgradeModal;
  if (!open) return null;
  // Free for everyone right now: nothing to buy here. A subscriber gets the same pop-up as everyone
  // (the owner's call, 2026-12-09): buying again adds the days to the ones they have, as on the plans
  // page. The sale and the reminder pop-ups still skip subscribers; the free-for-all promotion has no
  // end date, so it never buys here.
  if (access.isPremium && (variant !== "upgrade" || access.expiresAt === null)) return null;

  const binancePayOpen = features.binancePay.enabled && isBinancePayConfigured();
  const egyptWalletOpen =
    features.rollouts.egyptWallet &&
    isEgyptWalletConfigured() &&
    (country === EGYPT_COUNTRY || (await isAdmin()));
  const payStrip = user
    ? decidePayStrip({
        userAgent: requestHeaders.get("user-agent"),
        forcedParam: null,
        open: features.rollouts.inAppPayStrip,
      })
    : null;

  // The redesigned pop-up's own figures come with everything else, so nothing moves once it is on screen.
  const [totals, learning, progress] = v2
    ? await Promise.all([getLibraryTotals(), getLearnLanguage(), ownProgress])
    : [null, null, null];
  const popupV2: SubscribePopupV2Data | null = v2
    ? {
        counts: totals && learning === "en" ? libraryFor(totals, features.rollouts.core1000) : null,
        progress,
        egypt: country === EGYPT_COUNTRY && egyptWalletOpen,
      }
    : null;

  const offer = isOfferActive(storedOffer, new Date()) ? storedOffer : null;
  const egpRatePerUsd = egyptWalletOpen ? await (earlyRate ?? readEgpRate()) : undefined;
  const plans = buildPlanViews(
    tierDuringSale(discountPercent > 0, tierForCountry(country)),
    offer ? offerBonusDaysByPlan(offer) : 0,
    {
      egpRatePerUsd,
      discountPercent,
      cardInDinars,
    },
  );

  const data: UpgradeModalData = {
    signedIn: Boolean(user),
    plans,
    rating: ratings
      ? { average: ratings.average.toFixed(1), count: formatCount(ratings.count, locale) }
      : null,
    passagesOpen,
    binancePayOpen,
    egyptWalletOpen,
    walletGift: features.rollouts.walletGift ? WALLET_GIFT_DAYS : null,
    binanceClarity: features.rollouts.binanceClarity,
    // Egypt starts like everyone (card, dollars); Vodafone Cash is in the list and named in one line.
    preferEgyptWallet: false,
    // Egypt and the admins (who check it) see it; everyone else never does.
    egyptWalletNote: egyptWalletOpen,
    showIraqiWallets: country === "iq",
    payStrip,
    next,
    sale: discountPercent > 0 ? { percent: discountPercent, endsAt: BLACK_FRIDAY_ENDS_AT } : null,
    popupV2,
  };
  return { data, userId: user?.id ?? null };
}
