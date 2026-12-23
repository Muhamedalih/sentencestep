"use server";

import { readCoreMeanings } from "@/lib/core-1000/meanings";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { SUPPORT_LOCALES, type SupportLocale } from "@/lib/i18n/locales";

/** The «الأساس» words' meanings in a language other than Arabic, or null when they cannot be read. */
export async function loadCoreMeaningsAction(
  locale: SupportLocale,
): Promise<Record<string, string> | null> {
  if (locale === "ar" || !SUPPORT_LOCALES.includes(locale)) return null;
  try {
    return await readCoreMeanings(locale, (await getWordsRoad()).last);
  } catch (error) {
    console.error("[core1000] reading the meanings failed", error);
    return null;
  }
}
