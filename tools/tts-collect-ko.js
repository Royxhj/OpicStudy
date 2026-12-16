// 이어 듣기용 한국어 뜻 문장을 모아 해시 이름을 붙임 (app.js의 audioKey·natKo와 같은 규칙)
// 순서: node tools/tts-collect-ko.js → python tools/tts-gen.py tools/texts-ko.json audio-ko ko-KR-SunHiNeural → node tools/tts-manifest.js ko
const path = require('path'), fs = require('fs');
const repo = path.join(__dirname, '..');
global.window = {}; require(path.join(repo, 'data.js')); require(path.join(repo, 'expr.js'));
const norm = t => t.trim().replace(/\s+/g, ' ');
const fnv = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
// 원어민 표현: 예문 번역에 뜻이 이미 들어 있으면 번역만, 아니면 "뜻. 번역"
const natKo = (ko, exk) => { const m = ko.replace(/\(.*?\)/g, '').replace(/~/g, '').trim(); return exk.includes(m) ? exk : m + '. ' + exk; };
const set = new Map(), add = t => { t = norm(t || ''); if (t && /[가-힣]/.test(t)) set.set(fnv(t), t); };
window.TOPICS.forEach(tp => tp.items.forEach(it => { add(it.qk); it.p.forEach(p => add(p[2])); }));
window.NATIVE.forEach(x => add(natKo(x[2], x[5])));
const list = [...set].map(([h, text]) => ({ h, text }));
fs.writeFileSync(path.join(__dirname, 'texts-ko.json'), JSON.stringify(list));
console.log('texts', list.length, 'chars', list.reduce((a, x) => a + x.text.length, 0));
