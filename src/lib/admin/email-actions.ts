"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/access";
import { logAdminAction } from "@/lib/admin/audit-log";
import { isPlausibleEmail, validateAdminEmailInput } from "@/lib/admin/email-validation";
import { findUserByEmail } from "@/lib/admin/users-lookup";
import { describeProviderError } from "@/lib/email/provider-error";
import { sendTemplateEmail } from "@/lib/email/send";
import { adminMessageEmail } from "@/lib/email/templates/admin-message";
import { getSiteUrl } from "@/lib/site-url";
import { createClient } from "@/lib/supabase/server";
import { isServiceRoleConfigured } from "@/lib/supabase/service-role";

export interface AdminEmailActionResult {
  error?: string;
  success?: string;
}

/**
 * Sends the email and maps the three honest outcomes — sent, no provider
 * configured (send.ts returns "queued", which is NOT sent), or a provider
 * failure — to a result the admin can act on. Returns the provider's message
 * id on success so the caller can put it in the audit log.
 */
async function deliver(
  to: string,
  subject: string,
  message: string,
): Promise<{ error: string } | { messageId: string }> {
  try {
    const content = adminMessageEmail({ origin: getSiteUrl(), subject, message });
    const result = await sendTemplateEmail(to, content);
    if (result.status === "queued") {
      return {
        error:
          "Nothing was sent — no email provider is configured. Set EMAIL_PROVIDER_API_KEY and EMAIL_FROM_ADDRESS.",
      };
    }
    return { messageId: result.providerMessageId };
  } catch (error) {
    console.error("[admin-email] send failed", error);
    return { error: describeProviderError(error) };
  }
}

/**
 * Emails a registered user, addressed by email. The recipient must already
 * have a SentenceStep account — this is a support tool, not a way to send
 * mail from the site's address to arbitrary people, so an unknown address is
 * refused rather than sent.
 */
export async function sendEmailToUser(
  email: string,
  subject: string,
  message: string,
): Promise<AdminEmailActionResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };
  if (!isServiceRoleConfigured())
    return { error: "Service role key isn't configured for this environment." };

  const normalizedEmail = email.trim().toLowerCase();
  if (!isPlausibleEmail(normalizedEmail)) return { error: "Enter a valid email address." };

  const validation = validateAdminEmailInput({ subject, message });
  if (!validation.ok) return { error: validation.error };

  const found = await findUserByEmail(normalizedEmail);
  if (found.status === "error")
    return { error: "Couldn't search for that user. Please try again." };
  if (found.status === "not_found") return { error: "No account found with that email." };

  const sent = await deliver(found.email, validation.value.subject, validation.value.message);
  if ("error" in sent) return { error: sent.error };

  void logAdminAction("email.sent", "profile", found.id, {
    recipient: found.email,
    subject: validation.value.subject,
    providerMessageId: sent.messageId,
  });
  return { success: `Email sent to ${found.email}.` };
}

/**
 * Replies by email to whoever filed a problem report. The recipient is read
 * from the report row on the server — never taken from the client — so this
 * can only ever reach someone who actually wrote in.
 */
export async function replyToProblemReport(
  reportId: string,
  subject: string,
  message: string,
): Promise<AdminEmailActionResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };

  const validation = validateAdminEmailInput({ subject, message });
  if (!validation.ok) return { error: validation.error };

  const supabase = await createClient();
  const { data: report, error } = await supabase
    .from("problem_reports")
    .select("user_email")
    .eq("id", reportId)
    .maybeSingle();
  if (error) return { error: "Couldn't load this report. Please try again." };
  if (!report) return { error: "This report no longer exists." };

  const sent = await deliver(report.user_email, validation.value.subject, validation.value.message);
  if ("error" in sent) return { error: sent.error };

  void logAdminAction("report.replied", "problem_report", reportId, {
    recipient: report.user_email,
    subject: validation.value.subject,
    providerMessageId: sent.messageId,
  });
  return { success: `Reply sent to ${report.user_email}.` };
}

/**
 * Replies by email to a message in Admin > Inbox. The recipient is the
 * message's own sender, read from the row on the server — never taken from
 * the client. A successful reply marks the message "replied" (best-effort:
 * the email already went out, so a failed status write is not reported as a
 * failed send).
 */
export async function replyToInboundEmail(
  inboundEmailId: string,
  subject: string,
  message: string,
): Promise<AdminEmailActionResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };

  const validation = validateAdminEmailInput({ subject, message });
  if (!validation.ok) return { error: validation.error };

  const supabase = await createClient();
  const { data: inbound, error } = await supabase
    .from("inbound_emails")
    .select("from_email")
    .eq("id", inboundEmailId)
    .maybeSingle();
  if (error) return { error: "Couldn't load this message. Please try again." };
  if (!inbound) return { error: "This message no longer exists." };

  const sent = await deliver(
    inbound.from_email,
    validation.value.subject,
    validation.value.message,
  );
  if ("error" in sent) return { error: sent.error };

  const { error: statusError } = await supabase
    .from("inbound_emails")
    .update({ status: "replied", updated_at: new Date().toISOString() })
    .eq("id", inboundEmailId);
  if (statusError) console.error("[admin-email] couldn't mark inbound email replied", statusError);

  void logAdminAction("inbox.replied", "inbound_email", inboundEmailId, {
    recipient: inbound.from_email,
    subject: validation.value.subject,
    providerMessageId: sent.messageId,
  });
  revalidatePath("/admin/inbox");
  return { success: `Reply sent to ${inbound.from_email}.` };
}

/**
 * Replies by email to someone who rated the app. The recipient is the row's
 * own contact_email — a member's account email or the address a guest chose
 * to leave — read on the server, never taken from the client. A rating with
 * no contact email can't be answered. A successful reply marks the rating
 * "replied" (best-effort: the email already went out, so a failed status
 * write is not reported as a failed send).
 */
export async function replyToAppRating(
  ratingId: string,
  subject: string,
  message: string,
): Promise<AdminEmailActionResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };

  const validation = validateAdminEmailInput({ subject, message });
  if (!validation.ok) return { error: validation.error };

  const supabase = await createClient();
  const { data: rating, error } = await supabase
    .from("app_ratings")
    .select("contact_email")
    .eq("id", ratingId)
    .maybeSingle();
  if (error) return { error: "Couldn't load this rating. Please try again." };
  if (!rating) return { error: "This rating no longer exists." };
  if (!rating.contact_email) return { error: "This rating has no email address to reply to." };

  const sent = await deliver(
    rating.contact_email,
    validation.value.subject,
    validation.value.message,
  );
  if ("error" in sent) return { error: sent.error };

  const { error: statusError } = await supabase
    .from("app_ratings")
    .update({ status: "replied", updated_at: new Date().toISOString() })
    .eq("id", ratingId);
  if (statusError) console.error("[admin-email] couldn't mark rating replied", statusError);

  void logAdminAction("rating.replied", "app_rating", ratingId, {
    recipient: rating.contact_email,
    subject: validation.value.subject,
    providerMessageId: sent.messageId,
  });
  revalidatePath("/admin/ratings");
  return { success: `Reply sent to ${rating.contact_email}.` };
}

/**
 * Replies by email to whoever sent a suggestion. The recipient is read from the row on the server, never
 * taken from the client. A successful reply marks the suggestion "read" (best-effort, as above).
 */
export async function replyToSuggestion(
  suggestionId: string,
  subject: string,
  message: string,
): Promise<AdminEmailActionResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };

  const validation = validateAdminEmailInput({ subject, message });
  if (!validation.ok) return { error: validation.error };

  const supabase = await createClient();
  const { data: suggestion, error } = await supabase
    .from("feature_suggestions")
    .select("user_email, status")
    .eq("id", suggestionId)
    .maybeSingle();
  if (error || !suggestion) return { error: "Couldn't load this message. Please try again." };

  const sent = await deliver(
    suggestion.user_email,
    validation.value.subject,
    validation.value.message,
  );
  if ("error" in sent) return { error: sent.error };

  if (suggestion.status === "new") {
    const { error: statusError } = await supabase
      .from("feature_suggestions")
      .update({ status: "read" })
      .eq("id", suggestionId);
    if (statusError) console.error("[admin-email] couldn't mark suggestion read", statusError);
  }

  void logAdminAction("suggestion.replied", "feature_suggestion", suggestionId, {
    recipient: suggestion.user_email,
    subject: validation.value.subject,
    providerMessageId: sent.messageId,
  });
  revalidatePath("/admin/suggestions");
  return { success: `Reply sent to ${suggestion.user_email}.` };
}
