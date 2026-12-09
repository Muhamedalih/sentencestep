import { applyLevelOrder, flattenSections } from "@/lib/video-dictation/arrange";
import type { VideoArrangement } from "@/lib/video-dictation/arrange";
import { arrangeVideoLessons, getVideoLessons } from "@/lib/video-dictation/content";

/** The video lessons in the order the library shows them. */
export function orderedVideos(arrangement: VideoArrangement | null) {
  const lessons = getVideoLessons();
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  return applyLevelOrder(
    flattenSections(arrangeVideoLessons(lessons, arrangement)),
    arrangement?.levelOrder,
  ).flatMap((id) => byId.get(id) ?? []);
}
