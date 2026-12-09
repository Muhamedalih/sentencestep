/**
 * The pictures a learner adds to a feature suggestion (permission profileV2). Server side only: it
 * loads `sharp` only when a picture is actually processed. Every picture is re-encoded as WebP,
 * turned the right way up, without its metadata (a phone photo's location never gets stored), and
 * no larger than 1600 pixels on its long side.
 */

export const SUGGESTION_BUCKET = "feature-suggestions";
export const MAX_SUGGESTION_IMAGES = 3;
/** The largest picture a learner may pick (a phone photo is 2–6 MB). */
export const MAX_SUGGESTION_IMAGE_BYTES = 10 * 1024 * 1024;
export const MAX_SUGGESTION_LENGTH = 2000;
const MAX_INPUT_PIXELS = 50_000_000;
const LONG_SIDE = 1600;

export class SuggestionImageError extends Error {}

export async function makeSuggestionImage(input: Buffer): Promise<Buffer> {
  const { default: sharp } = await import("sharp");
  try {
    const meta = await sharp(input, { limitInputPixels: MAX_INPUT_PIXELS }).metadata();
    if (!meta.width || !meta.height) throw new SuggestionImageError("unreadable");
    return await sharp(input, { limitInputPixels: MAX_INPUT_PIXELS })
      .rotate()
      .resize(LONG_SIDE, LONG_SIDE, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
  } catch {
    throw new SuggestionImageError("unreadable");
  }
}
