/** The state of a video in the factory's queue, in Arabic (Home and the factory page). */
export const FACTORY_STATE_AR: Record<
  "queued" | "working" | "ready" | "published" | "failed",
  { label: string; tone?: "ok" | "red" }
> = {
  queued: { label: "في الانتظار" },
  working: { label: "يعمل عليه حاسوبك" },
  ready: { label: "جاهز للفحص", tone: "red" },
  published: { label: "منشور للأدمن", tone: "ok" },
  failed: { label: "لم ينجح", tone: "red" },
};
