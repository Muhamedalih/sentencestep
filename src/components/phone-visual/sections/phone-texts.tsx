"use client";

import { useState } from "react";

import { useLocale } from "@/components/providers/locale-provider";
import { passageStatus, recommendedPassageId } from "@/lib/passages/progress";
import { PASSAGE_TIERS, tierOfPassageLevel, type PassageTier } from "@/lib/passages/tiers";
import type { PassageProgress, PassageSummary } from "@/lib/passages/types";
import { cefrTierCode } from "@/lib/levels";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import { LevelTiles } from "../levels";
import { SectionName, SectionTabs } from "../section-tabs";
import { NextHero, PvCard, pv } from "../ui";

/** The calm grounds of a text that has no picture: its ground and the colour of the words on it. */
const GROUNDS = [
  ["#25344f", "#dfe9f8"],
  ["#3d2839", "#f5dfeb"],
  ["#23403f", "#dcf0ed"],
  ["#37335a", "#e6e2f8"],
  ["#46302b", "#f7e3db"],
] as const;
const groundOf = (passage: PassageSummary) =>
  GROUNDS[Math.abs(passage.order - 1) % GROUNDS.length] ?? GROUNDS[0];

function Picture({ passage, locked }: { passage: PassageSummary; locked: boolean }) {
  if (!passage.posterUrl) {
    const [ground, ink] = groundOf(passage);
    return (
      <span className={pv.quote} style={{ background: ground, color: ink }}>
        <span>{passage.summary}</span>
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- already the poster's own size (see PosterPicture)
    <img
      src={passage.posterUrl}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      // As everywhere: what a locked text's picture shows stays unreadable.
      className={locked ? "scale-125 blur-xl" : undefined}
    />
  );
}

/** The listening texts on a phone (permission phoneVisual): the text to hear next, then the level's others. */
export function PhoneTexts({
  split,
  passages,
  progress,
  lockedIds,
  initialTier,
}: {
  /** The section has its series half, so it has two tabs. */
  split: boolean;
  passages: PassageSummary[];
  progress: PassageProgress[];
  lockedIds: string[];
  initialTier: PassageTier;
}) {
  const { locale } = useLocale();
  const all = phoneVisualStrings(locale);
  const s = all.texts;
  const [picked, setPicked] = useState<PassageTier>(initialTier);
  const byId = new Map(progress.map((entry) => [entry.passageId, entry]));
  const statusOf = (passage: PassageSummary) =>
    passageStatus(byId.get(passage.id), passage.sectionCount);
  const isLocked = (passage: PassageSummary) => lockedIds.includes(passage.id);
  const of = (tier: PassageTier) =>
    passages.filter((passage) => tierOfPassageLevel(passage.level) === tier);
  const tiers = PASSAGE_TIERS.filter((tier) => of(tier).length > 0);
  const active = tiers.includes(picked) ? picked : (tiers[0] ?? picked);
  const shown = of(active);

  const nextId =
    recommendedPassageId(
      shown.filter((passage) => !isLocked(passage)),
      byId,
    ) ?? recommendedPassageId(shown, byId);
  const next = shown.find((passage) => passage.id === nextId) ?? shown[0];
  const state = next ? statusOf(next) : "new";
  const locked = next ? isLocked(next) && state !== "done" : false;

  return (
    <>
      {split ? <SectionTabs active="texts" /> : <SectionName>{all.tabs.texts}</SectionName>}
      <div className={pv.page}>
        <LevelTiles
          items={tiers.map((tier) => {
            const list = of(tier);
            return {
              key: tier,
              name: all.levels[(PASSAGE_TIERS.indexOf(tier) + 1) as 1 | 2 | 3],
              code: cefrTierCode(tier),
              done: list.filter((passage) => statusOf(passage) === "done").length,
              total: list.length,
            };
          })}
          current={active}
          label={all.levels.label}
          onPick={(key) => setPicked(key as PassageTier)}
        />
        {next && (
          <NextHero
            key={next.id}
            label={all.upNext}
            kind={next.posterUrl ? "side" : "text"}
            background={next.posterUrl ? "#2b2f45" : groundOf(next)[0]}
            picture={next.posterUrl ? <Picture passage={next} locked={locked} /> : undefined}
            quote={next.posterUrl ? null : next.summary}
            eye={
              state === "done"
                ? all.levelDone
                : state === "in-progress"
                  ? s.started
                  : [locked ? all.locked : all.upNext, all.minutes(next.estimatedMinutes)].join(
                      " · ",
                    )
            }
            title={next.title}
            sub={locale !== null && next.titleAr ? next.titleAr : undefined}
            button={
              state === "done"
                ? s.again
                : locked
                  ? all.openAll
                  : state === "in-progress"
                    ? s.goOn
                    : s.listen
            }
            href={`/learn/passages/${next.id}`}
            upgradeTitle={locked ? next.title : undefined}
          />
        )}
        <div className={pv.grid}>
          {shown
            .filter((passage) => passage !== next)
            .map((passage) => {
              const shut = isLocked(passage) && statusOf(passage) !== "done";
              return (
                <PvCard
                  key={passage.id}
                  href={`/learn/passages/${passage.id}`}
                  warm
                  ratio="1/1.12"
                  picture={<Picture passage={passage} locked={shut} />}
                  title={passage.title}
                  sub={locale !== null && passage.titleAr ? passage.titleAr : undefined}
                  aside={all.minutes(passage.estimatedMinutes)}
                  done={statusOf(passage) === "done"}
                  locked={shut}
                  doneLabel={all.done}
                  lockedLabel={all.locked}
                  upgradeTitle={shut ? passage.title : undefined}
                />
              );
            })}
        </div>
      </div>
    </>
  );
}
