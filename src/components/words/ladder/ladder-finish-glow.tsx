"use client";

import { GlowFinish } from "@/components/glow-finish/glow-finish";
import { glowStrings } from "@/components/glow-finish/strings";
import { useLocale } from "@/components/providers/locale-provider";
import type { FinishRun } from "@/components/words/ladder/ladder-finish";
import { useSpeakWord } from "@/components/words/ladder/ladder-finish-fan";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { useAnnounceLessonFinished } from "@/lib/billing/lesson-finished";
import { topicName, wordsFinished } from "@/lib/billing/words-result";
import { ladderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";

/**
 * Permission glowFinish: the page after a word round as «لحظة التوهّج». The Aa emblem for a round,
 * the four squares when the round finished the whole topic; the round's words are the target words
 * and say themselves in their own voice. The way on, the exam and the way back are the same as on
 * the card-stack page (LadderFinishFan).
 */
export function LadderFinishGlow({
  words,
  runs,
  number,
  done,
  total,
  title,
  supportTitle,
  bankFeed,
  voiceId,
  next,
  onNext,
  onExam,
  backHref = "/learn/word-lists",
  mixed = false,
  examInBox = false,
}: {
  words: LadderWord[];
  runs: Record<string, FinishRun>;
  number: number;
  done: number;
  total: number;
  title: string;
  /** The topic's name in the learner's language. */
  supportTitle?: string;
  bankFeed: boolean;
  voiceId: string | null;
  next: { number: number; firstWord: string } | null;
  onNext: () => void;
  onExam: () => void;
  backHref?: string;
  mixed?: boolean;
  /** Permission examInBox: «اختبر» at the top of the target words box, in the look of «تدرّب». */
  examInBox?: boolean;
}) {
  const { locale } = useLocale();
  const s = ladderStrings(locale);
  const gs = glowStrings(locale);
  const right = words.filter((word) => runs[word.id]?.typedRight);
  const allRight = right.length === words.length;
  const doneAfter = Math.min(total, done + right.length);
  // The subscribe pop-up and the Black Friday one open a moment later; the first says this result.
  useAnnounceLessonFinished(
    true,
    wordsFinished({
      title: topicName({ title, supportTitle }, locale),
      done: doneAfter,
      total,
      mixed,
    }),
  );
  const topicDone = !mixed && total > 0 && doneAfter >= total;
  useEnterToContinue(next !== null, onNext);
  const { speak } = useSpeakWord(voiceId);

  return (
    <GlowFinish
      emblem={topicDone ? "grid4" : "aa"}
      big={topicDone}
      title={
        topicDone
          ? gs.topicDone.replace("{title}", title)
          : allRight
            ? s.passedIn(title)
            : s.roundOver(number)
      }
      sub={
        mixed
          ? bankFeed
            ? s.savedToWords
            : s.savedProgress
          : `${doneAfter} ${s.savedOf(total, title)}`
      }
      tiles={[
        {
          label: gs.correct,
          tone: "mint",
          icon: "task",
          value: right.length,
          suffix: `/${words.length}`,
          best: allRight,
        },
        ...(mixed
          ? []
          : [
              {
                label: gs.words,
                tone: "ice" as const,
                icon: "words" as const,
                value: doneAfter,
                suffix: `/${total}`,
                best: topicDone && !allRight,
              },
            ]),
        { label: gs.rounds, tone: "pink", icon: "count", value: number },
      ]}
      words={words.slice(0, 4).map((word) => ({
        text: word.word,
        meaning: word.term,
        onSay: () => void speak(word),
      }))}
      primary={next ? { label: s.newRound, onClick: onNext } : { label: s.done, href: backHref }}
      side={next ? { icon: "home", label: s.done, href: backHref } : null}
      practice={examInBox ? { label: s.exam, onClick: onExam } : null}
      practiceText={s.exam}
      footer={
        examInBox ? null : (
          <button type="button" onClick={onExam}>
            {s.exam}
          </button>
        )
      }
    />
  );
}
