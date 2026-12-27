import { NextResponse } from "next/server";

import { alertAdmins } from "@/lib/admin/alert-admins";
import { isValidCronAuth } from "@/lib/cron/auth";
import { getSiteUrl } from "@/lib/site-url";
import { findSilentWords } from "@/lib/voice/silent-words";
import { silentWordsAlert } from "@/lib/voice/silent-words-alert";

/**
 * Once a day (.github/workflows/cron.yml): looks for the clip of every published word exactly as the
 * words box does, and tells the admins which words have none. It reads only; nothing is generated.
 */
async function handle(request: Request): Promise<NextResponse> {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 501 });
  }
  if (!isValidCronAuth(request.headers.get("authorization") ?? "", cronSecret)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  try {
    const { checked, silent } = await findSilentWords();
    if (silent.length > 0) {
      await alertAdmins(silentWordsAlert(getSiteUrl(), silent), { logTag: "word-clips-check" });
    }
    return NextResponse.json({ checked, silent: silent.length, words: silent.slice(0, 20) });
  } catch (error) {
    console.error("[cron/word-clips-check] failed", error);
    return NextResponse.json({ error: "Word clips check failed." }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
