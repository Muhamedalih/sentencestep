/**
 * The words to draw, with their sentence and the Arabic meaning the picture has to show.
 *   node node_modules/tsx/dist/cli.mjs scripts/word-acts/words.ts 18      (or: 18 19, or: all of 18 to 20 as 18-20)
 */
import { CORE_STAGES } from "../../src/data/word-lists/core-1000";
import { CORE_NEXT_STAGES } from "../../src/data/word-lists/core-next";

const wanted = new Set(
  process.argv.slice(2).flatMap((one) => {
    const [from, to = from] = one.split("-").map(Number);
    return Array.from({ length: to! - from! + 1 }, (_, i) => from! + i);
  }),
);
for (const stage of [...CORE_STAGES, ...CORE_NEXT_STAGES]) {
  if (!wanted.has(stage.n)) continue;
  console.log(`\nStage ${stage.n}: ${stage.title}`);
  for (const part of stage.parts) {
    console.log(`\n  Part ${part.n} (file s${String(stage.n).padStart(2, "0")}p${part.n}.ts)`);
    part.words.forEach((word, i) => {
      if (i % 5 === 0) console.log(`    set ${i / 5 + 1}`);
      console.log(`      ${word[0]} | ${word[1]} | ${word[2]}`);
    });
  }
}
