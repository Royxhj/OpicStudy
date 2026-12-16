// audio/ 폴더의 녹음 목록으로 audio.js를 만들고, 지금 답변에 없는 옛 녹음은 지움
// 순서: node tools/tts-collect.js → python tools/tts-gen.py tools/texts.json audio → node tools/tts-manifest.js
const fs = require('fs'), path = require('path');
// 한국어 뜻 녹음: node tools/tts-manifest.js ko → audio-ko/ 폴더로 audio-ko.js(window.AUDIO_KO)를 만듦
const ko = process.argv[2] === 'ko';
const root = path.join(__dirname, '..'), dir = path.join(root, ko ? 'audio-ko' : 'audio');
const want = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, ko ? 'texts-ko.json' : 'texts.json'), 'utf8')).map(x => x.h));
if (ko) want.add('gap'); // 이어 듣기의 쉬는 시간용 무음
let removed = 0;
const have = fs.readdirSync(dir).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)).filter(h => {
  if (want.has(h)) return true;
  fs.unlinkSync(path.join(dir, h + '.mp3')); removed++; return false;
}).sort();
fs.writeFileSync(path.join(root, ko ? 'audio-ko.js' : 'audio.js'), ko
  ? "// tools/tts-manifest.js ko가 만듦: 한국어 뜻 녹음이 있는 문장 해시 목록\nwindow.AUDIO_KO = '" + have.join(',') + "';\n"
  : "// tools/tts-manifest.js가 만듦: 남성 원어민 녹음이 있는 문장 해시 목록\nwindow.AUDIO = '" + have.join(',') + "';\n");
console.log('recorded', have.length, '/', want.size, 'removed', removed);
