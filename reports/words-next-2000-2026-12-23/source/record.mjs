/**
 * Records the words of the longer road with ElevenLabs, both voices, by the recipe of
 * scripts/insert-core-1000.ts. A word already recorded is skipped, so it can be run again after an
 * account's credit renews. Keys are read from their files and never printed.
 *
 *   node record.mjs <clips folder> <first stage> <last stage> [--max=<words>] [--keys=s4,new]
 */
import { homedir } from "node:os";
import fs from "node:fs";
import path from "node:path";

const [out, first, last] = process.argv.slice(2);
const arg = (name) => process.argv.find((one) => one.startsWith(`--${name}=`))?.split("=")[1];
const max = Number(arg("max") ?? Infinity);
const KEYS = `${homedir().replaceAll("\\", "/")}/.sentencestep`;
const VOICES = { f: "umwdC76NumBsGtudno3p", m: "Gfpl8Yo74Is0W6cPUWWT" };
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/i, "$1"));

/** Words with two readings: the one their sentence uses, in CMU phonemes. */
const PINNED = JSON.parse(fs.readFileSync(path.join(here, "pinned.json"), "utf8"));

const words = [];
for (let n = Number(first); n <= Number(last); n += 1)
  for (const line of fs.readFileSync(path.join(here, `stages/${n}.txt`), "utf8").split(/\r?\n/)) {
    const cells = line.split("|");
    if (cells.length >= 4) words.push(cells[0].trim());
  }

const files = fs.readdirSync(KEYS).filter((f) => /^elevenlabs_api_key.*\.txt$/.test(f));
const wanted = arg("keys")?.split(",");
const accounts = [];
for (const file of files) {
  const name = file.replace(/^elevenlabs_api_key\.?|\.?txt$/g, "") || "main";
  if (wanted && !wanted.includes(name)) continue;
  const key = fs.readFileSync(path.join(KEYS, file), "utf8").trim();
  const answer = await fetch("https://api.elevenlabs.io/v1/user/subscription", {
    headers: { "xi-api-key": key },
  });
  if (!answer.ok) continue;
  const { character_count, character_limit } = await answer.json();
  if (character_limit - character_count > 30)
    accounts.push({ name, key, left: character_limit - character_count });
}
accounts.sort((a, b) => b.left - a.left);
console.log(accounts.map((one) => `${one.name}: ${one.left} left`).join(", ") || "no credit left");

async function say(word, voice) {
  const pinned = PINNED[word.toLowerCase()];
  const text = pinned
    ? `<phoneme alphabet="cmu-arpabet" ph="${pinned}">${word}</phoneme>.`
    : `${word[0].toUpperCase()}${word.slice(1)}.`;
  for (;;) {
    const account = accounts.find((one) => one.left >= text.length + 2);
    if (!account) return "empty";
    const answer = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICES[voice]}?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: { "xi-api-key": account.key, "content-type": "application/json" },
        body: JSON.stringify({
          text,
          model_id: pinned ? "eleven_turbo_v2" : "eleven_turbo_v2_5",
          ...(pinned ? {} : { language_code: "en" }),
          previous_text: "Listen and repeat the word.",
          voice_settings: { stability: 0.55, similarity_boost: 0.75, speed: 0.92 },
        }),
      },
    );
    if (answer.ok) {
      const cost = Number(answer.headers.get("character-cost") ?? text.length);
      account.left -= cost;
      spent += cost;
      fs.writeFileSync(
        path.join(out, "raw", voice, `${word.toLowerCase()}.mp3`),
        Buffer.from(await answer.arrayBuffer()),
      );
      return "made";
    }
    const said = (await answer.text()).slice(0, 200);
    if (answer.status === 429) {
      await new Promise((done) => setTimeout(done, 1500));
      continue;
    }
    console.log(`${account.name} ${answer.status}: ${said}`);
    if (answer.status === 401 || answer.status === 402 || answer.status === 403) account.left = 0;
    else return "failed";
  }
}

let spent = 0;
let made = 0;
const todo = words
  .filter((word) =>
    Object.keys(VOICES).some(
      (voice) => !fs.existsSync(path.join(out, "raw", voice, `${word.toLowerCase()}.mp3`)),
    ),
  )
  .slice(0, max);
let stop = false;
await Promise.all(
  [0, 1, 2, 3].map(async () => {
    while (!stop && todo.length > 0) {
      const word = todo.shift();
      for (const voice of Object.keys(VOICES)) {
        if (fs.existsSync(path.join(out, "raw", voice, `${word.toLowerCase()}.mp3`))) continue;
        const state = await say(word, voice);
        if (state === "made") made += 1;
        if (state === "empty") stop = true;
      }
    }
  }),
);
console.log(`${made} clips made, ${spent} credits spent, ${todo.length} words not reached.`);
