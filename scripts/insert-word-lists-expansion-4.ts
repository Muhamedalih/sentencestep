/**
 * Pushes the fourth Word Lists expansion (8 topics, 200 words: src/data/word-lists/expansion-4.ts)
 * and its recordings into the live project, as DRAFTS: an admin sees the topics with a "Draft" chip
 * and can play them, learners do not see them at all. Publishing a topic is a separate step
 * (Admin > Word Lists). Every write is insert-if-absent: no existing topic, word, translation, clip
 * or setting is touched, and the script stops if a word is already taught by another English topic.
 *
 * The recordings are made beforehand, one mp3 per word named <word>.mp3: ElevenLabs, the model
 * eleven_flash_v2 (English only, so "come" or "pan" is never read as another language), each word as
 * its own short sentence ("Go.") at speed 0.8 and stability 0.85, words with two readings (read,
 * close, minute, progress ...) pinned by phonemes, then each one transcribed and levelled. In a topic
 * the 1st, 3rd ... word is the woman's and the 2nd, 4th ... the man's (src/lib/voice/german-voice-pair.ts).
 *
 * Run it once the code that knows the English voice pair is live. Without --apply it only reports.
 *
 *   npx tsx --env-file=.env.local scripts/insert-word-lists-expansion-4.ts --clips=<folder> [--apply]
 */
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

import { EXPANSION_4_GROUPS } from "../src/data/word-lists/expansion-4";
import {
  ENGLISH_FEMALE_VOICE_ID,
  ENGLISH_MALE_VOICE_ID,
  voiceForWordAt,
} from "../src/lib/voice/german-voice-pair";
import { cacheKeyParts } from "../src/lib/voice/resolution";
import type { Database } from "../src/types/database";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const clips = process.argv.find((arg) => arg.startsWith("--clips="))?.slice("--clips=".length);
if (!url || !serviceRoleKey || !clips) {
  console.error("Needs NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and --clips=<folder>.");
  process.exit(1);
}
const apply = process.argv.includes("--apply");
const BUCKET = "voice-audio";
/** After the third expansion (78-93); the column is unique and 94-1000 are free. */
const FIRST_ORDER = 94;
const GENERATION_VERSION = "word-list:v2";

const supabase = createClient<Database>(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function readWords() {
  const rows: { id: string; group_id: string; target_word: string }[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from("vocabulary_words")
      .select("id, group_id, target_word")
      .order("id")
      .range(from, from + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) return rows;
  }
}

const VOICES = [
  {
    id: ENGLISH_FEMALE_VOICE_ID,
    name: "Matilda - Knowledgable, Professional",
    provider_voice_id: "XrExE9yKIg1WjnnlVkGX",
    gender: "female",
  },
  {
    id: ENGLISH_MALE_VOICE_ID,
    name: "Brian - Deep, Resonant and Comforting",
    provider_voice_id: "nPczCjzI2devNBz1zQrb",
    gender: "male",
  },
] as const;

async function main() {
  const ids = new Set(EXPANSION_4_GROUPS.map((group) => group.id));
  const live = await readWords();
  // Only the section's own English topics count: passages and German lists are other sections.
  const taught = new Map(
    live
      .filter((row) => !ids.has(row.group_id) && !/^(passage-|de-)/.test(row.group_id))
      .map((row) => [row.target_word.toLowerCase(), row.group_id]),
  );
  const words = EXPANSION_4_GROUPS.flatMap((group) =>
    group.words.map(([word, sentence, hintAr, hintEs, hintTr], index) => ({
      group,
      word,
      sentence,
      hintAr,
      hintEs,
      hintTr,
      index,
      id: `${group.id}-${word}`,
      voiceId: voiceForWordAt(ENGLISH_FEMALE_VOICE_ID, index)!,
      file: path.join(clips!, `${word}.mp3`),
    })),
  );
  const repeated = words.filter((word) => taught.has(word.word));
  const silent = words.filter((word) => !fs.existsSync(word.file));
  console.log(
    `${EXPANSION_4_GROUPS.length} topics, ${words.length} words; already taught: ${repeated.length}; without a recording: ${silent.length}.`,
  );
  if (repeated.length || silent.length) {
    throw new Error(
      `Refusing to run: ${[...repeated, ...silent].map((word) => word.word).join(", ")}`,
    );
  }
  if (!apply) return console.log("Dry run: nothing written. Run again with --apply to write.");

  const insert = { ignoreDuplicates: true } as const;
  const check = ({ error }: { error: unknown }) => {
    if (error) throw error;
  };

  check(
    await supabase.from("voices").upsert(
      VOICES.map((voice) => ({
        ...voice,
        source: "elevenlabs",
        accent: "American",
        language: "en",
        collection: "elevenlabs",
      })),
      { onConflict: "id", ...insert },
    ),
  );
  check(
    await supabase.from("word_groups").upsert(
      EXPANSION_4_GROUPS.map((group, index) => ({
        id: group.id,
        level: group.level,
        order_index: FIRST_ORDER + index,
        title: group.title,
        title_ar: group.titleAr,
        description: group.description,
        description_ar: group.descriptionAr,
        is_free: false,
        status: "draft" as const,
        voice_id: ENGLISH_FEMALE_VOICE_ID,
      })),
      { onConflict: "id", ...insert },
    ),
  );
  check(
    await supabase.from("vocabulary_words").upsert(
      words.map((word) => ({
        id: word.id,
        group_id: word.group.id,
        order_index: word.index + 1,
        target_word: word.word,
        sentence: word.sentence,
        hint_ar: word.hintAr,
      })),
      { onConflict: "id", ...insert },
    ),
  );
  const translations = (["es", "tr"] as const).flatMap((locale) => [
    ...EXPANSION_4_GROUPS.flatMap((group) => [
      {
        content_type: "word_group" as const,
        content_id: group.id,
        field: "title",
        locale,
        value: locale === "es" ? group.titleEs : group.titleTr,
      },
      {
        content_type: "word_group" as const,
        content_id: group.id,
        field: "description",
        locale,
        value: locale === "es" ? group.descriptionEs : group.descriptionTr,
      },
    ]),
    ...words.map((word) => ({
      content_type: "vocabulary_word" as const,
      content_id: word.id,
      field: "hint",
      locale,
      value: locale === "es" ? word.hintEs : word.hintTr,
    })),
  ]);
  for (let i = 0; i < translations.length; i += 200) {
    check(
      await supabase.from("content_translations").upsert(translations.slice(i, i + 200), {
        onConflict: "content_type,content_id,field,locale",
        ...insert,
      }),
    );
  }

  let uploaded = 0;
  for (const word of words) {
    const key = cacheKeyParts(word.word, word.voiceId, GENERATION_VERSION);
    const { data: existing, error } = await supabase
      .from("voice_audio_cache")
      .select("id")
      .eq("voice_id", word.voiceId)
      .eq("text_hash", key.textHash)
      .eq("generation_version", GENERATION_VERSION)
      .maybeSingle();
    if (error) throw error;
    if (existing) continue;
    const file = `generated/elevenlabs/${word.voiceId}/${randomUUID()}.mp3`;
    check(
      await supabase.storage.from(BUCKET).upload(file, fs.readFileSync(word.file), {
        contentType: "audio/mpeg",
        cacheControl: "31536000",
      }),
    );
    check(
      await supabase.from("voice_audio_cache").insert({
        voice_id: word.voiceId,
        text_hash: key.textHash,
        normalized_text: key.normalizedText,
        generation_version: GENERATION_VERSION,
        audio_url: supabase.storage.from(BUCKET).getPublicUrl(file).data.publicUrl,
        status: "ready",
        provider: "elevenlabs",
        model: "eleven_flash_v2",
        attempts: 1,
      }),
    );
    uploaded += 1;
  }
  console.log(`Written: ${words.length} words as drafts, ${uploaded} recordings uploaded.`);
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
