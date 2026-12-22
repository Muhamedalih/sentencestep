"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { WordsBanner } from "@/components/words/words-banner";
import { deskStrings } from "@/lib/core-1000/desk-strings";
import type { WordGroupSummary } from "@/types/word-lists";

/** The words banner over the laptop's topics (permission wordsDesk): the topics under way and the one to go on with. */
export function DeskTopicsBanner(props: {
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  className?: string;
}) {
  const { locale } = useLocale();
  const s = deskStrings(locale);
  return (
    <WordsBanner
      {...props}
      reviewCount={0}
      reviewHref="/learn/word-lists/recall"
      topics={{
        label: s.topicsGoing,
        count: (going) => (going > 0 ? s.topicsCount(going) : s.topicsNone),
        note: s.topicsNote,
        goOn: s.topicsGoOn,
      }}
    />
  );
}
