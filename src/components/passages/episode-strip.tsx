import { SERIES_ART, SERIES_STRIP } from "@/lib/passages/series-art";
import { cn } from "@/lib/utils";

import styles from "./episode-strip.module.css";

/** What the strip at the top of a series episode's reading page shows (permission episodeStrip). */
export interface EpisodeStripInfo {
  seriesId: string;
  /** The series' English name, as on its cover. */
  seriesTitle: string;
  number: number;
  total: number;
  /** The episode's own title. */
  episodeTitle: string;
  /** Which of the season's episodes (from 1) the learner has finished. */
  done: number[];
}

/** A few slow flakes over the strip's sky, in fixed places so the server and the browser agree. */
const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47) % 100,
  delay: -((i * 0.63 * 1.6) % 9),
  duration: 10 + (i % 5) * 2,
}));

/**
 * A strip of the series' own cover at the top of an episode's reading page: the cover's sky, its corner
 * on the right, the series' name, «Episode N of 7» and the season's seven-part line, fading into the
 * page before the text. Built as the approved mock-up (reports/series-episode-reader-mockup-2026-11-30.html, A).
 */
export function EpisodeStrip({ info }: { info: EpisodeStripInfo }) {
  const strip = SERIES_STRIP[info.seriesId];
  const art = SERIES_ART[info.seriesId];
  if (!strip || !art) return null;
  return (
    <div
      className={styles.band}
      style={{ backgroundImage: `linear-gradient(180deg, ${strip.sky})` }}
      dir="ltr"
    >
      <div className={styles.sky} aria-hidden="true">
        {(strip.snow ? FLAKES : []).map((flake, i) => (
          <i
            key={i}
            style={{
              left: `${flake.left}%`,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
            }}
          />
        ))}
      </div>
      <svg
        className={styles.art}
        viewBox={strip.view}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: art }}
      />
      <div className={styles.fade} aria-hidden="true" />
      <div className={styles.info}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className={styles.name}>{info.seriesTitle}</p>
          <p className={styles.ep}>
            Episode {info.number} of {info.total} · {info.episodeTitle}
          </p>
          <div className={styles.seven} aria-hidden="true">
            {Array.from({ length: info.total }, (_, i) => (
              <u
                key={i}
                className={cn(
                  i + 1 === info.number
                    ? styles.now
                    : info.done.includes(i + 1)
                      ? styles.done
                      : undefined,
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
