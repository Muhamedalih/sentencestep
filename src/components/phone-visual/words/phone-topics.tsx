"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { PlayIcon } from "@/components/core-1000/desk/icons";
import { LettersArt } from "@/components/german/german-letters-tile";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { TopicPicture } from "@/components/words/map/map-parts";
import { useWordProgress } from "@/hooks/use-word-progress";
import { GERMAN_LETTERS_PATH, germanLettersStrings } from "@/lib/german-letters";
import { useGermanLettersDone } from "@/lib/german-letters-state";
import { cefrLevelCode } from "@/lib/levels";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { spineColor } from "@/lib/words-banner/colors";
import { summarizeBanner } from "@/lib/words-banner/summary";
import type { WordGroupSummary } from "@/types/word-lists";

import { PvIcon } from "../icons";
import { LevelTiles, type LevelTile } from "../levels";
import { PvLink } from "../pv-link";
import { PvCard, pv } from "../ui";
import styles from "./topics.module.css";

const LEVELS = [1, 2, 3] as const;

function LettersCard() {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale);
  const g = germanLettersStrings(locale);
  return (
    <PvCard
      href={GERMAN_LETTERS_PATH}
      picture={<LettersArt />}
      title={g.tileTitle}
      sub={g.cardTitle}
      done={useGermanLettersDone()}
      doneLabel={s.done}
      lockedLabel={s.locked}
    />
  );
}

/**
 * The topics of the phone's words section (permission phoneVisual): the topic to go on with on its shelf of
 * begun ones, the levels with how much of each is finished, and one kind of card. The series words are the
 * last tile; the learner's saved words are one row at the end.
 */
export function PhoneTopics({
  groups,
  isPremiumUser,
  initialLevel,
  series,
  saved,
  letters = false,
}: {
  /** Published topics, and for an admin the drafts after them. */
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  initialLevel: 1 | 2 | 3;
  /** Finished and all series episodes with words; null: the learner has no series words. */
  series: { done: number; total: number } | null;
  /** The learner's own words page is open to them. */
  saved: boolean;
  /** German: the letters lesson is the first card of the first level (permission germanZero). */
  letters?: boolean;
}) {
  const { locale } = useLocale();
  const ar = locale === "ar";
  const s = phoneVisualStrings(locale);
  const router = useRouter();
  const { rollouts } = useFeatures();
  const { isLoaded, completedWordIds, completedCountIn } = useWordProgress();
  const [level, setLevel] = useState<number>(initialLevel);

  const live = useMemo(() => groups.filter((group) => !group.draft), [groups]);
  const summary = useMemo(
    () => (isLoaded ? summarizeBanner(live, completedWordIds, isPremiumUser) : null),
    [isLoaded, live, completedWordIds, isPremiumUser],
  );
  const nameOf = (group: WordGroupSummary) => (ar ? group.titleAr || group.title : group.title);
  const hrefOf = (id: string) =>
    rollouts.wordLadder ? `/learn/word-lists/${id}` : `/learn/word-lists/${id}/words`;
  const doneOf = (group: WordGroupSummary) => (isLoaded ? completedCountIn(group.wordIds) : 0);
  const finished = (group: WordGroupSummary) =>
    group.wordCount > 0 && doneOf(group) >= group.wordCount;

  const tiles: LevelTile[] = LEVELS.map((n) => {
    const own = live.filter((group) => group.level === n);
    return {
      key: `${n}`,
      name: s.levels[n],
      code: cefrLevelCode(n),
      done: own.filter(finished).length,
      total: own.length,
    };
  });
  if (series) tiles.push({ key: "series", name: s.levels.series, code: "", ...series });

  const resume = summary?.resumeId ? live.find((one) => one.id === summary.resumeId) : null;
  const shown = groups.filter((group) => group.level === level).sort((a, b) => a.order - b.order);

  return (
    <div className={pv.page}>
      {resume && summary && summary.going > 0 && (
        <section className={styles.shelf} aria-label={s.topics.started(summary.going)}>
          <b>
            <bdi>{s.topics.started(summary.going)}</bdi>
          </b>
          <p>
            <bdi>{s.topics.at(nameOf(resume), doneOf(resume), resume.wordCount)}</bdi>
          </p>
          <PvLink href={hrefOf(resume.id)} className={pv.btn} data-small="">
            <PlayIcon />
            <span dir="auto">{s.topics.goOn(nameOf(resume))}</span>
          </PvLink>
          <span className={styles.books} aria-hidden="true">
            {summary.shelf.slice(0, 5).map((topic, index) => (
              <i
                key={topic.id}
                style={{
                  height: Math.round(122 + 28 * topic.ratio + ((index * 37) % 5) * 2),
                  background: `color-mix(in srgb, ${spineColor(topic.title, topic.level)} 84%, #000)`,
                }}
              >
                <span>{topic.title}</span>
              </i>
            ))}
          </span>
        </section>
      )}
      <LevelTiles
        items={tiles}
        current={`${level}`}
        label={s.levels.label}
        onPick={(key) =>
          key === "series" ? router.push("/learn/word-lists?tab=series") : setLevel(Number(key))
        }
      />
      <div className={pv.grid}>
        {letters && level === 1 && <LettersCard />}
        {shown.map((group) => {
          const locked = !group.isFree && !isPremiumUser;
          const done = locked ? 0 : doneOf(group);
          const begun = done > 0 && done < group.wordCount;
          return (
            <PvCard
              key={group.id}
              href={hrefOf(group.id)}
              warm
              upgradeTitle={locked ? group.title : undefined}
              picture={
                <TopicPicture
                  topic={{
                    title: group.title,
                    level: group.level,
                    coverUrl: group.coverUrl ?? null,
                  }}
                />
              }
              title={group.title}
              sub={group.draft ? "Draft" : ar ? group.titleAr : s.road.later(group.wordCount)}
              aside={begun ? `${done}/${group.wordCount}` : undefined}
              done={!locked && finished(group)}
              locked={locked}
              doneLabel={s.done}
              lockedLabel={s.locked}
              below={
                begun ? (
                  <span className={pv.bars} aria-hidden="true">
                    <i data-s="done" style={{ flex: done }} />
                    <i style={{ flex: group.wordCount - done }} />
                  </span>
                ) : undefined
              }
            />
          );
        })}
      </div>
      {saved && (
        <PvLink href="/learn/words" className={styles.row}>
          <PvIcon name="star" size={20} />
          <bdi>{s.topics.mine}</bdi>
          <PvIcon name="right" size={18} width={2.2} />
        </PvLink>
      )}
    </div>
  );
}
