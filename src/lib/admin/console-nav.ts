/**
 * The admin console's map (approved mock-up of 2026-12-24): the sections used every day,
 * and every other page under "tools". Dependency-free, so the side menu, the phone's bar, the tools
 * page and the tests share it.
 */
export type SectionId = "home" | "premium" | "payments" | "inbox" | "video" | "messages" | "tools";

export interface ConsoleSection {
  id: SectionId;
  label: string;
  /** The shorter name under the phone's icon. */
  shortLabel: string;
  href: string;
  /** The routes that belong to it, besides `href`. */
  owns: readonly string[];
  /** In the phone's bottom bar. The others (Premium, the sent messages) are on top of "المزيد". */
  onPhoneBar: boolean;
  /** /admin/video/* is the only part of the console served with YouTube in its CSP, so it needs a full page load. */
  fullLoad?: boolean;
}

export const CONSOLE_SECTIONS: readonly ConsoleSection[] = [
  {
    id: "home",
    label: "الرئيسية",
    shortLabel: "الرئيسية",
    href: "/admin",
    owns: ["/admin/subscribe-window"],
    onPhoneBar: true,
  },
  {
    id: "premium",
    label: "البريميوم",
    shortLabel: "البريميوم",
    href: "/admin/premium",
    owns: [],
    onPhoneBar: false,
  },
  {
    id: "payments",
    label: "الدفع",
    shortLabel: "الدفع",
    href: "/admin/payments",
    owns: ["/admin/egypt-wallet", "/admin/binance-pay"],
    onPhoneBar: true,
  },
  {
    id: "inbox",
    label: "الوارد",
    shortLabel: "الوارد",
    href: "/admin/reports",
    owns: ["/admin/inbox", "/admin/suggestions", "/admin/ratings"],
    onPhoneBar: true,
  },
  {
    id: "video",
    label: "صناعة الفيديو",
    shortLabel: "الفيديو",
    href: "/admin/video/factory",
    owns: ["/admin/video"],
    onPhoneBar: true,
    fullLoad: true,
  },
  {
    id: "messages",
    label: "الرسائل المرسلة",
    shortLabel: "المرسلة",
    href: "/admin/messages",
    owns: [],
    onPhoneBar: false,
  },
  {
    id: "tools",
    label: "باقي الأدوات",
    shortLabel: "المزيد",
    href: "/admin/tools",
    owns: [],
    onPhoneBar: true,
  },
];

export interface ConsoleTool {
  label: string;
  /** The page's own English title, so it is found by either name. */
  english: string;
  href: string;
}

export interface ConsoleToolGroup {
  title: string;
  /** False for the pages an editor may open too (see ADMIN_ONLY_SEGMENTS in the middleware). */
  tools: readonly (ConsoleTool & { editor?: boolean })[];
}

export const CONSOLE_TOOLS: readonly ConsoleToolGroup[] = [
  {
    title: "المحتوى",
    tools: [
      { label: "الدروس والقصص", english: "Content", href: "/admin/content", editor: true },
      { label: "المستويات", english: "Levels", href: "/admin/levels", editor: true },
      { label: "المكتبة", english: "Library", href: "/admin/library", editor: true },
      {
        label: "التصنيفات",
        english: "Categories",
        href: "/admin/library/categories",
        editor: true,
      },
      { label: "قوائم الكلمات", english: "Word Lists", href: "/admin/word-lists", editor: true },
      { label: "الترجمات", english: "Translations", href: "/admin/translations", editor: true },
      { label: "النصوص", english: "Passages", href: "/admin/passages" },
      { label: "الأصوات", english: "Voice", href: "/admin/voice" },
    ],
  },
  {
    title: "من يرى ماذا، والشكل",
    tools: [
      { label: "الصلاحيات", english: "Permissions", href: "/admin/permissions" },
      { label: "المزايا", english: "Features", href: "/admin/features" },
      { label: "الوصول المجاني", english: "Free access", href: "/admin/free-access" },
      { label: "الألوان", english: "Color settings", href: "/admin/color-settings" },
      { label: "الخطوط", english: "Fonts", href: "/admin/lesson-fonts" },
      { label: "صوت الكتابة", english: "Typing sound", href: "/admin/typing-sound" },
      { label: "نهاية الدرس", english: "Lesson completion", href: "/admin/lesson-completion" },
      { label: "بطاقة البداية", english: "Onboarding card", href: "/admin/onboarding-card" },
    ],
  },
  {
    title: "الأرقام والحملات",
    tools: [
      { label: "أول زيارة", english: "First visit", href: "/admin/first-visit" },
      { label: "الإشعارات", english: "Notifications", href: "/admin/notifications" },
      { label: "إعلان المسلسلات", english: "Announcement", href: "/admin/announcement" },
      { label: "تذكير الاشتراك", english: "Subscribe reminder", href: "/admin/subscribe-reminder" },
      { label: "شريط البريميوم", english: "Premium strip", href: "/admin/premium-strip" },
      { label: "قفل الحلقة", english: "Episode lock", href: "/admin/episode-lock" },
      { label: "الجمعة السوداء", english: "Black Friday", href: "/admin/black-friday" },
      { label: "الألمانية", english: "German", href: "/admin/german" },
    ],
  },
  {
    title: "النظام",
    tools: [
      { label: "المستخدمون والأدوار", english: "Users", href: "/admin/users" },
      { label: "سجل التغييرات", english: "Audit log", href: "/admin/audit-log" },
    ],
  },
];

/** The tools this person may open: an editor gets the content pages only. */
export function toolsFor(fullAdmin: boolean): ConsoleToolGroup[] {
  return CONSOLE_TOOLS.map((group) => ({
    ...group,
    tools: group.tools.filter((tool) => fullAdmin || tool.editor),
  })).filter((group) => group.tools.length > 0);
}

/** True for the route itself and what is under it, never for a sibling that only starts the same way. */
function under(pathname: string, route: string): boolean {
  return pathname === route || pathname.startsWith(`${route}/`);
}

/** Which section a page belongs to. Everything that is in none of the others is a tool. */
export function sectionOf(pathname: string): SectionId {
  if (pathname === "/admin") return "home";
  const found = CONSOLE_SECTIONS.find((section) =>
    // Every admin page is under Home's own address, so Home has only the pages it names.
    [...(section.id === "home" ? [] : [section.href]), ...section.owns].some((route) =>
      under(pathname, route),
    ),
  );
  return found?.id ?? "tools";
}

/** True when `tool` matches what was typed, in Arabic or in English. */
export function toolMatches(tool: ConsoleTool, typed: string): boolean {
  const query = typed.trim().toLowerCase();
  return query === "" || `${tool.label} ${tool.english}`.toLowerCase().includes(query);
}
