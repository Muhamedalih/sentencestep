import { writeFileSync } from "node:fs";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Emblem } from "@/components/core-1000/desk/emblem";
Object.assign(globalThis, { React });
const [from, to, out] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4]!];
let html = "";
for (let s = from; s <= to; s++) for (let p = 1; p <= 4; p++)
  html += `<figure><svg viewBox="32 -10 336 336" width="205" height="205">${renderToStaticMarkup(React.createElement(Emblem, { stage: s, part: p, transform: "" }))}</svg><figcaption>${s}.${p}</figcaption></figure>`;
writeFileSync(out, `<!doctype html><meta charset=utf8><style>body{margin:8px;background:#fff;font:14px sans-serif;display:grid;grid-template-columns:repeat(5,1fr);width:1080px;gap:4px}figure{margin:0;text-align:center}</style>${html}`);
