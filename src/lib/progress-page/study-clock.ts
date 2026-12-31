/**
 * Counts the time a learner really practises (permission progressPage): the time between two answers (a key
 * or a tap) on a practice page when it is 30 seconds or less, and the time a listening text or a video plays.
 * A page left open, a hidden tab and the lists of lessons count nothing. Pure: the moments come in as numbers.
 */

/** Longer than this between two answers, the learner was away. */
export const IDLE_MS = 30_000;
/** While something plays the clock is read every few seconds; a longer hole is a computer that slept. */
export const PLAYING_GAP_MS = 60_000;

export class StudyClock {
  private ms = 0;
  private last: number | null = null;
  private playing = false;

  private add(now: number, most: number) {
    if (this.last !== null) {
      const gap = now - this.last;
      if (gap > 0 && gap <= most) this.ms += gap;
    }
    this.last = now;
  }

  /** A key or a tap. */
  act(now: number) {
    this.add(now, this.playing ? PLAYING_GAP_MS : IDLE_MS);
  }

  /** A text or a video starts or stops playing. */
  play(on: boolean, now: number) {
    if (on === this.playing) return;
    this.act(now);
    this.playing = on;
  }

  /** Called every few seconds: only what plays moves the clock by itself. */
  tick(now: number) {
    if (this.playing) this.add(now, PLAYING_GAP_MS);
  }

  /** The page was hidden or left: whatever comes next starts from nothing. */
  stop(now: number) {
    this.tick(now);
    this.last = null;
  }

  /** The whole seconds counted since the last call; the rest stays for the next one. */
  take(): number {
    const seconds = Math.floor(this.ms / 1000);
    this.ms -= seconds * 1000;
    return seconds;
  }

  get seconds(): number {
    return Math.floor(this.ms / 1000);
  }
}

/** The pages where a learner practises. Moving about in lists, totals and settings is not practice. */
const PRACTICE = [
  "(normal|stories|conversation)/[^/]+",
  "(cards|saved|words)/review",
  "words/(series-review|set/[^/]+)",
  "word-lists/(recall|review|session|stage-exam|stop)",
  "word-lists/[^/]+/(learn|stop/[^/]+)",
  "passages/(?!series$)[^/]+",
  "video/[^/]+",
  "rules/[^/]+",
  "library/[^/]+/read",
  "today/[^/]+",
  "(session|recall|word-drop|german-letters)",
].map((page) => new RegExp(`^/learn/${page}$`));

export function isPracticePath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "");
  return PRACTICE.some((page) => page.test(path));
}
