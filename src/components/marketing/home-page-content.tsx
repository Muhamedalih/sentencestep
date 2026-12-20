import { HomeGuestFallback } from "@/components/marketing/home-guest-fallback";
import { JsonLd } from "@/components/public-pages/json-ld";
import type { SupportLocale } from "@/lib/i18n/locales";
import { siteGraph } from "@/lib/public-pages/json-ld";

/**
 * The homepage, shared by both marketing root layouts ("/" in
 * src/app/(default)/page.tsx, "/ar", "/es", "/tr" in src/app/[locale]/page.tsx).
 *
 * The old marketing page (hero, how it works, modes, progress, prices, footer)
 * was removed on the owner's word (2026-12-20): nobody should ever see it again.
 * What is left is an empty page in the background colour. It is only the canvas
 * under the "get started" steps mounted by RootHtmlShell (IntroLanding, the
 * learn-language and language pickers, the level step, the tips, the first
 * lesson's card), which all cover the whole screen and gate on this path
 * (isMarketingHomePath). Anyone who is not in those steps is sent to /learn:
 * a signed-in visitor by middleware.ts, a guest who already picked a level by
 * RETURNING_GUEST_REDIRECT_SCRIPT, and everyone else by HomeGuestFallback.
 *
 * `locale` is kept in the signature so both pages stay identical callers.
 */
export function HomePageContent({ locale: _locale }: { locale: SupportLocale | null }) {
  return (
    <main className="bg-background min-h-svh">
      <JsonLd data={siteGraph()} />
      <HomeGuestFallback />
    </main>
  );
}
