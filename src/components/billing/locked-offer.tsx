"use client";

import { useCallback, useId } from "react";

import { SUBSCRIBE_FRAME, UpgradeContent } from "@/components/billing/upgrade-modal";
import { useLocale } from "@/components/providers/locale-provider";
import type { GateKind } from "@/lib/billing/gate-source";
import type { UpgradeModalData } from "@/lib/billing/upgrade-modal-data";
import { upgradeModalStrings } from "@/lib/billing/upgrade-modal-strings";
import { cn } from "@/lib/utils";

/**
 * A lock page with the redesigned subscribe pop-up's own offer on it (permission subscribePopupV2): what
 * a visitor sees who reaches a Premium lesson, story, text or word list by its address, a «next» button
 * or a refresh, instead of by pressing its card (which opens the same offer as a pop-up). The plans, the
 * ways to pay and the checkout are the pop-up's, and paying leads back to this page.
 */
export function LockedOffer({
  data,
  kind,
  title,
  backHref,
}: {
  /** See getLockOffer. */
  data: UpgradeModalData;
  kind: GateKind;
  title: string;
  /** The list this one is in. */
  backHref: string;
}) {
  const { t, locale, displayLocale } = useLocale();
  const words = {
    lesson: { label: t.premium.premiumLessonBadge, back: t.premium.backToLessons },
    word_group: { label: t.wordLists.lockedBadge, back: t.wordLists.backToWordLists },
    passage: { label: t.passages.lockedBadge, back: t.passages.backToAll },
  }[kind];
  const titleId = useId();
  const nothing = useCallback(() => undefined, []);
  return (
    <section
      aria-labelledby={titleId}
      className={cn("animate-in fade-in relative mx-auto w-full duration-200", SUBSCRIBE_FRAME)}
    >
      <h1 className="sr-only">{title}</h1>
      <UpgradeContent
        data={data}
        request={{
          search: "",
          next: data.next,
          title,
          fallbackHref: null,
          lockPage: {
            kind,
            label: `${words.label}:`,
            back: { label: words.back, href: backHref },
          },
        }}
        s={upgradeModalStrings(locale ?? displayLocale)}
        titleId={titleId}
        rowDir={locale === "ar" ? "rtl" : "ltr"}
        onClose={nothing}
      />
    </section>
  );
}
