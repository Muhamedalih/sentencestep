import fs from 'node:fs';
const S=process.argv[2];
const csv=t=>t.replace(/^\uFEFF/,'').trim().split(/\r?\n/).slice(1).map(l=>l.split(','));
const L=f=>csv(fs.readFileSync(`${S}/lists/${f}.csv`,'utf8'));
const src=fs.readFileSync('src/data/word-lists/core-1000-map.ts','utf8');
const core2=[...src.matchAll(/\[\s*"([^"]+)",\s*"[^"]*",\s*\d+,\s*\[/g)].map(m=>m[1].toLowerCase());
const {groups,words}=JSON.parse(fs.readFileSync(`${S}/work/topics.json`));
const tid=new Set(groups.filter(g=>!/^(core-|de-|passage)/.test(g.id)&&g.status==='published').map(g=>g.id));
const topic=new Map();for(const w of words)if(tid.has(w.group_id)){const k=w.target_word.toLowerCase();(topic.get(k)||topic.set(k,[]).get(k)).push(w.group_id)}
const coreSet=new Set(core2);
console.log('core',coreSet.size,'topic distinct',topic.size,'topic outside core',[...topic.keys()].filter(w=>!coreSet.has(w)).length);
const lv={A1:1,A2:2,B1:3,B2:4,C1:5,C2:6};
const cefr=new Map(),pos=new Map();
for(const f of ['cefrj','octanove'])for(const [h,p,c] of L(f)){for(const one of h.toLowerCase().split('/')){const w=one.trim();if(!/^[a-z]{2,}$/.test(w))continue;if(!cefr.has(w)||lv[c]<lv[cefr.get(w)])cefr.set(w,c);(pos.get(w)||pos.set(w,new Set()).get(w)).add(p)}}
const ng=new Map(L('ngsl').map(([w,r,,u])=>[w.toLowerCase(),[+r,+u]]));
const na=new Map(L('nawl').map(r=>[r[0].toLowerCase(),[+r[1],+r[4]]]));
const all=new Set([...cefr.keys(),...ng.keys(),...na.keys()]);
const rows=[];
for(const w of all){ if(coreSet.has(w))continue; rows.push({w,c:cefr.get(w)||'',n:ng.get(w)?.[0]||0,u:ng.get(w)?.[1]||na.get(w)?.[1]||0,a:na.get(w)?.[0]||0,t:(topic.get(w)||[]).join('+'),p:[...(pos.get(w)||[])].join('/')});}
fs.writeFileSync(`${S}/work/pool.json`,JSON.stringify(rows));
const count=(f)=>{const o={};for(const r of rows.filter(f))o[r.c||'-']=(o[r.c||'-']||0)+1;return o};
console.log('new, not in topics',count(r=>!r.t));
console.log('  of them in NGSL',count(r=>!r.t&&r.n));
console.log('  in NAWL',count(r=>!r.t&&!r.n&&r.a));
console.log('in topics',count(r=>r.t));
const cc={};for(const w of coreSet){const c=cefr.get(w)||'-';cc[c]=(cc[c]||0)+1}console.log('existing core by level',cc);
const byStage={};
const stages=[...src.matchAll(/\n    n: (\d+),\n[\s\S]*?(?=\n  \},\n  \{\n    n:|\n\];)/g)];
for(const m of stages){const ws=[...m[0].matchAll(/\[\s*"([^"]+)",\s*"[^"]*",\s*\d+,\s*\[/g)].map(x=>x[1].toLowerCase());const o={};for(const w of ws){const c=cefr.get(w)||'-';o[c]=(o[c]||0)+1}byStage[m[1]]=[ws.length,o,ws.filter(w=>['B2','C1','C2'].includes(cefr.get(w))).join(' ')]}
console.log(byStage);
