import { LockedOffer } from "@/components/billing/locked-offer";
import { WordGroupLocked } from "@/components/learning/word-group-locked";
import { getFromMonthlyPrice } from "@/lib/billing/from-price";
import { getGateLean } from "@/lib/billing/gate-lean-queries";
import { getGatePay } from "@/lib/billing/gate-pay";
import { getGateProgress } from "@/lib/billing/gate-progress";
import { getLockOffer } from "@/lib/billing/lock-offer";
import { withStagePlace } from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import type { SupportLocale } from "@/lib/i18n/locales";
import { getGateFigures } from "@/lib/stats/gate-figures";
import type { WordGroup } from "@/types/word-lists";

/**
 * What a visitor sees on a word list that is part of Premium, for each of the three pages that
 * can open one (practice, Learn and the word wall): the subscribe pop-up's own offer (LockedOffer,
 * permission subscribePopupV2), else the older lock card (WordGroupLocked). The view is counted by
 * getLockOffer. `returnPath` is the page it stands on, so paying leads back to it.
 */
export async function WordGroupLockScreen({
  group,
  locale,
  returnPath,
}: {
  returnPath: string;
  group: Pick<WordGroup, "id" | "title" | "supportTitle" | "description" | "supportDescription">;
  locale: SupportLocale | null;
}) {
  const offer = await getLockOffer(returnPath, { kind: "word_group", groupId: group.id });
  if (offer) {
    return (
      <LockedOffer
        data={offer}
        kind="word_group"
        title={group.title}
        backHref="/learn/word-lists"
      />
    );
  }
  const [fromPrice, figures, pay, progress, lean, road] = await Promise.all([
    getFromMonthlyPrice(),
    getGateFigures(locale),
    getGatePay(),
    getGateProgress(),
    getGateLean(locale),
    getWordsRoad(),
  ]);
  return (
    <WordGroupLocked
      returnPath={returnPath}
      title={group.title}
      supportTitle={group.supportTitle}
      description={withStagePlace(group.id, group.description, road)}
      supportDescription={withStagePlace(group.id, group.supportDescription, road)}
      fromPrice={fromPrice}
      pay={pay}
      progress={progress}
      figures={figures}
      lean={lean}
    />
  );
}
