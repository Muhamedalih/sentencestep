import { isPassageWordGroupId } from "@/lib/passages/ids";

/**
 * Whether a word group may be opened from the learner's own screens (the topic page, the rounds, the
 * word list), given its status and who is asking.
 *
 * A published topic: anyone (its lock screen then decides who reads the words). A DRAFT topic: an
 * admin only, so the new topics can be tried in the learner's own rounds, exactly as a learner will
 * meet them, before they are published (the row-level rule already hides a draft from everyone who
 * is not an admin; this keeps the rule in the code too). The one exception is a German topic (id
 * de-..., permission germanTrack) for a viewer German is open to: German topics stay drafts in the table. A passage's own word list (id
 * passage-...) is a draft for good and stays closed to everyone here; an admin reads it through the
 * admin preview. An archived topic is closed to all.
 */
export function canOpenWordGroup(
  group: { id: string; status: string },
  viewerIsAdmin: boolean,
  /** German is open to this viewer (see isGermanOpen); only a German topic is opened by it. */
  germanOpen = false,
): boolean {
  if (group.status === "published") return true;
  if (group.status === "draft") {
    if (isPassageWordGroupId(group.id)) return false;
    return viewerIsAdmin || (germanOpen && group.id.startsWith("de-"));
  }
  return false;
}

/**
 * The statuses the unpublished-topics read asks for. English: drafts alone. German (ids de-..., permission
 * germanTrack): drafts AND published ones, because the permission, not the status, opens a German topic.
 * Asking for drafts alone emptied the German Words page for everyone when the topics were set to
 * published in the table; archived ones stay out.
 */
export function unlistedTopicStatuses(language: "en" | "de"): Array<"draft" | "published"> {
  return language === "de" ? ["draft", "published"] : ["draft"];
}
