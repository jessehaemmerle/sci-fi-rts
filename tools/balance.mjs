// Balance-Messung: node tools/balance.mjs [Partien je Stufe] [--trace SEED]
// Vorher: blood build balance.root -o target/balance.wasm --emit cdylib --target wasm32-unknown-unknown
import { readFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { cpus } from 'node:os';

const wasm = readFileSync(new URL('../target/balance.wasm', import.meta.url));
const mod = new WebAssembly.Module(wasm);
function duel(seed, map, a, b, level) {
  const e = new WebAssembly.Instance(mod, {}).exports;
  e.__wasm_call_ctors?.();
  const n = 16 * 2 * 45, p = e.blood_alloc(n * 4, 16) >>> 0;
  const r = e.ic_duel(seed, map, a, b, level, 30, p, n);
  return { seed, map, level, f: [a, b], win: r < 0 ? -1 : [a, b][Math.floor(r / 100000)] ?? 4, min: r < 0 ? 30 : (r % 100000) / 1800, rows: [...new Int32Array(e.memory.buffer, p, n)] };
}
if (isMainThread) {
  const t = process.argv.indexOf('--trace');
  if (t > 0) {
    const s = +process.argv[t + 1], level = +(process.argv[t + 2] ?? 1), r = duel(s, s % 3, s & 1, 1 - (s & 1), level);
    for (let i = 0; i < Math.min(r.min, 45) * 2 - 2; i++) {
      const v = r.rows.slice(i * 16, i * 16 + 16);
      console.log(`${String((i >> 1) + 1).padStart(2)}min ${r.f[i & 1] ? 'Drift ' : 'Synode'} Arbeiter ${v[0]} Armee ${v[1]} Geb ${v.slice(2, 10).join('')} I${v[10]} M${v[11]} Welle ${v[12]} Kills ${v[13]} Puls ${v[14]} Upg ${v[15]}`);
    }
    console.log('Sieger', ['Synode', 'Drift'][r.win] ?? r.win, r.min.toFixed(1), 'min');
  } else {
    const n = +(process.argv[2] ?? 12), jobs = [];
    for (let level = 0; level < 3; level++) for (let i = 0; i < n; i++) jobs.push([1000 + i * 37 + level, i % 3, (i >> 1) & 1, 1 - ((i >> 1) & 1), level]);
    const out = [], k = Math.min(cpus().length, 4);
    await Promise.all([...Array(k)].map((_, c) => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % k === c) }).on('message', m => out.push(...m)).on('exit', ok).on('error', no))));
    for (let level = 0; level < 3; level++) {
      const g = out.filter(r => r.level === level), m = g.map(r => r.min).sort((x, y) => x - y);
      console.log(`Stufe ${level}: Synode ${g.filter(r => r.win === 0).length} Drift ${g.filter(r => r.win === 1).length} offen ${g.filter(r => r.win < 0 || r.win > 1).length} | Dauer ${m[0].toFixed(1)} / ${m[m.length >> 1].toFixed(1)} / ${m.at(-1).toFixed(1)} min`);
    }
  }
} else parentPort.postMessage(workerData.map(j => duel(...j)));
