import "server-only";

import { unstable_cache } from "next/cache";

import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";

import { getVideoLessons } from "./content";
import { type FactoryLesson, lessonFromRow, mergeLessons } from "./factory";
import type { VideoLesson } from "./types";

/** Revalidated when an Admin publishes, unpublishes or edits a factory lesson. */
export const VIDEO_FACTORY_CACHE_TAG = "video-factory";

async function readPublished(): Promise<FactoryLesson[]> {
  const { data, error } = await createServiceRoleClient()
    .from("video_factory")
    .select("lesson, word_starts, audience")
    .eq("status", "published")
    .order("published_at", { ascending: true });
  // No table yet is the same as no factory lesson: the library lists the lessons in its files.
  if (error && (error.code === "PGRST205" || error.code === "42P01")) return [];
  if (error) throw error;
  return (data ?? []).flatMap((row) => {
    const lesson = lessonFromRow(row);
    return lesson ? [lesson] : [];
  });
}

/** The published factory lessons, one share-cached read for every visitor (it changes only when an Admin acts). */
const readPublishedCached = unstable_cache(readPublished, ["video-factory"], {
  tags: [VIDEO_FACTORY_CACHE_TAG],
  revalidate: 60,
});

/** The published factory lessons; anything that goes wrong reads as "none", never as an error. */
export async function getFactoryLessons(): Promise<FactoryLesson[]> {
  if (!isServiceRoleConfigured()) return [];
  try {
    return await readPublishedCached();
  } catch (error) {
    console.error(
      "[video] couldn't read the factory's lessons; only the files' lessons are listed",
      error,
    );
    return [];
  }
}

/**
 * The lessons this viewer's library lists: the files' lessons, then the published factory lessons
 * (the Admins-only ones only when `factory`, the viewer's "videoFactory" permission, is open).
 */
export async function getLibraryLessons(factory: boolean): Promise<VideoLesson[]> {
  return mergeLessons(getVideoLessons(), await getFactoryLessons(), factory);
}

/** Every lesson anyone may have open (files and every published factory lesson): to check a video id. */
export async function getAllLessons(): Promise<VideoLesson[]> {
  return mergeLessons(getVideoLessons(), await getFactoryLessons(), true);
}

/** The ids of getAllLessons. */
export async function allVideoIds(): Promise<Set<string>> {
  return new Set((await getAllLessons()).map((lesson) => lesson.id));
}
