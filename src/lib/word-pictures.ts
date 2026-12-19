/**
 * Word pictures (permission wordPictures, Admins only for now): a small flat drawing for an English
 * word of the Words section, shown on the screen where the word is met. The trial covers twelve
 * Family words; each drawing is a 512 px webp with a transparent background in
 * public/word-pictures/<word>.webp, drawn with FLUX.1 schnell (Apache 2.0) from our own descriptions,
 * so no one else holds rights to them. A word with no drawing shows the screen as before.
 */
const WORDS_WITH_PICTURE: ReadonlySet<string> = new Set([
  "aunt",
  "uncle",
  "cousin",
  "niece",
  "nephew",
  "grandmother",
  "grandfather",
  "parents",
  "twin",
  "husband",
  "in-laws",
  "relative",
]);

/** The drawing's address for this word, or null when it has none. */
export function wordPictureUrl(word: string): string | null {
  const key = word.trim().toLowerCase();
  return WORDS_WITH_PICTURE.has(key) ? `/word-pictures/${encodeURIComponent(key)}.webp` : null;
}
