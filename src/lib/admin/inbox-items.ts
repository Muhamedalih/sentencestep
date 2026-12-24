/**
 * One shape for everything that arrives (reports, support mail, suggestions, ratings), so the four tabs of
 * the admin inbox share one list and one reply box. Dependency-free: the pages, the client and the tests
 * all read it.
 */
export const INBOX_KINDS = ["reports", "mail", "suggestions", "ratings"] as const;
export type InboxKind = (typeof INBOX_KINDS)[number];

export interface InboxItem {
  id: string;
  /** Who wrote it; null when it can't be answered (a guest's rating without an address). */
  email: string | null;
  name: string | null;
  at: string;
  status: string;
  /** Where it came from: the page, the source, the subject. */
  context: string;
  body: string;
  /** A payment problem: someone may be waiting to use what they paid for. */
  payment?: boolean;
  stars?: number;
  isPublic?: boolean;
  displaySeconds?: number | null;
  /** Signed links to the pictures sent with it. */
  images?: string[];
  replySubject: string;
}

export const INBOX_LABEL: Record<InboxKind, string> = {
  reports: "التبليغات",
  mail: "الرسائل",
  suggestions: "الاقتراحات",
  ratings: "التقييمات",
};

export const INBOX_HREF: Record<InboxKind, string> = {
  reports: "/admin/reports",
  mail: "/admin/inbox",
  suggestions: "/admin/suggestions",
  ratings: "/admin/ratings",
};

/** Every state a row may have, per table, with its name on screen. */
export const INBOX_STATUSES: Record<InboxKind, readonly { value: string; label: string }[]> = {
  reports: [
    { value: "new", label: "جديد" },
    { value: "in_progress", label: "مقروء" },
    { value: "resolved", label: "تم الحل" },
    { value: "dismissed", label: "متجاهَل" },
  ],
  mail: [
    { value: "new", label: "جديدة" },
    { value: "read", label: "مقروءة" },
    { value: "replied", label: "أُجيب عنها" },
    { value: "archived", label: "مؤرشفة" },
  ],
  suggestions: [
    { value: "new", label: "جديد" },
    { value: "read", label: "مقروء" },
    { value: "planned", label: "سننفذه" },
    { value: "done", label: "نُفّذ" },
    { value: "dismissed", label: "مؤرشف" },
  ],
  ratings: [
    { value: "new", label: "جديد" },
    { value: "read", label: "مقروء" },
    { value: "replied", label: "أُجيب عنه" },
    { value: "archived", label: "مؤرشف" },
  ],
};

/** What "تم الحل" / "أرشفة" writes: the item leaves the list. */
export const CLOSED_STATUS: Record<InboxKind, string> = {
  reports: "resolved",
  mail: "archived",
  suggestions: "dismissed",
  ratings: "archived",
};

/** What "اعتبر الكل مقروءًا" writes: seen, still in the list. */
export const SEEN_STATUS: Record<InboxKind, string> = {
  reports: "in_progress",
  mail: "read",
  suggestions: "read",
  ratings: "read",
};

export function isInboxKind(value: unknown): value is InboxKind {
  return (INBOX_KINDS as readonly unknown[]).includes(value);
}

export function isStatusOf(kind: InboxKind, status: string): boolean {
  return INBOX_STATUSES[kind].some((option) => option.value === status);
}

/** Dealt with, so it only shows under "المنتهية". */
export function isClosed(kind: InboxKind, status: string): boolean {
  if (kind === "reports") return status === "resolved" || status === "dismissed";
  if (kind === "suggestions") return status === "done" || status === "dismissed";
  return status === "archived";
}

/** Unread payment problems first; everything else keeps its newest-first order. */
export function paymentsFirst(items: readonly InboxItem[]): InboxItem[] {
  const urgent = (item: InboxItem) => item.payment === true && item.status === "new";
  return [...items.filter(urgent), ...items.filter((item) => !urgent(item))];
}

export function replySubjectFor(subject: string): string {
  const trimmed = subject.trim();
  if (trimmed === "") return "Re: your message";
  return /^re:/i.test(trimmed) ? trimmed : `Re: ${trimmed}`;
}
