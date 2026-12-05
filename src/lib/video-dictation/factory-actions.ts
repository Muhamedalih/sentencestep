"use server";

import { revalidatePath, revalidateTag } from "next/cache";

import { requireAdmin } from "@/lib/admin/access";
import { logAdminAction } from "@/lib/admin/audit-log";
import type { ActionResult } from "@/lib/admin/content-actions";
import { getCurrentUser } from "@/lib/supabase/auth";
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";

import { lessonFromRow, tidyStops } from "./factory";
import { checkFactoryLesson, evidenceFrom, type CheckedSentence } from "./factory-checks";
import { isVideoLevel, parseQueueRequest, parseSentenceEdits } from "./factory-input";
import { VIDEO_FACTORY_CACHE_TAG } from "./factory-store";
import type { VideoLesson } from "./types";

/**
 * Admin > Video factory's actions. Every one is Admin-only (here, and again by row-level security for a
 * session; the writes go through the service role after the check, like the other video tools), takes
 * client input it checks again, and goes to the audit log (the row's id and the YouTube id, never more).
 */

const NOT_ALLOWED = "You don't have permission to do that.";
const NOT_READY = "The video factory is not set up on this server (no service role).";
const NO_TABLE = "The video factory's table is not in the database yet (migration 20250363000000).";

function isMissingTable(error: { code?: string } | null): boolean {
  return error?.code === "PGRST205" || error?.code === "42P01";
}

/** The library and the practice pages list published factory lessons: drop their cached copies. */
function refreshLibrary(): void {
  revalidateTag(VIDEO_FACTORY_CACHE_TAG);
  revalidatePath("/learn/video");
  revalidatePath("/learn/video/[id]", "page");
}

async function gate(): Promise<string | null> {
  if (await requireAdmin()) return NOT_ALLOWED;
  if (!isServiceRoleConfigured()) return NOT_READY;
  return null;
}

/** Puts a YouTube link in the queue; the PC worker picks it up. */
export async function queueFactoryVideoAction(input: unknown): Promise<ActionResult> {
  const blocked = await gate();
  if (blocked) return { error: blocked };
  const request = parseQueueRequest(input);
  if (!request)
    return { error: "That is not a YouTube link, a level or a time range the factory can use." };

  const supabase = createServiceRoleClient();
  const { data: open } = await supabase
    .from("video_factory")
    .select("id")
    .eq("youtube_id", request.youtubeId)
    .in("status", ["queued", "working"])
    .limit(1);
  if (open && open.length > 0) return { error: "This video is already in the queue." };

  const user = await getCurrentUser();
  const { data, error } = await supabase
    .from("video_factory")
    .insert({
      youtube_id: request.youtubeId,
      level: request.level,
      clip_from: request.from,
      clip_to: request.to,
      text_from: request.textFrom,
      status: "queued",
      step: "Waiting for your PC",
      created_by: user?.id ?? null,
    })
    .select("id")
    .single();
  if (error) {
    console.error("[video-factory] queue failed", error);
    return { error: isMissingTable(error) ? NO_TABLE : "Could not add the video to the queue." };
  }
  void logAdminAction("video_factory.queued", "video_factory", data.id, {
    youtubeId: request.youtubeId,
  });
  revalidatePath("/admin/video/factory");
  return { success: "Added to the queue. Your PC will start on it within half a minute." };
}

async function readRow(id: string) {
  const { data, error } = await createServiceRoleClient()
    .from("video_factory")
    .select("id, youtube_id, status, lesson, word_starts, audience, evidence")
    .eq("id", id)
    .maybeSingle();
  if (error) console.error("[video-factory] read failed", error);
  return data;
}

function isUuid(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f-]{36}$/i.test(value);
}

function reportFor(lesson: VideoLesson, wordStarts: unknown, evidence: unknown) {
  const starts = (wordStarts ?? {}) as Record<string, number[] | undefined>;
  const sentences: CheckedSentence[] = lesson.sentences.map((s) => ({
    id: s.id,
    startSeconds: s.startSeconds,
    endSeconds: s.endSeconds,
    en: s.en,
    starts: starts[s.id] ?? null,
  }));
  return checkFactoryLesson(sentences, evidenceFrom(evidence));
}

/**
 * Lists a checked lesson in the Video library for Admins (those the "videoFactory" permission is open
 * to). Only with the Admin's own approval (the "I reviewed every red spot" box) and only when the four
 * checks pass again here on the server.
 */
export async function publishFactoryVideoAction(
  id: unknown,
  level: unknown,
  approved?: unknown,
): Promise<ActionResult> {
  const blocked = await gate();
  if (blocked) return { error: blocked };
  if (!isUuid(id) || !isVideoLevel(level)) return { error: "Unknown video." };
  if (approved !== true) return { error: "Tick “I reviewed every red spot” first." };
  const row = await readRow(id);
  if (!row || (row.status !== "ready" && row.status !== "published"))
    return { error: "This video is not ready." };
  const lesson = tidyStops({ ...(row.lesson as VideoLesson), level });
  // The same check the library makes when it reads the row: a lesson it would drop is never published.
  if (!lessonFromRow({ lesson, word_starts: row.word_starts, audience: row.audience })) {
    return { error: "This lesson does not pass the checks (overlapping or empty sentences)." };
  }
  const report = reportFor(lesson, row.word_starts, row.evidence);
  if (!report.passed)
    return { error: `Not all checks pass yet (score ${report.score}). Fix or mark the red spots.` };
  const { error } = await createServiceRoleClient()
    .from("video_factory")
    .update({
      lesson,
      status: "published",
      published_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) {
    console.error("[video-factory] publish failed", error);
    return { error: "Could not publish." };
  }
  void logAdminAction("video_factory.published", "video_factory", id, {
    youtubeId: row.youtube_id,
    level,
  });
  refreshLibrary();
  revalidatePath("/admin/video/factory");
  return { success: "Published for Admins. It is in the Video library now." };
}

/** Takes a published lesson out of the library again (back to "ready to check"). */
export async function unpublishFactoryVideoAction(id: unknown): Promise<ActionResult> {
  const blocked = await gate();
  if (blocked) return { error: blocked };
  if (!isUuid(id)) return { error: "Unknown video." };
  const { error } = await createServiceRoleClient()
    .from("video_factory")
    .update({ status: "ready", published_at: null, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "published");
  if (error) return { error: "Could not take it out of the library." };
  void logAdminAction("video_factory.unpublished", "video_factory", id);
  refreshLibrary();
  revalidatePath("/admin/video/factory");
  return { success: "Taken out of the library." };
}

/** Deletes a row (a failed one, one the Admin does not want, or a queued one not started yet). */
export async function deleteFactoryVideoAction(id: unknown): Promise<ActionResult> {
  const blocked = await gate();
  if (blocked) return { error: blocked };
  if (!isUuid(id)) return { error: "Unknown video." };
  const { error } = await createServiceRoleClient().from("video_factory").delete().eq("id", id);
  if (error) return { error: "Could not delete." };
  void logAdminAction("video_factory.deleted", "video_factory", id);
  refreshLibrary();
  revalidatePath("/admin/video/factory");
  return { success: "Deleted." };
}

/** Puts a failed video back in the queue. */
export async function retryFactoryVideoAction(id: unknown): Promise<ActionResult> {
  const blocked = await gate();
  if (blocked) return { error: blocked };
  if (!isUuid(id)) return { error: "Unknown video." };
  const { error } = await createServiceRoleClient()
    .from("video_factory")
    .update({
      status: "queued",
      error: null,
      step: "Waiting for your PC",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("status", "failed");
  if (error) return { error: "Could not retry." };
  revalidatePath("/admin/video/factory");
  return { success: "Back in the queue." };
}

/**
 * Saves the Admin's corrections from the check panel: a sentence's English and its word starts (a
 * nudged word). Sentences not sent keep what they had.
 */
export async function saveFactoryEditsAction(id: unknown, edits: unknown): Promise<ActionResult> {
  const blocked = await gate();
  if (blocked) return { error: blocked };
  if (!isUuid(id)) return { error: "Unknown video." };
  const row = await readRow(id);
  if (!row?.lesson || (row.status !== "ready" && row.status !== "published"))
    return { error: "This video is not ready." };
  const lesson = row.lesson as VideoLesson;
  const parsed = parseSentenceEdits(edits, lesson.sentences);
  if (!parsed) return { error: "These changes could not be read." };

  const byId = new Map(parsed.map((edit) => [edit.id, edit]));
  const starts = { ...((row.word_starts ?? {}) as Record<string, number[]>) };
  const sentences = lesson.sentences.flatMap((sentence) => {
    const edit = byId.get(sentence.id);
    if (!edit) return [sentence];
    if (edit.remove) {
      delete starts[sentence.id];
      return [];
    }
    if (edit.wordStarts) starts[sentence.id] = edit.wordStarts;
    else if (edit.en !== sentence.en) delete starts[sentence.id];
    // New words: the meanings are rebuilt (empty) when the row is read.
    return [
      edit.en === sentence.en ? sentence : { ...sentence, en: edit.en, wordTranslations: [] },
    ];
  });
  if (sentences.length === 0) return { error: "A lesson needs at least one sentence." };
  const next = tidyStops({ ...lesson, sentences });
  if (!lessonFromRow({ lesson: next, word_starts: starts, audience: row.audience })) {
    return { error: "After these changes the lesson does not pass the checks." };
  }
  const { error } = await createServiceRoleClient()
    .from("video_factory")
    .update({ lesson: next, word_starts: starts, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { error: "Could not save." };
  void logAdminAction("video_factory.edited", "video_factory", id, { sentences: parsed.length });
  if (row.status === "published") refreshLibrary();
  revalidatePath("/admin/video/factory");
  return { success: "Saved." };
}

/** Marks a spot of the checks "OK as it is" (or takes the mark back). Blockers cannot be marked. */
export async function markFactorySpotAction(
  id: unknown,
  key: unknown,
  ok: unknown,
): Promise<ActionResult> {
  const blocked = await gate();
  if (blocked) return { error: blocked };
  if (!isUuid(id) || typeof key !== "string" || key.length > 300 || typeof ok !== "boolean")
    return { error: "Unknown spot." };
  if (key.startsWith("3:") || key.startsWith("4:outside:"))
    return { error: "This one has to be fixed." };
  const row = await readRow(id);
  if (!row?.lesson) return { error: "This video is not ready." };
  const evidence = evidenceFrom(row.evidence) ?? { text: "speech" as const };
  const marks = new Set(evidence.ok ?? []);
  if (ok) marks.add(key);
  else marks.delete(key);
  const { error } = await createServiceRoleClient()
    .from("video_factory")
    .update({ evidence: { ...evidence, ok: [...marks] }, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { error: isMissingTable(error) ? NO_TABLE : "Could not save." };
  revalidatePath("/admin/video/factory");
  return { success: ok ? "Marked OK." : "Mark taken back." };
}

/**
 * Adds a caption line that no sentence has, at the captions' own times (no word times: it shows on
 * check 4 until it is marked OK). It is put in its place by time; the stops are tidied after.
 */
export async function addFactorySentenceAction(id: unknown, line: unknown): Promise<ActionResult> {
  const blocked = await gate();
  if (blocked) return { error: blocked };
  const raw = line as { start?: unknown; end?: unknown; en?: unknown } | null;
  if (
    !isUuid(id) ||
    !raw ||
    typeof raw.start !== "number" ||
    typeof raw.end !== "number" ||
    !(raw.end > raw.start) ||
    raw.start < 0 ||
    typeof raw.en !== "string"
  )
    return { error: "That line could not be read." };
  const en = raw.en.replace(/\s+/g, " ").trim().slice(0, 300);
  if (!en) return { error: "That line is empty." };
  const row = await readRow(id);
  if (!row?.lesson || (row.status !== "ready" && row.status !== "published"))
    return { error: "This video is not ready." };
  const lesson = row.lesson as VideoLesson;
  const used = new Set(lesson.sentences.map((s) => s.id));
  let n = lesson.sentences.length + 1;
  while (used.has(`${lesson.id}-s${n}`)) n += 1;
  const sentence = {
    id: `${lesson.id}-s${n}`,
    startSeconds: raw.start,
    endSeconds: raw.end,
    en,
    ar: "",
    wordTranslations: [],
  };
  const sentences = [...lesson.sentences, sentence].sort((a, b) => a.startSeconds - b.startSeconds);
  // The sentence before it stops where the new one starts.
  const at = sentences.indexOf(sentence);
  const before = sentences[at - 1];
  if (before && before.endSeconds > sentence.startSeconds) {
    if (sentence.startSeconds <= before.startSeconds)
      return { error: "No room for that line there." };
    sentences[at - 1] = { ...before, endSeconds: sentence.startSeconds };
  }
  const next = tidyStops({ ...lesson, sentences });
  if (!lessonFromRow({ lesson: next, word_starts: row.word_starts, audience: row.audience }))
    return { error: "With that line the lesson does not pass the checks." };
  const { error } = await createServiceRoleClient()
    .from("video_factory")
    .update({ lesson: next, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { error: "Could not save." };
  void logAdminAction("video_factory.edited", "video_factory", id, { added: 1 });
  if (row.status === "published") refreshLibrary();
  revalidatePath("/admin/video/factory");
  return { success: "Line added." };
}
