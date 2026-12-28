"use client";

import Link from "next/link";

import { DESK_HREF } from "@/components/core-1000/use-words-home";
import { useLocale } from "@/components/providers/locale-provider";
import { StageTop, stageClass, stageCss, useTextDir } from "@/components/word-acts/stage";
import { daysBetween } from "@/lib/features/streak-freeze";
import { cn } from "@/lib/utils";
import { useActs } from "@/lib/word-acts/use-acts";
import { EXTRA_HREF } from "@/lib/words-final/places";
import { finalStrings } from "@/lib/words-final/strings";
import type { MyMemory } from "@/lib/words-final/types";
import { ladderStrings } from "@/lib/word-ladder/strings";

import css from "./final.module.css";
import { WordCells } from "./screens";

/**
 * «كلماتي» (permission wordsFinal): how many words stayed, beside the learner's own number a month ago, the
 * latest of them, and the ones that went from a mistake to memory. The number never goes down, and nothing
 * is owed: ten words more are there for a learner who wants them.
 */
export function MyWords({ memory }: { memory: MyMemory }) {
  const { locale } = useLocale();
  const t = finalStrings(locale);
  const dir = useTextDir();
  const { kept, learned, monthAgo, latest, won, todayISO, ten } = memory;
  const acts = useActs(latest, true);
  const rows = [
    { name: t.rowKept, count: kept },
    { name: t.rowComing, count: Math.max(0, learned - kept) },
  ];
  return (
    <div className={stageClass()}>
      <StageTop href={DESK_HREF} leave={ladderStrings(locale).back} segments={[]} />
      <main className={css.mine} data-won={won.length > 0 ? "" : undefined} dir={dir}>
        <h1>{t.mine}</h1>
        {kept === 0 ? (
          <p className={css.none}>{t.empty}</p>
        ) : (
          <section>
            <p className={css.total}>
              <b>{kept}</b>
              <span>
                {t.keptHere(kept)}
                {monthAgo !== null && monthAgo < kept ? (
                  <em>{t.monthAgo(monthAgo)}</em>
                ) : (
                  <small>{t.learnedAll(learned)}</small>
                )}
              </span>
            </p>
            <div className={css.rows}>
              {rows.map(({ name, count }) => (
                <p key={name}>
                  <span>{name}</span>
                  <i aria-hidden="true">
                    <u style={{ width: `${(count / Math.max(1, learned)) * 100}%` }} />
                  </i>
                  <b>{count}</b>
                </p>
              ))}
            </div>
            {latest.length > 0 && (
              <>
                <h2>{t.latest}</h2>
                <WordCells words={latest} up={() => true} acts={acts} />
              </>
            )}
          </section>
        )}
        {won.length > 0 && (
          <section>
            <h2>{t.fromMistake}</h2>
            <ul className={css.won}>
              {won.map((one) => (
                <li key={one.word}>
                  <div>
                    <b lang="en" dir="ltr">
                      {one.word}
                    </b>
                    {one.term && <small>{one.term}</small>}
                  </div>
                  <span>
                    {one.first
                      ? t.wonFirst
                      : t.wonFrom(one.from, daysBetween(one.missedOn, todayISO))}
                    <em>{t.wonNow(one.gap)}</em>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {ten && (
          <Link
            href={EXTRA_HREF}
            prefetch={false}
            className={cn(stageCss.btn, css.tenMore)}
            data-quiet=""
          >
            {t.ten}
          </Link>
        )}
      </main>
    </div>
  );
}
