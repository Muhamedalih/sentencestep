import { reducedMotion } from "@/components/level-test/sounds";

/** The steps' notes, one higher with every question (reports/words-jumps-mockup-2026-12-23). */
export const SCALE = [
  261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51,
  1567.98, 1760,
];
export const note = (at: number): number => SCALE[Math.max(0, Math.min(SCALE.length - 1, at))]!;

const COLORS = ["#FF2D63", "#FF3D6E", "#FF6F92", "#ffffff"];

/** Small sparks out of a place on the screen. Nothing with reduced motion. */
export function burst(from: Element | null | undefined, n = 14, zIndex = 130) {
  if (!from || reducedMotion()) return;
  const box = from.getBoundingClientRect();
  for (let i = 0; i < n; i += 1) {
    const bit = document.createElement("i");
    const angle = (i / n) * Math.PI * 2 + Math.random() * 0.3;
    const far = 46 + Math.random() * 34;
    const turn = angle * 57.3 + 90;
    bit.style.cssText =
      `position:fixed;z-index:${zIndex};width:4px;height:11px;margin:-5px 0 0 -2px;border-radius:2px;` +
      `pointer-events:none;left:${box.left + box.width / 2}px;top:${box.top + box.height / 2}px;` +
      `background:${COLORS[i % COLORS.length]}`;
    document.body.append(bit);
    const motion = bit.animate(
      [
        { transform: `rotate(${turn}deg)`, opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * far}px,${Math.sin(angle) * far}px) rotate(${turn}deg) scale(.3)`,
          opacity: 0,
        },
      ],
      { duration: 850, easing: "cubic-bezier(.2,.8,.3,1)" },
    );
    motion.onfinish = motion.oncancel = () => bit.remove();
  }
}

/** An element comes to its place from where another one stood. */
export function fly(from: DOMRect | null, to: Element | null | undefined, ms = 230) {
  if (!from || !to || reducedMotion()) return;
  const box = to.getBoundingClientRect();
  to.animate(
    [
      { transform: `translate(${from.left - box.left}px,${from.top - box.top}px)` },
      { transform: "none" },
    ],
    { duration: ms, easing: "cubic-bezier(.2,.9,.3,1)" },
  );
}
