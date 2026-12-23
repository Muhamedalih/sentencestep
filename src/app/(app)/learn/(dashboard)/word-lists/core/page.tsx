import { notFound } from "next/navigation";

import { CorePath } from "@/components/core-1000/core-path";
import { getWordsAccess } from "@/lib/core-1000/free-start";
import { roadFor } from "@/lib/core-1000/model";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getOwnStartingLevel } from "@/lib/level-test/own-level";

export async function generateMetadata() {
  const { rollouts } = await getEffectiveFeatures();
  return pageMetadata(rollouts.wordsLongRoad ? "Words road" : "The Core: 1,000 words");
}

/** Who may open a Premium stage can change at any time (a payment), so the page is never cached. */
export const dynamic = "force-dynamic";

/**
 * «الأساس: أهم 1000 كلمة» (permission core1000): a stage's road (`?stage=N`, else the learner's own), the
 * list of every stage, a set's sheet, a stage's finish and the placement check. Everything is drawn
 * from the list in the code and the learner's own finished words: this page reads nothing else.
 */
export default async function CorePathPage({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string }>;
}) {
  const { rollouts } = await getEffectiveFeatures();
  if (!rollouts.core1000) notFound();
  const { stage } = await searchParams;
  const n = Number(stage);
  const [access, startingLevel] = await Promise.all([
    getWordsAccess(),
    rollouts.levelTest || rollouts.wordsJumps ? getOwnStartingLevel() : null,
  ]);
  return (
    <CorePath
      key={stage ?? "mine"}
      initialStage={Number.isInteger(n) && n >= 1 && n <= roadFor(rollouts).last ? n : null}
      canPremium={access.premium}
      freeView={access.adminView}
      startingLevel={startingLevel}
    />
  );
}
