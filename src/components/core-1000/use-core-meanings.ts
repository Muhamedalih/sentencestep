"use client";

import { useEffect, useMemo, useState } from "react";

import { useLocale } from "@/components/providers/locale-provider";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { loadCoreMeaningsAction } from "@/lib/core-1000/meanings-action";
import type { SupportLocale } from "@/lib/i18n/locales";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

/** Read once in a tab for each language. */
const kept = new Map<SupportLocale, Readonly<Record<string, string>>>();

/**
 * The meaning of a «الأساس» word in the learner's own language. The list in the code holds the Arabic;
 * Spanish and Turkish are read once from the words' translations. `ready` is false while they are on
 * their way; if they cannot be read, the Arabic stands in. The Arabic past stage 10 is read once too, by the
 * learners whose road goes that far.
 */
export function useCoreMeanings(): {
  ready: boolean;
  /** Word id -> meaning; one it does not have, or null: the Arabic of the list. */
  meanings: Readonly<Record<string, string>> | null;
  meaningOf: (word: { id: string; ar: string }) => string;
  dir: "rtl" | "ltr";
} {
  const { locale } = useLocale();
  const { long, german } = useWordsRoad();
  const quiet = useQuietCalls();
  const own = !locale || locale === "ar";
  // The German road brings each word with its meaning in the learner's language.
  const other: SupportLocale | null = german ? null : !own ? locale : long ? "ar" : null;
  const [read, setRead] = useState<{
    locale: SupportLocale;
    meanings: Readonly<Record<string, string>> | null;
  } | null>(null);

  useEffect(() => {
    if (!other || kept.has(other)) return;
    let live = true;
    void (
      other === "ar"
        ? import("@/lib/core-1000/next-meanings").then((next) => next.NEXT_MEANINGS)
        : quiet
          ? quietCall("meanings", other)
          : loadCoreMeaningsAction(other)
    )
      .catch(() => null)
      .then((meanings) => {
        if (meanings) kept.set(other, meanings);
        if (live) setRead({ locale: other, meanings });
      });
    return () => {
      live = false;
    };
  }, [other, quiet]);

  const meanings = other ? (kept.get(other) ?? null) : null;
  const ready = !other || meanings !== null || read?.locale === other;
  return useMemo(
    () => ({
      ready,
      meanings,
      meaningOf: (word) => meanings?.[word.id] ?? word.ar,
      dir: (meanings || german) && !own ? "ltr" : "rtl",
    }),
    [ready, meanings, own, german],
  );
}
