"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const KEY = "sentencestep:lesson-film";

/**
 * The filming look's switch (permission lessonFilm), kept in this browser. Read after the page is drawn, since
 * the server cannot know it. Escape turns it off: with it on, the settings button is out of sight.
 */
export function useLessonFilm(available: boolean): { on: boolean; onToggle: () => void } | null {
  const [on, setOn] = useState(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem(KEY) === "1") setOn(true);
    } catch {
      // Storage can be blocked: the switch then lasts as long as the page.
    }
  }, []);
  const set = useCallback((next: boolean) => {
    setOn(next);
    try {
      if (next) window.localStorage.setItem(KEY, "1");
      else window.localStorage.removeItem(KEY);
    } catch {
      // as above
    }
  }, []);
  const active = available && on;
  useEffect(() => {
    if (!active) return;
    // On the window: an open settings window hears Escape first and keeps it for itself.
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) set(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, set]);
  return useMemo(() => (available ? { on, onToggle: () => set(!on) } : null), [available, on, set]);
}
