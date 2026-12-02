/**
 * The "evenBackground" permission: every page sits on the colour Home has under softPage (#0e0f11, a
 * black a touch lighter than the site's near-black) instead of the near-black of the other pages and
 * the pure black of the lesson player and its finish screens. Only the page background moves: cards,
 * borders and text stay as they are. Rendered as a <style> only for whoever the permission is open to.
 */
const EVEN_BACKGROUND = "#0e0f11";

const css = [
  `html.dark{--background:${EVEN_BACKGROUND}}`,
  `html.dark .lesson-shell{--background:${EVEN_BACKGROUND}}`,
  `html.dark body:has(.lesson-shell){background-color:${EVEN_BACKGROUND}}`,
  // The lesson, story and Video finish screens (and the logo bar above a lesson's) are drawn bg-black in both themes.
  `.bg-black:is(.flex-col,.land-kb-hide){background-color:${EVEN_BACKGROUND}}`,
].join("\n");

export function EvenBackgroundStyle() {
  return <style>{css}</style>;
}
