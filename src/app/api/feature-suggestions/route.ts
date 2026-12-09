import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";

import { isSameOrigin } from "@/lib/admin/same-origin";
import {
  MAX_SUGGESTION_IMAGE_BYTES,
  MAX_SUGGESTION_IMAGES,
  MAX_SUGGESTION_LENGTH,
  SUGGESTION_BUCKET,
  SuggestionImageError,
  makeSuggestionImage,
} from "@/lib/feature-suggestions/images";
import { getLocale } from "@/lib/i18n/get-locale";
import { getRolloutAccess } from "@/lib/rollouts/queries";
import { allowRequest } from "@/lib/security/rate-limit";
import { getCurrentUser } from "@/lib/supabase/auth";
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";

/**
 * «Add a feature» (the phone side menu, permission profileV2): a signed-in learner sends a short
 * text and up to 3 pictures. A route handler rather than a Server Action because three phone photos
 * are bigger than a Server Action may carry (1 MB). It checks what Next.js would otherwise check for
 * it (the request comes from this site's own pages), then who is asking, then stores the pictures
 * re-encoded in a private bucket and the row with the service-role key (the table has no learner
 * policy; see the migration). Answers carry a code, the page words it in the learner's language.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FORM_OVERHEAD_BYTES = 256 * 1024;

const respond = (body: object, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) return respond({ code: "forbidden" }, 403);
    const user = await getCurrentUser();
    if (!user || !user.email) return respond({ code: "not_signed_in" }, 401);
    if (!(await getRolloutAccess()).profileV2) return respond({ code: "forbidden" }, 403);
    if (!isServiceRoleConfigured()) return respond({ code: "generic" }, 503);

    const declared = Number(request.headers.get("content-length"));
    const limit = MAX_SUGGESTION_IMAGES * MAX_SUGGESTION_IMAGE_BYTES + FORM_OVERHEAD_BYTES;
    if (Number.isFinite(declared) && declared > limit) return respond({ code: "picture" }, 413);

    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return respond({ code: "generic" }, 400);
    }

    const message = String(form.get("message") ?? "").trim();
    if (!message) return respond({ code: "empty" }, 400);
    if (message.length > MAX_SUGGESTION_LENGTH) return respond({ code: "generic" }, 400);

    const files = form
      .getAll("images")
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (files.length > MAX_SUGGESTION_IMAGES) return respond({ code: "picture" }, 400);
    if (files.some((file) => file.size > MAX_SUGGESTION_IMAGE_BYTES)) {
      return respond({ code: "picture" }, 413);
    }

    // A learner sends a few suggestions at most; more is a script filling the inbox.
    if (!allowRequest(`suggestion:${user.id}`, 6, 60 * 60 * 1000)) {
      return respond({ code: "generic" }, 429);
    }

    let images: Buffer[];
    try {
      images = await Promise.all(
        files.map(async (file) => makeSuggestionImage(Buffer.from(await file.arrayBuffer()))),
      );
    } catch (error) {
      if (error instanceof SuggestionImageError) return respond({ code: "picture" }, 415);
      throw error;
    }

    const service = createServiceRoleClient();
    const folder = `${user.id}/${randomUUID()}`;
    const paths: string[] = [];
    for (const [index, image] of images.entries()) {
      const path = `${folder}/${index + 1}.webp`;
      const { error } = await service.storage
        .from(SUGGESTION_BUCKET)
        .upload(path, image, { contentType: "image/webp", upsert: false });
      if (error) {
        console.error("[suggestions] picture upload failed", { path, message: error.message });
        if (paths.length) await service.storage.from(SUGGESTION_BUCKET).remove(paths);
        return respond({ code: "generic" }, 500);
      }
      paths.push(path);
    }

    const { error } = await service.from("feature_suggestions").insert({
      user_id: user.id,
      user_email: user.email,
      message,
      image_paths: paths,
      locale: (await getLocale()) ?? "en",
    });
    if (error) {
      console.error("[suggestions] insert failed", error);
      if (paths.length) await service.storage.from(SUGGESTION_BUCKET).remove(paths);
      return respond({ code: "generic" }, 500);
    }
    return respond({ ok: true });
  } catch (error) {
    console.error("[suggestions] failed", error);
    return respond({ code: "generic" }, 500);
  }
}
