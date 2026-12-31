import { useLocale } from "@/components/providers/locale-provider";
import { PROGRESS_HREF, progressPageStrings } from "@/lib/progress-page/strings";
import type { WeekGoal } from "@/lib/progress-page/week";

import { PvIcon } from "../icons";
import { PvLink } from "../pv-link";
import { pv } from "../ui";
import styles from "./week-strip.module.css";

/**
 * The week under Home's stage (permission progressPage): what is left of the goal and the seven days, one
 * link to «تقدّمي». The values are the approved mock-up's (reports/progress-places-mockup-2027-01-01.html).
 */
export function WeekStrip({ week, wide }: { week: WeekGoal; wide: boolean }) {
  const { locale } = useLocale();
  const s = progressPageStrings(locale);
  const { done, goal, left, fits } = week;
  const count = s.ofGoal(done, goal);
  // A goal the week has no days left for is not counted down any more: only what was done is said.
  const [head, sub] =
    left === 0 ? [s.complete, count] : fits ? [s.left(left), s.towards] : [count, s.fresh];
  return (
    <PvLink
      href={PROGRESS_HREF}
      warm
      className={styles.strip}
      data-wide={wide ? "" : undefined}
      aria-label={`${head}. ${sub}. ${s.title}`}
    >
      <span className={styles.words}>
        <b className={pv.ar}>{head}</b>
        <span className={pv.ar}>{sub}</span>
      </span>
      {/* An Arabic week reads from the right. */}
      <span className={styles.days} dir={locale === "ar" ? "rtl" : "ltr"} aria-hidden="true">
        {week.days.map((state, index) => (
          <i key={index} data-s={state}>
            {state === "done" && <PvIcon name="tick" size={wide ? 16 : 11} width={3.6} />}
          </i>
        ))}
      </span>
      {wide ? (
        <span className={styles.more}>
          <span dir="auto">{s.title}</span>
          <PvIcon name="right" size={17} width={2.3} />
        </span>
      ) : (
        <PvIcon name="right" size={17} width={2.3} />
      )}
    </PvLink>
  );
}
