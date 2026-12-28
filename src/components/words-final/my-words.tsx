"use client";

import { DESK_HREF } from "@/components/core-1000/use-words-home";
import { useLocale } from "@/components/providers/locale-provider";
import { StageTop, stageClass, useTextDir } from "@/components/word-acts/stage";
import { daysBetween } from "@/lib/features/streak-freeze";
import { finalStrings } from "@/lib/words-final/strings";
import type { MyMemory } from "@/lib/words-final/types";
import { ladderStrings } from "@/lib/word-ladder/strings";

import css from "./final.module.css";
import { KeptTotal } from "./screens";

/**
 * «كلماتي» (permission wordsFinal): how many words stayed, beside the learner's own number a month ago, how
 * long each has stayed, and the ones that went from a mistake to memory. Nothing on it ever goes down, and
 * nothing on it is owed.
 */
export function MyWords({ memory }: { memory: MyMemory }) {
  const { locale } = useLocale();
  const t = finalStrings(locale);
  const dir = useTextDir();
  const { kept, learned, monthAgo, stairs, won, todayISO } = memory;
  const most = Math.max(1, ...stairs);
  return (
    <div className={stageClass()}>
      <StageTop href={DESK_HREF} leave={ladderStrings(locale).back} segments={[]} />
      <main className={css.mine} data-won={won.length > 0 ? "" : undefined} dir={dir}>
        <h1>{t.mine}</h1>
        {kept === 0 ? (
          <p className={css.none}>{t.empty}</p>
        ) : (
          <section>
            <KeptTotal t={t} count={kept}>
              {monthAgo !== null && monthAgo < kept ? (
                <em>{t.monthAgo(monthAgo)}</em>
              ) : (
                <small>{t.learnedAll(learned)}</small>
              )}
            </KeptTotal>
            <div className={css.rows}>
              {stairs.map((count, at) => (
                <p key={at}>
                  <span>{t.stairs[at]}</span>
                  <i aria-hidden="true">
                    <u style={{ width: `${(count / most) * 100}%` }} />
                  </i>
                  <b>{count}</b>
                </p>
              ))}
            </div>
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
                    {t.wonFrom(one.from, daysBetween(one.missedOn, todayISO))}
                    <em>{t.wonNow(one.gap)}</em>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
