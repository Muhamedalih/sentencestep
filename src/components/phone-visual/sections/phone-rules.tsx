"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";

import { useLocale } from "@/components/providers/locale-provider";
import {
  ruleHalves,
  type ExamplePart,
  type RuleCard,
  type RuleLevelCards,
} from "@/lib/phone-visual/rule-cards";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import { PvIcon } from "../icons";
import { LevelTiles } from "../levels";
import { SectionTabs } from "../section-tabs";
import { DoneTick, NextHero, pv } from "../ui";
import styles from "./sections.module.css";

const TIER_KEY = { beginner: 1, intermediate: 2, advanced: 3, expert: 4 } as const;

const Example = ({ parts }: { parts: readonly ExamplePart[] }) =>
  parts.map((part, index) => (part.on ? <u key={index}>{part.text}</u> : part.text));

/** "am / is / are + -ing": its ending never stands alone at the start of a line. */
const ruleTitle = (title: string): ReactNode =>
  title.split(/((?:\+ )?-ing)/).map((piece, index) =>
    piece.endsWith("-ing") ? (
      <span key={index} className="whitespace-nowrap">
        {piece}
      </span>
    ) : (
      piece
    ),
  );

function Card({ rule, tag, doneLabel }: { rule: RuleCard; tag: string | null; doneLabel: string }) {
  const known = rule.state === "held" || rule.state === "learning";
  const body = (
    <>
      <span>
        {tag && (
          <em>
            <bdi>{tag}</bdi>
          </em>
        )}
        <b>{ruleTitle(rule.title)}</b>
        {rule.name && <span className={`${styles.ruleName} ${pv.ar}`}>{rule.name}</span>}
      </span>
      {rule.example.length > 0 && (
        <q>
          <Example parts={rule.example} />
        </q>
      )}
      {known && <DoneTick label={doneLabel} />}
    </>
  );
  // A rule still ahead is taught when its day comes: its card does not open.
  return rule.href ? (
    <Link href={rule.href} prefetch={false} className={styles.rule}>
      {body}
    </Link>
  ) : (
    <div className={styles.rule}>{body}</div>
  );
}

/** «قواعدي» on a phone (permission phoneVisual): today's review first, then every rule of the level. */
export function PhoneRules({
  due,
  levels,
  met,
}: {
  due: RuleCard[];
  levels: RuleLevelCards[];
  /** How many rules the learner has met. */
  met: number;
}) {
  const { locale } = useLocale();
  const all = phoneVisualStrings(locale);
  const s = all.rules;
  const [picked, setPicked] = useState(
    () => (levels.find((level) => level.current) ?? levels[0])?.label ?? "",
  );
  const level = levels.find((one) => one.label === picked);
  const cards = level?.cards ?? [];
  const next = cards.find((rule) => rule.state === "next");
  const lead = due[0] ?? next;
  const shown = [
    ...due.slice(1),
    ...cards.filter((rule) => rule !== lead && (rule.state === "next" || rule.state === "ahead")),
    ...cards.filter((rule) => rule.state === "held" || rule.state === "learning"),
  ];
  const halves = lead ? ruleHalves(lead.title) : null;

  return (
    <>
      <SectionTabs active="rules" />
      <div className={pv.page}>
        <LevelTiles
          items={levels.map((one) => ({
            key: one.label,
            name: all.levels[TIER_KEY[one.tier]],
            code: one.label,
            done: one.met,
            total: one.total,
          }))}
          current={picked}
          label={all.levels.label}
          onPick={setPicked}
        />
        {lead?.href && (
          <NextHero
            key={lead.id}
            label={due.length > 0 ? s.today : all.upNext}
            kind={halves ? "side" : "text"}
            background="#25344f"
            eye={
              due.length > 0
                ? `${s.today} · ${s.todaySub(due.length)}`
                : met === 0
                  ? s.first
                  : s.next
            }
            title={ruleTitle(lead.title)}
            sub={lead.name || undefined}
            bars={
              <p className={styles.heroExample}>
                <Example parts={lead.example} />
              </p>
            }
            picture={
              halves ? (
                <div className={styles.keys} aria-hidden="true">
                  {halves.map((half, index) => (
                    <span key={half} dir="ltr" style={{ height: 62 + index * 44 }}>
                      {half}
                    </span>
                  ))}
                </div>
              ) : undefined
            }
            button={due.length > 0 ? s.review : s.start}
            href={lead.href}
          />
        )}
        <div className={`${pv.grid} ${styles.rules}`}>
          {shown.map((rule) => (
            <Card
              key={rule.id}
              rule={rule}
              tag={rule.state === "due" ? s.today : rule.state === "next" ? s.next : null}
              doneLabel={s.known}
            />
          ))}
        </div>
      </div>
    </>
  );
}
