/**
 * Pushes «الأساس: أهم 1000 كلمة» (src/data/word-lists/core-1000.ts, permission core1000) and its
 * recordings into the live project, as DRAFTS: 40 Word Lists topics (one a part, ids core-SS-P), 1,000
 * words (ids core-<word>), their Spanish and Turkish meanings, the two voices and 2,000 clips. While the
 * topics are drafts only an admin can open them; they never show among the topics (their id keeps them
 * out of the topic lists). Every write is insert-if-absent: no existing topic, word, translation, clip
 * or setting is touched, and nothing is written for a word without both recordings.
 *
 * The recordings are made beforehand, one mp3 per word and voice, in <clips>/f/<word>.mp3 (Claire, the
 * woman: the topic's own voice, heard on the steps that show the word) and <clips>/m/<word>.mp3 (Max,
 * the man: the question steps, see stepVoiceFor). ElevenLabs eleven_turbo_v2_5 with language_code en,
 * each word as its own short sentence ("Word.") after the context "Listen and repeat the word.",
 * stability 0.55, speed 0.92; words with two readings (read, live, lead, record...) pinned by CMU
 * phonemes on eleven_turbo_v2; then cut on silence, 120 ms of lead-in, levelled to -16 LUFS, and each one
 * heard back by Whisper.
 *
 *   npx tsx --env-file=.env.local scripts/insert-core-1000.ts --clips=<folder> [--apply]
 */
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

import { CORE_STAGES } from "../src/data/word-lists/core-1000";
import { CORE_FREE_STAGES, coreGroupId, coreWordId } from "../src/lib/core-1000/model";
import { CORE_FEMALE_VOICE_ID, CORE_MALE_VOICE_ID } from "../src/lib/voice/german-voice-pair";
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
/** After every topic and passage list so far (the highest was 1136); the column is unique. */
const FIRST_ORDER = 2001;
const GENERATION_VERSION = "word-list:v2";

const supabase = createClient<Database>(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const VOICES = [
  {
    id: CORE_FEMALE_VOICE_ID,
    name: "Claire - E-Learning & Corporate Training",
    provider_voice_id: "umwdC76NumBsGtudno3p",
    gender: "female",
    folder: "f",
  },
  {
    id: CORE_MALE_VOICE_ID,
    name: "Max - Elearning and Documentary",
    provider_voice_id: "Gfpl8Yo74Is0W6cPUWWT",
    gender: "male",
    folder: "m",
  },
] as const;

/** Words with two readings, recorded on eleven_turbo_v2 with their reading pinned by CMU phonemes. */
const PINNED = new Set(
  "use close live read minute project wind present increase refuse perfect address contract lead produce research separate progress record subject".split(
    " ",
  ),
);

/** Stages 1-4 are A1-A2 words, 5-7 B1, 8-10 B2: the level a part shows. */
const levelOf = (stage: number) => (stage <= 4 ? 1 : stage <= 7 ? 2 : 3);

async function main() {
  const groups = CORE_STAGES.flatMap((stage) =>
    stage.parts.map((part) => ({ stage, part, id: coreGroupId(stage.n, part.n) })),
  );
  const words = groups.flatMap(({ stage, part, id }) =>
    part.words.map(([word, sentence, hintAr, hintEs, hintTr], index) => ({
      groupId: id,
      stage: stage.n,
      index,
      id: coreWordId(word),
      word,
      sentence,
      hintAr,
      hintEs,
      hintTr,
    })),
  );
  const ids = new Set(words.map((word) => word.id));
  const silent = words.flatMap((word) =>
    VOICES.filter(
      (voice) => !fs.existsSync(path.join(clips!, voice.folder, `${word.word.toLowerCase()}.mp3`)),
    ).map((voice) => `${word.word}/${voice.folder}`),
  );
  const badSentence = words.filter((word) => word.sentence.split("___").length !== 2);
  console.log(
    `${groups.length} parts, ${words.length} words (${ids.size} distinct); missing recordings: ${silent.length}; sentences without one blank: ${badSentence.length}.`,
  );
  if (ids.size !== words.length || silent.length || badSentence.length) {
    throw new Error(
      `Refusing to run: ${[...silent, ...badSentence.map((word) => word.word)].join(", ") || "duplicate ids"}`,
    );
  }
  if (!apply) return console.log("Dry run: nothing written. Run again with --apply to write.");

  const insert = { ignoreDuplicates: true } as const;
  const check = ({ error }: { error: unknown }) => {
    if (error) throw error;
  };

  check(
    await supabase.from("voices").upsert(
      VOICES.map(({ folder: _folder, ...voice }) => ({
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
      groups.map(({ stage, part, id }, index) => ({
        id,
        level: levelOf(stage.n),
        order_index: FIRST_ORDER + index,
        title: part.title,
        title_ar: part.titleAr,
        description: `The Core, stage ${stage.n}: ${stage.title}`,
        description_ar: `الأساس، المرحلة ${stage.n}: ${stage.titleAr}`,
        is_free: stage.n <= CORE_FREE_STAGES,
        status: "draft" as const,
        voice_id: CORE_FEMALE_VOICE_ID,
      })),
      { onConflict: "id", ...insert },
    ),
  );
  for (let i = 0; i < words.length; i += 200) {
    check(
      await supabase.from("vocabulary_words").upsert(
        words.slice(i, i + 200).map((word) => ({
          id: word.id,
          group_id: word.groupId,
          order_index: word.index + 1,
          target_word: word.word,
          sentence: word.sentence,
          hint_ar: word.hintAr,
        })),
        { onConflict: "id", ...insert },
      ),
    );
  }
  const translations = (["es", "tr"] as const).flatMap((locale) =>
    words.map((word) => ({
      content_type: "vocabulary_word" as const,
      content_id: word.id,
      field: "hint",
      locale,
      value: locale === "es" ? word.hintEs : word.hintTr,
    })),
  );
  for (let i = 0; i < translations.length; i += 200) {
    check(
      await supabase.from("content_translations").upsert(translations.slice(i, i + 200), {
        onConflict: "content_type,content_id,field,locale",
        ...insert,
      }),
    );
  }

  let uploaded = 0;
  let kept = 0;
  for (const word of words) {
    for (const voice of VOICES) {
      const key = cacheKeyParts(word.word, voice.id, GENERATION_VERSION);
      const { data: existing, error } = await supabase
        .from("voice_audio_cache")
        .select("id")
        .eq("voice_id", voice.id)
        .eq("text_hash", key.textHash)
        .eq("generation_version", GENERATION_VERSION)
        .maybeSingle();
      if (error) throw error;
      if (existing) {
        kept += 1;
        continue;
      }
      const file = `generated/elevenlabs/${voice.id}/${randomUUID()}.mp3`;
      check(
        await supabase.storage
          .from(BUCKET)
          .upload(
            file,
            fs.readFileSync(path.join(clips!, voice.folder, `${word.word.toLowerCase()}.mp3`)),
            { contentType: "audio/mpeg", cacheControl: "31536000" },
          ),
      );
      check(
        await supabase.from("voice_audio_cache").insert({
          voice_id: voice.id,
          text_hash: key.textHash,
          normalized_text: key.normalizedText,
          generation_version: GENERATION_VERSION,
          audio_url: supabase.storage.from(BUCKET).getPublicUrl(file).data.publicUrl,
          status: "ready",
          provider: "elevenlabs",
          model: PINNED.has(word.word.toLowerCase()) ? "eleven_turbo_v2" : "eleven_turbo_v2_5",
          attempts: 1,
        }),
      );
      uploaded += 1;
      if (uploaded % 200 === 0) console.log(`  ${uploaded} recordings uploaded...`);
    }
  }
  console.log(
    `Written: ${groups.length} parts and ${words.length} words as drafts; ${uploaded} recordings uploaded, ${kept} already there.`,
  );
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
