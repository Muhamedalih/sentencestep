/**
 * How a sheet gives its place to the upgrade pop-up. A sheet from the bottom of the phone (a word set's,
 * a part's list) sits above the pop-up, so a press on its Premium button used to open the pop-up behind
 * it. Now the pop-up says here where it is, and the sheet follows (useUpgradeSwap): its button waits while
 * the pop-up's figures are read, then the sheet shrinks away in the same moment the pop-up grows.
 */
export type UpgradePhase = "idle" | "loading" | "open";

let phase: UpgradePhase = "idle";
let cancel: (() => void) | null = null;
let sheets = 0;
const listeners = new Set<() => void>();

function move(next: UpgradePhase) {
  if (phase === next) return;
  phase = next;
  for (const listener of [...listeners]) listener();
}

export const upgradePhase = (): UpgradePhase => phase;

export function subscribeUpgrade(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The pop-up was asked for by a press; `onCancel` closes it if the sheet is closed before it is drawn. */
export function upgradeLoading(onCancel: () => void) {
  cancel = onCancel;
  move("loading");
}

/** The pop-up is drawn: a sheet still on screen leaves now. */
export function upgradeOpened() {
  cancel = null;
  move("open");
}

export function upgradeClosed() {
  cancel = null;
  move("idle");
}

/** A sheet that gives its place is on screen, until the returned function is called. */
export function enterSwapSheet(): () => void {
  sheets += 1;
  let here = true;
  return () => {
    if (!here) return;
    here = false;
    sheets -= 1;
    // Closed by the learner while the pop-up was still being read: they changed their mind.
    if (phase === "loading") cancel?.();
  };
}

export const swapSheetOpen = (): boolean => sheets > 0;
