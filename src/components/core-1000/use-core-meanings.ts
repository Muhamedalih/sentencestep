"use client";

import { useEffect, useMemo, useState } from "react";

import { useLocale } from "@/components/providers/locale-provider";
import { loadCoreMeaningsAction } from "@/lib/core-1000/meanings-action";
import type { SupportLocale } from "@/lib/i18n/locales";

/** Read once in a tab for each language. */
const kept = new Map<SupportLocale, Record<string, string>>();

/**
 * The meaning of a «الأساس» word in the learner's own language. The list in the code holds the Arabic;
 * Spanish and Turkish are read once from the words' translations. `ready` is false while they are on
 * their way; if they cannot be read, the Arabic stands in.
 */
export function useCoreMeanings(): {
  ready: boolean;
  /** Word id -> meaning, or null for the Arabic of the list. */
  meanings: Record<string, string> | null;
  meaningOf: (word: { id: string; ar: string }) => string;
  dir: "rtl" | "ltr";
} {
  const { locale } = useLocale();
  const other = locale && locale !== "ar" ? locale : null;
  const [read, setRead] = useState<{
    locale: SupportLocale;
    meanings: Record<string, string> | null;
  } | null>(null);

  useEffect(() => {
    if (!other || kept.has(other)) return;
    let live = true;
    void loadCoreMeaningsAction(other)
      .catch(() => null)
      .then((meanings) => {
        if (meanings) kept.set(other, meanings);
        if (live) setRead({ locale: other, meanings });
      });
    return () => {
      live = false;
    };
  }, [other]);

  const meanings = other ? (kept.get(other) ?? null) : null;
  const ready = !other || meanings !== null || read?.locale === other;
  return useMemo(
    () => ({
      ready,
      meanings,
      meaningOf: (word) => meanings?.[word.id] ?? word.ar,
      dir: meanings ? "ltr" : "rtl",
    }),
    [ready, meanings],
  );
}
