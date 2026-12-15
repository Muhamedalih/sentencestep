"use client";

/**
 * The install pop-up comes before the subscription pop-ups (permission installApp). While it is on
 * screen, or about to open, it "holds" the visit; the timed pop-ups (subscribe reminder, Black
 * Friday) wait for the release and open a moment after it closes. Nothing holds for learners
 * without the permission, so their pop-ups open exactly as before.
 */

const RELEASED_EVENT = "ss:install-invite-released";
let holding = false;

export function holdForInstallInvite(): void {
  holding = true;
}

export function releaseInstallInvite(): void {
  if (!holding) return;
  holding = false;
  if (typeof window !== "undefined") window.dispatchEvent(new Event(RELEASED_EVENT));
}

/** Runs `then` now, or once the install pop-up is closed. Returns a cleanup. */
export function afterInstallInvite(then: () => void): () => void {
  if (!holding) {
    then();
    return () => {};
  }
  const onReleased = () => then();
  window.addEventListener(RELEASED_EVENT, onReleased, { once: true });
  return () => window.removeEventListener(RELEASED_EVENT, onReleased);
}
