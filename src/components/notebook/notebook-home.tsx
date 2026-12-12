import { Suspense } from "react";

import type { EffectiveFeatures } from "@/lib/features/config";
import type { SupportLocale } from "@/lib/i18n/locales";
import { loadNotebook } from "@/lib/notebook/load";
import { notebookStrings } from "@/lib/notebook/strings";

import { CARD_LINES, NotebookCard } from "./notebook-card";

async function NotebookHomeCard({
  userId,
  features,
  locale,
  className,
}: {
  userId: string;
  features: EffectiveFeatures;
  locale: SupportLocale | null;
  className?: string;
}) {
  // A few days more than the card shows, so a line covered after a gap still reads right.
  const data = await loadNotebook(userId, features, CARD_LINES + 2);
  if (!data) return null;
  return <NotebookCard data={data} s={notebookStrings(locale)} className={className} />;
}

/**
 * «دفتري» on Home (permission notebook), streamed in its own slot: the rest of Home never waits for
 * its reads, and a failure draws nothing.
 */
export function NotebookHome(props: {
  userId: string;
  features: EffectiveFeatures;
  locale: SupportLocale | null;
  className?: string;
}) {
  return (
    <Suspense fallback={null}>
      <NotebookHomeCard {...props} />
    </Suspense>
  );
}
