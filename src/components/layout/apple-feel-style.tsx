/**
 * The "appleFeel" permission, its CSS half (the motion half is calmSpring in lib/motion/calm-spring.ts
 * and the phone More sheet in learn-sidebar.tsx). From the Apple design and motion review
 * (reports/apple-skills-proposal.html):
 *
 * - one press: every `active:scale-*` button sinks to 0.97 (the large cards keep 0.985);
 * - no text below 12 px: the 9, 10 and 11 px utilities draw at 12 px (Arabic at 11 px reads smaller
 *   than English at 11 px);
 * - buttons and links animate for 300 ms at most (the 500 and 700 ms ones; progress bars, covers and
 *   other non-control elements keep their long fills);
 * - Reduce transparency: blurred panels become solid (full-screen scrims keep their tint);
 * - Increase contrast: stronger borders and grey text;
 * - large English headings (dir="ltr" h1/h2 or 3xl and up) take -0.02em tracking, never Arabic.
 *
 * Unlayered, so it wins over Tailwind's @layer utilities without !important (except where a
 * utility's own value must lose to it). Rendered as a <style> only for whoever the permission is open
 * to; it also sets --apple-feel, which calmSpring reads, so the motion half needs no prop drilling.
 */
const css = [
  `:root{--apple-feel:1}`,
  // one press
  `@media (prefers-reduced-motion:no-preference){[class*="active:scale-"]:not([class*="active:scale-[0.985]"]):not([class*="active:scale-100"]):active{scale:.97}}`,
  // no text below 12 px
  `.text-\\[9px\\],.text-\\[10px\\],.text-\\[11px\\]{font-size:12px}`,
  // controls never animate longer than 300 ms
  `:is(button,a,[role=button],[role=tab],summary):is(.duration-500,.duration-700,.duration-1000){transition-duration:300ms}`,
  // Reduce transparency
  `@media (prefers-reduced-transparency:reduce){[class*="backdrop-blur"]:not(.inset-0){backdrop-filter:none;-webkit-backdrop-filter:none;background-color:var(--background)}}`,
  // Increase contrast
  `@media (prefers-contrast:more){:root{--border:oklch(0.62 0.02 260);--muted-foreground:oklch(0.36 0.02 265)}html.dark{--border:oklch(0.58 0.02 265);--muted-foreground:oklch(0.86 0.01 260)}}`,
  // large English headings
  `:is(h1,h2,.text-3xl,.text-4xl,.text-5xl,.text-6xl)[dir=ltr]:not([class*="tracking-"]){letter-spacing:-0.02em}`,
].join("\n");

export function AppleFeelStyle() {
  return <style>{css}</style>;
}
