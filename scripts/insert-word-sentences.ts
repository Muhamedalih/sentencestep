/**
 * Puts the recordings of the words section's example sentences (permission wordSentences) in the live
 * project: one file a sentence, voice-audio/word-sentences/<key>.mp3, where the key is the sentence's own
 * (src/lib/word-sentences/model.ts). Files only: no table is written. A file that is already there is left
 * as it is, so the run can be repeated; a recording made anew needs `--replace=<key>,<key>`, before anyone
 * has heard the old one (browsers keep a clip for a year).
 *
 * The recordings are made beforehand, <clips>/cut/<n>.mp3 (ElevenLabs eleven_turbo_v2_5, the two voices of
 * «الأساس» by turns, cut on silence and levelled, each heard back), and <keys> says which sentence each
 * number is: {"<key>": n}.
 *
 *   npx tsx --env-file=.env.local scripts/insert-word-sentences.ts --clips=<folder> --keys=<keys.json> [--apply]
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

import ar from "../src/data/word-sentences/ar.json";
import { SENTENCE_CLIPS } from "../src/lib/word-sentences/model";

const arg = (name: string) =>
  process.argv.find((one) => one.startsWith(`--${name}=`))?.slice(name.length + 3);
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const clips = arg("clips");
const keysFile = arg("keys");
if (!url || !serviceRoleKey || !clips || !keysFile) {
  console.error(
    "Needs NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, --clips=<folder> and --keys=<file>.",
  );
  process.exit(1);
}
const replace = new Set((arg("replace") ?? "").split(",").filter(Boolean));
const bucket = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
}).storage.from("voice-audio");

async function main() {
  const numbers = JSON.parse(fs.readFileSync(keysFile!, "utf8")) as Record<string, number>;
  const queue = Object.keys(ar).map((key) => ({
    key,
    file: path.join(clips!, "cut", `${numbers[key]}.mp3`),
  }));
  const missing = queue.filter(({ file }) => !fs.existsSync(file));
  const bytes = queue.reduce(
    (sum, { file }) => sum + (fs.existsSync(file) ? fs.statSync(file).size : 0),
    0,
  );
  console.log(
    `${queue.length} sentences, ${Math.round(bytes / 1e6)} MB; recordings missing: ${missing.length}.`,
  );
  if (missing.length)
    throw new Error(`Refusing to run: ${missing.map(({ key }) => key).join(", ")}`);
  if (!process.argv.includes("--apply")) return console.log("Dry run: nothing uploaded.");

  let uploaded = 0;
  let kept = 0;
  const work = async () => {
    for (let one = queue.shift(); one; one = queue.shift()) {
      const { error } = await bucket.upload(
        `${SENTENCE_CLIPS}/${one.key}.mp3`,
        fs.readFileSync(one.file),
        { contentType: "audio/mpeg", cacheControl: "31536000", upsert: replace.has(one.key) },
      );
      if (!error) uploaded += 1;
      else if (/already exists/i.test(error.message)) kept += 1;
      else throw error;
      if ((uploaded + kept) % 500 === 0) console.log(`  ${uploaded} uploaded, ${kept} kept...`);
    }
  };
  // Four at a time: the site is in use while this runs.
  await Promise.all([work(), work(), work(), work()]);
  console.log(`${uploaded} recordings uploaded, ${kept} already there.`);
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
