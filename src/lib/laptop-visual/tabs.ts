/** The tabs of the laptop's top bar (permission laptopVisual), by address: which section, and which of its pages. */
export type LaptopTabKey =
  | "home"
  | "stories"
  | "lessons"
  | "texts"
  | "series"
  | "road"
  | "topics"
  | "seriesWords"
  | "rules"
  | "video"
  | "progress";

export interface LaptopTab {
  key: LaptopTabKey;
  href: string;
}

const under = (pathname: string, base: string) =>
  pathname === base || pathname.startsWith(`${base}/`);

export function laptopTabs(
  pathname: string,
  /** `?tab=` of the words page. */
  tab: string | null,
  open: { series: boolean; seriesWords: boolean; rules: boolean },
): { active: LaptopTabKey | null; tabs: LaptopTab[] } {
  if (pathname === "/learn") return { active: "home", tabs: [{ key: "home", href: "/learn" }] };
  if (under(pathname, "/learn/video"))
    return { active: "video", tabs: [{ key: "video", href: "/learn/video" }] };
  if (pathname === "/learn/progress")
    return { active: "progress", tabs: [{ key: "progress", href: "/learn/progress" }] };
  const lessons = under(pathname, "/learn/path") || under(pathname, "/learn/normal");
  if (lessons || under(pathname, "/learn/stories"))
    return {
      active: lessons ? "lessons" : "stories",
      tabs: [
        { key: "stories", href: "/learn/stories" },
        { key: "lessons", href: "/learn/path" },
      ],
    };
  if (under(pathname, "/learn/passages"))
    return {
      active: open.series && under(pathname, "/learn/passages/series") ? "series" : "texts",
      tabs: [
        { key: "texts", href: "/learn/passages" },
        ...(open.series ? [{ key: "series" as const, href: "/learn/passages/series" }] : []),
      ],
    };
  const rules = under(pathname, "/learn/rules");
  const lists = under(pathname, "/learn/word-lists");
  if (rules || lists || under(pathname, "/learn/words"))
    return {
      active: rules
        ? "rules"
        : !lists
          ? null
          : pathname !== "/learn/word-lists" || tab === "topics" || tab === "core"
            ? "topics"
            : tab === "series" && open.seriesWords
              ? "seriesWords"
              : "road",
      tabs: [
        { key: "road", href: "/learn/word-lists" },
        { key: "topics", href: "/learn/word-lists?tab=topics" },
        ...(open.seriesWords
          ? [{ key: "seriesWords" as const, href: "/learn/word-lists?tab=series" }]
          : []),
        ...(open.rules ? [{ key: "rules" as const, href: "/learn/rules" }] : []),
      ],
    };
  return { active: null, tabs: [] };
}
