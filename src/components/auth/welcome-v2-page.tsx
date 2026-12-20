"use client";

import { useEffect } from "react";

import { useWelcomeV2 } from "@/lib/welcome-v2/browser";

/**
 * Permission welcomeV2 on the sign-in and sign-up pages: while one of them is open for a visitor who
 * has the new start page, <html> carries data-welcome-v2, so the page sits on the same soft charcoal
 * and its buttons press down the same way (globals.css). Renders nothing.
 */
export function WelcomeV2Page() {
  const welcomeV2 = useWelcomeV2();
  useEffect(() => {
    if (!welcomeV2) return;
    const root = document.documentElement;
    root.setAttribute("data-welcome-v2", "");
    return () => root.removeAttribute("data-welcome-v2");
  }, [welcomeV2]);
  return null;
}
