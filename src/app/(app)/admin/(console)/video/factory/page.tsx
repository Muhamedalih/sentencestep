import type { Metadata } from "next";

import { VideoFactory } from "@/components/video-dictation/video-factory";
import { readFactoryState } from "@/lib/video-dictation/factory-admin";

export const metadata: Metadata = { title: "Video factory" };

/** Always read fresh: the queue moves while the PC works. */
export const dynamic = "force-dynamic";

/**
 * Admin > Video factory (admins only, like every /admin/video route: see ADMIN_ONLY_SEGMENTS in the
 * middleware, which also serves this route with YouTube in its CSP): paste a YouTube link, the owner's
 * PC writes the English and times every word, and the lesson waits here to be checked and published.
 */
export default async function AdminVideoFactoryPage({
  searchParams,
}: {
  searchParams: Promise<{ open?: string }>;
}) {
  const [{ open }, state] = await Promise.all([searchParams, readFactoryState()]);
  return <VideoFactory state={state} openId={open ?? null} />;
}
