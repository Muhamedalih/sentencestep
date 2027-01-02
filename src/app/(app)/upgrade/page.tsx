import { headers } from "next/headers";
import Link from "next/link";
import { Check } from "lucide-react";

import { ClarityIdentity } from "@/components/app/clarity-moments";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckoutCard } from "@/components/billing/checkout-card";
import { CheckoutCardV2 } from "@/components/billing/checkout-card-v2";
import { EgyptViewChip } from "@/components/billing/egypt-view-chip";
import { LearnerReviews } from "@/components/marketing/learner-reviews";
import { ContentStatsRow } from "@/components/billing/content-stats-row";
import { PremiumFaq } from "@/components/billing/premium-faq";
import { Logo } from "@/components/layout/logo";
import { isAdmin } from "@/lib/admin/access";
import { devSetAdmin } from "@/lib/admin/dev-actions";
import { track } from "@/lib/analytics/track";
import { getAccessState } from "@/lib/billing/access";
import { firstParam, safeLessonPath } from "@/lib/billing/after-payment";
import { premiumBenefits } from "@/lib/billing/benefits";
import { devSetPlan } from "@/lib/billing/dev-actions";
import { parseGateSource } from "@/lib/billing/gate-source";
import { getCheckoutGiftDays } from "@/lib/billing/checkout-gift-store";
import { isOfferActive, offerBonusDaysByPlan, sharedBonusDays } from "@/lib/billing/launch-offer";
import { getLaunchOffer } from "@/lib/billing/launch-offer-queries";
import { blackFridayPercent, tierDuringSale } from "@/lib/billing/black-friday";
import { buildPlanViews, cheapestPerMonth } from "@/lib/billing/plan-views";
import { tierForCountry } from "@/lib/billing/pricing";
import { resolveViewerCountry } from "@/lib/billing/viewer-country";
import { EGYPT_COUNTRY } from "@/lib/billing/egypt-wallet/constants";
import { effectiveRate } from "@/lib/billing/egypt-wallet/rate";
import { createEgyptWalletStore } from "@/lib/billing/egypt-wallet/store";
import {
  isBinancePayConfigured,
  isEgyptWalletConfigured,
  showUsdOnWaylPage,
} from "@/lib/billing/provider-registry";
import { nassCardStrings } from "@/lib/billing/nass-card-strings";
import { cardGoesToNass } from "@/lib/billing/payments/card-runtime";
import { getEffectiveFeatures, isFeaturePublished } from "@/lib/features/queries";
import { WALLET_GIFT_DAYS } from "@/lib/billing/wallet-gift";
import { parseStripSource } from "@/lib/premium-strip/source";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { formatCount } from "@/lib/i18n/format-count";
import { formatLongDate } from "@/lib/i18n/format-date";
import { getLocale } from "@/lib/i18n/get-locale";
import { getContentStats, getSocialProof } from "@/lib/stats/public-stats";
import {
  getCombinedRatingsProof,
  getRatingsProof,
  listPublicReviews,
} from "@/lib/stats/public-ratings";
import { decidePayStrip } from "@/lib/in-app-strip/strip";
import { getCurrentUser } from "@/lib/supabase/auth";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Upgrade to Premium");

// Forced dynamic rather than left to infer from cookies() usage: with no
// Supabase project configured, getCurrentUser()/getAccessState() both
// short-circuit before ever reading a cookie, which would otherwise let
// this page qualify for static generation — and a statically-generated
// page only ever runs its body once, at build time, not per real visitor,
// which would silently break the UPGRADE_VIEWED tracking call below. The
// price shown also depends on the visitor's country (the hosting platform's geolocation), so
// this page must be rendered per request.
export const dynamic = "force-dynamic";

export default async function UpgradePage({
  searchParams,
}: {
  searchParams: Promise<{
    next?: string | string[];
    from?: string | string[];
    at?: string | string[];
    v?: string | string[];
    /** Which button outside the lock cards opened the page (see premium-strip/source). */
    src?: string | string[];
    /** Looking at the "open in browser" strip on purpose (see decidePayStrip). */
    in_app_strip?: string | string[];
  }>;
}) {
  const [user, access, locale, params, passagesOpen, features] = await Promise.all([
    getCurrentUser(),
    getAccessState(),
    getLocale(),
    searchParams,
    // Tells a buyer the Passages section is included — but only once everyone can open it.
    isFeaturePublished("passages"),
    getEffectiveFeatures(),
  ]);
  // The Binance Pay button: only for the visitors the "binancePay" switch reaches (admins
  // first), and only while the relay's secret is configured. The checkout action
  // re-checks both, so this only decides what is drawn.
  const binancePayOpen = features.binancePay.enabled && isBinancePayConfigured();
  // Set by a locked lesson's button: after paying, the confirmation page can lead
  // straight back to that lesson. Anything that is not a lesson page is ignored.
  const afterPaymentPath = safeLessonPath(firstParam(params.next));
  const t = locale ? getDictionary(locale) : fallbackDictionary;
  // Not gated on being signed in: the dev override works standalone (no
  // Supabase project required) precisely so free/premium can be exercised
  // in an environment with no account system configured at all.
  const showDevTools = process.env.NODE_ENV !== "production";

  // The price is the one place a visitor ever sees one (always USD). It is
  // resolved here from the hosting platform's own geolocation — the same resolution the
  // checkout action repeats server-side — never from anything the client sends.
  const requestHeaders = await headers();
  const { country, view: egyptView } = await resolveViewerCountry(requestHeaders);
  // Permission inAppPayStrip: inside Facebook's or Instagram's browser a signed-in learner paying by
  // card gets a strip above the Pay button that gets them into their own browser. Only a signed-in
  // learner has a Pay button, and the card only draws it while a card is the chosen way to pay (so a
  // visitor in Egypt, who starts on Vodafone Cash, does not see it unless they switch to a card).
  const payStrip = user
    ? decidePayStrip({
        userAgent: requestHeaders.get("user-agent"),
        forcedParam: firstParam(params.in_app_strip) ?? null,
        open: features.rollouts.inAppPayStrip,
      })
    : null;
  // Vodafone Cash: only for the visitors the "egyptWallet" permission reaches (admins first), only
  // while the SMS secret is configured, and only where our own location check says Egypt (an admin
  // previewing it sees it from anywhere). The checkout action re-checks all of it.
  const egyptWalletOpen =
    features.rollouts.egyptWallet &&
    isEgyptWalletConfigured() &&
    (country === EGYPT_COUNTRY || (await isAdmin()));
  // Nass's card page (permission "nassCard", admins first) shows dinars only: its buyers get their own note,
  // drawn from the plans' `dinars`, in place of the one about Wayl's page.
  const cardInDinars = await cardGoesToNass();
  const cardPageShowsDollars = showUsdOnWaylPage();
  // Permission checkoutV2: the one-screen checkout (admins first). Only the look of the buying card changes.
  const checkoutV2 = features.rollouts.checkoutV2;
  // Permission walletGift: the free days Vodafone Cash and Binance Pay add (decided again on the server at checkout).
  const walletGift = features.rollouts.walletGift ? WALLET_GIFT_DAYS : null;
  const storedOffer = await getLaunchOffer();
  const offer = isOfferActive(storedOffer, new Date()) ? storedOffer : null;
  // The pound prices of the Vodafone Cash tile follow the day's rate (one stored row, read only while that tile is on offer).
  let egpRatePerUsd: number | undefined;
  if (egyptWalletOpen) {
    try {
      egpRatePerUsd = effectiveRate(await createEgyptWalletStore().getSettings()).rate;
    } catch (error) {
      console.error("[egypt-wallet] upgrade page: could not read the day's rate", error);
    }
  }
  // Black Friday (permission blackFriday): the sale prices, the same ones the checkout charges.
  const discountPercent = blackFridayPercent(features.rollouts.blackFriday, new Date());
  // During the sale every country is on the same price list (see black-friday.ts).
  const tier = tierDuringSale(discountPercent > 0, tierForCountry(country));
  // The checkout gift promised to this learner by email is part of the days they see, as it is of the order.
  const gift = await getCheckoutGiftDays(user?.id);
  const offerDays = offer ? offerBonusDaysByPlan(offer) : { "1m": 0, "3m": 0, "6m": 0 };
  const bonusByPlan = {
    "1m": offerDays["1m"] + gift["1m"],
    "3m": offerDays["3m"] + gift["3m"],
    "6m": offerDays["6m"] + gift["6m"],
  };
  const plans = buildPlanViews(tier, bonusByPlan, {
    egpRatePerUsd,
    discountPercent,
    cardInDinars,
  });

  // Opened with a lock card's button (see PremiumGate)? Then the event says which lock, which button
  // and which card, so the presses can be counted before and after a change to the card.
  await track(
    {
      name: "UPGRADE_VIEWED",
      category: "PREMIUM",
      properties: { ...(parseGateSource(params) ?? {}), ...parseStripSource(params.src) },
    },
    user?.id ?? null,
  );

  // While the sitewide free-access promotion is on, a signed-out visitor is
  // covered by it like everyone else: they are told everything is open and how
  // to keep their progress, and are never shown a plan or a price. Only a
  // signed-in account excluded from the promotion (to try the paid flow) sees
  // the plans.
  const freeNow = !user && access.isPremium;

  // Only the plan card quotes the launch offer and real figures, so the counts
  // are only fetched (they are cached for an hour) when that card is shown.
  const showsPlans = !freeNow && !(user && access.isPremium);
  const [proof, content, ratings, reviews] = showsPlans
    ? await Promise.all([
        getSocialProof(),
        getContentStats(),
        // The one-screen checkout quotes the ratings of every section together; the old card, the app's own.
        checkoutV2 ? getCombinedRatingsProof() : getRatingsProof(),
        listPublicReviews(),
      ])
    : [null, null, null, []];
  // `bonusDays` is the one number every plan gets, or null when the plans differ (the banner then
  // says so in general terms and each plan's own chip carries its number).
  const offerNotice = offer ? { bonusDays: sharedBonusDays(offer) } : null;
  const socialProof =
    proof || ratings
      ? {
          learners: proof?.learners == null ? null : formatCount(proof.learners, locale),
          lessons: proof?.lessons == null ? null : formatCount(proof.lessons, locale),
          rating: ratings
            ? { average: ratings.average.toFixed(1), count: formatCount(ratings.count, locale) }
            : null,
        }
      : null;
  // Only figures big enough to be worth quoting are present; each is "N+" because it was rounded down.
  const contentItems = [
    { value: content?.lessons, label: t.premium.contentStatLessons },
    { value: content?.words, label: t.premium.contentStatWords },
    { value: content?.wordLists, label: t.premium.contentStatWordLists },
  ].flatMap((item) =>
    item.value == null ? [] : [{ value: `${formatCount(item.value, locale)}+`, label: item.label }],
  );

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8 px-6 py-16 max-sm:pb-32 sm:py-24 lg:pt-10">
      <ClarityIdentity userId={user?.id ?? null} />
      {/* On a wide screen the logo sits in the page's top corner instead of taking a row of its own, so the heading starts at the top. */}
      <Link
        href={user ? "/learn" : "/"}
        className="inline-flex min-h-11 items-center self-center lg:absolute lg:start-8 lg:top-6 lg:self-auto"
        aria-label={t.marketing.homeLinkAriaLabel}
      >
        <Logo />
      </Link>

      <div className="mx-auto w-full max-w-lg text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {freeNow
            ? t.premium.freeNowHeading
            : user && access.isPremium
              ? t.premium.premiumHeading
              : t.premium.upgradeHeading}
        </h1>
        {!(checkoutV2 && showsPlans) && (
          <p className="text-muted-foreground mt-2 text-lg">
            {freeNow
              ? t.premium.freeNowSubtitle
              : user && access.isPremium
                ? t.premium.premiumSubtitle
                : t.premium.upgradeSubtitle}
          </p>
        )}
      </div>

      {showsPlans && !checkoutV2 && (
        <ContentStatsRow heading={t.premium.contentStatsHeading} items={contentItems} />
      )}

      <div className="mx-auto flex w-full max-w-lg flex-col gap-6">
        {/* `user &&`: free_for_all (/admin/free-access) makes isPremium true
            even for a signed-out visitor, who should still see the regular
            sign-in/pricing card below, never the real-subscriber one. */}
        {freeNow ? (
          <Card>
            <CardHeader>
              <Badge variant="success" className="w-fit">
                {t.premium.freeNowBadge}
              </Badge>
              <CardDescription>{t.premium.freeNowBody}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <ul className="flex flex-col gap-2.5">
                {premiumBenefits(t.premium, passagesOpen).map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm">
                    <Check className="text-success mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button asChild size="lg" className="sm:flex-1">
                  <Link href="/register">{t.nav.createAccount}</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="sm:flex-1">
                  <Link href="/login?next=/upgrade">{t.common.signIn}</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : user && access.isPremium ? (
          <>
            <Card>
              <CardHeader>
                <Badge className="w-fit">{t.common.premium}</Badge>
                <CardTitle className="text-xl">{t.premium.fullAccessHeading}</CardTitle>
                <CardDescription>
                  {access.expiresAt
                    ? t.premium.thanksWithDate.replace(
                        "{date}",
                        formatLongDate(access.expiresAt, locale),
                      )
                    : t.premium.thanks}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild className="w-fit">
                  <Link href="/learn">{t.premium.backToLearning}</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Only a real, dated purchase can be extended — the sitewide
                free-for-all promotion and the dev override have no end date. */}
            {access.expiresAt && (
              <CheckoutCard
                plans={plans}
                signedIn
                extend
                offerNotice={offerNotice}
                waylShowsDollars={cardPageShowsDollars}
                showIraqiWallets={country === "iq"}
                afterPaymentPath={afterPaymentPath}
                binancePayOpen={binancePayOpen}
                egyptWalletOpen={egyptWalletOpen}
                payStrip={payStrip}
                walletGift={walletGift}
                binanceClarity={features.rollouts.binanceClarity}
              />
            )}
          </>
        ) : checkoutV2 ? (
          <CheckoutCardV2
            plans={plans}
            signedIn={Boolean(user)}
            passagesOpen={passagesOpen}
            proof={
              socialProof ? { rating: socialProof.rating, learners: socialProof.learners } : null
            }
            waylShowsDollars={cardPageShowsDollars}
            showIraqiWallets={country === "iq"}
            afterPaymentPath={afterPaymentPath}
            binancePayOpen={binancePayOpen}
            egyptWalletOpen={egyptWalletOpen}
            preferEgyptWallet={country === EGYPT_COUNTRY}
            payStrip={payStrip}
            walletGift={walletGift}
            binanceClarity={features.rollouts.binanceClarity}
          />
        ) : (
          <>
            <LearnerReviews items={reviews} />
            <CheckoutCard
              plans={plans}
              signedIn={Boolean(user)}
              passagesOpen={passagesOpen}
              offerNotice={offerNotice}
              socialProof={socialProof}
              fromMonthly={cheapestPerMonth(tier)}
              waylShowsDollars={cardPageShowsDollars}
              showIraqiWallets={country === "iq"}
              afterPaymentPath={afterPaymentPath}
              binancePayOpen={binancePayOpen}
              egyptWalletOpen={egyptWalletOpen}
              preferEgyptWallet={country === EGYPT_COUNTRY}
              payStrip={payStrip}
              walletGift={walletGift}
              binanceClarity={features.rollouts.binanceClarity}
            />
          </>
        )}

        {!freeNow && (
          <PremiumFaq
            t={t}
            currencyAnswer={cardInDinars ? nassCardStrings(locale).currencyAnswer : undefined}
          />
        )}
      </div>

      {egyptView && <EgyptViewChip view={egyptView} />}

      {showDevTools && (
        <Card className="border-dashed">
          <CardHeader>
            <Badge variant="outline" className="w-fit">
              Development only
            </Badge>
            <CardTitle className="text-base">Simulate a plan</CardTitle>
            <CardDescription>
              Exercises both the free and premium experience before real billing exists — never
              available in a production build.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <form action={devSetPlan.bind(null, "premium")}>
              <Button type="submit" variant="secondary" size="sm">
                Simulate premium
              </Button>
            </form>
            <form action={devSetPlan.bind(null, "free")}>
              <Button type="submit" variant="outline" size="sm">
                Reset to free
              </Button>
            </form>
            <form action={devSetAdmin.bind(null, true)}>
              <Button type="submit" variant="secondary" size="sm">
                Simulate admin
              </Button>
            </form>
            <form action={devSetAdmin.bind(null, false)}>
              <Button type="submit" variant="outline" size="sm">
                Reset admin
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
