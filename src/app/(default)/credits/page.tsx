import type { Metadata } from "next";

import { CreditsPageContent } from "@/components/marketing/credits-page-content";

/** See src/app/(default)/page.tsx's doc comment on its own `dynamic` export for why this is explicit rather than left to auto-detection. */
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Word list sources",
  // Out of search results and the sitemap while only Admins see the longer road (wordsLongRoad).
  robots: { index: false },
};

/** The unprefixed "/credits" — statically pre-rendered (see src/app/(default)/layout.tsx). */
export default function CreditsPage() {
  return <CreditsPageContent />;
}
