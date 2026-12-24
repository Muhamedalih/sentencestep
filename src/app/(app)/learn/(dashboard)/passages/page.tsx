import { getLearnLanguage } from "@/lib/learn-language-server";
import { viewerHasSeriesSection } from "@/lib/passages/series-viewer";
import { notFound } from "next/navigation";

import { PassagesLibrary } from "@/components/passages/passages-library";
import { LaptopSection } from "@/components/laptop-visual/section";
import { PhonePage } from "@/components/phone-visual/phone-page";
import { PhoneTexts } from "@/components/phone-visual/sections/phone-texts";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import { viewerTaste } from "@/lib/hybrid/viewer";
import { getLocale } from "@/lib/i18n/get-locale";
import { canOpenPassage, openablePassages } from "@/lib/passages/access";
import { localizeSummary } from "@/lib/passages/localize";
import { recommendedPassageId } from "@/lib/passages/progress";
import { tierOfChosenLevel } from "@/lib/passages/tiers";
import {
  fetchGermanPassageSummaries,
  fetchPassageProgress,
  fetchPassageSummaries,
} from "@/lib/passages/queries";
import { viewerChosenLevel } from "@/lib/progress/chosen-level";
import { getCurrentUser } from "@/lib/supabase/auth";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// A learner's own progress (Continue / Done) and the live Passages switch decide
// what this page shows — neither may come from a build-time or shared cache.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Passages");

export default async function PassagesPage() {
  // The one gate for the whole section: Off hides it from everyone, Admin preview
  // from everyone but admins, On opens it to all (see the "passages" feature).
  const features = await getEffectiveFeatures();
  if (!features.passages.enabled) notFound();

  const user = await getCurrentUser();
  const [englishPassages, progress, isAdminUser, chosenLevel] = await Promise.all([
    fetchPassageSummaries(),
    user ? fetchPassageProgress(user.id) : Promise.resolve([]),
    isAdmin(),
    // The phone's level tab opens on the learner's own level, as Stories does.
    viewerChosenLevel(),
  ]);
  // In German (permission germanTrack, an admin's choice) the list is the German passages instead,
  // which are all drafts for now.
  const pageLocale = await getLocale();
  const passages = (
    (await getLearnLanguage()) === "de" ? await fetchGermanPassageSummaries() : englishPassages
  ).map((summary) => localizeSummary(summary, pageLocale));
  // A Premium passage opens for subscribers and admins only; "Up next" never points anyone at a
  // lock. The subscription is only looked up when some passage is Premium (none is, until an
  // admin makes one so), so a list of free passages costs nothing extra.
  const learnerView = await isLearnerViewOn();
  const canOpenPremium =
    (isAdminUser && !learnerView) ||
    !passages.some((passage) => !passage.isFree) ||
    (await hasPremiumAccess());

  // A free learner with the hybrid offers open sees today's taste of the day open in the list too.
  const tasteId =
    user && features.rollouts.hybridOffers && !canOpenPremium
      ? await viewerTaste({
          userId: user.id,
          locale: await getLocale(),
          withPassages: true,
          withStories: false,
        }).then(({ picks }) => (picks.passageIsTaste ? (picks.passage?.id ?? null) : null))
      : null;

  const progressById = new Map(progress.map((entry) => [entry.passageId, entry]));

  const split = await viewerHasSeriesSection();
  const lockedIds = passages
    .filter((passage) => !canOpenPassage(passage, canOpenPremium, tasteId))
    .map((passage) => passage.id);

  const page = (
    <PassagesLibrary
      split={split}
      initialTier={tierOfChosenLevel(chosenLevel)}
      passages={passages}
      progress={progress}
      upNextId={recommendedPassageId(
        openablePassages(passages, canOpenPremium, tasteId),
        progressById,
      )}
      lockedIds={lockedIds}
    />
  );
  if (!features.rollouts.phoneVisual) return page;
  const phone = (
    <PhoneTexts
      split={split}
      passages={passages}
      progress={progress}
      lockedIds={lockedIds}
      initialTier={tierOfChosenLevel(chosenLevel)}
    />
  );
  return (
    <PhonePage
      phone={phone}
      wide={features.rollouts.laptopVisual ? <LaptopSection>{phone}</LaptopSection> : page}
    />
  );
}
