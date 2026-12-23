"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const WIDE = "(min-width: 768px)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(WIDE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * One of a page's two halves (permission phoneVisual): the phone's look, or the page everyone knows from
 * a tablet's width up. Only the half that shows is in the page; `guess` is the server's own guess
 * (looksLikePhone), put right by the window's width before anything can be pressed.
 */
export function ScreenHalf({
  half,
  guess,
  children,
}: {
  half: "phone" | "wide";
  guess: "phone" | "wide";
  children: ReactNode;
}) {
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => guess === "wide",
  );
  if (wide !== (half === "wide")) return null;
  return <div className={half === "phone" ? "md:hidden" : "max-md:hidden"}>{children}</div>;
}
