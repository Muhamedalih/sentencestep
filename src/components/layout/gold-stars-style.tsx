/**
 * The "goldStars" permission: every star goes back to the gold it had before the iris colours
 * (irisTheme) turned the accent coral. Stars read `--gold-star` with their old colour as the
 * fallback, so with the permission closed nothing changes; the upgrade pop-up's stars read
 * `--th-star`, which the iris palette set to coral, so it is set back to their own gold here.
 * Rendered after IrisStyle, so it wins over it. Only stars: buttons, tags and pop-ups keep the iris.
 */
const css = [
  "html:root{--gold-star:oklch(0.78 0.16 75);--th-star:#f6b533}",
  "html.dark{--gold-star:oklch(0.78 0.15 75)}",
].join("\n");

export function GoldStarsStyle() {
  return <style>{css}</style>;
}
