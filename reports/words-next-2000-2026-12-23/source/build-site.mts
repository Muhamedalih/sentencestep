// Turns stages/*.txt and jumps/*.txt into the site's data files. Run from the worktree root:
//   tsx --tsconfig tsconfig.json reports/words-next-2000-2026-12-23/source/build-site.mts <corpus folder> <topics.json>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
const here = path.dirname(process.argv[1]!);
const root = path.resolve(here, "../../..");
const [corpusDir, topicsFile] = process.argv.slice(2) as [string, string];
const { CORE_STAGES } = await import(pathToFileURL(path.join(root, "src/data/word-lists/core-1000.ts")).href);
const plan = JSON.parse(fs.readFileSync(path.join(here, "plan.json"), "utf8"));

// ---- how often each word comes in our own texts (the same counting as the first thousand: freq.mjs)
const freq = fs.readFileSync(path.join(corpusDir, "freq.mjs"), "utf8");
const irr = freq.match(/const irr=`([^`]*)`/)![1]!.split(" ");
const IR = new Map<string, string>();
for (let i = 0; i < irr.length; i += 2) IR.set(irr[i]!, irr[i + 1]!);
const text = fs.readFileSync(path.join(corpusDir, "corpus.txt"), "utf8").toLowerCase().replace(/\\n/g, " ").replace(/’/g, "'");
const toks = text.match(/[a-z]+(?:'[a-z]+)?/g)!;
const cnt = new Map<string, number>();
for (let t of toks) {
  t = t.replace(/'(s|re|ve|ll|d|m|t)$/, "");
  if (t === "ca" || t === "won") continue;
  cnt.set(t, (cnt.get(t) || 0) + 1);
}
function lemma(w: string): string {
  if (IR.has(w)) return IR.get(w)!;
  const has = (x: string) => x.length > 1 && (cnt.get(x) || 0) > 0;
  const tries: string[] = [];
  if (w.endsWith("ies") && w.length > 4) tries.push(w.slice(0, -3) + "y");
  if (w.endsWith("ied") && w.length > 4) tries.push(w.slice(0, -3) + "y");
  if (w.endsWith("es")) tries.push(w.slice(0, -2));
  if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us") && !w.endsWith("is")) tries.push(w.slice(0, -1));
  if (w.endsWith("ed")) { tries.push(w.slice(0, -1), w.slice(0, -2)); if (/([bdgklmnprt])\1ed$/.test(w)) tries.push(w.slice(0, -3)); }
  if (w.endsWith("ing") && w.length > 5) { tries.push(w.slice(0, -3) + "e", w.slice(0, -3)); if (/([bdgklmnprt])\1ing$/.test(w)) tries.push(w.slice(0, -4)); }
  for (const t of tries) if (has(t) && !["us", "ne", "be", "do", "fe", "wa", "bu", "hi", "th"].includes(t)) return t;
  return w;
}
const lem = new Map<string, number>();
for (const [w, c] of cnt) { const l = lemma(w); lem.set(l, (lem.get(l) || 0) + c); }
const fn = new Set([
  ...fs.readFileSync(path.join(corpusDir, "rank.mjs"), "utf8").match(/const fn=new Set\(`([^`]*)`/)![1]!.split(/\s+/),
]);
// A grammar word is already in CORE_BASE_TOKENS.
const counted = (w: string) => (fn.has(w) ? 0 : (lem.get(w.toLowerCase()) ?? 0));
let same = 0;
for (const s of CORE_STAGES) for (const p of s.parts) for (const r of p.words) if (counted(r[0]) === r[5]) same++;

// ---- the same word, in the same sense, in a published topic
const OTHER_SENSE = new Set(["reconcile", "quest", "perspective", "liability"]);
const topics = JSON.parse(fs.readFileSync(topicsFile, "utf8"));
const twins = new Map<string, string[]>();
for (const w of topics.words ?? topics[1]) {
  if (/^(core|passage|de)-/.test(w.group_id)) continue;
  const k = w.target_word.toLowerCase();
  if (!OTHER_SENSE.has(k)) twins.set(k, [...(twins.get(k) ?? []), w.id]);
}

const read = (dir: string, n: number) => fs.readFileSync(path.join(here, dir, `${n}.txt`), "utf8").trim().split(/\r?\n/).filter(Boolean);
const strip = (ar: string) => ar.replace(/\.$/, "");
interface Part { n: number; title: string; titleAr: string; rows: string[][] }
const rows: object[] = [], map: object[] = [], bank: object[] = [], meanings: string[] = [];
const confusable: Record<number, string[]> = {}, many: Record<number, string> = {};
let inTexts = 0, twinWords = 0;
for (const st of plan) {
  const lines = read("stages", st.n);
  const words = lines.filter((l) => !/^[~!]/.test(l)).map((l) => l.split("|") as string[]);
  confusable[st.n] = lines.filter((l) => l[0] === "~").map((l) => l.slice(1).trim());
  many[st.n] = lines.filter((l) => l[0] === "!").map((l) => l.slice(1).trim()).join(" ");
  const parts: Part[] = st.parts.map((p: { en: string; ar: string }, i: number) => ({ n: i + 1, title: p.en, titleAr: p.ar, rows: words.slice(i * 25, i * 25 + 25) }));
  for (const [w] of words) { if (counted(w!)) inTexts++; if (twins.has(w!.toLowerCase())) twinWords++; }
  rows.push({ n: st.n, title: st.en, titleAr: st.ar, parts: parts.map((p) => ({ n: p.n, title: p.title, titleAr: p.titleAr, words: p.rows.map(([w, s, ar, , es, tr]: string[]) => [w, s, ar, es, tr, counted(w!)]) })) });
  map.push({ n: st.n, title: st.en, titleAr: st.ar, parts: parts.map((p) => ({ n: p.n, title: p.title, titleAr: p.titleAr, words: p.rows.map(([w]: string[]) => [w, "", counted(w!), twins.get(w!.toLowerCase()) ?? []]) })) });
  meanings.push(...parts.map((p) => p.rows.map(([, , ar]: string[]) => strip(ar!)).join("|")));
  const jumps = read("jumps", st.n).map((l) => l.split("|") as string[]);
  const tile = ([, en, ar, extra, others]: string[]) => [en, ar, extra!.split(" "), ...(others ? [others.split(";").map((o) => o.trim())] : [])];
  bank.push({
    grammar: jumps.filter((j) => j[0] === "g").map((j) => j.slice(1)),
    tiles: jumps.filter((j) => j[0] !== "g").map(tile),
    write: jumps.filter((j) => j[0] === "w").map((j) => [j[1], j[2]]),
  });
}
const out = (file: string, head: string, name: string, type: string, value: unknown, tail = "") =>
  fs.writeFileSync(path.join(root, file), `${head}\nexport const ${name}: ${type} = ${JSON.stringify(value, null, 1)};\n${tail}`);
const how = "GENERATED from reports/words-next-2000-2026-12-23/source (build-site.mts): edit the words there, not here.";
out("src/data/word-lists/core-next.ts", `import { CORE_STAGES, type CoreStageSeed } from "./core-1000";

/**
 * The words road past its first thousand (permission wordsLongRoad): stages 11 to 30, the same shape as core-1000.ts.
 * B1 goes on to stage 16, B2 is 17 to 24 and C1 is 25 to 30. The words were picked with NGSL 1.2, NAWL 1.2, CEFR-J
 * 1.5 and the Octanove C1/C2 list (their terms ask to be named: /credits); sentences and meanings are our own.
 *
 * ${how}
 */`, "CORE_NEXT_STAGES", "readonly CoreStageSeed[]", rows, `
/** Every stage written, 1 to 30. */
export const CORE_ALL_STAGES: readonly CoreStageSeed[] = [...CORE_STAGES, ...CORE_NEXT_STAGES];
`);
out("src/data/word-lists/core-next-map.ts", `import type { CoreMapStage } from "./core-1000-map";

/**
 * Stages 11 to 30 as the screens need them (permission wordsLongRoad), the same shape as core-1000-map.ts. Twins were
 * read from the published topics on 2026-12-23; a word a topic teaches in another sense has none. The Arabic is
 * left empty here to keep it off every page: it is in core-next-arabic.ts.
 *
 * ${how}
 */`, "CORE_NEXT_MAP", "readonly CoreMapStage[]", map);
out("src/data/word-lists/core-next-arabic.ts", `/**
 * The Arabic of the words of stages 11 to 30: one line a part, its 25 meanings in the order of core-next-map.ts.
 *
 * ${how}
 */`, "CORE_NEXT_ARABIC", "readonly string[]", meanings);
out("src/lib/road-jump/bank-next.ts", `import type { JumpStageBank } from "./bank";

/**
 * The hand-checked jump questions of stages 11 to 30 (see bank.ts, whose test goes over these too).
 *
 * ${how}
 */`, "JUMP_BANK_NEXT", "readonly JumpStageBank[]", bank);
fs.writeFileSync(path.join(here, "lists.json"), JSON.stringify({ confusable, many }));
console.log("tokens", toks.length, "first thousand counted the same:", same, "| new words in our texts:", inTexts, "| with twins:", twinWords);
