// Balance-Messung: node tools/balance.mjs [Partien je Stufe] [Stufen, z. B. 0,1,2]
// Vorher: dev/build.sh balance. Lässt die drei Völker auf allen Karten gegeneinander antreten.
import {readFileSync} from 'fs';import {Worker,isMainThread,parentPort,workerData} from 'worker_threads';
const mod=new WebAssembly.Module(readFileSync(new URL('../target/balance.wasm', import.meta.url)));
const N=+(process.argv[2]??12), LV=(process.argv[3]??'0,1,2').split(',').map(Number);
if(isMainThread){const jobs=[];for(const l of LV)for(let i=0;i<N;i++){const a=i%3,b=(i+1+(i/3|0)%2)%3;jobs.push([3000+i*41+l,i%3,i&1?a:b,i&1?b:a,l])}
let k=0;const out=[];await Promise.all([0,1,2,3].map(()=>new Promise(ok=>{const w=new Worker(new URL(import.meta.url),{argv:process.argv.slice(2)});const nx=()=>k<jobs.length?w.postMessage(jobs[k++]):(w.terminate(),ok());w.on('message',m=>{out.push(m);nx()});nx()})));
const C=['Synode','Drift','Bund'];for(const l of LV){const g=out.filter(r=>r.l==l),m=g.map(r=>r.min).sort((x,y)=>x-y);const wins=[0,0,0],played=[0,0,0];for(const r of g){played[r.a]++;played[r.b]++;if(r.win>=0)wins[r.win]++}
console.log(`Stufe ${l}: `+C.map((c,i)=>`${c} ${wins[i]}/${played[i]}`).join('  ')+`  offen ${g.filter(r=>r.win<0).length} | Dauer ${m[0].toFixed(1)} / ${m[m.length>>1].toFixed(1)} / ${m.at(-1).toFixed(1)}`+`  Karten offen: ${g.filter(r=>r.win<0).map(r=>r.m+':'+r.s)}`)}}
else parentPort.on('message',([s,m,a,b,l])=>{const e=new WebAssembly.Instance(mod,{}).exports;e.__wasm_call_ctors?.();const p=e.blood_alloc(64,16)>>>0;const r=e.ic_duel(s,m,a,b,l,60,p,16);parentPort.postMessage({s,m,a,b,l,win:r<0?-1:[a,b][Math.floor(r/1000000)],min:r<0?60:r%1000000/1800})})
