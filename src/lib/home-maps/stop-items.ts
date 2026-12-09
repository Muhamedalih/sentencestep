import { levelOfCefr, mapLevel, type MapLevel, type StopKind } from "@/lib/home-maps/model";
import type { PassageLevel } from "@/lib/passages/types";

/** One story, video or text that can stand as a stop. */
export interface StopItem {
  /** "kind:id", as it is saved (see pins.ts). */
  key: string;
  kind: StopKind;
  id: string;
  href: string;
  title: string;
  level: MapLevel;
  isFree: boolean;
}

/**
 * Everything that can be a stop, each kind in the order of its own page. The fourth level's stories
 * (Expert) are left out: the map has three levels.
 */
export function stopItems(from: {
  stories: readonly { id: string; title: string; level: number; isFree: boolean }[];
  videos: readonly { id: string; title: string; level: PassageLevel }[];
  texts: readonly { id: string; title: string; level: PassageLevel; isFree: boolean }[];
}): StopItem[] {
  return [
    ...from.stories
      .filter((story) => story.level <= 3)
      .map((story) => ({
        key: `story:${story.id}`,
        kind: "story" as const,
        id: story.id,
        href: `/learn/stories/${story.id}`,
        title: story.title,
        level: mapLevel(story.level),
        isFree: story.isFree,
      })),
    ...from.videos.map((video) => ({
      key: `video:${video.id}`,
      kind: "video" as const,
      id: video.id,
      href: `/learn/video/${video.id}`,
      title: video.title,
      level: levelOfCefr(video.level),
      isFree: true,
    })),
    ...from.texts.map((text) => ({
      key: `text:${text.id}`,
      kind: "text" as const,
      id: text.id,
      href: `/learn/passages/${text.id}`,
      title: text.title,
      level: levelOfCefr(text.level),
      isFree: text.isFree,
    })),
  ];
}
