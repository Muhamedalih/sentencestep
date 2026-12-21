"use client";

import { useEffect, useState } from "react";

import { CONTENT_FLOOR, shownContent, type LevelContent } from "@/lib/level-test/content";

/** How much the site holds: the floors at once, the counted numbers when they arrive. */
export function useLevelContent(): LevelContent {
  const [content, setContent] = useState<LevelContent>(CONTENT_FLOOR);
  useEffect(() => {
    let live = true;
    fetch("/api/level-content", { signal: AbortSignal.timeout(4000) })
      .then((response) => (response.ok ? (response.json() as Promise<LevelContent>) : null))
      .then((counted) => live && counted && setContent(shownContent(counted)))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);
  return content;
}
