// 앱이 읽어줄 수 있는 모든 영어 문장을 모아 해시 이름을 붙임 (app.js의 audioKey와 같은 규칙)
const path = require('path'), fs = require('fs');
const repo = path.join(__dirname, "..");
global.window = {}; require(path.join(repo, 'data.js'));
const norm = t => t.trim().replace(/\s+/g, ' ');
const fnv = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
const clean = e => e.replace(/~/g, '').replace(/\(.*?\)/g, '');
const set = new Map(), para = new Set(), add = (t, isPara) => { t = norm(t); if (t && /[a-z]/i.test(t)) { set.set(fnv(t), t); if (isPara) para.add(fnv(t)); } };
window.TOPICS.forEach(tp => tp.items.forEach(it => { add(it.q); it.p.forEach(p => add(p[1], true)); (it.v || []).forEach(v => add(clean(v[0]))); }));
require(path.join(repo, 'variants.js'));
Object.values(window.VARIANTS || {}).forEach(a => a.forEach(x => { add(x[0]); add(x[4]); }));
window.TIPS.phrases.forEach(([, arr]) => arr.forEach(p => add(p.replace(/~/g, ''))));
require(path.join(repo, 'expr.js'));
(window.NATIVE || []).forEach(x => add(x[4]));
(window.PERSONA || []).forEach(([, rows]) => rows.forEach(r => add(r[2])));
add("Hi, I'm ready for the OPIc test. Let's get that AL!"); add("Hi, I'm ready for the OPIc test.");
// p: 답변 문단 (쉐도잉용 문장 경계 시간을 만듦)
const list = [...set].map(([h, text]) => (para.has(h) ? { h, text, p: 1 } : { h, text }));
fs.writeFileSync(process.argv[2] || path.join(__dirname, "texts.json"), JSON.stringify(list));
console.log('texts', list.length, 'chars', list.reduce((a, x) => a + x.text.length, 0));
