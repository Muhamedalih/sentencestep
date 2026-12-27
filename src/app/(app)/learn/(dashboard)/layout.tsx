import { cookies } from "next/headers";
import type { ReactNode } from "react";

import { AppHeader } from "@/components/app/app-header";
import { GermanAnnouncement } from "@/components/app/german-announcement";
import { DashboardChrome } from "@/components/app/dashboard-chrome";
import { ViewerLearnSidebar } from "@/components/app/viewer-learn-sidebar";
import { PhoneSwipeTabs } from "@/components/app/phone-swipe-tabs";
import { ReportProblemButton } from "@/components/app/report-problem-button";
import { GermanLook } from "@/components/core-1000/german-look";
import { hasGermanSame } from "@/lib/core-1000/german-road-server";
import { isAdmin } from "@/lib/admin/access";
import { fetchDueCardCount } from "@/lib/cards/queries";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { LearnLanguagePicker } from "@/components/app/learn-language-picker";
import { GERMAN_SEEN_COOKIE, LEARN_LANGUAGE_ASKED_COOKIE } from "@/lib/learn-language";
import { getLearnLanguage, isGermanOpen } from "@/lib/learn-language-server";
import { viewerHasSeriesSection } from "@/lib/passages/series-viewer";
import { getRolloutAccess } from "@/lib/rollouts/queries";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchStreak } from "@/lib/supabase/queries/progress";

/**
 * The dashboard chrome (header + sidebar) for every /learn/* page except
 * the lesson player itself. This is a Next.js route group — the
 * "(dashboard)" segment is invisible in the URL, so /learn, /learn/[mode],
 * /learn/settings, and /learn/word-lists are unaffected and still resolve
 * to the same paths as before.
 *
 * /learn/[mode]/[lessonId] deliberately lives outside this group (see that
 * route's page.tsx) so the lesson player can render truly full-viewport,
 * with no header or sidebar — see src/app/learn/layout.tsx, the shared
 * ancestor both this layout and the lesson route sit under, which now only
 * provides context (auth/voice/typing-sound), never this chrome.
 *
 * StartingLevelOnboarding used to mount here; it's now root-mounted (see
 * src/app/layout.tsx) alongside FirstTimeLanguagePicker instead, since it's
 * the second step of one linear language→level→lesson flow a brand-new
 * guest hits at "/" — it self-gates on pathname now, so it no longer needs
 * to live inside this specific layout to only ever fire once.
 *
 * DashboardChrome hides both header and sidebar above md: specifically on
 * /learn/settings, so that page reads as its own focused desktop screen
 * instead of sitting inside the same header+sidebar shell as every other
 * /learn/* page — a deliberate one-route exception, not a general escape
 * hatch. Below md:, nothing changes: DashboardChrome only ever toggles a
 * wrapper's md:hidden, never AppHeader/LearnSidebar's own mobile markup.
 */
export default async function LearnDashboardLayout({ children }: { children: ReactNode }) {
  // getCurrentUser() is React cache()-memoized (LearnLayout already resolved it
  // for this request), so awaiting it here costs nothing — and it lets the
  // reads below all start together. isAdmin() runs unconditionally
  // (matching every other isAdmin() call site in the app, e.g. the Home
  // dashboard page.tsx) rather than being gated behind `user` — it has its own
  // non-production dev-cookie override that works without a real session.
  // None of them depends on another (the count of due saved words needs only
  // user.id), so they used to wait on isAdmin's role lookup for no reason,
  // adding a full round trip to every dashboard page.
  const user = await getCurrentUser();
  const [isAdminUser, savedDue, streak, seriesSection] = await Promise.all([
    isAdmin(),
    // The dot on «محفوظاتي»: saved words wait for review. A failed read draws no dot, never an error page.
    user
      ? getEffectiveFeatures()
          .then((features) => (features.personalCards.page ? fetchDueCardCount(user.id) : 0))
          .catch(() => 0)
      : 0,
    // The phone bar's streak flame (permission phoneProfileBar): one row, read only for whoever it is open to.
    user
      ? getRolloutAccess()
          .then((access) => (access.phoneProfileBar ? fetchStreak(user.id) : null))
          .catch(() => null)
      : null,
    // A tab of the laptop's top bar (permission laptopVisual); the side menu asks the same.
    viewerHasSeriesSection(),
  ]);
  // The learning-language chip is there for everyone German is open to (permission germanTrack).
  const learnLanguage = (await isGermanOpen()) ? await getLearnLanguage() : undefined;
  // The first-time picker: shown to an admin once, until they have answered or dismissed it.
  const cookieStore = await cookies();
  const askLanguage = isAdminUser && !cookieStore.get(LEARN_LANGUAGE_ASKED_COOKIE)?.value;

  return (
    <GermanLook on={await hasGermanSame()}>
      <div className="app-shell bg-background flex min-h-svh flex-col">
        <DashboardChrome
          header={
            <AppHeader
              user={user}
              savedDue={savedDue}
              learnLanguage={learnLanguage}
              streak={streak}
              seriesSection={seriesSection}
            />
          }
          sidebar={<ViewerLearnSidebar />}
        >
          {askLanguage && <LearnLanguagePicker />}
          {learnLanguage === "en" && (
            <GermanAnnouncement seen={cookieStore.get(GERMAN_SEEN_COOKIE)?.value === "1"} />
          )}
          {/* Permission phoneSwipeTabs: on a phone a sideways swipe changes the page's top tabs. */}
          <PhoneSwipeTabs />
          {children}
        </DashboardChrome>
        {/* Guests have no email to follow up on — see submitProblemReport and problem_reports' RLS insert policy. Phones get the inline buttons instead (see ReportProblemButton). */}
        {user?.email && <ReportProblemButton size="compact" className="max-sm:hidden" />}
      </div>
    </GermanLook>
  );
}
