/**
 * The "microMotion" permission, its CSS half (reports/microinteractions-13-proposal-2026-12-15.html).
 *
 * - 01 press: buttons marked `data-press` (word-round choices and letters) sink to 0.97 while held,
 *   the same amount as appleFeel's press;
 * - 02 tab glide: a phone tab switch that TabGlide has marked `data-glide` draws its white highlight
 *   once, as a ::before that slides (position and width together) to the chosen tab, and leans a
 *   little with a sideways swipe (--glide-lean);
 * - 07 icon morphing: a save star (`data-pop`) pulses once as it fills.
 *
 * Unlayered, so it wins over Tailwind's @layer utilities. Rendered only for whoever the permission is
 * open to; nothing moves for a device set to Reduce motion.
 */
const EASE = "cubic-bezier(.3,1.1,.5,1)";

const css = [
  `:root{--micro-motion:1}`,
  // 01 press
  `@media (prefers-reduced-motion:no-preference){[data-press]{transition:scale .14s ${EASE}}[data-press]:not(:disabled):active{scale:.97}}`,
  // 07 icon morphing: a save star pulses once as it fills
  `@keyframes mm-pop{50%{scale:1.18}}`,
  `@media (prefers-reduced-motion:no-preference){[data-pop][aria-pressed=true] svg{animation:mm-pop .3s ease-out}}`,
  // 02 tab glide
  `[data-glide]{position:relative;isolation:isolate}`,
  `[data-glide]::before{content:"";position:absolute;left:0;top:var(--glide-y,0);width:var(--glide-w,0);height:var(--glide-h,0);transform:translateX(calc(var(--glide-x,0px) + var(--glide-lean,0px)));background:var(--glide-bg);border-radius:var(--glide-radius);box-shadow:var(--glide-shadow);z-index:-1;pointer-events:none}`,
  `@media (prefers-reduced-motion:no-preference){[data-glide][data-glide-ready]::before{transition:transform .32s ${EASE},width .32s ${EASE}}}`,
  `[data-glide]>[role=tab]{background:transparent!important;box-shadow:none!important;animation:none!important}`,
].join("\n");

export function MicroMotionStyle() {
  return <style>{css}</style>;
}
