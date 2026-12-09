"use server";

import { revalidatePath, revalidateTag } from "next/cache";

import { requireAdmin } from "@/lib/admin/access";
import { logAdminAction } from "@/lib/admin/audit-log";
import { getHomeLessons } from "@/lib/content";
import { sanitizeFeatureConfig } from "@/lib/features/config";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { NO_STOP, sanitizePlaces, type StopPin } from "@/lib/home-maps/pins";
import { stopItems, type StopItem } from "@/lib/home-maps/stop-items";
import { orderedVideos } from "@/lib/home-maps/videos";
import { fetchPassageSummaries } from "@/lib/passages/queries";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import { createClient } from "@/lib/supabase/server";
import { getVideoArrangement } from "@/lib/video-dictation/arrangement-store";

async function allItems(): Promise<StopItem[]> {
  const [features, { storiesUnits }, texts, arrangement] = await Promise.all([
    getEffectiveFeatures(),
    getHomeLessons(),
    fetchPassageSummaries(),
    getVideoArrangement(),
  ]);
  return stopItems({
    stories: storiesUnits,
    videos: features.rollouts.videoDictation ? orderedVideos(arrangement) : [],
    texts,
  });
}

/** The settings document as it is now, not the share-cached copy: it is saved back whole. */
async function readSettings() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("feature_settings")
    .select("config")
    .eq("id", 1)
    .maybeSingle();
  if (error || !data) return null;
  return { supabase, config: sanitizeFeatureConfig(data.config) };
}

const knownSeries = (seriesId: unknown): seriesId is string =>
  typeof seriesId === "string" && PASSAGE_SERIES.some((series) => series.id === seriesId);

/** What the Admin's stops editor opens with: the series' six places and everything that can fill them. */
export async function loadMapStopsAction(
  seriesId: string,
): Promise<{ places: StopPin[]; items: StopItem[] } | null> {
  if ((await requireAdmin()) || !knownSeries(seriesId)) return null;
  try {
    const [settings, items] = await Promise.all([readSettings(), allItems()]);
    if (!settings) return null;
    const known = new Set(items.map((item) => item.key));
    // A thing that no longer exists reads as automatic, as it does on the map.
    const places = sanitizePlaces(settings.config.mapStops[seriesId]).map((place) =>
      place === NO_STOP || (place && known.has(place)) ? place : null,
    );
    return { places, items };
  } catch (error) {
    console.error("[home-maps] loadMapStopsAction failed", error);
    return null;
  }
}

/**
 * Saves the six places of one series for everyone who sees the map. Admin-only here and again by
 * row-level security. Everything is client input, so the shape and every id are checked again.
 */
export async function saveMapStopsAction(
  seriesId: string,
  input: unknown,
): Promise<{ ok: boolean }> {
  if ((await requireAdmin()) || !knownSeries(seriesId)) return { ok: false };
  try {
    const [settings, items] = await Promise.all([readSettings(), allItems()]);
    const known = new Set(items.map((item) => item.key));
    const places = sanitizePlaces(input);
    if (!settings || places.some((place) => place && place !== NO_STOP && !known.has(place))) {
      return { ok: false };
    }
    const { supabase, config } = settings;
    if (places.some((place) => place !== null)) config.mapStops[seriesId] = places;
    else delete config.mapStops[seriesId];
    // `.select` so a write row-level security refused (no row, no error) is not taken for a save.
    const { data, error } = await supabase
      .from("feature_settings")
      .update({ config, updated_at: new Date().toISOString() })
      .eq("id", 1)
      .select("id");
    if (error || !data?.length) {
      console.error("[home-maps] saveMapStopsAction failed", error);
      return { ok: false };
    }
    void logAdminAction("map_stops.updated", "passage_series", seriesId, { places });
    revalidateTag("feature-settings");
    revalidatePath("/learn");
    return { ok: true };
  } catch (error) {
    console.error("[home-maps] saveMapStopsAction failed", error);
    return { ok: false };
  }
}
