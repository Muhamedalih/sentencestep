/**
 * The file lessons whose sentences do not all have word times yet, with the text and the window of every
 * sentence, for retime.py (the PC aligner times the words of the lesson's OWN sentences: nothing in the
 * lesson changes, only word-times.json gains entries).
 *
 * usage: npx tsx scripts/video-factory/export-lessons.ts OUT.json [--all] [--only id,id]
 */
import fs from "node:fs";

import { videoLessons } from "../../src/data/videos/index";
import wordTimes from "../../src/data/videos/word-times.json";

const args = process.argv.slice(2);
const out = args[0];
if (!out) throw new Error("usage: export-lessons.ts OUT.json [--all] [--only id,id]");
const only = args.includes("--only") ? args[args.indexOf("--only") + 1]!.split(",") : null;
const times = wordTimes as Record<string, number[]>;

const lessons = videoLessons
  .filter((l) => (only ? only.includes(l.id) : true))
  .filter((l) => args.includes("--all") || only || l.sentences.some((s) => !times[s.id]))
  .map((l) => ({
    id: l.id,
    youtubeId: l.youtubeId,
    durationSeconds: l.durationSeconds,
    sentences: l.sentences.map((s) => ({
      id: s.id,
      start: s.startSeconds,
      end: s.endSeconds,
      text: s.en,
      timed: Boolean(times[s.id]),
    })),
  }));
fs.writeFileSync(out, JSON.stringify(lessons, null, 1));
console.log(
  `${lessons.length} lessons, ${lessons.reduce((n, l) => n + l.sentences.filter((s) => !s.timed).length, 0)} sentences without word times -> ${out}`,
);
