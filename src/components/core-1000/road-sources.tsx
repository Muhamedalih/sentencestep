"use client";

import Link from "next/link";

import { useLocale } from "@/components/providers/locale-provider";
import { jumpStrings } from "@/lib/road-jump/strings";

import { useWordsRoad } from "./use-words-road";

/** The way to /credits, where the longer road ends: its words come from published lists that ask to be named. */
export function RoadSources({ className }: { className?: string }) {
  const { locale } = useLocale();
  const { long } = useWordsRoad();
  if (!long) return null;
  return (
    <Link href={locale ? `/${locale}/credits` : "/credits"} prefetch={false} className={className}>
      {jumpStrings(locale).sources}
    </Link>
  );
}
