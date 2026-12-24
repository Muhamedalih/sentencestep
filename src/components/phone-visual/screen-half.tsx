"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

const WIDE = "(min-width: 768px)";
const isWide = () => window.matchMedia(WIDE).matches;
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(WIDE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * One of a page's two halves (permission phoneVisual): the phone's look, or the page everyone knows from
 * a tablet's width up. Only the half that shows is in the page; `guess` is the server's own guess
 * (looksLikePhone), put right by the window's width before anything can be pressed. A half that has been
 * shown stays, hidden, when the phone is turned or the window resized, so nothing open in it is lost.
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
  const shows =
    useSyncExternalStore(subscribe, isWide, () => guess === "wide") === (half === "wide");
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    // Asked of the window itself: a wrong guess of the server's is not a half that was shown.
    if (isWide() === (half === "wide")) setSeen(true);
  }, [half, shows]);
  if (!shows && !seen) return null;
  return <div className={half === "phone" ? "md:hidden" : "max-md:hidden"}>{children}</div>;
}
