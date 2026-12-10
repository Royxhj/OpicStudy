// audio/ 폴더의 녹음 목록으로 audio.js를 만들고, 지금 답변에 없는 옛 녹음은 지움
// 순서: node tools/tts-collect.js → python tools/tts-gen.py tools/texts.json audio → node tools/tts-manifest.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'audio');
const want = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, 'texts.json'), 'utf8')).map(x => x.h));
let removed = 0;
const have = fs.readdirSync(dir).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)).filter(h => {
  if (want.has(h)) return true;
  fs.unlinkSync(path.join(dir, h + '.mp3')); removed++; return false;
}).sort();
fs.writeFileSync(path.join(root, 'audio.js'), "// tools/tts-manifest.js가 만듦: 남성 원어민 녹음이 있는 문장 해시 목록\nwindow.AUDIO = '" + have.join(',') + "';\n");
console.log('recorded', have.length, '/', want.size, 'removed', removed);
