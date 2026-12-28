/**
 * Writes the two (or three) import lines of parts files from what they use, so nobody keeps them by hand.
 *   node scripts/word-acts/tidy.mjs s18p1 s18p2
 */
import { writeFileSync } from "node:fs";

import { DATA, read } from "./lib.mjs";

const names = (file) =>
  [...read(`${DATA}/${file}.ts`).matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]);
const kit = names("kit");
const things = names("props");
const late = names("props-late");
for (const part of process.argv.slice(2)) {
  const file = `${DATA}/parts/${part}.ts`;
  const text = read(file);
  const lines = [...text.matchAll(/^import \{[^}]*\} from "[^"]*";\n/gm)];
  const from = lines[0].index;
  const to = lines.at(-1).index + lines.at(-1)[0].length;
  const body = text.slice(to);
  const own = new Set([...body.matchAll(/^const (\w+)/gm)].map((m) => m[1]));
  const used = (list) =>
    list
      .filter(
        (x) => !own.has(x) && new RegExp(`(?<![\\w.$"'-])${x}(?=[(\\[,)\\s;.])(?!: )`).test(body),
      )
      .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()) || (a < b ? -1 : 1));
  const line = (list, path) =>
    list.length ? `import { ${list.join(", ")} } from "${path}";\n` : "";
  writeFileSync(
    file,
    text.slice(0, from) +
      line([...used(kit), "type Pic"], "../kit") +
      line(used(things), "../props") +
      line(used(late), "../props-late") +
      body,
  );
}
