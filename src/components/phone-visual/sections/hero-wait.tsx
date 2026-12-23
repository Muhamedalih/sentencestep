import { pv } from "../ui";

/** The hero's room while the learner's own progress is read, so nothing under it moves. */
export function HeroWait() {
  return <div className={pv.hero} data-wait="" aria-hidden="true" />;
}
