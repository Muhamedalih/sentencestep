"use client";

import Link from "next/link";

import { useLocale } from "@/components/providers/locale-provider";
import { guessStrings } from "@/lib/passages/series-guess-strings";

/**
 * «Continue to episode N now» on Home's day episode, once it is finished, for a subscriber (see
 * TodayEpisode.goOnNow): the next episode at once instead of tomorrow. The passage page lets
 * `?open=now` through only for a subscriber and only for that very next episode.
 */
export function GoOnNowLink({
  passageId,
  number,
  className,
}: {
  passageId: string;
  number: number;
  className?: string;
}) {
  const { locale } = useLocale();
  return (
    <Link href={`/learn/passages/${passageId}?open=now`} prefetch={false} className={className}>
      {guessStrings(locale).goOnNow.replace("{n}", String(number))}
    </Link>
  );
}
