import { cn } from "@/lib/utils";
import type { NotebookLine } from "@/lib/notebook/model";
import type { NotebookStrings } from "@/lib/notebook/strings";

import styles from "./notebook.module.css";

function utcDate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, day ?? 1));
}

/** "Mon" on the Home card, "Dec 13" on the notebook page: always in English, like the sentences. */
function dayLabel(iso: string, style: "weekday" | "date"): string {
  return new Intl.DateTimeFormat(
    "en-US",
    style === "weekday"
      ? { weekday: "short", timeZone: "UTC" }
      : { month: "short", day: "numeric", timeZone: "UTC" },
  ).format(utcDate(iso));
}

/** A saved page (a streak freeze), drawn as a small sheet; `off` = one not earned / already spent. */
export function SavedPageIcon({ off, small }: { off?: boolean; small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(styles.pg, off && styles.pgOff, small && styles.pgSmall)}
    />
  );
}

/** The ruled paper with one line per day. */
export function NotebookLines({
  lines,
  s,
  labels,
  todayText,
}: {
  lines: NotebookLine[];
  s: NotebookStrings;
  labels: "weekday" | "date";
  /** What an unwritten today line says (the first line of a new notebook says something else). */
  todayText?: string;
}) {
  return (
    <div className={styles.paper}>
      {lines.map((line) => (
        <div key={line.day} className={styles.line}>
          <span className={cn(styles.day, line.isToday && styles.dayToday)}>
            {dayLabel(line.day, labels)}
          </span>
          {line.kind === "written" ? (
            line.sentence ? (
              <span className={styles.sentence}>{line.sentence}</span>
            ) : (
              <span className={styles.note} dir="auto">
                ✓
              </span>
            )
          ) : line.kind === "saved" ? (
            <span className={styles.noteSaved} dir="auto">
              <SavedPageIcon small />
              {s.savedLine}
            </span>
          ) : line.kind === "grace" ? (
            <span className={styles.note} dir="auto">
              {s.graceLine}
            </span>
          ) : line.kind === "today" ? (
            <span className={styles.note} dir="auto">
              {todayText ?? s.todayLine}
            </span>
          ) : (
            <span className={styles.dash} aria-label={s.emptyLine} role="img" />
          )}
        </div>
      ))}
    </div>
  );
}
