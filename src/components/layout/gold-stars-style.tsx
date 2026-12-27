/**
 * The "goldStars" permission: every star goes back to the gold it had before the iris colours
 * (irisTheme) turned the accent coral. Stars read `--gold-star` with their old colour as the
 * fallback, so with the permission closed nothing changes; the upgrade pop-up's stars read
 * `--th-star`, which the iris palette set to coral, so it is set back to their own gold here.
 * Rendered after IrisStyle, so it wins over it. Only stars, and what is marked [data-gold]: buttons, tags
 * and pop-ups keep the iris.
 */
const css = [
  "html:root{--gold-star:oklch(0.78 0.16 75);--th-star:#f6b533}",
  "html.dark{--gold-star:oklch(0.78 0.15 75)}",
  // Dictation's streak chip, its praise and its help bar keep the gold they had before the accent turned
  // (owner, 2026-12-27): what stands inside [data-gold] reads the accent as that gold.
  "[data-gold]{--accent:oklch(0.78 0.16 75);--accent-foreground:oklch(0.24 0.05 75);--color-accent:var(--accent)}",
  "html.dark [data-gold]{--accent:oklch(0.78 0.15 75);--accent-foreground:oklch(0.2 0.04 75)}",
].join("\n");

export function GoldStarsStyle() {
  return <style>{css}</style>;
}
