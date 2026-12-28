/**
 * Puts a finished stage on the list and gives each of its words the movement of its letters.
 *   node scripts/word-acts/add.mjs 18 "rise: climb grow" "drop: fall" ...
 * Stages 1 to 17 go to index.ts and word-moves.ts; from 18 on to index-late.ts and moves-late.ts.
 */
import { existsSync, writeFileSync } from "node:fs";

import { DATA, LATE_FROM, read } from "./lib.mjs";

const [stage, ...moves] = process.argv.slice(2);
const late = Number(stage) >= LATE_FROM;
const movesFile = `${DATA}/${late ? "moves-late" : "word-moves"}.ts`;
let text = read(movesFile);
for (const one of moves) {
  const [move, list] = one.split(":").map((x) => x.trim());
  const words = list.split(/\s+/);
  const line = new RegExp(`^  ${move}:\\s+"([^"]*)",$`, "m").exec(text);
  if (line) {
    const now = line[1].split(" ");
    text = text.replace(
      line[0],
      () => `  ${move}: "${[...now, ...words.filter((w) => !now.includes(w))].join(" ")}",`,
    );
  } else text = text.replace(/\n?\};\n/, () => `\n  ${move}: "${words.join(" ")}",\n};\n`);
}
writeFileSync(movesFile, text);
const listFile = `${DATA}/${late ? "index-late" : "index"}.ts`;
let index = read(listFile);
const nn = stage.padStart(2, "0");
for (const part of [1, 2, 3, 4]) {
  const line = `  "core-${nn}-${part}": () => import("./parts/s${nn}p${part}"),`;
  if (existsSync(`${DATA}/parts/s${nn}p${part}.ts`) && !index.includes(line))
    index = index.replace(
      /\n?(  \.\.\.LATE_PARTS,\n)?\};\n/,
      (_, rest = "") => `\n${line}\n${rest}};\n`,
    );
}
writeFileSync(listFile, index);
