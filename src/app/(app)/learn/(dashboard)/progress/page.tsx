import { redirect } from "next/navigation";

import { ProgressPage } from "@/components/progress-page/progress-page";
import { isAdmin } from "@/lib/admin/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { loadProgressPage, PROGRESS_TRIALS } from "@/lib/progress-page/load";
import { getCurrentUser } from "@/lib/supabase/auth";

// A learner's own numbers, never from a stale cache.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("My progress");

/**
 * «تقدّمي» (permission progressPage): opened by the phone's streak flame, the Profile and the laptop's bar.
 * An admin may look at the states they are not in with `?show=` (see PROGRESS_TRIALS).
 */
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ show?: string | string[] }>;
}) {
  const [user, locale, features, admin, { show }] = await Promise.all([
    getCurrentUser(),
    getLocale(),
    getEffectiveFeatures(),
    isAdmin(),
    searchParams,
  ]);
  if (!user || !features.rollouts.progressPage) redirect("/learn");
  const data = await loadProgressPage({
    userId: user.id,
    locale,
    features,
    admin,
    trial: admin ? PROGRESS_TRIALS.find((trial) => trial === show) : undefined,
  });
  return <ProgressPage data={data} />;
}
