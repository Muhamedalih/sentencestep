import { buzz, reducedMotion, tone } from "@/components/level-test/sounds";
import { NOW_ATTR } from "@/components/home-maps/words-path";

import { burst, note } from "./motion";
import styles from "./levels.module.css";

/** What she can stand on: every set and every cup of the road carries this. */
export const HOP_ATTR = "data-hop";
const AHEAD = 6;
const HOP_MS = 270;

/**
 * After a jump, back on the road, she really jumps: over the last lessons left behind, each taking its
 * colour as she lands, down to the learner's new place. `her`: her drawing, 46 wide, moved over the page.
 */
export function leap(root: HTMLElement, her: HTMLElement): () => void {
  const nodes = [...root.querySelectorAll<HTMLElement>(`[${HOP_ATTR}]`)];
  const now = root.querySelector<HTMLElement>(`[${NOW_ATTR}]`);
  const at = now ? nodes.indexOf(now) : -1;
  her.style.display = "none";
  if (at < 1 || reducedMotion()) {
    burst(now, 14, 40);
    return () => undefined;
  }
  const path = nodes.slice(Math.max(0, at - AHEAD), at + 1);
  const end = window.scrollY;
  const spots = path.map((node) => {
    const box = node.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + end + box.height * 0.34 };
  });
  const passed = path.slice(0, -1);
  for (const node of passed) node.classList.add(styles.before!);
  const start = Math.max(0, spots[0]!.y - window.innerHeight * 0.42);
  const ms = passed.length * HOP_MS;
  window.scrollTo({ top: start, behavior: "instant" });
  her.style.display = "block";

  let frame = 0;
  let began: number | null = null;
  let last = -1;
  const stop = () => {
    cancelAnimationFrame(frame);
    for (const node of passed) node.classList.remove(styles.before!);
    her.style.display = "none";
  };
  const step = (time: number) => {
    began ??= time + 250;
    const q = Math.max(0, Math.min(1, (time - began) / ms));
    const p = q * passed.length;
    const i = Math.min(passed.length - 1, Math.floor(p));
    const part = p - i;
    const [a, b] = [spots[i]!, spots[i + 1]!];
    const scroll = start + (end - start) * (q * q * (3 - 2 * q));
    window.scrollTo({ top: scroll, behavior: "instant" });
    const x = a.x + (b.x - a.x) * part - 23;
    const y = a.y + (b.y - a.y) * part - Math.sin(part * Math.PI) * 34 - 56 - window.scrollY;
    her.style.transform = `translate(${x}px, ${y}px)`;
    while (last < Math.floor(p + 0.001)) {
      last += 1;
      const node = passed[last];
      if (!node) continue;
      node.classList.remove(styles.before!);
      tone(note(last + 3), 0.16, 0.045);
      buzz(6);
    }
    if (q < 1) {
      frame = requestAnimationFrame(step);
      return;
    }
    [523.25, 659.25, 783.99].forEach((freq, k) => tone(freq, 0.6, 0.05, "triangle", k * 0.05));
    burst(now, 16, 40);
    const gone = her.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420 });
    gone.onfinish = stop;
  };
  frame = requestAnimationFrame(step);
  return stop;
}
