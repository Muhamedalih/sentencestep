/**
 * The stops of the phone's series map an Admin chose by hand. A series has six places (after episode 1,
 * after episode 2, ...). Each is left to the automatic rule (null), emptied ("none"), or holds one
 * story, video or text as "kind:id". Saved inside the feature settings document (FeatureConfig.mapStops),
 * which needs no migration. Pure and client-safe.
 */

export const PIN_PLACES = 6;
export const NO_STOP = "none";

/** null = automatic, "none" = no stop here, else "story:<id>", "video:<id>" or "text:<id>". */
export type StopPin = string | null;
/** By series id; a series that is not here is all automatic. */
export type MapStopPins = Record<string, StopPin[]>;

const SERIES_ID = /^[a-z0-9-]{1,80}$/;
const PIN = /^(story|video|text):[A-Za-z0-9_-]{1,120}$/;

/** Six places, anything that is not a pin read as automatic. A thing chosen twice stands once. */
export function sanitizePlaces(raw: unknown): StopPin[] {
  const list: unknown[] = Array.isArray(raw) ? raw : [];
  const seen = new Set<string>();
  return Array.from({ length: PIN_PLACES }, (_, index) => {
    const value = list[index];
    if (value === NO_STOP) return NO_STOP;
    if (typeof value !== "string" || !PIN.test(value) || seen.has(value)) return null;
    seen.add(value);
    return value;
  });
}

export function sanitizePins(raw: unknown): MapStopPins {
  const pins: MapStopPins = {};
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return pins;
  for (const [seriesId, value] of Object.entries(raw).slice(0, 100)) {
    if (!SERIES_ID.test(seriesId)) continue;
    const places = sanitizePlaces(value);
    if (places.some((place) => place !== null)) pins[seriesId] = places;
  }
  return pins;
}
