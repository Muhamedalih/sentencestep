import "server-only";

import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";

import { evidenceFrom, type FactoryEvidence } from "./factory-checks";
import type { VideoLesson } from "./types";

/** One row of the queue as Admin > Video factory shows it. */
export interface FactoryItem {
  id: string;
  youtubeId: string;
  level: string;
  status: "queued" | "working" | "ready" | "published" | "failed";
  step: string | null;
  error: string | null;
  createdAt: string;
  seconds: number | null;
  audience: string;
  lesson: VideoLesson | null;
  wordStarts: Record<string, number[]>;
  review: Record<string, string[]>;
  /** The PC's captions and speech stretches for the checks (null: made before the checks existed). */
  evidence: FactoryEvidence | null;
}

export interface FactoryState {
  /** False when the table is missing (the migration is not applied) or the server has no service role. */
  ready: boolean;
  items: FactoryItem[];
  /** When the PC worker last checked in (ISO), or null when it never has. */
  workerSeenAt: string | null;
}

/** The queue, newest first (the last 60), and the worker's last sign of life. Admin page only. */
export async function readFactoryState(): Promise<FactoryState> {
  if (!isServiceRoleConfigured()) return { ready: false, items: [], workerSeenAt: null };
  const supabase = createServiceRoleClient();
  const [rows, worker] = await Promise.all([
    supabase
      .from("video_factory")
      .select(
        "id, youtube_id, level, status, step, error, created_at, seconds, audience, lesson, word_starts, review, evidence",
      )
      .order("created_at", { ascending: false })
      .limit(60),
    supabase
      .from("video_factory_worker")
      .select("seen_at")
      .order("seen_at", { ascending: false })
      .limit(1),
  ]);
  if (rows.error) {
    console.error("[video-factory] read failed", rows.error);
    return { ready: false, items: [], workerSeenAt: null };
  }
  return {
    ready: true,
    workerSeenAt: worker.data?.[0]?.seen_at ?? null,
    items: (rows.data ?? []).map((row) => ({
      id: row.id,
      youtubeId: row.youtube_id,
      level: row.level,
      status: row.status,
      step: row.step,
      error: row.error,
      createdAt: row.created_at,
      seconds: row.seconds,
      audience: row.audience,
      lesson: (row.lesson as VideoLesson | null) ?? null,
      wordStarts: (row.word_starts as Record<string, number[]> | null) ?? {},
      review: (row.review as Record<string, string[]> | null) ?? {},
      evidence: evidenceFrom(row.evidence),
    })),
  };
}
