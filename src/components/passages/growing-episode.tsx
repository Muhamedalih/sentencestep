"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { useLocale } from "@/components/providers/locale-provider";
import { lockedPress } from "@/lib/billing/locked-press";
import { microStrings } from "@/lib/motion/micro-strings";
import type { PassageSummary } from "@/lib/passages/types";
import { cn } from "@/lib/utils";

import styles from "./series-covers.module.css";

const GROW = { type: "spring", stiffness: 380, damping: 38 } as const;

/**
 * A series episode's tile that grows in place (permission microMotion, 04 expanding cards): a press
 * widens it across its row, the other tiles move aside, and beside the picture it shows the episode's
 * title, its story in a line or two, how long it is and a Start button. A second press, or Close,
 * folds it back. Only one is open at a time (the library holds which).
 */
export function GrowingEpisode({
  passage,
  number,
  stateClass,
  locked,
  open,
  onToggle,
  children,
}: {
  passage: PassageSummary;
  number: number;
  /** The tile's done / next / later class. */
  stateClass: string;
  /** Behind Premium for this learner: Start opens the subscribe pop-up. */
  locked: boolean;
  open: boolean;
  onToggle: () => void;
  /** The tile's own picture, number and mark. */
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const { locale } = useLocale();
  const s = microStrings(locale);
  const ar = locale === "ar";
  const panelId = `episode-${passage.id}-more`;

  return (
    <motion.li layout={!reduced} transition={GROW} className={cn(open && styles.grown)}>
      <div className={cn(open && styles.grownBody)}>
        <motion.button
          layout={reduced ? false : "position"}
          transition={GROW}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`Episode ${number}: ${passage.title}`}
          className={cn(styles.ep, stateClass, "w-full text-left")}
        >
          {children}
        </motion.button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="more"
              initial={reduced ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0, transition: { ...GROW, delay: 0.08 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className={styles.grownInfo}
            >
              <p className={styles.grownNo}>Episode {number}</p>
              <h3 className={styles.grownTitle} dir="ltr" lang="en">
                {passage.title}
              </h3>
              {ar && passage.titleAr && (
                <p className={styles.grownSub} dir="rtl" lang="ar">
                  {passage.titleAr}
                </p>
              )}
              <p className={styles.grownStory} dir={ar ? "rtl" : "ltr"}>
                {ar ? passage.summaryAr || passage.summary : passage.summary}
              </p>
              <p className={styles.grownMeta} dir={ar ? "rtl" : "ltr"}>
                <bdi>{s.minutes(passage.estimatedMinutes)}</bdi> ·{" "}
                <bdi>{s.sentences(passage.sentenceCount)}</bdi>
              </p>
              <div className={styles.grownActions}>
                <Link
                  href={`/learn/passages/${passage.id}`}
                  {...lockedPress(locked, `/learn/passages/${passage.id}`, passage.title)}
                  className={styles.grownStart}
                >
                  <span dir="auto">{s.startEpisode}</span>
                </Link>
                <button type="button" onClick={onToggle} className={styles.grownClose}>
                  <span dir="auto">{s.close}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}
