"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";

import { useCoreProgress } from "@/components/core-1000/use-core-progress";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { deskStrings } from "@/lib/core-1000/desk-strings";
import { currentStage, knownCoreWords } from "@/lib/core-1000/model";
import { learnedOnRoad } from "@/lib/core-1000/one-road";
import { EXTRA_HREF, MINE_HREF } from "@/lib/words-final/places";
import { finalStrings } from "@/lib/words-final/strings";
import type { WordGroupSummary } from "@/types/word-lists";

import { DeskHeadFrame, type DeskTab } from "./desk-head-frame";
import styles from "./desk.module.css";

/**
 * The head of the laptop's words page with what the learner has: their stage beside «الطريق», the topics
 * under way beside «المواضيع», and one number of learned words for the whole page.
 */
export function DeskHead({
  active,
  series,
  groups,
  kept = 0,
  ten = false,
  menu,
}: {
  active: DeskTab | null;
  series: boolean;
  groups: readonly WordGroupSummary[];
  /** Words that stayed with the learner (permission wordsFinal): the number then opens «كلماتي». */
  kept?: number;
  /** Ten words can be asked again, for a learner who wants them (permission wordsFinal). */
  ten?: boolean;
  /** What the «⋯» button opens (the road only). */
  menu?: (close: () => void) => ReactNode;
}) {
  const { locale } = useLocale();
  const s = deskStrings(locale);
  const f = finalStrings(locale);
  const wordsRoad = useWordsRoad();
  const jumping = useFeatures().rollouts.wordsJumps;
  const { isLoaded, known, completed } = useCoreProgress({ fromSession: true });
  const { stage, going, learned } = useMemo(() => {
    const done = (group: WordGroupSummary) =>
      group.wordIds.reduce((n, id) => n + (completed.has(id) ? 1 : 0), 0);
    return {
      stage: currentStage(known, wordsRoad)?.n ?? wordsRoad.last,
      going: groups.filter((group) => {
        const n = done(group);
        return n > 0 && n < group.wordIds.length;
      }).length,
      learned: learnedOnRoad(completed, knownCoreWords(completed, 0, wordsRoad), groups, wordsRoad),
    };
  }, [known, completed, groups, wordsRoad]);

  return (
    <DeskHeadFrame
      active={active}
      series={series}
      locale={locale}
      notes={
        isLoaded
          ? {
              // Permission wordsJumps: the levels under it say where the learner is.
              road: jumping ? undefined : `${stage}/${wordsRoad.last}`,
              groups: going > 0 ? s.going(going) : undefined,
            }
          : undefined
      }
      sum={
        !isLoaded || learned === 0 ? null : kept > 0 ? (
          <>
            <Link href={MINE_HREF} prefetch={false}>
              {f.head(learned, kept)}
            </Link>
            {ten && (
              <Link href={EXTRA_HREF} prefetch={false} className={styles.ten}>
                {f.ten}
              </Link>
            )}
          </>
        ) : (
          s.learned(learned)
        )
      }
      more={
        menu && (
          <Menu label={s.menu}>
            {(close) => (
              <>
                {/* The same two as in the line above the road, which a narrow window has no room for. */}
                {kept > 0 && (
                  <Link href={MINE_HREF} prefetch={false} onClick={close}>
                    {f.mine}
                  </Link>
                )}
                {ten && (
                  <Link href={EXTRA_HREF} prefetch={false} onClick={close}>
                    {f.ten}
                  </Link>
                )}
                {menu(close)}
              </>
            )}
          </Menu>
        )
      }
    />
  );
}

function Menu({ label, children }: { label: string; children: (close: () => void) => ReactNode }) {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    const key = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div className={styles.more} ref={box}>
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((was) => !was)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="2.1" />
          <circle cx="12" cy="12" r="2.1" />
          <circle cx="19" cy="12" r="2.1" />
        </svg>
      </button>
      {open && (
        <div className={styles.menu} dir={locale === "ar" ? "rtl" : "ltr"}>
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}
