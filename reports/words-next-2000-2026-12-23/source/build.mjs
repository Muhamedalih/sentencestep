// node source/build.mjs <plan.json from check.mjs>: writes ../index.html
import fs from 'node:fs';import path from 'node:path';
const here=import.meta.dirname,read=f=>fs.readFileSync(path.join(here,f),'utf8');
const plan=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),old=JSON.parse(read('old-stages.json'));
const sample=read('stage11.txt').trim().split(/\r?\n/).map(l=>l.split('|').slice(0,4));
const data={all:[...old,...plan.map(s=>({n:s.n,ar:s.ar,parts:s.parts.map(p=>p.ar)}))],plan:plan.map(s=>({n:s.n,lv:s.lv,ar:s.ar,parts:s.parts.map(p=>({ar:p.ar,words:p.words.map(w=>w.moved?[w.w,1]:[w.w])}))})),sample};
fs.writeFileSync(path.join(here,'..','index.html'),read('page.html').replace('/*DATA*/',()=>JSON.stringify(data).replace(/</g,'\\u003c')));
