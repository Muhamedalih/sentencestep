import { NextResponse } from "next/server";

import { getEffectiveFeatures } from "@/lib/features/queries";
import { createClient } from "@/lib/supabase/server";

/**
 * Reading a sentence aloud in a video lesson (the "videoShadowing" permission): the learner's recording
 * in, the words heard out. The words are compared with the sentence in the browser
 * (src/lib/video-dictation/speech-score.ts), so the sentence is never sent here.
 *
 * The recording goes to OpenAI's speech-to-text model (gpt-4o-mini-transcribe, English): measured
 * 2026-12-03 it answered in about 0.7 s where gpt-4o-transcribe took 0.75-1.5 s, with the same words on a
 * clear reading (the owner found the check too slow; names and sounds that any model mishears are no
 * longer scored, see reading-skip.ts). It is given NO hint of the sentence: a hint makes the model hear the sentence it was
 * told even when the learner said something else, which is the one thing a reading check must not do.
 * Nothing is stored.
 *
 * Signed-in learners with the permission only (or, for one word of the day's scene, sceneWordsCalm), a recording of at most 3 MB (about 30 seconds), and at
 * most 30 checks a minute per learner (kept in this server's memory: a soft brake, not an account limit).
 */
export const dynamic = "force-dynamic";

const MAX_BYTES = 3 * 1024 * 1024;
const PER_MINUTE = 30;
const MODEL = "gpt-4o-mini-transcribe";
const TIMEOUT_MS = 25_000;

const recent = new Map<string, number[]>();

function tooMany(userId: string): boolean {
  const now = Date.now();
  const times = (recent.get(userId) ?? []).filter((at) => now - at < 60_000);
  if (times.length >= PER_MINUTE) {
    recent.set(userId, times);
    return true;
  }
  times.push(now);
  recent.set(userId, times);
  // Forget the learners who stopped, so the map never grows without end.
  if (recent.size > 2000) {
    for (const [id, list] of recent) {
      if (list.every((at) => now - at >= 60_000)) recent.delete(id);
    }
  }
  return false;
}

function fail(error: string, status: number): NextResponse {
  return NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

/**
 * The file name the model is told (it reads the format from it), from the recording's own first bytes:
 * browsers label the same recording differently (Safari's MP4, Chrome's WebM), and a label can be wrong.
 * null when it is none of the formats a browser records in.
 */
function fileName(head: Uint8Array): string | null {
  const text = (from: number, to: number) => String.fromCharCode(...head.subarray(from, to));
  if (head[0] === 0x1a && head[1] === 0x45 && head[2] === 0xdf && head[3] === 0xa3) {
    return "speech.webm";
  }
  if (text(4, 8) === "ftyp") return "speech.mp4";
  if (text(0, 4) === "OggS") return "speech.ogg";
  if (text(0, 4) === "RIFF" && text(8, 12) === "WAVE") return "speech.wav";
  if (text(0, 3) === "ID3" || (head[0] === 0xff && ((head[1] ?? 0) & 0xe0) === 0xe0)) {
    return "speech.mp3";
  }
  return null;
}

export async function POST(request: Request): Promise<NextResponse> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return fail("signin", 401);
  const features = await getEffectiveFeatures();
  // Reading aloud in Video dictation, or saying a word of the day's scene (permission sceneWordsCalm).
  const allowed =
    (features.rollouts.videoShadowing && features.rollouts.videoMic) ||
    features.rollouts.sceneWordsCalm;
  if (!allowed) return fail("forbidden", 403);

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return fail("unavailable", 503);
  if (tooMany(user.id)) return fail("busy", 429);

  let audio: File | null = null;
  let hint = "";
  try {
    const form = await request.formData();
    const value = form.get("audio");
    // Saying one word of the day's scene (sceneWordsCalm): the scene's few words, so a rare word is
    // written as itself. Video dictation sends none (a hint would make it hear the sentence it was told).
    const words = form.get("hint");
    if (features.rollouts.sceneWordsCalm && typeof words === "string") {
      hint = words
        .replace(/[^A-Za-z' ,-]/g, "")
        .slice(0, 300)
        .trim();
    }
    audio = value instanceof File ? value : null;
  } catch {
    return fail("bad-request", 400);
  }
  if (!audio || audio.size === 0) return fail("empty", 400);
  if (audio.size > MAX_BYTES) return fail("too-long", 413);

  const bytes = new Uint8Array(await audio.arrayBuffer());
  const name = fileName(bytes.subarray(0, 12));
  if (!name) return fail("format", 415);

  const body = new FormData();
  body.append("file", new Blob([bytes]), name);
  body.append("model", MODEL);
  body.append("language", "en");
  body.append("response_format", "json");
  if (hint) body.append("prompt", `One English word, one of: ${hint}.`);

  try {
    const response = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      const detail = (await response.text().catch(() => "")).slice(0, 300);
      console.error("video speak: transcription failed", response.status, detail);
      return fail("failed", 502);
    }
    const data = (await response.json()) as { text?: unknown };
    const text = typeof data.text === "string" ? data.text.trim().slice(0, 2000) : "";
    return NextResponse.json({ text }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("video speak: transcription error", error);
    return fail("failed", 502);
  }
}
