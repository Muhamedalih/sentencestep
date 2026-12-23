// Checks every written stage against plan.json: tsx --tsconfig tsconfig.json <this> [stage ...]
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
const here = path.dirname(process.argv[1]!);
const root = path.resolve(here, "../../..");
interface Written { n: number; parts: { words: string[][] }[] }
interface Planned { n: number; parts: { words: (string | { w: string })[] }[] }
interface Old { w: string; ar: string; n: number }
const { CORE_STAGES } = (await import(pathToFileURL(path.join(root, "src/data/word-lists/core-1000.ts")).href)) as { CORE_STAGES: Written[] };
const old: Old[] = CORE_STAGES.filter((s) => s.n <= 10).flatMap((s) => s.parts.flatMap((p) => p.words.map((r) => ({ w: r[0]!, ar: r[2]!, n: s.n }))));
const plan: Planned[] = JSON.parse(fs.readFileSync(path.join(here, "plan.json"), "utf8"));
const clean = (a: string) => a.replace(/\.$/, "").replace(/[\u064B-\u0652]/g, "").trim();
const seen = new Map<string, string>(old.map((o) => [clean(o.ar), `${o.w}(${o.n})`]));
const only = process.argv.slice(2).map(Number);
let bad = 0;
const say = (...a: unknown[]) => { bad++; console.log(...a); };
const sentences = new Map<string, string>();
for (const st of plan) {
  const file = path.join(here, "stages", `${st.n}.txt`);
  if (!fs.existsSync(file)) continue;
  const show = !only.length || only.includes(st.n);
  const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
  const rows = lines.filter((l) => !/^[~!]/.test(l)).map((l) => l.split("|"));
  const want: string[] = st.parts.flatMap((p) => p.words.map((w) => (typeof w === "string" ? w : w.w)));
  const got = rows.map((r) => r[0]!);
  const words = new Set(want);
  if (show) {
    want.forEach((w, i) => { if (got[i] !== w && !got.includes(w)) say(st.n, "missing", w); });
    got.forEach((w) => { if (!words.has(w)) say(st.n, "extra", w); });
    if (got.length !== want.length || got.some((w, i) => w !== want[i])) say(st.n, "order/number differs", got.length, got.findIndex((w, i) => w !== want[i]));
  }
  for (const r of rows) {
    const [w, s, ar, sar, es, tr] = r as string[];
    if (show) {
      if (r.length !== 6 || r.some((c) => !c || c !== c.trim())) say(st.n, w, "columns", r.length);
      if ((s ?? "").split("___").length !== 2) say(st.n, w, "blank");
      if (new RegExp(`\\b${w}`, "i").test((s ?? "").replace("___", ""))) say(st.n, w, "repeats itself in its sentence");
      if (!/[.!?]"?$/.test(s ?? "")) say(st.n, w, "English end");
      if (!/[.!؟]»?$/.test(sar ?? "")) say(st.n, w, "Arabic end");
      if (!/\.$/.test(ar ?? "")) say(st.n, w, "meaning end");
      if (w !== "rhyme" && /[A-Za-z]/.test((ar ?? "") + (sar ?? ""))) say(st.n, w, "Latin letters in Arabic");
      if (/[\u0600-\u06FF]/.test((s ?? "") + (es ?? "") + (tr ?? ""))) say(st.n, w, "Arabic letters outside Arabic");
      if (/[؟،]/.test(s ?? "") || /[?,;]/.test((ar ?? "") + (sar ?? ""))) say(st.n, w, "wrong script's punctuation");
      const n = (s ?? "").split(/\s+/).length;
      if (n > 15) say(st.n, w, "long sentence", n);
    }
    const a = clean(ar ?? "");
    if (seen.has(a) && show) say(st.n, w, "same Arabic as", seen.get(a), ":", a);
    if (!seen.has(a)) seen.set(a, `${w}(${st.n})`);
    if (sentences.has(s!) && show) say(st.n, w, "same sentence as", sentences.get(s!));
    sentences.set(s!, w!);
  }
  if (show) for (const l of lines.filter((x) => /^[~!]/.test(x))) for (const w of l.slice(1).trim().split(/\s+/)) if (!words.has(w)) say(st.n, "note names a word not in the stage:", w);
  if (show) console.log(`stage ${st.n}: ${rows.length} rows, ${lines.filter((x) => x[0] === "~").length} near-groups`);
}
console.log(bad ? `${bad} to fix` : "all good");
