"use server";

import { after } from "next/server";

import { track } from "@/lib/analytics/track";
import { safeLessonPath } from "@/lib/billing/after-payment";
import { GATE_KINDS, GATE_PLACES, GATE_VARIANTS } from "@/lib/billing/gate-source";
import type { GateKind, GateSource } from "@/lib/billing/gate-source";
import { getGateProgress } from "@/lib/billing/gate-progress";
import { parsePopupMoment } from "@/lib/billing/popup-schedule";
import { readUpgradeModal } from "@/lib/billing/upgrade-modal-data";
import type { UpgradeModalData, UpgradeModalVariant } from "@/lib/billing/upgrade-modal-data";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { parseStripSource } from "@/lib/premium-strip/source";
import type { GateProgress } from "@/lib/progress/honest-numbers";
import { getCurrentUser } from "@/lib/supabase/auth";

function paramsOf(search: string): URLSearchParams {
  try {
    return new URLSearchParams(search.slice(0, 300));
  } catch {
    return new URLSearchParams();
  }
}

/** The lock words of a plans-page address, each only when it is a known one (see gate-source.ts). */
function partialSource(params: URLSearchParams): Partial<GateSource> {
  const from = params.get("from");
  const at = params.get("at");
  const v = params.get("v");
  return {
    ...(GATE_KINDS.find((kind) => kind === from) ? { from: from as GateSource["from"] } : {}),
    ...(GATE_PLACES.find((place) => place === at) ? { at: at as GateSource["at"] } : {}),
    ...(GATE_VARIANTS.find((variant) => variant === v) ? { v: v as GateSource["v"] } : {}),
  };
}

/**
 * What the upgrade pop-up draws, asked when it opens (see readUpgradeModal for the figures and for when
 * the answer is null). The view is counted after the answer has gone, so it never makes the pop-up wait.
 */
export async function loadUpgradeModal(
  search: string,
  nextCandidate: string | null,
  /**
   * "blackFriday": the Black Friday pop-up, shown while the sale reaches this visitor (permission blackFriday).
   * "subscribeReminder": the subscribe reminder (permission subscribeReminder), at normal prices.
   */
  variant: UpgradeModalVariant = "upgrade",
  /** Permission subscribePopupV2: what the pop-up opens after, and whether a word round's result is already in it. */
  popup: { opened: string; ownResult: boolean } | null = null,
  /** Read before anything is shown (the subscribe page after a word round): counted by recordSubscribePageView instead. */
  ahead = false,
): Promise<UpgradeModalData | null> {
  const params = paramsOf(search);
  const read = await readUpgradeModal({
    next: safeLessonPath(nextCandidate ?? params.get("next")),
    variant,
    ownResult: popup?.ownResult ?? false,
  });
  if (!read) return null;
  if (ahead) return read.data;

  const opened = parsePopupMoment(popup?.opened);
  // Counted like a view of the plans page, with `surface` telling the pop-up apart from the page;
  // written after the answer has been sent, so it never makes the pop-up wait.
  const properties = {
    surface:
      variant === "blackFriday"
        ? ("black_friday" as const)
        : variant === "subscribeReminder"
          ? ("subscribe_reminder" as const)
          : ("modal" as const),
    ...partialSource(params),
    ...parseStripSource(params.get("src") ?? undefined),
    ...(read.data.popupV2 ? { look: "v2" as const } : {}),
    ...(read.data.popupV2 && opened ? { opened } : {}),
  };
  after(() => track({ name: "UPGRADE_VIEWED", category: "PREMIUM", properties }, read.userId));

  return read.data;
}

/** The subscribe page after a word round is on screen: counted as the pop-up that opened there before it. */
export async function recordSubscribePageView(): Promise<void> {
  const user = await getCurrentUser();
  await track(
    {
      name: "UPGRADE_VIEWED",
      category: "PREMIUM",
      properties: {
        surface: "subscribe_reminder",
        ...parseStripSource("subscribe_reminder"),
        look: "v2",
        opened: "words",
      },
    },
    user?.id ?? null,
  );
}

/**
 * The button of a lock page that shows the offer itself (see LockedOffer) was pressed. Counted like the
 * button of the older lock card, which opened the plans: UPGRADE_VIEWED with the same lock words.
 */
export async function recordLockPagePress(kind: string): Promise<void> {
  const from = GATE_KINDS.find((known): known is GateKind => known === kind);
  if (!from) return;
  const user = await getCurrentUser();
  await track(
    {
      name: "UPGRADE_VIEWED",
      category: "PREMIUM",
      properties: { surface: "modal", from, at: "gate", v: "popup", look: "v2" },
    },
    user?.id ?? null,
  );
}

/**
 * What the pop-up says about the signed-in learner («you wrote 127 sentences in 6 days»): the same
 * honest figures the lock cards quote (getGateProgress), asked apart from the pop-up's own figures
 * so the pop-up never waits for them; it shows the line only if it arrives. Null for a visitor, a
 * learner who has barely started, a closed permission, or any failure.
 */
export async function loadUpgradeProgress(): Promise<GateProgress | null> {
  try {
    if (!(await getEffectiveFeatures()).rollouts.upgradeModal) return null;
    return await getGateProgress();
  } catch {
    return null;
  }
}
