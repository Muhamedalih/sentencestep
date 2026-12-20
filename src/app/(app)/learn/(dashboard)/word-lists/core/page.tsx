import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CorePath } from "@/components/core-1000/core-path";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { CORE_STAGE_COUNT } from "@/lib/core-1000/model";
import { getEffectiveFeatures } from "@/lib/features/queries";

export const metadata: Metadata = { title: "The Core: 1,000 words" };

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
  if (!(await getEffectiveFeatures()).rollouts.core1000) notFound();
  const { stage } = await searchParams;
  const n = Number(stage);
  const [premium, admin] = await Promise.all([hasPremiumAccess(), isAdmin()]);
  return (
    <CorePath
      key={stage ?? "mine"}
      initialStage={Number.isInteger(n) && n >= 1 && n <= CORE_STAGE_COUNT ? n : null}
      canPremium={premium || admin}
    />
  );
}
