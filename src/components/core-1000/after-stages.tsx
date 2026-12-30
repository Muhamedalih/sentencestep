"use client";

import { useState } from "react";

import { pathItems } from "@/components/home-maps/path-items";
import { PathSheet, WindingTopic, type PathTarget } from "@/components/home-maps/words-path";
import { useLocale } from "@/components/providers/locale-provider";
import { JumpRoad, LevelLine } from "@/components/road-jump/levels";
import levels from "@/components/road-jump/levels.module.css";
import { TopicPicture } from "@/components/words/map/map-parts";
import { stagePartTones } from "@/components/words/word-cover-scenes-stages";
import { jumpStrings } from "@/lib/road-jump/strings";
import { openPart, splitParts } from "@/lib/word-ladder/parts";
import type { WordGroupSummary } from "@/types/word-lists";

import { RoadSources } from "./road-sources";
import road from "./words-road.module.css";
import { useWordsRoad } from "./use-words-road";

/** Topics drawn as a road; the others are a picture each. */
const DRAWN = 6;

/** The topic to go on with after the stages: the first one with a word still to learn. */
export function nextTopic(
  topics: readonly WordGroupSummary[],
  completed: ReadonlySet<string>,
): WordGroupSummary | null {
  return topics.find((group) => openPart(group.wordIds, completed) !== null) ?? null;
}

/**
 * The end of the last level's list (permission wordsJumps): the road does not stop after its last stage, it goes on
 * with the topics, for the words the stages do not have. The next topics are drawn whole, the rest small.
 */
export function AfterStages({
  topics,
  words,
  completed,
  isPremiumUser,
  reached,
  onJump,
  onTopic,
}: {
  topics: readonly WordGroupSummary[];
  /** Words of their own the topics have together. */
  words: number;
  completed: ReadonlySet<string>;
  isPremiumUser: boolean;
  /** Every stage is behind the learner: their place is here. */
  reached: boolean;
  /** On the last stage: the jump over it. */
  onJump?: () => void;
  onTopic: (group: WordGroupSummary) => void;
}) {
  const { locale } = useLocale();
  const j = jumpStrings(locale);
  const ar = locale === "ar";
  const [target, setTarget] = useState<PathTarget | null>(null);
  const { last, order } = useWordsRoad();
  const next = nextTopic(topics, completed);
  const open = topics.filter((group) => openPart(group.wordIds, completed) !== null);
  const drawn = open.slice(0, DRAWN);
  const rest = topics.filter((group) => !drawn.includes(group));
  const now =
    reached && next ? { groupId: next.id, part: openPart(next.wordIds, completed)! } : null;

  return (
    <div data-wr-part="after">
      <LevelLine title={j.afterTitle} note={null} />
      <p className={levels.after} dir={ar ? "rtl" : "ltr"}>
        {j.after(words, topics.length)}
      </p>
      {onJump && (
        <JumpRoad tone={stagePartTones(last, 1, order).main} label={j.jumpHere} onJump={onJump} />
      )}
      {drawn.map((group) => (
        <WindingTopic
          key={group.id}
          group={group}
          completed={completed}
          locked={!group.isFree && !isPremiumUser}
          currentPart={now?.groupId === group.id ? now.part : null}
          items={pathItems(splitParts(group.wordIds).length, undefined)}
          stopState={() => "off"}
          first={now?.groupId === group.id && now.part === 1 ? 78 : undefined}
          onPick={setTarget}
        />
      ))}
      {rest.length > 0 && (
        <div className={road.rest}>
          {rest.map((group) => (
            <button
              key={group.id}
              type="button"
              aria-label={ar ? group.titleAr || group.title : group.title}
              onClick={() => onTopic(group)}
            >
              <TopicPicture
                topic={{ title: group.title, level: group.level, coverUrl: group.coverUrl ?? null }}
              />
            </button>
          ))}
          <b dir={ar ? "rtl" : "ltr"}>{j.others(rest.length)}</b>
        </div>
      )}
      <p className={levels.sources}>
        <RoadSources />
      </p>
      {target && <PathSheet target={target} mine={now} onClose={() => setTarget(null)} />}
    </div>
  );
}
