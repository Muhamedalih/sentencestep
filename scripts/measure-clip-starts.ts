/**
 * Finds the second at which the typed part of each passage line starts in the line's EXISTING
 * recording, for permission sceneTypedPart (src/lib/today/scene-starts.ts), and writes it to
 * src/data/passages/clip-starts.json. Run it after narrating new episodes, then commit the file.
 *
 * It only reads the database and the recordings: nothing is recorded, uploaded or changed. The
 * listening is done on this computer (scripts/measure-clip-starts.py: `pip install faster-whisper`,
 * plus ffmpeg), so it costs nothing. Recordings already in the file are skipped; about two
 * seconds each for the rest.
 *
 * Run with: npx tsx --env-file=.env.local scripts/measure-clip-starts.ts
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { containsWholeWord } from "@/lib/passages/text";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { typedSpan } from "@/lib/today/scene";
import { clipName, type ClipStarts } from "@/lib/today/scene-starts";

const FILE = "src/data/passages/clip-starts.json";
/** PostgREST never returns more rows than this at once, and says nothing when it cuts. */
const PAGE = 1000;

interface Job {
  clip: string;
  file: string;
  text: string;
  /** How many letters of the line stand before each place a typed part can start. */
  at: number[];
}

async function readAll<T>(
  read: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>,
): Promise<T[]> {
  const rows: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await read(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...(data ?? []));
    if ((data ?? []).length < PAGE) return rows;
  }
}

/** Every place a typed part of the line can start, whichever of the passage's words the scene picks. */
function possibleStarts(line: string, words: readonly string[]): number[] {
  const held = words.filter((word) => containsWholeWord(line, word));
  const starts = held.flatMap((one) => held.map((two) => typedSpan(line, [one, two])[0]));
  return [...new Set(starts)].filter((start) => start > 0).sort((a, b) => a - b);
}

async function main() {
  const db = createServiceRoleClient();
  const [passages, sections, lines, words] = await Promise.all([
    readAll((a, b) => db.from("passages").select("id, word_group_id").order("id").range(a, b)),
    readAll((a, b) => db.from("passage_sections").select("id, passage_id").order("id").range(a, b)),
    readAll((a, b) =>
      db
        .from("passage_sentences")
        .select("section_id, en, audio_url")
        .not("audio_url", "is", null)
        .order("id")
        .range(a, b),
    ),
    readAll((a, b) =>
      db.from("vocabulary_words").select("group_id, target_word").order("id").range(a, b),
    ),
  ]);
  const groupOf = new Map(passages.map((row) => [row.id, row.word_group_id]));
  const passageOf = new Map(sections.map((row) => [row.id, row.passage_id]));
  const wordsOf = new Map<string, string[]>();
  for (const row of words) {
    wordsOf.set(row.group_id, [...(wordsOf.get(row.group_id) ?? []), row.target_word]);
  }

  const known = JSON.parse(fs.readFileSync(FILE, "utf8")) as ClipStarts;
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "clip-starts-"));
  const jobs: (Job & { url: string })[] = [];
  for (const line of lines) {
    const passageId = passageOf.get(line.section_id) ?? "";
    // The listener is an English one.
    if (passageId.startsWith("de-")) continue;
    const at = possibleStarts(line.en, wordsOf.get(groupOf.get(passageId) ?? "") ?? []);
    const clip = clipName(line.audio_url!);
    if (at.every((start) => known[clip]?.[start] !== undefined)) continue;
    jobs.push({ clip, file: path.join(folder, clip), text: line.en, at, url: line.audio_url! });
  }
  console.log(`${lines.length} recorded lines, ${jobs.length} recordings to measure`);
  if (jobs.length === 0) return;

  for (let i = 0; i < jobs.length; i += 8) {
    await Promise.all(
      jobs.slice(i, i + 8).map(async (job) => {
        const answer = await fetch(job.url);
        if (!answer.ok) throw new Error(`${job.url}: ${answer.status}`);
        fs.writeFileSync(job.file, Buffer.from(await answer.arrayBuffer()));
      }),
    );
  }
  const input = path.join(folder, "jobs.json");
  const output = path.join(folder, "starts.json");
  fs.writeFileSync(input, JSON.stringify(jobs));
  const run = spawnSync("python", ["scripts/measure-clip-starts.py", input, output], {
    stdio: "inherit",
  });
  if (run.status !== 0) throw new Error("measure-clip-starts.py failed; nothing was written");

  const measured = JSON.parse(fs.readFileSync(output, "utf8")) as ClipStarts;
  const all: ClipStarts = { ...known };
  for (const [clip, starts] of Object.entries(measured)) all[clip] = { ...all[clip], ...starts };
  const rows = Object.keys(all)
    .sort()
    .map((clip) => {
      const starts = Object.entries(all[clip]!).map(([at, second]) => `"${at}": ${second}`);
      return `  "${clip}": { ${starts.join(", ")} }`;
    });
  fs.writeFileSync(FILE, `{\n${rows.join(",\n")}\n}\n`);
  fs.rmSync(folder, { recursive: true });
  console.log(`${Object.keys(measured).length} recordings measured, ${rows.length} in ${FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
