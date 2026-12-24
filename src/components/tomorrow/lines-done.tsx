"use client";

import Link from "next/link";

import { useStageSounds } from "@/components/passages/series-stage";
import { useLocale } from "@/components/providers/locale-provider";
import { dayStepHref, type TomorrowEpisode } from "@/lib/passages/tomorrow";
import { tomorrowStrings } from "@/lib/passages/tomorrow-strings";

import { CoveredPicture, Night, nightStyles as styles } from "./night";

/** The scene is written (permission tomorrowPicture): two thirds of the picture and a line with a gap. */
export function LinesDone({ episode }: { episode: TomorrowEpisode }) {
  const { locale } = useLocale();
  const strings = tomorrowStrings(locale);
  const { bell } = useStageSounds();
  return (
    <Night
      after={episode.after}
      label={strings.nextLine}
      tasks={2}
      place={{ title: episode.seriesTitle, number: episode.number - 1, total: episode.total }}
    >
      <CoveredPicture src={episode.picture} shown={2} onReveal={bell} />
      <p className={styles.line}>
        “{episode.teaser.before}
        <s aria-label="hidden word" />
        {episode.teaser.after}”
      </p>
      <p className={styles.sub} dir="auto">
        {strings.nextLine}
      </p>
      <div className={styles.foot}>
        <Link className={styles.button} href={dayStepHref("words", episode.after)}>
          <span dir="auto">{strings.toWords}</span>
        </Link>
        <Link className={styles.link} href="/learn">
          <span dir="auto">{strings.later}</span>
        </Link>
      </div>
    </Night>
  );
}
