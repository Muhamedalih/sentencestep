import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SavedPages } from "@/components/notebook/notebook-card";
import { NotebookLines } from "@/components/notebook/notebook-lines";
import styles from "@/components/notebook/notebook.module.css";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { loadNotebook } from "@/lib/notebook/load";
import { notebookStrings } from "@/lib/notebook/strings";
import { getCurrentUser } from "@/lib/supabase/auth";

// A learner's own days: never from a cache.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "My notebook" };

/** How many days the notebook page shows. */
const PAGE_DAYS = 30;

/**
 * «دفتري» (permission notebook): the last 30 days as lines in a notebook, one sentence from each day's
 * lesson or episode, the days of writing and this month's saved pages (the streak freezes). Reached
 * from the card on Home. Closed (404) while the permission is closed to this learner.
 */
export default async function NotebookPage() {
  const [user, locale, features] = await Promise.all([
    getCurrentUser(),
    getLocale(),
    getEffectiveFeatures(),
  ]);
  if (!features.rollouts.notebook) notFound();
  const s = notebookStrings(locale);

  if (!user) {
    return (
      <div className={styles.pageWrap}>
        <p dir="auto" className={styles.intro}>
          <Link href="/login?next=/learn/notebook" className="underline underline-offset-4">
            {s.signIn}
          </Link>
        </p>
      </div>
    );
  }

  const data = await loadNotebook(user.id, features, PAGE_DAYS);

  return (
    <div className={`${styles.pageWrap} ${styles.vars}`}>
      <h1 className="text-lg font-bold" dir="auto">
        {s.title}
      </h1>
      {data ? (
        <>
          <div className={styles.pageTop}>
            <span className={styles.bigNum}>{data.days}</span>
            <span className={styles.intro} style={{ margin: 0 }} dir="auto">
              {s.days(data.days).replace(/^\d+\s*/, "")}
              {data.longest > 0 ? ` · ${s.longest(data.longest)}` : ""}
            </span>
          </div>
          <p className={styles.intro} dir="auto">
            {s.pageIntro}
          </p>
          <NotebookLines lines={data.lines} s={s} labels="date" />
          {data.monthlyFreezes > 0 && (
            <div className={`${styles.card} ${styles.pagesBox}`}>
              <span className={styles.pagesIcons}>
                <SavedPages left={data.freezesRemaining} of={data.monthlyFreezes} />
              </span>
              <span className={styles.pagesText} dir="auto">
                {s.pagesLeft(data.freezesRemaining, data.monthlyFreezes)}
                <br />
                {s.pagesNote}
              </span>
            </div>
          )}
        </>
      ) : (
        <p className={styles.intro} dir="auto">
          {s.firstLine}
        </p>
      )}
    </div>
  );
}
