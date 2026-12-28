/**
 * Looks at word pictures. Two of these can run at the same time (give them different names).
 *   node scripts/word-acts/sheet.mjs <name> <s18p1,...> [dark|light] [f|-] [word,word]
 * Without f: the finished drawings side by side. With f: eight moments of each word's movement in a row.
 */
import { build } from "esbuild";

import { COLOURS, DATA, picture, ROOT, SVG_CSS } from "./lib.mjs";

const [name, parts, mode = "dark", frames = "-", only = ""] = process.argv.slice(2);
const files = parts.split(",");
const source =
  files.map((file, i) => `import {PICS as P${i}} from "${DATA}/parts/${file}";`).join("") +
  `import {draw} from "${DATA}/kit";window.ALL=Object.assign({},${files.map((_, i) => `P${i}`).join(",")});window.draw=draw;`;
const code = await build({
  stdin: { contents: source, resolveDir: ROOT, loader: "ts" },
  bundle: true,
  write: false,
  format: "iife",
  charset: "utf8",
});
const css = `body{margin:0;${COLOURS[mode]};font:700 15px Inter,Arial}${SVG_CSS}#s{display:grid;gap:26px 30px;padding:22px 26px;width:max-content}figure{margin:0;width:var(--z);text-align:center}figure>div{height:var(--z)}`;
await picture(
  name,
  `<!doctype html><meta charset=utf8><style>${css}</style><div id=s></div><script>${code.outputFiles[0].text}</script><script>
const only=${JSON.stringify(only ? only.split(",") : [])},ids=only.length?only:Object.keys(ALL),S=document.getElementById("s");
const add=(id,label)=>{const f=document.createElement("figure");f.innerHTML="<div>"+draw(ALL[id])+"</div>"+label;S.append(f);return f};
if(${frames === "f"}){S.style.gridTemplateColumns="repeat(8,1fr)";document.body.style.setProperty("--z","170px");
for(const id of ids)for(let k=0;k<8;k++){const f=add(id,k?"":id),ms=ALL[id].play(f.querySelector("svg"));f.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=ms*k/7})}}
else{S.style.gridTemplateColumns="repeat("+(ids.length>12?7:ids.length>4?5:4)+",1fr)";document.body.style.setProperty("--z",ids.length>12?"200px":ids.length>4?"250px":"340px");
for(const id of ids){const f=add(id,id);ALL[id].play(f.querySelector("svg"));f.getAnimations({subtree:true}).forEach(a=>a.finish())}}
</script>`,
);
