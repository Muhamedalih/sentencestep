"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/access";
import { logAdminAction } from "@/lib/admin/audit-log";
import { updateInboundEmailStatus } from "@/lib/admin/inbox-actions";
import {
  INBOX_HREF,
  isInboxKind,
  isStatusOf,
  SEEN_STATUS,
  type InboxKind,
} from "@/lib/admin/inbox-items";
import type { InboundEmailStatus } from "@/lib/admin/inbox-queries";
import { updateAppRatingStatus } from "@/lib/admin/ratings-actions";
import type { AppRatingStatus } from "@/lib/admin/ratings-domain";
import { updateProblemReportStatus } from "@/lib/admin/reports-actions";
import type { ProblemReportStatus } from "@/lib/admin/reports-queries";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

type SuggestionStatus = Database["public"]["Tables"]["feature_suggestions"]["Row"]["status"];

export interface InboxBoardResult {
  error?: string;
}

const FAILED = "Failed to update this message. Please try again.";

async function updateSuggestionStatus(id: string, status: string): Promise<InboxBoardResult> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("feature_suggestions")
    .update({ status: status as SuggestionStatus })
    .eq("id", id);
  if (error) return { error: FAILED };
  void logAdminAction("suggestion.status_changed", "feature_suggestion", id, { status });
  revalidatePath("/admin/suggestions");
  return {};
}

/** Changes the state of one item, through the action its own table already has. */
export async function setInboxStatus(
  kind: InboxKind,
  id: string,
  status: string,
): Promise<InboxBoardResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };
  if (!isInboxKind(kind) || !isStatusOf(kind, status)) return { error: "Invalid status." };

  if (kind === "reports") return updateProblemReportStatus(id, status as ProblemReportStatus);
  if (kind === "mail") return updateInboundEmailStatus(id, status as InboundEmailStatus);
  if (kind === "ratings") return updateAppRatingStatus(id, status as AppRatingStatus);
  return updateSuggestionStatus(id, status);
}

/**
 * Marks everything unread of one kind as seen. Only what had arrived when the page was opened
 * (`shownAt`): something that came in since was never on the owner's screen, so it stays new.
 */
export async function markAllSeen(kind: InboxKind, shownAt: string): Promise<InboxBoardResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };
  if (!isInboxKind(kind) || Number.isNaN(Date.parse(shownAt))) return { error: "Invalid status." };

  const supabase = await createClient();
  const now = new Date().toISOString();
  const { error } =
    kind === "reports"
      ? await supabase
          .from("problem_reports")
          .update({ status: "in_progress", updated_at: now })
          .eq("status", "new")
          .lte("created_at", shownAt)
      : kind === "mail"
        ? await supabase
            .from("inbound_emails")
            .update({ status: "read", updated_at: now })
            .eq("status", "new")
            .lte("received_at", shownAt)
        : kind === "ratings"
          ? await supabase
              .from("app_ratings")
              .update({ status: "read", updated_at: now })
              .eq("status", "new")
              .lte("created_at", shownAt)
          : await supabase
              .from("feature_suggestions")
              .update({ status: "read" })
              .eq("status", "new")
              .lte("created_at", shownAt);
  if (error) {
    console.error("[admin-inbox] mark all seen failed", error);
    return { error: FAILED };
  }
  void logAdminAction("inbox.all_seen", kind, null, { status: SEEN_STATUS[kind], shownAt });
  revalidatePath(INBOX_HREF[kind]);
  return {};
}
