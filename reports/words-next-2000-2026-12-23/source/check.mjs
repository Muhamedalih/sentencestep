import fs from 'node:fs';
const S=process.argv[2];
const pool=new Map(JSON.parse(fs.readFileSync(`${S}/work/pool.json`)).map(r=>[r.w,r]));
const src=fs.readFileSync('src/data/word-lists/core-1000-map.ts','utf8');
const core=new Set([...src.matchAll(/\[\s*"([^"]+)",\s*"[^"]*",\s*\d+,\s*\[/g)].map(m=>m[1].toLowerCase()));
const L=fs.readFileSync(`${S}/work/plan.txt`,'utf8').trim().split(/\r?\n/);
const stages=[];const seen=new Map();const bad={core:[],dup:[],topic:[],unlisted:[],flag:[],count:[]};
for(const l of L){
 if(l[0]==='@'){const [a,en,ar]=l.slice(1).split('|').map(x=>x.trim());const [n,lv]=a.split(' ');stages.push({n:+n,lv,en,ar,parts:[]});continue}
 if(l[0]==='#'){const [en,ar]=l.slice(1).split('|').map(x=>x.trim());stages.at(-1).parts.push({en,ar,words:[]});continue}
 const p=stages.at(-1).parts.at(-1);
 for(const raw of l.trim().split(/\s+/)){const moved=raw.endsWith('+'),own=raw.endsWith('~');const w=raw.replace(/[+~]$/,'');const at=`${stages.at(-1).n}.${stages.at(-1).parts.length}`;
  if(core.has(w))bad.core.push(`${w}@${at}`);
  if(seen.has(w))bad.dup.push(`${w}@${seen.get(w)},${at}`);seen.set(w,at);
  const r=pool.get(w);
  if(r?.t&&!moved)bad.topic.push(`${w}@${at}:${r.t}`); if(moved&&!r?.t)bad.flag.push(w+'@'+at);
  if(!r&&!own&&!core.has(w))bad.unlisted.push(`${w}@${at}`); if(own&&r)bad.flag.push(w+'~listed '+r.c);
  p.words.push({w,moved,own,c:r?.c||'',n:r?.n||0,a:r?.a||0,t:r?.t||''});}
}
for(const s of stages)s.parts.forEach((p,i)=>{if(p.words.length!==25)bad.count.push(`${s.n}.${i+1}=${p.words.length}`)});
console.log(bad);
for(const s of stages){const o={};let ng=0,na=0;const ws=s.parts.flatMap(p=>p.words);for(const x of ws){const k=x.own?'own':x.c||'-';o[k]=(o[k]||0)+1;if(x.n)ng++;else if(x.a)na++}console.log(s.n,s.lv,ws.length,JSON.stringify(o),'NGSL',ng,'NAWL',na,'moved',ws.filter(x=>x.moved).length)}
fs.writeFileSync(`${S}/work/plan.json`,JSON.stringify(stages));
if(process.argv[3]){const used=new Set(seen.keys());console.log('UNUSED NGSL B1/A2:',[...pool.values()].filter(r=>r.n&&!r.t&&!used.has(r.w)&&['A1','A2','B1'].includes(r.c)).sort((a,b)=>a.n-b.n).map(r=>r.w).join(' '));console.log('UNUSED NGSL B2:',[...pool.values()].filter(r=>r.n&&!r.t&&!used.has(r.w)&&r.c==='B2').sort((a,b)=>a.n-b.n).map(r=>r.w).join(' '))}
