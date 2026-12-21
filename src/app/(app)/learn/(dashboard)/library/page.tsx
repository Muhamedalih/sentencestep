import { redirect } from "next/navigation";

import { LibraryHome } from "@/components/app/library-home";
import { LibraryMobileTabs } from "@/components/app/library-mobile-tabs";
import { canOpenLibrary } from "@/lib/library/access";
import { fetchMonthlyReadingChallengeAction } from "@/lib/book-progress/actions";
import {
  fetchCategoriesWithBooks,
  fetchCompletedBooks,
  fetchContinueReadingBooks,
  fetchFeaturedBooks,
} from "@/lib/supabase/queries/library";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getLocale } from "@/lib/i18n/get-locale";
import { createPublicClient } from "@/lib/supabase/public-client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// Same reasoning as the Stories/Word Lists library pages this route sits
// beside: live admin-authored content must never be statically cached at
// build time.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Library");

export default async function LibraryHomePage() {
  // The Library (Books and Novels) is for admins, and for subscribers once the "libraryGift"
  // permission is open for them (see canOpenLibrary) — checked first,
  // before any of this page's other queries run, so a regular learner never
  // pays for them.
  if (!(await canOpenLibrary())) redirect("/learn");

  const [user, locale] = await Promise.all([getCurrentUser(), getLocale()]);
  // One shared client for every library query this page fires — creating a
  // separate createPublicClient() per query (as each of these functions
  // does on its own) has been observed to hang this request's streamed
  // response client-side once more than one exists in the same request.
  const supabase = isSupabaseConfigured() ? createPublicClient() : undefined;
  const [categoriesWithBooks, featuredBooks, continueReading, completedBooks, monthlyChallenge] =
    await Promise.all([
      fetchCategoriesWithBooks(supabase, locale),
      fetchFeaturedBooks(supabase, locale),
      fetchContinueReadingBooks(user?.id ?? null, supabase),
      fetchCompletedBooks(user?.id ?? null, supabase),
      fetchMonthlyReadingChallengeAction(),
    ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <LibraryMobileTabs active="books" className="mb-6" />
      <LibraryHome
        categoriesWithBooks={categoriesWithBooks}
        featuredBooks={featuredBooks}
        continueReading={continueReading}
        completedBooks={completedBooks}
        monthlyChallenge={monthlyChallenge}
      />
    </div>
  );
}
