"use client";

import { useEffect, useRef } from "react";

/**
 * The laptop's keys on these screens: digits, Enter, Space and the rest, read by place so an Arabic
 * layout works too. A key with Ctrl, Alt or the system key is the browser's. `onKey` answers true when it
 * used the key; Enter and Space on a focused button stay the button's.
 */
export function useKeys(
  onKey: (key: { digit: number; code: string; letter: string; repeat: boolean }) => boolean,
  open = true,
) {
  const latest = useRef(onKey);
  latest.current = onKey;
  useEffect(() => {
    if (!open) return;
    const listen = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const focused = document.activeElement?.tagName;
      if (
        (event.code === "Enter" || event.code === "NumpadEnter" || event.code === "Space") &&
        (focused === "BUTTON" || focused === "A")
      )
        return;
      const digit = Number(
        /^(?:Digit|Numpad)([0-9])$/.exec(event.code)?.[1] ??
          (/^[0-9]$/.test(event.key) ? event.key : 0),
      );
      const letter = (
        /^Key([A-Z])$/.exec(event.code)?.[1] ?? (/^[a-z]$/i.test(event.key) ? event.key : "")
      ).toLowerCase();
      if (latest.current({ digit, code: event.code, letter, repeat: event.repeat }))
        event.preventDefault();
    };
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, [open]);
}
