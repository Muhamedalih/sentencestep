/**
 * The "appleFeel" permission, its motion half: the springs that used to wobble (damping ratio 0.33 to
 * 0.75) settle instead. Apple keeps overshoot for things the finger threw; a card or badge that
 * appears by itself settles without bouncing (ratio 1.0), and the finish moments keep a light bounce
 * (0.85, an overshoot under 1%). Stiffness, mass and delay stay, so the speed is unchanged.
 *
 * The permission is read from the --apple-feel custom property that AppleFeelStyle puts on :root:
 * the <style> is in the server HTML, so the value is there before any animation starts, and nothing
 * has to be passed down through props. On the server (no document) the spring is returned unchanged,
 * which is harmless: a transition is never part of the rendered HTML.
 */
type Spring = { type?: string; stiffness?: number; damping?: number; mass?: number };

function appleFeelOn(): boolean {
  if (typeof document === "undefined") return false;
  // Read each time (not cached): a client navigation can move between pages with and without the
  // learner providers, and so with and without the <style>.
  return getComputedStyle(document.documentElement).getPropertyValue("--apple-feel").trim() === "1";
}

/** A spring with its damping raised to `ratio` (1 = no overshoot) while the permission is on. */
export function calmSpring<const T extends Spring>(
  spring: T,
  kind: "settle" | "celebrate" = "settle",
): T {
  if (!appleFeelOn() || spring.stiffness === undefined || spring.damping === undefined)
    return spring;
  const ratio = kind === "celebrate" ? 0.85 : 1;
  const damping = ratio * 2 * Math.sqrt(spring.stiffness * (spring.mass ?? 1));
  return damping > spring.damping ? { ...spring, damping } : spring;
}
