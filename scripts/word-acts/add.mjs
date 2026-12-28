/**
 * Puts a finished stage on the list:   node scripts/word-acts/add.mjs 18
 * Stages 1 to 17 go to index.ts; from 18 on to index-late.ts.
 */
import { existsSync, writeFileSync } from "node:fs";

import { DATA, LATE_FROM, read } from "./lib.mjs";

const stage = process.argv[2];
const late = Number(stage) >= LATE_FROM;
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
