"use client";

import { useCallback, useEffect, useState } from "react";

const FOLDED_KEY = "home-levels-folded";

/**
 * Permission homeChapters: the row of levels inside the Home boxes is open unless the learner folded it
 * on this phone (kept in the phone's own storage, shared by the series and the words box). It is drawn
 * open first and folded after the first paint if it was folded, so the server's page and the phone's agree.
 */
export function useLevelsRow(on: boolean): { on: boolean; open: boolean; toggle: () => void } {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    if (!on) return;
    try {
      if (window.localStorage.getItem(FOLDED_KEY) === "1") setOpen(false);
    } catch {
      // No storage: the row stays open.
    }
  }, [on]);
  const toggle = useCallback(() => {
    setOpen((was) => {
      try {
        if (was) window.localStorage.setItem(FOLDED_KEY, "1");
        else window.localStorage.removeItem(FOLDED_KEY);
      } catch {
        // The choice then lasts until the page is left.
      }
      return !was;
    });
  }, []);
  return { on, open, toggle };
}
