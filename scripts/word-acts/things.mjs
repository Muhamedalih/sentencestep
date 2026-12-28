/**
 * Looks at the ready-made things of props.ts and props-late.ts.
 *   node scripts/word-acts/things.mjs <name> [thing,thing]     (none named: every thing)
 */
import { build } from "esbuild";

import { COLOURS, DATA, picture, read, ROOT, SVG_CSS } from "./lib.mjs";

const [name, only = ""] = process.argv.slice(2);
const all = ["props", "props-late"].flatMap((file) =>
  [...read(`${DATA}/${file}.ts`).matchAll(/^export const (\w+) =/gm)].map((m) => m[1]),
);
const code = await build({
  stdin: {
    contents: `import * as A from "${DATA}/props";import * as B from "${DATA}/props-late";window.T={...A,...B};`,
    resolveDir: ROOT,
    loader: "ts",
  },
  bundle: true,
  write: false,
  format: "iife",
  charset: "utf8",
});
/** Those that need something said to them. */
const args = {
  cross: [0, -100],
  tick: [0, -100],
  arrow: [-60, -100, 60, -100],
  bubble: [130, 80],
  words: [3, 100],
  win: [0, -100, 80, 100],
  road: [-120, -20, 240],
  candle: [0, 0],
  store: ["SHOP"],
  steam: [0, -40],
  rays: [40, 20],
  week: ["vv.x..v", -140, -90, 36],
  dayPage: [5, true],
  priceTag: ["$25"],
};
await picture(
  name,
  `<!doctype html><meta charset=utf8><style>body{margin:0;${COLOURS.dark};font:700 13px Arial}${SVG_CSS}#s{display:grid;grid-template-columns:repeat(9,160px);gap:12px;padding:12px;width:max-content;text-align:center}svg{width:160px;height:160px;overflow:visible}</style><div id=s></div><script>${code.outputFiles[0].text}</script><script>
const args=${JSON.stringify(args)};for(const id of ${JSON.stringify(only ? only.split(",") : all)}){const d=document.createElement("div");let h="";try{h=T[id](...(args[id]||[]))}catch(e){h=""}d.innerHTML='<svg class="wa-px" viewBox="-160 -280 320 320"><path d="M-160 0H160M0 -8V8" stroke="#555"/>'+h+'</svg>'+id;s.append(d)}
</script>`,
);
