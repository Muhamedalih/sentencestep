import Link from "next/link";

import { lastLines, type NotebookData } from "@/lib/notebook/model";
import type { NotebookStrings } from "@/lib/notebook/strings";
import { cn } from "@/lib/utils";

import { NotebookLines, SavedPageIcon } from "./notebook-lines";
import styles from "./notebook.module.css";

/** How many lines the Home card shows (today included), as in the mock-up. */
export const CARD_LINES = 5;

/** The saved pages of this month: one sheet per page of the allowance, the spent ones greyed. */
export function SavedPages({ left, of }: { left: number; of: number }) {
  return (
    <>
      {Array.from({ length: of }, (_, index) => (
        <SavedPageIcon key={index} off={index >= left} />
      ))}
    </>
  );
}

/**
 * «دفتري» on Home (permission notebook): the last five days as lines, the days of writing and this
 * month's saved pages; the whole card opens the notebook. After 14 days or more away it greets the
 * learner back instead («دفترك ينتظرك»): the last line they wrote, then the next one, no count.
 */
export function NotebookCard({
  data,
  s,
  className,
}: {
  data: NotebookData;
  s: NotebookStrings;
  className?: string;
}) {
  if (data.awayDays !== null) {
    const today = data.lines.at(-1);
    const lines = [data.lastWritten, today].filter((line) => line !== undefined);
    return (
      <Link href="/learn/notebook" className={cn(styles.card, className)} aria-label={s.open}>
        <div className={styles.head}>
          <span className={styles.comebackTitle} dir="auto">
            {s.comebackTitle}
          </span>
          <span className={styles.meta} dir="auto">
            {s.away(data.awayDays)}
          </span>
        </div>
        <NotebookLines lines={lines} s={s} labels="date" todayText={s.nextLine} />
      </Link>
    );
  }

  const lines = lastLines(data.lines, CARD_LINES);
  const isNew = data.lines.length === 1 && data.lines[0]?.kind === "today";
  return (
    <Link href="/learn/notebook" className={cn(styles.card, className)} aria-label={s.open}>
      <div className={styles.head}>
        <span className={styles.title} dir="auto">
          {s.title}
        </span>
        <span className={styles.meta}>
          {data.days > 0 && (
            <span dir="auto" className={styles.num}>
              {s.days(data.days)}
            </span>
          )}
          {data.days > 0 && data.monthlyFreezes > 0 && <span className={styles.sep}>·</span>}
          {data.monthlyFreezes > 0 && (
            <SavedPages left={data.freezesRemaining} of={data.monthlyFreezes} />
          )}
        </span>
      </div>
      <NotebookLines
        lines={lines}
        s={s}
        labels="weekday"
        todayText={isNew ? s.firstLine : undefined}
      />
    </Link>
  );
}
