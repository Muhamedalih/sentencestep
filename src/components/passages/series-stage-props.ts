/** What the server works out for the stages of «What happens next?» (see series-guess-load.ts). */

import type { SeasonPlace } from "@/components/passages/series-stage";
import type { SeriesGuess } from "@/data/passages/series-guesses";

export interface SeriesAsk {
  guess: SeriesGuess;
  place: SeasonPlace;
  question: string;
  questionSupport: string | null;
  tomorrow: boolean;
  canRemind: boolean;
  /** Permission seriesAskAgain: asked at every finish, also over a guess sealed before. */
  askAgain?: boolean;
  /** Permission tomorrowPicture: the next episode's drawing, for the end of listening. */
  picture?: string | null;
  /**
   * An admin: the wait (countdown, bell and all) also offers «Open now», which opens the next episode at
   * once, as a learner meets it the next day. Nobody else ever gets it.
   */
  adminOpenNow?: boolean;
  /**
   * A subscriber (or an admin): the wait also offers «Continue to episode N now», which opens the next
   * episode at once. Only ever the very next one: an episode is closed only when the one before it was
   * finished today, so the button can never skip ahead.
   */
  goOnNow?: boolean;
  /**
   * The next episode is Premium and this learner has no subscription (permission episodeLockSale):
   * after the guess is sealed its first page is shown with the way to open it, instead of the wait.
   */
  sale?: EpisodeSale | null;
}

/** The first page of the next episode, offered to someone who cannot open it yet. */
export interface EpisodeSale {
  /** Its number in the season and its title as the page shows it (English). */
  number: number;
  title: string;
  /** Its title in the learner's language, for the upgrade pop-up's heading. */
  titleSupport: string;
  /** Its first lines: the first two read, the third fades. */
  lines: { who: string | null; text: string; support: string | null }[];
  /** The cheapest price a month for this visitor ("$1.17"). */
  price: string;
  /** Its page, where paying leads back to. */
  next: string;
}

/** One guess with both its ends, for the admin's quick try. */
export interface SeriesPreview {
  ask: SeriesAsk;
  /** The season as the answering episode shows it. */
  place: SeasonPlace;
  line: string;
  lineSupport: string | null;
}

export interface PassageSeriesStages {
  /** The guess asked at the end of this episode. */
  after: SeriesAsk | null;
  /** The last episode's guess, opened in this one. */
  answers: { guess: SeriesGuess; place: SeasonPlace; asIfTomorrow?: boolean } | null;
  /** This episode is not open yet: its waiting screen is shown instead of the reader. */
  closed: SeriesAsk | null;
}
