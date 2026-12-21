import { redirect } from "next/navigation";

import { LibraryMobileTabs } from "@/components/app/library-mobile-tabs";
import { NovelsHome } from "@/components/app/novels-home";
import { canOpenLibrary } from "@/lib/library/access";
import { fetchMonthlyReadingChallengeAction } from "@/lib/book-progress/actions";
import {
  fetchAllNovels,
  fetchCompletedBooks,
  fetchContinueReadingBooks,
  fetchFeaturedBooks,
} from "@/lib/supabase/queries/library";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getLocale } from "@/lib/i18n/get-locale";
import { createPublicClient } from "@/lib/supabase/public-client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// Same reasoning as the Library homepage this route sits beside: live
// admin-authored content must never be statically cached at build time.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Novels");

export default async function NovelsHomePage() {
  // The Library (Books and Novels) is for admins, and for subscribers once the "libraryGift"
  // permission is open for them (see canOpenLibrary) — checked first,
  // before any of this page's other queries run, so a regular learner never
  // pays for them. The Library homepage itself now gates the same way, so
  // there's no non-admin-reachable fallback to send this to but /learn.
  if (!(await canOpenLibrary())) redirect("/learn");

  const [user, locale] = await Promise.all([getCurrentUser(), getLocale()]);
  // One shared client for every query this page fires — see library.ts's
  // fetchCategories doc comment for why a separate createPublicClient() per
  // query must be avoided within one request.
  const supabase = isSupabaseConfigured() ? createPublicClient() : undefined;
  const [novels, featuredNovels, continueReading, completedNovels, monthlyChallenge] =
    await Promise.all([
      fetchAllNovels(supabase, locale),
      fetchFeaturedBooks(supabase, locale, "novel"),
      fetchContinueReadingBooks(user?.id ?? null, supabase, "novel"),
      fetchCompletedBooks(user?.id ?? null, supabase, "novel"),
      fetchMonthlyReadingChallengeAction(),
    ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <LibraryMobileTabs active="novels" className="mb-6" />
      <NovelsHome
        novels={novels}
        featuredNovels={featuredNovels}
        continueReading={continueReading}
        completedNovels={completedNovels}
        monthlyChallenge={monthlyChallenge}
      />
    </div>
  );
}
