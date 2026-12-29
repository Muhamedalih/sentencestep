/**
 * Pushes the words of the words road (src/data/word-lists/core-1000.ts, permission core1000, and
 * core-next.ts, permission wordsLongRoad) and their recordings into the live project, as DRAFTS: one Word
 * Lists topic a part (ids core-SS-P), their words (ids core-<word>), the Spanish and Turkish meanings, the
 * two voices and two clips a word. `--stages=11-30` takes those stages only (all of them without it). While the
 * topics are drafts only an admin can open them; they never show among the topics (their id keeps them
 * out of the topic lists). Every write is insert-if-absent: no existing topic, word, translation, clip
 * or setting is touched. A word without both recordings stops the run; with `--some-silent` it is written
 * and the learner's own device reads it, until a later run finds its recordings in the folder.
 *
 * The recordings are made beforehand, one mp3 per word and voice, in <clips>/f/<word>.mp3 (Claire, the
 * woman: the topic's own voice, heard on the steps that show the word) and <clips>/m/<word>.mp3 (Max,
 * the man: the question steps, see stepVoiceFor). ElevenLabs eleven_turbo_v2_5 with language_code en,
 * each word as its own short sentence ("Word.") after the context "Listen and repeat the word.",
 * stability 0.55, speed 0.92; words with two readings (read, live, lead, record...) pinned by CMU
 * phonemes on eleven_turbo_v2; then cut on silence, 120 ms of lead-in, levelled to -16 LUFS, and each one
 * heard back by Whisper.
 *
 *   npx tsx --env-file=.env.local scripts/insert-core-1000.ts --clips=<folder> [--stages=11-30] [--some-silent] [--apply]
 */
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

import { CORE_ALL_STAGES } from "../src/data/word-lists/core-next";
import {
  CORE_FREE_STAGES,
  homeGroupId,
  coreWordId,
  LONG_ROAD,
  SHORT_ROAD,
} from "../src/lib/core-1000/model";
import { boxOfStage } from "../src/lib/core-1000/one-road";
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
const [from = 1, to = LONG_ROAD.last] = (
  process.argv.find((arg) => arg.startsWith("--stages="))?.slice("--stages=".length) ?? ""
)
  .split("-")
  .filter(Boolean)
  .map(Number);
const apply = process.argv.includes("--apply");
const someSilent = process.argv.includes("--some-silent");
const BUCKET = "voice-audio";
/**
 * After every topic and passage list there was (the highest was 1136 before the first forty, and passages have
 * taken 2041 to 2096 since); the column is unique.
 */
const FIRST_ORDER = 2001;
const FIRST_ORDER_NEXT = 3001;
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
  (
    "use close live read minute project wind present increase refuse perfect address contract lead produce " +
    "research separate progress record subject " +
    // stages 11 to 30: reports/words-next-2000-2026-12-23/source/pinned.json
    "contest survey object tear row combine permit suspect protest transport entrance estimate decrease " +
    "desert attribute delegate import export transfer implement ally conflict rebel intimate insult " +
    "compliment wound digest addict convert elaborate advocate torment convict conserve articulate " +
    "subordinate relapse discard legitimate overthrow discourse flee"
  ).split(" "),
);

/** As they were written for the first ten stages, then the longer road's own; the column stops at 3, so C1 is 3. */
const levelOf = (stage: number) =>
  stage > SHORT_ROAD.last
    ? Math.min(3, boxOfStage(stage, LONG_ROAD))
    : stage <= 4
      ? 1
      : stage <= 7
        ? 2
        : 3;

async function main() {
  const groups = CORE_ALL_STAGES.flatMap((stage) =>
    stage.parts.map((part) => ({ stage, part, id: homeGroupId({ stage: stage.n, part: part.n }) })),
  )
    .map((group, index) => ({
      ...group,
      order:
        group.stage.n <= SHORT_ROAD.last
          ? FIRST_ORDER + index
          : FIRST_ORDER_NEXT + index - SHORT_ROAD.last * 4,
    }))
    .filter(({ stage }) => stage.n >= from && stage.n <= to);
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
  if (ids.size !== words.length || (silent.length && !someSilent) || badSentence.length) {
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
      groups.map(({ stage, part, id, order }) => ({
        id,
        level: levelOf(stage.n),
        order_index: order,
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

  const clipsToAdd = words.flatMap((word) =>
    VOICES.map((voice) => ({
      word,
      voice,
      recording: path.join(clips!, voice.folder, `${word.word.toLowerCase()}.mp3`),
      key: cacheKeyParts(word.word, voice.id, GENERATION_VERSION),
    })).filter(({ recording }) => fs.existsSync(recording)),
  );
  const ready = new Set<string>();
  for (const voice of VOICES) {
    const hashes = clipsToAdd.filter((one) => one.voice === voice).map((one) => one.key.textHash);
    for (let i = 0; i < hashes.length; i += 100) {
      const { data, error } = await supabase
        .from("voice_audio_cache")
        .select("text_hash")
        .eq("voice_id", voice.id)
        .eq("generation_version", GENERATION_VERSION)
        .in("text_hash", hashes.slice(i, i + 100));
      if (error) throw error;
      for (const row of data) ready.add(`${voice.id} ${row.text_hash}`);
    }
  }
  const queue = clipsToAdd.filter(({ voice, key }) => !ready.has(`${voice.id} ${key.textHash}`));
  const kept = clipsToAdd.length - queue.length;
  let uploaded = 0;
  const work = async () => {
    for (let one = queue.shift(); one; one = queue.shift()) {
      const { word, voice, recording, key } = one;
      const file = `generated/elevenlabs/${voice.id}/${randomUUID()}.mp3`;
      check(
        await supabase.storage.from(BUCKET).upload(file, fs.readFileSync(recording), {
          contentType: "audio/mpeg",
          cacheControl: "31536000",
        }),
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
  };
  // Four at a time: the site is in use while this runs.
  await Promise.all([work(), work(), work(), work()]);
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
