"use server";

import { headers } from "next/headers";
import { after } from "next/server";

import { isAdmin } from "@/lib/admin/access";
import { track } from "@/lib/analytics/track";
import { getAccessState } from "@/lib/billing/access";
import { safeLessonPath } from "@/lib/billing/after-payment";
import { EGYPT_COUNTRY } from "@/lib/billing/egypt-wallet/constants";
import { effectiveRate } from "@/lib/billing/egypt-wallet/rate";
import { createEgyptWalletStore } from "@/lib/billing/egypt-wallet/store";
import { GATE_KINDS, GATE_PLACES, GATE_VARIANTS } from "@/lib/billing/gate-source";
import type { GateSource } from "@/lib/billing/gate-source";
import { getGateProgress } from "@/lib/billing/gate-progress";
import { isOfferActive, offerBonusDaysByPlan } from "@/lib/billing/launch-offer";
import { getLaunchOffer } from "@/lib/billing/launch-offer-queries";
import {
  BLACK_FRIDAY_ENDS_AT,
  blackFridayPercent,
  blackFridayRunning,
  tierDuringSale,
} from "@/lib/billing/black-friday";
import { parsePopupMoment } from "@/lib/billing/popup-schedule";
import { subscribeReminderOpen } from "@/lib/billing/subscribe-reminder";
import { buildPlanViews } from "@/lib/billing/plan-views";
import type { PlanView } from "@/lib/billing/plan-views";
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
import { parseStripSource } from "@/lib/premium-strip/source";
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

function paramsOf(search: string): URLSearchParams {
  try {
    return new URLSearchParams(search.slice(0, 300));
  } catch {
    return new URLSearchParams();
  }
}

/** The lock words of a plans-page address, each only when it is a known one (see gate-source.ts). */
function partialSource(params: URLSearchParams): Partial<GateSource> {
  const from = params.get("from");
  const at = params.get("at");
  const v = params.get("v");
  return {
    ...(GATE_KINDS.find((kind) => kind === from) ? { from: from as GateSource["from"] } : {}),
    ...(GATE_PLACES.find((place) => place === at) ? { at: at as GateSource["at"] } : {}),
    ...(GATE_VARIANTS.find((variant) => variant === v) ? { v: v as GateSource["v"] } : {}),
  };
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

/**
 * The figures of the upgrade pop-up (permission upgradeModal), read only when the pop-up opens, so no
 * page gets heavier. Every read starts at the same moment (the pop-up used to wait for four reads
 * one after the other, then for the record of the view, before its button appeared), and the record
 * of the view is written after the answer has gone. It returns null whenever the pop-up should not be
 * shown, and the page then goes to the plans page as it always did: the permission is closed for this
 * visitor, the visitor already has Premium (the extend flow lives on the page), or the whole site is
 * free for now. Prices, plan ids and the ways to pay are the ones the plans page builds; paying goes
 * through the same checkout action.
 */
export async function loadUpgradeModal(
  search: string,
  nextCandidate: string | null,
  /**
   * "blackFriday": the Black Friday pop-up, shown while the sale reaches this visitor (permission blackFriday).
   * "subscribeReminder": the subscribe reminder (permission subscribeReminder), at normal prices.
   */
  variant: "upgrade" | "blackFriday" | "subscribeReminder" = "upgrade",
  /** Permission subscribePopupV2: what the pop-up opens after, and whether a word round's result is already in it. */
  popup: { opened: string; ownResult: boolean } | null = null,
): Promise<UpgradeModalData | null> {
  const requestHeaders = await headers();
  const { country } = await resolveViewerCountry(requestHeaders);
  // A visitor in Egypt is shown Vodafone Cash, so its rate is read together with everything else;
  // anyone else only reads it when an admin previews that tile from another country (below).
  const earlyRate = country === EGYPT_COUNTRY && isEgyptWalletConfigured() ? readEgpRate() : null;

  const [user, access, locale, features, storedOffer, passagesOpen, ratings] = await Promise.all([
    getCurrentUser(),
    getAccessState(),
    getLocale(),
    getEffectiveFeatures(),
    getLaunchOffer(),
    isFeaturePublished("passages"),
    getCombinedRatingsProof(),
  ]);
  const discountPercent = blackFridayPercent(features.rollouts.blackFriday, new Date());
  const v2 = variant === "subscribeReminder" && features.rollouts.subscribePopupV2;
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

  const params = paramsOf(search);
  const next = safeLessonPath(nextCandidate ?? params.get("next"));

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
    ? await Promise.all([
        getLibraryTotals(),
        getLearnLanguage(),
        user && !popup?.ownResult ? getGateProgress() : null,
      ])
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
    },
  );

  const opened = parsePopupMoment(popup?.opened);
  // Counted like a view of the plans page, with `surface` telling the pop-up apart from the page;
  // written after the answer has been sent, so it never makes the pop-up wait.
  const properties = {
    surface:
      variant === "blackFriday"
        ? ("black_friday" as const)
        : variant === "subscribeReminder"
          ? ("subscribe_reminder" as const)
          : ("modal" as const),
    ...partialSource(params),
    ...parseStripSource(params.get("src") ?? undefined),
    ...(v2 ? { look: "v2" as const } : {}),
    ...(v2 && opened ? { opened } : {}),
  };
  after(() => track({ name: "UPGRADE_VIEWED", category: "PREMIUM", properties }, user?.id ?? null));

  return {
    signedIn: Boolean(user),
    plans,
    rating: ratings
      ? { average: ratings.average.toFixed(1), count: formatCount(ratings.count, locale) }
      : null,
    passagesOpen,
    binancePayOpen,
    egyptWalletOpen,
    walletGift: features.rollouts.walletGift ? WALLET_GIFT_DAYS : null,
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
}

/**
 * What the pop-up says about the signed-in learner («you wrote 127 sentences in 6 days»): the same
 * honest figures the lock cards quote (getGateProgress), asked apart from the pop-up's own figures
 * so the pop-up never waits for them; it shows the line only if it arrives. Null for a visitor, a
 * learner who has barely started, a closed permission, or any failure.
 */
export async function loadUpgradeProgress(): Promise<GateProgress | null> {
  try {
    if (!(await getEffectiveFeatures()).rollouts.upgradeModal) return null;
    return await getGateProgress();
  } catch {
    return null;
  }
}
