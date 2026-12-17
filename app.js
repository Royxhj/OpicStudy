(() => {
'use strict';
const KEY = 'opic-al-66-v1';
const S = Object.assign({
  fav: [], done: [], hard: [], vhard: [], mySurvey: [], onlyMine: true, last: null, filter: 'all',
  lang: 'both', hide: false, kw: false, rate: 0.95, theme: 'auto', voice: '', gender: '', pitch: null, mockVoice: true, mockReal: true, mockAutoRec: true, shRep: 1, shGap: 1.5, shHide: false, cardKo: false,
  lsSrc: 'mine', lsKo: true, lsTwice: false, lsGap: 2, lsShuf: false, lsSeed: 1, lsPos: {}
}, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
// 돌발 주제를 주제별로 나누면서 바뀐 ID로 기존 즐겨찾기·외움 기록을 옮김
const MOVED = { 'unexpected-0': 'recycle-0', 'unexpected-1': 'weather-0', 'unexpected-2': 'tech-1', 'unexpected-3': 'transport-0',
  'roleplay-3': 'rp-eva-0', 'advanced-0': 'adv14-0', 'advanced-1': 'adv15-0' };
['fav', 'done'].forEach(k => { S[k] = [...new Set(S[k].map(id => MOVED[id] || id))]; });
save();

const TOPICS = window.TOPICS, TIPS = window.TIPS, PERSONA = window.PERSONA || [], STORIES = window.STORIES || [];
const ALL = [];
TOPICS.forEach(t => t.items.forEach((it, i) => { it.id = t.id + '-' + i; it.topic = t; it.n = i; ALL.push(it); }));
// 화면·모의고사에선 실제 시험 순서(묘사 → 루틴 → 비교 → 과거경험)로 보여줌. ID(it.n)는 저장 기록 때문에 그대로 둠
const TYPE_ORDER = ['묘사', '루틴', '비교', '과거경험', '이슈'];
TOPICS.forEach(t => {
  const k = it => (t.group === '서베이' || t.group === '돌발') && TYPE_ORDER.includes(it.t) ? TYPE_ORDER.indexOf(it.t) : 0;
  t.view = t.items.slice().sort((a, b) => k(a) - k(b) || a.n - b.n);
  t.view.forEach((it, i) => { it.pos = i; });
});
const byId = id => ALL.find(x => x.id === id);
const GROUPS = ['기본', '서베이', '롤플레이', '돌발', '어드밴스'];
// 카드 표시 순서 — 서베이: 배경 → 여가 → 취미 → 운동 → 여행 / 롤플레이: 쇼핑·예약 → 생활 / 돌발: 환경·기술 → 생활 → 사람 → 장소·소비
const ORDER = ['home', 'work', 'movie', 'concert', 'tv', 'sportswatch', 'game', 'sns', 'park', 'beach', 'camp', 'cafe',
  'music', 'read', 'cook', 'pet', 'jog', 'bike', 'gym', 'yoga', 'swim', 'hike', 'domestic', 'overseas', 'staycation', 'biztrip',
  'roleplay', 'rp-movie', 'rp-shop', 'rp-repair', 'rp-phone', 'rp-travel', 'rp-hotel', 'rp-bank', 'rp-car',
  'rp-restaurant', 'rp-clinic', 'rp-gym', 'rp-home', 'rp-delivery', 'rp-friend', 'rp-eva',
  'recycle', 'energy', 'weather', 'tech', 'internet', 'transport', 'car', 'bank', 'delivery', 'hotel', 'holiday', 'festival', 'furniture', 'chores',
  'neighbor', 'town', 'friends', 'appoint', 'school', 'freetime', 'industry', 'geo', 'shopping', 'fashion', 'salon', 'health',
  'restaurant', 'food', 'library'];
const rank = t => ORDER.indexOf(t.id) + 1 || 999;
const inGroup = g => TOPICS.filter(t => t.group === g).sort((a, b) => rank(a) - rank(b));
const SORTED = GROUPS.flatMap(inGroup);
const SURVEY = inGroup('서베이');
S.mySurvey = S.mySurvey.filter(id => SURVEY.some(t => t.id === id));

const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const I = {
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  starF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  q: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.6M12 17h.01"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  key: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3M17 6l3 3M15 8l2 2"/></svg>',
  eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.1 6.1C3.6 7.8 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 5.9-2.1"/></svg>'
};

/* ---------- theme ---------- */
const mq = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const dark = S.theme === 'dark' || (S.theme === 'auto' && mq.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
mq.addEventListener?.('change', applyTheme);
$('#themeBtn').onclick = () => {
  const dark = document.documentElement.dataset.theme === 'dark';
  S.theme = dark ? 'light' : 'dark'; save(); applyTheme();
};
function applyBody() {
  document.body.classList.remove('lang-en', 'lang-ko', 'lang-both');
  document.body.classList.add('lang-' + S.lang);
  document.body.classList.toggle('hide', S.hide);
  document.body.classList.toggle('kw', S.kw);
}

/* ---------- toast ---------- */
let tt;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 1800);
}

/* ---------- vocab highlight ---------- */
function term(p) {
  let s = p.split(/\s*[~/]|\s+\(|\s+A\b|\s+B\b/)[0].replace(/(^|\s)(-ing|p\.p\.)(?=\s|$)/g, ' ').trim();
  if (/^be\s/i.test(s) && s.split(' ').length > 2) s = s.replace(/^be\s/i, '');
  return s;
}
const terms = v => v.map(([p]) => term(p)).filter(s => s.length > 3 && !/^be\s\w+$/i.test(s));
// 표현 원형으로 답변 속 활용형(과거형·-ing·3인칭·불규칙 동사·소유격 바뀜)까지 찾아냄
const IRR = Object.fromEntries(('be:is|am|are|was|were|been|being|\'m|\'re|\'s;have:has|had|having;do:does|did|done|doing;'
  + 'go:goes|went|gone|going;get:gets|got|gotten|getting;take:takes|took|taken|taking;make:makes|made|making;'
  + 'come:comes|came|coming;run:runs|ran|running;keep:keeps|kept|keeping;put:puts|putting;leave:leaves|left|leaving;'
  + 'find:finds|found|finding;give:gives|gave|given|giving;break:breaks|broke|broken|breaking;bring:brings|brought|bringing;'
  + 'buy:buys|bought|buying;catch:catches|caught|catching;fall:falls|fell|fallen|falling;feel:feels|felt|feeling;'
  + 'hold:holds|held|holding;lose:loses|lost|losing;pay:pays|paid|paying;say:says|said|saying;sit:sits|sat|sitting;'
  + 'spend:spends|spent|spending;stand:stands|stood|standing;think:thinks|thought|thinking;wake:wakes|woke|woken|waking;'
  + 'set:sets|setting;dig:digs|dug|digging;freeze:freezes|froze|frozen|freezing;lie:lies|lay|lying;ride:rides|rode|ridden|riding;'
  + 'drive:drives|drove|driven|driving;win:wins|won|winning;sleep:sleeps|slept|sleeping;hit:hits|hitting;tell:tells|told|telling;'
  + 'kneel:kneels|knelt|kneeled|kneeling;mean:means|meant|meaning;meet:meets|met|meeting;send:sends|sent|sending;'
  + 'shake:shakes|shook|shaken|shaking;throw:throws|threw|thrown|throwing;wear:wears|wore|worn|wearing;write:writes|wrote|written|writing;'
  + 'eat:eats|ate|eaten|eating;see:sees|saw|seen|seeing;begin:begins|began|begun|beginning;swim:swims|swam|swum|swimming;'
  + 'shut:shuts|shutting;cut:cuts|cutting;let:lets|letting;split:splits|splitting;reset:resets|resetting;sink:sinks|sank|sunk|sinking;'
  + 'hang:hangs|hung|hanging;teach:teaches|taught|teaching;fight:fights|fought|fighting;lend:lends|lent|lending;build:builds|built|building;'
  + 'grow:grows|grew|grown|growing;know:knows|knew|known|knowing;forgive:forgives|forgave|forgiven|forgiving;steal:steals|stole|stolen|stealing;'
  + 'spill:spills|spilled|spilt|spilling;burn:burns|burned|burnt|burning;light:lights|lit|lighted|lighting;sell:sells|sold|selling;'
  + 'lay:lays|laid|laying;fly:flies|flew|flown|flying;sing:sings|sang|sung|singing;forget:forgets|forgot|forgotten|forgetting;agree:agrees|agreed|agreeing;stick:sticks|stuck|sticking;sweep:sweeps|swept|sweeping;slide:slides|slid|sliding;'
  + 'can\'t:cannot|couldn\'t|can not;doesn\'t:don\'t|didn\'t;won\'t:wouldn\'t;haven\'t:hasn\'t|hadn\'t')
  .split(';').map(s => { const [k, v] = s.split(':'); return [k, k + '|' + v]; }));
const DET = /^(a|an|the|my|your|his|her|our|their|its|someone|something|somebody)$/i;
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PARTICLE = /^(up|out|off|on|in|down|back|over|apart|together|away|around|through)$/i;
function wordRe(w) {
  const lw = w.toLowerCase();
  if (lw === "one's") return "(?:my|your|his|her|our|their|its|one['’]s|\\w+['’]s)";
  if (lw === 'oneself') return '(?:myself|yourself|himself|herself|ourselves|themselves|oneself|me|him|her|us|them)';
  if (DET.test(lw)) return '(?:a|an|the|my|your|his|her|our|their|its|him|me|us|them|someone|something|somebody)';
  if (IRR[lw]) return '(?:' + IRR[lw].replace(/'/g, "['’]") + ')';
  const hy = w.match(/^(.+-)([a-z]{3,})$/i); // triple-check, e-book: 마지막 마디만 활용
  if (hy) return reEsc(hy[1]) + wordRe(hy[2]);
  if (!/^[a-z]{3,}$/i.test(w)) return reEsc(w).replace(/'/g, "['’]");
  if (/[^aeiou]y$/i.test(w)) return reEsc(w.slice(0, -1)) + '(?:y|ies|ied|ying|ier|iest)';
  if (/e$/i.test(w)) return reEsc(w.slice(0, -1)) + '(?:e|es|ed|ing|e?d|er|est)';
  return reEsc(w) + '(?:s|es|ed|ing|er|est|[a-z](?:ed|ing))?';
}
// 단어 사이엔 꾸밈말 한 단어(my heart *just* sank), 끝 소사 앞엔 목적어 세 단어까지(put most of it together) 허용
const GAP = "(?:[\\w'’-]+\\s+)?", OBJ = "(?:[\\w'’-]+\\s+){0,3}?";
function termRe(w) {
  const ws = w.trim().split(/\s+/);
  let re = '', det = '', first = true;
  ws.forEach((x, i) => {
    const last = i === ws.length - 1, particle = last && PARTICLE.test(x);
    if (ws.length > 1 && !last && DET.test(x)) { det += '(?:' + wordRe(x) + '\\s+)?'; return; } // 관사·소유격은 없어도 됨
    // take *a short* break, learned *that the* hard way: 꾸밈말은 관사 앞뒤 어디에 와도 됨
    if (!first) re += '\\s+' + (particle ? OBJ : det ? '(?:' + det + GAP + '|' + GAP + det + ')' : GAP);
    else re += det;
    re += wordRe(x); det = ''; first = false;
  });
  return new RegExp("(?:\\b|(?=['’]))" + re + (/\w$/.test(w.trim()) ? '\\b' : ''), 'i');
}
function highlight(text, words) {
  const ranges = [];
  words.forEach(w => {
    const m = termRe(w).exec(text);
    if (m && !ranges.some(r => m.index < r[1] && m.index + m[0].length > r[0])) ranges.push([m.index, m.index + m[0].length]);
  });
  ranges.sort((a, b) => a[0] - b[0]);
  let out = '', last = 0;
  ranges.forEach(([a, b]) => { out += esc(text.slice(last, a)) + '<mark>' + esc(text.slice(a, b)) + '</mark>'; last = b; });
  return out + esc(text.slice(last));
}
// 문장 나누기: a.m.·U.S.·Mr.·3.5 안의 마침표는 문장 끝이 아님. 같은 길이의 다른 문자로 잠시 바꿔 두므로 위치(index)는 그대로임
const DOT = '․';
function protectDots(t) {
  return t.replace(/\b(?:[A-Za-z]\.){2,}(?=(\s+["'“‘]?[A-Z])?)/g, (m, cap) => cap ? m.slice(0, -1).replace(/\./g, DOT) + '.' : m.replace(/\./g, DOT))
    .replace(/\b(Mr|Mrs|Ms|Dr|St|Mt|vs)\./g, '$1' + DOT).replace(/(\d)\.(?=\d)/g, '$1' + DOT).replace(/\b([A-Z])\.(?=\s+[a-z])/g, '$1' + DOT);
}
function splitSents(t) {
  return (protectDots(t).match(/[^.!?]+[.!?'"]*\s*/g) || [t]).map(s => s.split(DOT).join('.'));
}
// 키워드 모드: 문단 첫머리 + 핵심 표현 + 이름·숫자만 뽑아 "보고 말하기" 단서로 씀
const NUMW = 'two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|half|twice';
const NUM_RE = new RegExp("\\b(?:\\d[\\d,.:]*(?:\\s?(?:a\\.m\\.|p\\.m\\.|%))?|(?:" + NUMW + ")(?:[- ](?:" + NUMW + "))*)\\b(?:\\s(?:percent|won|yen|kilometers?|kilograms?|minutes?|hours?|days?|weeks?|months?|years?(?:\\sold)?|times|floors?|people))?", 'gi');
const NAME_RE = /\b[A-ZÀ-Ý][a-zà-ÿ'’]+(?:[\s-][A-ZÀ-Ý][a-zà-ÿ'’]+)*/g;
const NOT_NAME = /^(I|I'm|I've|I'd|I'll|Oh|Okay|OK|So|And|But|Then|Now|Well|Yes|No|Honestly|Also|First|Next|Last|Hi|Hello|Thank|Thanks|Great|Perfect|Wow|Hmm)$/;
function kwChips(text, words) {
  const found = [];
  const add = (a, b, cls) => { if (!found.some(r => a < r[1] && b > r[0])) found.push([a, b, cls]); };
  words.forEach(w => { const m = termRe(w).exec(text); if (m) add(m.index, m.index + m[0].length, 'v'); });
  let m;
  while ((m = NAME_RE.exec(text))) {
    const before = text.slice(0, m.index).trimEnd();
    if (!before || /[.!?:]$/.test(before) || NOT_NAME.test(m[0])) continue; // 문장 첫 단어는 대문자라도 이름 아님
    add(m.index, m.index + m[0].length, 'n');
  }
  while ((m = NUM_RE.exec(text))) add(m.index, m.index + m[0].length, 'n');
  // 둘째 문장부터는 첫 두 단어를 흐린 단서로 넣어 문장 흐름을 잡게 함
  const SENT = /[.!?]\s+([A-Za-z'’]+\s+[A-Za-z'’]+)/g, safe = protectDots(text);
  while ((m = SENT.exec(safe))) { const a = m.index + m[0].length - m[1].length; add(a, a + m[1].length, 's'); }
  const open = text.split(/\s+/).slice(0, 3).join(' ').replace(/[,.;:!?]+$/, '');
  const chips = found.filter(r => r[0] >= open.length).sort((a, b) => a[0] - b[0]).slice(0, 11);
  return `<span class="k0">${esc(open)}…</span>` + chips.map(([a, b, c]) => `<span class="k ${c}">${esc(text.slice(a, b))}${c === 's' ? '…' : ''}</span>`).join('');
}
// 검색어 강조 (대소문자 무시, 모든 위치)
function hlQuery(text, q) {
  if (!q) return esc(text);
  const lo = text.toLowerCase(); let out = '', i = 0, j;
  while ((j = lo.indexOf(q, i)) > -1) { out += esc(text.slice(i, j)) + '<mark>' + esc(text.slice(j, j + q.length)) + '</mark>'; i = j + q.length; }
  return out + esc(text.slice(i));
}

/* ---------- speech ---------- */
let voices = [];
function loadVoices() { voices = (speechSynthesis.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang)); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (location.hash === '#/set') renderSettings(); }; }
// 브라우저가 음성 성별을 알려주지 않아서 기기별로 흔한 음성 이름으로 판별
const MALE_V = /\b(male|man|daniel|alex|fred|tom|aaron|arthur|gordon|rishi|oliver|lee|ralph|albert|bruce|junior|evan|nathan|david|mark|george|james|guy|christopher|eric|roger|brian|andrew|ryan|thomas|william|liam|davis|jason|tony|brandon|prabhat|ravi|sean|connor|mitchell|ken|matthew|justin|joey|russell|reed|eddy|grandpa|rocko|kyle|ethan|noah|elliot|duncan|steffan|jacob|reed)\b|-x-(iol|iom|tpd|gbd|rjs|gbb|ahp)-/i;
const FEMALE_V = /\b(female|woman|samantha|victoria|karen|moira|tessa|fiona|veena|allison|ava|susan|zira|aria|jenny|michelle|ana|emma|libby|sonia|natasha|clara|nicky|joanna|salli|kimberly|kendra|ivy|hazel|heera|catherine|serena|kathy|princess|vicki|agnes|zoe|nora|elizabeth|linda|sara|molly|ashley|cora|jane|nancy|amber|emily|neerja|leah|luna|grandma|flo|sandy|shelley|maisie|kate|stephanie|aisha|google us english)\b|-x-(iob|iog|sfg|tpc|tpf|gba|gbc|gbg|fis)-/i;
const vGender = v => MALE_V.test(v.name) && !/female/i.test(v.name) ? 'm' : FEMALE_V.test(v.name) ? 'f' : '';
// 안드로이드 등은 음성 이름이 'English United States'처럼 나라만 있어 성별을 알 수 없음 → 이럴 땐 전체 목록을 보여주고 높낮이로 흉내
const genderPool = () => { const g = S.gender, p = g ? voices.filter(v => vGender(v) === g) : voices; return p.length ? p : voices; };
function pickVoice() {
  const pool = genderPool();
  if (S.voice) { const v = pool.find(v => v.name === S.voice); if (v) return v; }
  return pool.find(v => /en[-_]US/i.test(v.lang) && /Natural|Online|Google|Samantha|Aria|Jenny|Guy|Andrew|Aaron/i.test(v.name))
    || pool.find(v => /en[-_]US/i.test(v.lang)) || pool[0];
}
// 남성을 골랐는데 남성 음성이 아니면 낮추고, 여성을 골랐는데 남성 음성이면 높임 (성별 모르는 음성은 대개 여성 기본 음성)
const autoPitch = v => S.gender === 'm' && (!v || vGender(v) !== 'm') ? 0.5 : S.gender === 'f' && v && vGender(v) === 'm' ? 1.4 : 1;
const voicePitch = v => S.pitch == null ? autoPitch(v) : S.pitch; // 직접 조절한 값이 있으면 그걸 씀
const COUNTRY = { US: '🇺🇸 미국', GB: '🇬🇧 영국', AU: '🇦🇺 호주', IN: '🇮🇳 인도', CA: '🇨🇦 캐나다', IE: '🇮🇪 아일랜드', NZ: '🇳🇿 뉴질랜드', ZA: '🇿🇦 남아공', SG: '🇸🇬 싱가포르', NG: '🇳🇬 나이지리아', PH: '🇵🇭 필리핀', HK: '🇭🇰 홍콩', KE: '🇰🇪 케냐', TZ: '🇹🇿 탄자니아' };
function voiceLabel(v) {
  const c = (v.lang.split(/[-_]/)[1] || '').toUpperCase(), where = (COUNTRY[c] || c) + ' 영어', g = vGender(v);
  if (g) return (g === 'm' ? '👨 ' : '👩 ') + v.name.replace(/^(Microsoft|Google)\s+/, '').replace(/\s+-\s+English.*$/, '') + ' · ' + where;
  return where + (/^(English|영어)/i.test(v.name) || /United|Kingdom|Australia|India/i.test(v.name) ? '' : ' · ' + v.name);
}
// 남성 목소리는 미리 녹음한 mp3(Microsoft Andrew 신경망 음성)로 재생: 휴대폰 브라우저가 음성·높낮이 설정을 무시해도 확실히 남자 목소리
// 파일 이름 = 공백을 정리한 문장의 FNV-1a 해시 (녹음 스크립트와 같은 규칙), 목록은 audio.js
const AUDIO = new Set((window.AUDIO || '').split(',').filter(Boolean));
const audioKey = t => { t = t.trim().replace(/\s+/g, ' '); let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
const useRec = () => S.gender === 'm' && AUDIO.size > 0;
let aud = null;
let speakKey = null, speakToken = 0, speakEnd = null;
// 끝까지 재생됐을 때만 콜백 (중간에 멈추면 호출 안 함)
function speakFinished() { const f = speakEnd; speakEnd = null; if (f) f(); }
function stopSpeak() { speakToken++; speakKey = null; speakEnd = null; if ('speechSynthesis' in window) speechSynthesis.cancel(); if (aud) aud.pause(); markPlaying(); }
// parts: 전체 듣기처럼 여러 문단을 이어 읽을 때 문단별 녹음을 차례로 재생
function speak(text, key, parts, onEnd) {
  if (speakKey === key) { stopSpeak(); return; }
  lsHalt();
  stopSpeak(); speakEnd = onEnd || null;
  const token = speakToken, done = () => { if (token === speakToken) { speakKey = null; markPlaying(); speakFinished(); } };
  const keys = (parts || [text]).map(audioKey);
  speakKey = key; markPlaying();
  if (useRec() && keys.every(k => AUDIO.has(k))) {
    if (!aud) aud = new Audio();
    let i = 0;
    const next = () => {
      if (token !== speakToken) return;
      if (i >= keys.length) return done();
      aud.src = 'audio/' + keys[i++] + '.mp3'; aud.playbackRate = S.rate;
      aud.play().catch(() => { if (token === speakToken) { speakKey = null; deviceSpeak(text, key); } }); // 자동재생이 막히면 기기 음성으로
    };
    aud.onended = next;
    aud.onerror = () => { if (token === speakToken) { toast('녹음 파일을 못 불러왔어요 · 기기 음성으로 읽어요'); speakKey = null; deviceSpeak(text, key); } };
    return next();
  }
  speakKey = null; deviceSpeak(text, key);
}
function deviceSpeak(text, key) {
  if (!('speechSynthesis' in window)) { toast('이 브라우저는 음성 읽기를 지원하지 않아요'); markPlaying(); return; }
  speechSynthesis.cancel();
  const token = speakToken, chunks = splitSents(text);
  speakKey = key; markPlaying();
  let i = 0;
  const next = () => {
    if (token !== speakToken) return;
    if (i >= chunks.length) { speakKey = null; markPlaying(); speakFinished(); return; }
    const u = new SpeechSynthesisUtterance(chunks[i++].trim());
    const v = pickVoice();
    u.lang = v ? v.lang.replace('_', '-') : 'en-US'; // 안드로이드 크롬은 u.voice를 무시하고 lang으로 목소리를 고름
    u.rate = S.rate; u.pitch = voicePitch(v);
    if (v) u.voice = v;
    u.onend = next; u.onerror = () => { if (token === speakToken) { speakKey = null; markPlaying(); } };
    speechSynthesis.speak(u);
  };
  next();
}
function markPlaying() {
  document.querySelectorAll('[data-speak]').forEach(b => {
    const on = b.dataset.speak === speakKey;
    b.classList.toggle('playing', on);
    if (b.classList.contains('act')) b.innerHTML = (on ? I.stop + '정지' : I.play + (b.dataset.label || '전체 듣기'));
  });
}

/* ---------- renderers ---------- */
const badgeCls = t => 'b-' + (t.startsWith('RP') ? 'RP' : t);
const flagsHtml = id => (S.fav.includes(id) ? '<span class="s">★</span>' : '') + (S.done.includes(id) ? '<span class="d">✓</span>' : '')
  + (S.hard.includes(id) ? '<span class="h">?</span>' : '') + I.chev;
function stateBtns(id) {
  const fav = S.fav.includes(id), done = S.done.includes(id), hard = S.hard.includes(id);
  return `<button class="act${fav ? ' on-star' : ''}" data-act="fav">${fav ? I.starF + '저장됨' : I.star + '즐겨찾기'}</button>
    <button class="act${done ? ' on-done' : ''}" data-act="done">${I.check}${done ? '외웠어요' : '외움'}</button>
    <button class="act${hard ? ' on-hard' : ''}" data-act="hard">${I.q}헷갈림</button>`;
}
function qaCard(it, opts = {}) {
  const words = terms(it.v);
  const full = it.p.map(p => p[1]).join(' ');
  return `<article class="qa${opts.open ? ' open' : ''}" id="q-${it.id}" data-id="${it.id}">
    <button class="qa-head" data-act="toggle" aria-expanded="${!!opts.open}">
      <div class="qa-row"><span class="badge ${badgeCls(it.t)}">${esc(it.t)}</span>
        <span class="qnum">${opts.showTopic ? esc(it.topic.icon + ' ' + it.topic.title) : 'Q' + (it.pos + 1)}</span>
        <span class="flags">${flagsHtml(it.id)}</span></div>
      <div class="qtext">${esc(it.q)}</div>
      <div class="qko">${esc(it.qk)}</div>
    </button>
    <div class="qa-body">
      <div class="tip"><b>💡 포인트</b> ${esc(it.tip)}</div>
      <div class="actions">
        <button class="act" data-act="speakAll" data-speak="${it.id}">${I.play}전체 듣기</button>
        <a class="act" href="#/shadow/${it.id}">${I.mic}쉐도잉</a>
        ${stateBtns(it.id)}
      </div>
      <div class="ans" data-full="${esc(full)}">
        ${it.p.map((p, k) => `<div class="para">
          <span class="lbl">${esc(p[0])}</span>
          <button class="say" data-act="speakPara" data-speak="${it.id}-${k}" aria-label="이 문단 듣기">${I.play}</button>
          <div class="kw" data-act="kwrev">${kwChips(p[1], words)}</div>
          <p class="en" data-act="reveal">${highlight(p[1], words)}</p>
          <p class="ko">${esc(p[2])}</p></div>`).join('')}
      </div>
      <div class="vocab"><h4>📌 알아둘 표현 · 단어</h4><ul>
        ${it.v.map(([e, k], j) => `<li><div class="ex">${esc(e)}<span class="mean">${esc(k)}</span></div>
          <button class="say" data-act="speakWord" data-speak="${it.id}-v${j}" data-text="${esc(e.replace(/~/g, '').replace(/\(.*?\)/g, ''))}" aria-label="발음 듣기">${I.play}</button></li>`).join('')}
      </ul></div>
      ${opts.nav ? navBar(it) : ''}
    </div>
  </article>`;
}
// 내 서베이만 보기 중이면 고르지 않은 서베이 주제는 건너뜀
const hiddenSurvey = t => t.group === '서베이' && S.onlyMine && S.mySurvey.length > 0 && !S.mySurvey.includes(t.id);
function nextTopic(t) { return SORTED.slice(SORTED.indexOf(t) + 1).find(x => !hiddenSurvey(x)); }
function navBar(it) {
  const t = it.topic, prev = t.view[it.pos - 1], next = t.view[it.pos + 1], nt = !next && nextTopic(t);
  return `<div class="nextbar">
    ${prev ? `<button class="btn ghost" data-act="goto" data-to="${prev.id}">← 이전 질문</button>` : ''}
    ${next ? `<button class="btn" data-act="goto" data-to="${next.id}">다음 질문 →</button>` : ''}
    ${nt ? `<a class="btn next-topic" href="#/t/${nt.id}"><small>다음 주제</small>${esc(nt.icon + ' ' + nt.title)} →</a>` : ''}
  </div>`;
}
function toolbar() {
  return `<div class="toolbar">
    <div class="seg" role="tablist" aria-label="표시 언어">
      ${[['en', 'EN'], ['both', 'EN+한글'], ['ko', '한글']].map(([k, l]) => `<button data-act="lang" data-v="${k}" class="${S.lang === k ? 'on' : ''}" role="tab" aria-selected="${S.lang === k}">${l}</button>`).join('')}
    </div>
    <button class="toggle${S.hide ? ' on' : ''}" data-act="hide" aria-pressed="${S.hide}">${I.eye}가리기</button>
    <button class="toggle${S.kw ? ' on' : ''}" data-act="kw" aria-pressed="${S.kw}">${I.key}키워드</button>
  </div>
  <p class="kwhint">🔑 키워드만 보고 직접 말해보세요. 막히면 키워드를 탭하면 원문이 나와요.</p>`;
}
const doneCount = t => t.items.filter(i => S.done.includes(i.id)).length;
function tcard(t, wide) {
  const d = doneCount(t), n = t.items.length;
  return `<a class="tcard${wide ? ' wide' : ''}" href="#/t/${t.id}">
    <span class="ic">${t.icon}</span>
    ${wide ? '<span class="tx">' : ''}<b>${esc(t.title)}</b>
    <span class="cnt">${n}문항 · ${d}개 외움</span>
    <span class="mini"><i style="width:${d / n * 100}%"></i></span>${wide ? '</span>' : ''}</a>`;
}

function renderHome() {
  setHeader('OPIc AL 6-6', false);
  const total = ALL.length, dn = S.done.length, pct = Math.round(dn / total * 100);
  const last = S.last && byId(S.last);
  let h = `<div class="fade">
    <section class="hero"><small>난이도 6-6 · 서베이별 영/한 예시답변</small>
      <h2>오늘도 한 문제씩,<br>AL까지 가봐요 💪</h2>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div class="meta"><span>외운 답변 ${dn} / ${total}${S.hard.length ? ` · 헷갈림 ${S.hard.length}` : ''}</span><span>${pct}%</span></div>
      ${last ? `<a class="resume" href="#/t/${last.topic.id}/${last.n}"><span>▶ 이어서 보기</span><b>${esc(last.topic.icon + ' ' + last.topic.title)} · Q${last.pos + 1}</b></a>` : ''}
    </section>
    ${deferredPrompt ? `<div class="install"><p>📲 홈 화면에 앱으로 설치하면 오프라인에서도 볼 수 있어요.</p><button class="btn" data-act="install">설치</button></div>` : ''}
    <div class="search">${I.search}<input id="q" type="search" placeholder="질문·답변·표현 검색 (예: commute, 반전)" autocomplete="off" enterkeyhint="search"></div>
    <div class="filters" role="tablist" aria-label="분류">
      ${['all', ...GROUPS.slice(1)].map(g => `<button role="tab" data-act="filter" data-v="${g}" class="${S.filter === g ? 'on' : ''}" aria-selected="${S.filter === g}">${g === 'all' ? '전체' : g}</button>`).join('')}
    </div>
    <div id="results"></div><div id="cats">`;
  GROUPS.forEach(g => {
    if (S.filter !== 'all' && g !== S.filter) return;
    let ts = inGroup(g), act = '';
    if (g === '서베이') {
      const mine = S.mySurvey.length > 0;
      if (mine && S.onlyMine) ts = ts.filter(t => S.mySurvey.includes(t.id));
      act = mine
        ? `<button class="sec-act" data-act="onlyMine">${S.onlyMine ? `내 서베이 ${ts.length}개 · 전체 보기` : `전체 ${ts.length}개 · 내 서베이만`}</button><a class="sec-act" href="#/pick">편집</a>`
        : `<a class="sec-act strong" href="#/pick">＋ 내 서베이 고르기</a>`;
    }
    h += `<div class="sec-title"><span>${g}</span>${act}</div><div class="grid">`;
    ts.forEach(t => { h += tcard(t, ts.length < 3); });
    h += '</div>';
  });
  view.innerHTML = h + '</div></div>';
  const q = $('#q');
  q.value = lastQuery;
  q.addEventListener('input', () => { lastQuery = q.value; renderResults(); });
  if (lastQuery) renderResults();
}
let lastQuery = '';
function renderResults() {
  const s = lastQuery.trim().toLowerCase(), box = $('#results'), cats = $('#cats');
  if (!s) { box.innerHTML = ''; cats.hidden = false; return; }
  cats.hidden = true;
  // 내 서베이만 보기 중이면 고르지 않은 서베이는 빼고, 몇 개를 뺐는지 알려줌
  let hidden = 0;
  const hits = ALL.map(it => {
    const v = it.v.find(([e, k]) => e.toLowerCase().includes(s) || k.includes(s));
    const p = it.p.find(p => p[1].toLowerCase().includes(s) || p[2].includes(s));
    const qm = it.q.toLowerCase().includes(s) || it.qk.includes(s);
    if (!v && !p && !qm) return null;
    if (hiddenSurvey(it.topic)) { hidden++; return null; }
    let snip = '';
    if (v) snip = '📌 ' + v[0] + ' — ' + v[1];
    else if (p) { const src = p[1].toLowerCase().includes(s) ? p[1] : p[2]; const i = src.toLowerCase().indexOf(s); snip = (i > 30 ? '…' : '') + src.slice(Math.max(0, i - 30), i + 60) + '…'; }
    return `<a class="result" href="#/t/${it.topic.id}/${it.n}"><div class="rt">${it.topic.icon} ${esc(it.topic.title)} · ${esc(it.t)}</div>
      <div class="rq">${hlQuery(it.q, s)}</div>${snip ? `<div class="rs">${hlQuery(snip, s)}</div>` : ''}</a>`;
  }).filter(Boolean);
  const more = hidden ? `<button class="sec-act" data-act="onlyMine">다른 서베이에 ${hidden}개 더 →</button>` : '';
  box.innerHTML = hits.length ? `<div class="sec-title"><span>검색 결과 ${hits.length}개</span>${more}</div>` + hits.join('')
    : `<div class="empty"><div class="e">🔍</div>검색 결과가 없어요${more ? `<p>${more}</p>` : ''}</div>`;
}

function renderTopic(id, n) {
  const t = TOPICS.find(x => x.id === id); if (!t) return go('#/');
  setHeader(t.icon + ' ' + t.title, true);
  // 주소의 n은 저장 ID 번호(it.n). 없으면 시험 순서상 첫 문항을 펼침
  const open = n == null ? t.view[0] : t.items[Math.min(+n || 0, t.items.length - 1)];
  S.last = open.id; save();
  view.innerHTML = `<div class="fade"><div class="tdesc">${esc(t.desc)}</div>${toolbar()}
    ${t.view.map(it => qaCard(it, { open: it === open, nav: true })).join('')}${variantsHtml(t)}</div>`;
  if (n != null) requestAnimationFrame(() => document.getElementById('q-' + open.id)?.scrollIntoView({ block: 'start' }));
}
// 서베이 변형 질문: 기존 답변을 어떻게 돌려 쓸지 안내
const VARIANTS = window.VARIANTS || {};
const varRef = (t, r) => byId(typeof r === 'number' ? t.id + '-' + r : r);
function variantsHtml(t) {
  const list = VARIANTS[t.id]; if (!list || !list.length) return '';
  return `<section class="vars"><h3 class="vars-h">🔀 변형 질문 <small>이렇게 물어봐도 기존 답변을 돌려 쓰면 돼요</small></h3>
    ${list.map(([q, qk, r, tip, open], j) => { const it = varRef(t, r); return `<div class="var card">
      <div class="var-q"><button class="say" data-act="speakWord" data-speak="x-${t.id}-${j}" data-text="${esc(q)}" aria-label="질문 듣기">${I.play}</button>
        <div><div class="qtext">${esc(q)}</div><div class="qko">${esc(qk)}</div></div></div>
      ${it ? `<a class="var-use" href="#/t/${it.topic.id}/${it.n}"><span class="badge ${badgeCls(it.t)}">${esc(it.t)}</span><span>${it.topic.id === t.id ? '' : esc(it.topic.icon + ' ' + it.topic.title + ' · ')}${esc(it.q)}</span>${I.chev}</a>` : ''}
      <div class="tip"><b>✏️ 고치는 법</b> ${esc(tip)}</div>
      <div class="var-open"><button class="say" data-act="speakWord" data-speak="xo-${t.id}-${j}" data-text="${esc(open)}" aria-label="첫 문장 듣기">${I.play}</button>
        <div><span class="lbl">첫 문장</span> ${esc(open)}</div></div>
    </div>`; }).join('')}</section>`;
}
function renderList(title, ids, empty) {
  setHeader(title, title !== '⭐ 즐겨찾기');
  const items = ids.map(byId).filter(Boolean);
  view.innerHTML = `<div class="fade">${items.length ? toolbar() + items.map((it, i) => qaCard(it, { open: i === 0, showTopic: true })).join('')
    : `<div class="empty"><div class="e">${empty[0]}</div><p>${empty[1]}</p><a class="btn" href="#/" style="display:inline-grid;place-items:center">주제 보러 가기</a></div>`}</div>`;
}
const renderFav = () => renderList('⭐ 즐겨찾기', S.fav, ['⭐', '아직 저장한 답변이 없어요.<br>답변을 펼쳐서 <b>즐겨찾기</b>를 눌러보세요.']);
const renderHard = () => renderList('🤔 헷갈리는 답변', S.hard, ['🤔', '헷갈림 표시한 답변이 없어요.<br>답변을 펼쳐서 <b>헷갈림</b>을 눌러두면 여기 모여요.']);

function renderPick() {
  setHeader('📝 내 서베이 고르기', true);
  view.innerHTML = `<div class="fade">
    <div class="tdesc">실제 시험 서베이에서 고를 주제를 체크하세요. 홈에는 고른 주제만 보이고, <b>모의고사</b>도 이 주제로 출제돼요. 보통 12개 이상 골라야 해요.</div>
    <div class="pick-grid">${SURVEY.map(t => `<button class="pick${S.mySurvey.includes(t.id) ? ' on' : ''}" data-act="pick" data-v="${t.id}" aria-pressed="${S.mySurvey.includes(t.id)}">
      <span class="ic">${t.icon}</span><span>${esc(t.title)}</span><i>${I.check}</i></button>`).join('')}</div>
    <div class="pick-foot"><span id="pickN">${S.mySurvey.length}개 선택</span><a class="btn" href="#/">완료</a></div></div>`;
}

function renderPractice() {
  setHeader('🎯 연습', false);
  const myN = S.mySurvey.length;
  view.innerHTML = `<div class="fade">
    <a class="pcard" href="#/mock"><span class="ic">🎯</span><span class="tx"><b>모의고사</b>
      <small>6-6 구성 15문항을 무작위로 · 타이머와 녹음으로 실전처럼${myN ? ` · 내 서베이 ${myN}개 기준` : ''}</small></span></a>
    <a class="pcard" href="#/shadow"><span class="ic">🗣️</span><span class="tx"><b>쉐도잉</b>
      <small>예시답변을 한 문장씩 듣고 바로 따라 말하기 · 외운 티 안 나는 억양과 속도 연습</small></span></a>
    <a class="pcard" href="#/listen"><span class="ic">🎧</span><span class="tx"><b>이어 듣기</b>
      <small>영어 → 한국어 뜻을 끝없이 반복 · 이어폰 꽂고 지하철·회사에서 틀어 두기</small></span></a>
    <a class="pcard" href="#/hard"><span class="ic">🤔</span><span class="tx"><b>헷갈리는 답변</b>
      <small>${S.hard.length ? `${S.hard.length}개 모아서 다시 보기` : '답변에서 "헷갈림"을 눌러두면 여기 모여요'}</small></span></a>
    <a class="pcard" href="#/stories"><span class="ic">🧩</span><span class="tx"><b>스토리 재활용 지도</b>
      <small>에피소드 ${STORIES.length}개를 어느 질문에 돌려 쓸 수 있는지 한눈에</small></span></a>
    <a class="pcard" href="#/me"><span class="ic">🪪</span><span class="tx"><b>내 설정 요약</b>
      <small>나이·가족·집·회사·단골 장소 · 답변끼리 말이 엇갈리지 않게</small></span></a>
    ${myN ? '' : `<a class="pcard soft" href="#/pick"><span class="ic">📝</span><span class="tx"><b>내 서베이 고르기</b><small>먼저 고르면 모의고사가 실제 시험과 더 비슷해져요</small></span></a>`}
  </div>`;
}

/* ---------- mock test ---------- */
let M = null, mTimer = null;
function buildMock() {
  // 실제 시험처럼 한 주제에서 3문항이 나오도록 3문항 이상인 주제를 먼저 씀
  const surveyPool = shuffle(S.mySurvey.length >= 3 ? SURVEY.filter(t => S.mySurvey.includes(t.id)) : SURVEY)
    .sort((a, b) => (b.items.length >= 3) - (a.items.length >= 3));
  const unexpected = shuffle(inGroup('돌발'));
  const combo = (pool, label) => {
    const t = pool.shift(); let items = t.view.slice();
    // 실제 콤보: 묘사 → 루틴/비교 → 경험. 유형별로 하나씩 무작위로 골라 3문항을 만듦
    const of = re => items.filter(it => re.test(it.t));
    const picked = [of(/묘사/), of(/루틴|비교/), of(/과거경험/)].filter(g => g.length).map(pick);
    if (picked.length === 3) items = picked;
    while (items.length > 3) items.splice(Math.random() * items.length | 0, 1);
    while (items.length < 3 && pool.length) items.push(pick(pool.shift().items));
    return items.map(it => ({ id: it.id, sec: label }));
  };
  const rp = pick(TOPICS.filter(t => t.group === '롤플레이' && t.items.some(i => i.t.startsWith('RP12'))));
  const rpItems = ['RP11', 'RP12', 'RP13'].map(k => rp.items.find(i => i.t.startsWith(k)));
  const evaQ = TOPICS.find(t => t.id === 'rp-eva');
  if (evaQ && Math.random() < 0.3) rpItems[0] = pick(evaQ.items);
  const list = [{ id: 'intro-0', sec: '자기소개' }]
    .concat(combo(surveyPool, '서베이 콤보'), combo(surveyPool, '서베이 콤보'), combo(unexpected, '돌발 콤보'))
    .concat(rpItems.map(it => ({ id: it.id, sec: '롤플레이' })))
    .concat([{ id: pick(TOPICS.find(t => t.id === 'adv14').items).id, sec: '어드밴스 14번' },
      { id: pick(TOPICS.find(t => t.id === 'adv15').items).id, sec: '어드밴스 15번' }]);
  M = { list, i: -1, secs: list.map(() => 0), rec: [], plays: list.map(() => 0), t0: 0, showAns: false, showKo: false, showQ: false };
}
const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function mockSecs() { return M.secs[M.i] + (M.t0 ? (Date.now() - M.t0) / 1000 : 0); }
function leaveQ() { if (M && M.i >= 0 && M.i < M.list.length && M.t0) { M.secs[M.i] = mockSecs(); M.t0 = 0; } }
function tick() {
  const el = $('#mt'); if (!el || !M) return;
  const s = mockSecs(); el.textContent = fmt(s);
  el.className = 'timer' + (s >= 150 ? ' over' : s >= 90 ? ' good' : '');
}
const exParts = it => it.p.map(p => p[1]);
// 질문 재생. 실전 모드면 첫 재생 + 다시 듣기 1번까지만. 끝까지 들으면 자동 녹음
function mockPlay() {
  const i = M.i, it = byId(M.list[i].id);
  if (speakKey === 'mq-' + i) { stopSpeak(); return; } // 재생 중이면 횟수와 상관없이 멈출 수 있게
  if (S.mockReal && M.plays[i] >= 2) { toast('실제 시험처럼 다시 듣기는 한 번만 돼요'); return; }
  M.plays[i]++;
  speak(it.q, 'mq-' + i, null, () => {
    if (S.mockAutoRec && !rec && !M.rec[i] && M && M.i === i && location.hash === '#/mock') toggleRec();
  });
  if (location.hash === '#/mock') renderMock();
}
function renderMock() {
  setHeader('🎯 모의고사', true);
  clearInterval(mTimer);
  if (!M || M.i < 0) return renderMockStart();
  if (M.i >= M.list.length) return renderMockEnd();
  const q = M.list[M.i], it = byId(q.id);
  if (!M.t0) M.t0 = Date.now();
  const hideQ = S.mockReal && !M.showQ && !M.showAns;
  const left = 2 - M.plays[M.i], playing = speakKey === 'mq-' + M.i;
  const sayLabel = !M.plays[M.i] ? '질문 듣기' : S.mockReal ? (left > 0 ? '다시 듣기 (1번)' : '다시 듣기 끝') : '다시 듣기';
  view.innerHTML = `<div class="fade mock">
    <div class="mock-top"><span>Q${M.i + 1} <small>/ ${M.list.length}</small></span><span class="sec">${esc(q.sec)}</span><span id="mt" class="timer">0:00</span></div>
    <div class="bar soft"><i style="width:${(M.i + 1) / M.list.length * 100}%"></i></div>
    <div class="mock-q card">
      <div class="qa-row"><span class="badge ${badgeCls(it.t)}">${esc(it.t)}</span><span class="qnum">${hideQ ? '' : esc(it.topic.icon + ' ' + it.topic.title)}</span></div>
      ${hideQ ? `<div class="qhide">🎧 질문을 듣고 답하세요<small>실전 모드 · 화면에 질문이 나오지 않아요</small></div>`
        : `<div class="qtext big">${esc(it.q)}</div>${M.showKo ? `<div class="qko">${esc(it.qk)}</div>` : ''}`}
      <div class="actions flat">
        <button class="act${playing ? ' playing' : ''}" data-act="mockSay" data-speak="mq-${M.i}" data-label="${sayLabel}"${S.mockReal && left <= 0 && !playing ? ' disabled' : ''}>${playing ? I.stop + '정지' : I.play + sayLabel}</button>
        ${hideQ ? '<button class="act" data-act="mockShowQ">글자 보기</button>' : `<button class="act${M.showKo ? ' on-done' : ''}" data-act="mockKo">해석</button>`}
      </div>
      <p class="small hint">답변 목표 1:30~2:30 · 타이머가 초록색이면 충분한 길이예요</p>
    </div>
    <div class="rec-box">
      <button class="rec${rec ? ' on' : ''}" data-act="rec">${I.mic}<span>${rec ? '녹음 중… 다 말했으면 탭해서 멈추기' : M.rec[M.i] ? '다시 녹음하기' : '내 답변 녹음하기'}</span></button>
      ${M.rec[M.i] && !rec ? `<audio controls src="${M.rec[M.i]}"></audio>` : ''}
    </div>
    <button class="btn ghost wide-btn" data-act="mockAns">${M.showAns ? '예시답변 접기' : '예시답변 보기'}</button>
    ${M.showAns ? qaCard(it, { open: true }) : ''}
    <div class="nextbar mock-nav">
      ${M.i > 0 ? '<button class="btn ghost" data-act="mockPrev">← 이전</button>' : ''}
      <button class="btn" data-act="mockNext">${M.i === M.list.length - 1 ? '끝내기' : '다음 문제 →'}</button>
    </div></div>`;
  tick(); mTimer = setInterval(tick, 500);
}
function renderMockStart() {
  const myN = S.mySurvey.length;
  const sw = (id, on, t, d) => `<div class="row"><label>${t}<small>${d}</small></label><input type="checkbox" class="switch" id="${id}" ${on ? 'checked' : ''}></div>`;
  view.innerHTML = `<div class="fade">
    <div class="card"><h3>🎯 6-6 모의고사</h3>
      <p class="small" style="margin:0 0 10px">실제 시험처럼 15문항이 순서대로 나와요. 질문을 듣고, 타이머를 보며 소리 내어 답해 보세요. 끝나면 내 녹음과 예시답변을 나란히 들어볼 수 있어요.</p>
      <table class="tbl">${TIPS.layout.map(r => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>
      <p class="small" style="margin:10px 0 0">서베이: ${myN >= 3 ? `내 서베이 ${myN}개에서 출제` : '전체 서베이에서 출제 (<a href="#/pick" class="link">내 서베이 고르기</a>)'}</p>
    </div>
    <div class="card">
      ${sw('mv', S.mockVoice, '질문 자동으로 읽어주기', '문제로 넘어가면 질문을 바로 들려줘요')}
      ${sw('mr', S.mockReal, '실전 모드', '질문 글자를 숨기고 다시 듣기는 한 번만 · 실제 시험과 같아요')}
      ${sw('ma', S.mockAutoRec, '질문 끝나면 바로 녹음', '실제 시험처럼 질문이 끝나면 녹음이 시작돼요')}
    </div>
    <button class="btn wide-btn big" data-act="mockStart">시작하기</button></div>`;
  $('#mv').onchange = e => { S.mockVoice = e.target.checked; save(); };
  $('#mr').onchange = e => { S.mockReal = e.target.checked; save(); };
  $('#ma').onchange = e => { S.mockAutoRec = e.target.checked; save(); };
}
function renderMockEnd() {
  const total = M.secs.reduce((a, b) => a + b, 0), short = M.secs.filter(s => s < 60).length, recN = M.rec.filter(Boolean).length;
  view.innerHTML = `<div class="fade">
    <div class="card"><h3>🎉 수고했어요!</h3>
      <p class="small" style="margin:0">총 ${fmt(total)} · 문항 평균 ${fmt(total / M.list.length)} · 녹음 ${recN}개${short ? ` · 1분 미만 ${short}개` : ''}.
      실제 시험은 40분 안에 15문항이에요. 아래에서 내 녹음을 듣고 바로 예시답변과 비교해 보세요.</p></div>
    ${M.list.map((q, i) => { const it = byId(q.id), s = M.secs[i]; return `<div class="result">
      <div class="rt">Q${i + 1} · ${esc(q.sec)} · <span class="${s < 60 ? 'warn' : s >= 90 ? 'okc' : ''}">${fmt(s)}</span></div>
      <div class="rq">${esc(it.q)}</div>
      <div class="cmp">
        ${M.rec[i] ? `<audio controls src="${M.rec[i]}"></audio>` : '<span class="small">녹음 없음</span>'}
        <div class="cmp-btns"><button class="act" data-act="mockEx" data-i="${i}" data-speak="mx-${i}" data-label="예시 듣기">${I.play}예시 듣기</button>
        <a class="act" href="#/t/${it.topic.id}/${it.n}">답변 보기</a></div>
      </div></div>`; }).join('')}
    <button class="btn wide-btn big" data-act="mockStart">새 모의고사</button></div>`;
  // 내 녹음을 재생하면 예시 음성은 멈춤
  view.querySelectorAll('.cmp audio').forEach(a => a.onplay = () => { stopSpeak(); view.querySelectorAll('.cmp audio').forEach(b => b !== a && b.pause()); });
}
function mockGo(d) {
  if (rec) { rec.stop(); rec = null; }
  leaveQ(); stopSpeak();
  M.i += d; M.showAns = false; M.showKo = false; M.showQ = false;
  renderMock(); window.scrollTo(0, 0);
  if (M.i < M.list.length && S.mockVoice && !M.plays[M.i]) mockPlay();
}
/* recording */
let rec = null;
async function toggleRec() {
  lsHalt();
  if (rec) { rec.stop(); return; }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { toast('이 브라우저는 녹음을 지원하지 않아요'); return; }
  const idx = M.i;
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('마이크 권한을 허용해야 녹음할 수 있어요'); return; }
  if (rec || !M || M.i !== idx || location.hash !== '#/mock') { stream.getTracks().forEach(t => t.stop()); return; } // 권한 묻는 사이 문제를 넘겼으면 취소
  stopSpeak();
  const chunks = [], r = new MediaRecorder(stream);
  r.ondataavailable = e => chunks.push(e.data);
  r.onstop = () => {
    stream.getTracks().forEach(t => t.stop());
    if (M.rec[idx]) URL.revokeObjectURL(M.rec[idx]);
    M.rec[idx] = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
    if (rec === r) rec = null;
    if (location.hash === '#/mock' && M.i === idx) renderMock();
  };
  rec = r; r.start(); renderMock();
}

/* ---------- shadowing ---------- */
// 답변을 한 문장씩 듣고, 문장 길이만큼 쉬는 동안 따라 말함
// 남성 녹음은 sent.js의 문장 경계 시간으로 문단 mp3를 잘라 재생, 없으면 휴대폰 음성으로 문장마다 읽음
const SENT = window.SENT || {};
let SH = null, shAud = null;
const SH_MIN = 1.2; // 이보다 짧은 문장("Oh, sure." 등)은 다음 문장과 붙임
function shSentences(it) {
  const out = [];
  it.p.forEach((p, k) => {
    const text = p[1].trim().replace(/\s+/g, ' '), h = audioKey(text);
    const rec = useRec() && AUDIO.has(h) && SENT[h];
    if (rec) {
      const cuts = []; // 앞 조각이 너무 짧으면 경계를 없애 다음 문장과 붙임
      SENT[h].forEach(c => { if (c[0] - (cuts.length ? cuts[cuts.length - 1][0] : 0) >= SH_MIN) cuts.push(c); });
      let pos = 0, t0 = 0;
      cuts.concat([[null, text.length]]).forEach(([t, at]) => {
        out.push({ k, text: text.slice(pos, at).trim(), h, t0, t1: t });
        pos = at; t0 = t;
      });
    } else {
      const parts = splitSents(text);
      let buf = '';
      parts.forEach((s, j) => { buf += s; if (buf.trim().split(' ').length >= 4 || j === parts.length - 1) { out.push({ k, text: buf.trim() }); buf = ''; } });
    }
  });
  return out;
}
function shPool() {
  const mine = S.mySurvey.length ? S.mySurvey : SURVEY.map(t => t.id);
  const pool = ALL.filter(it => it.topic.id !== 'intro' && (it.topic.group !== '서베이' || mine.includes(it.topic.id)));
  const pref = pool.filter(it => S.hard.includes(it.id) || !S.done.includes(it.id));
  return pref.length ? pref : pool;
}
function shStop() {
  if (!SH) return;
  SH.token++; clearTimeout(SH.timer); cancelAnimationFrame(SH.raf);
  if (shAud) shAud.pause();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
function shSet(phase) { if (SH) { SH.phase = phase; shUpdate(); } }
// 한 문장 재생 → 따라 말할 시간 → 반복 또는 다음 문장
function shPlay() {
  shStop(); lsHalt();
  const token = SH.token, s = SH.list[SH.i];
  stopSpeak();
  const after = secs => {
    if (token !== SH.token) return;
    const wait = secs / S.rate * S.shGap + 0.8;
    SH.wait = wait; shSet('speak');
    SH.timer = setTimeout(() => {
      if (token !== SH.token) return;
      if (SH.rep < S.shRep) { SH.rep++; return shPlay(); }
      SH.rep = 1;
      if (SH.i + 1 >= SH.list.length) return shSet('done');
      SH.i++; shPlay();
    }, wait * 1000);
  };
  shSet('listen');
  if (s.h) {
    if (!shAud) shAud = new Audio();
    const src = 'audio/' + s.h + '.mp3';
    const go = () => {
      if (token !== SH.token) return;
      shAud.currentTime = s.t0; shAud.playbackRate = S.rate;
      shAud.play().then(() => {
        const watch = () => {
          if (token !== SH.token) return;
          if (shAud.ended || (s.t1 != null && shAud.currentTime >= s.t1 - 0.04)) { shAud.pause(); return after((s.t1 ?? shAud.duration) - s.t0); }
          SH.raf = requestAnimationFrame(watch);
        };
        watch();
      }).catch(() => { if (token === SH.token) { toast('재생을 시작하지 못했어요 · ▶를 눌러 주세요'); shSet('paused'); } });
    };
    if (shAud.getAttribute('src') === src && shAud.readyState >= 1) go();
    else { shAud.onloadedmetadata = () => { shAud.onloadedmetadata = null; go(); }; shAud.onerror = () => { if (token === SH.token) { toast('녹음 파일을 못 불러왔어요'); shSet('paused'); } }; shAud.src = src; shAud.load(); }
  } else {
    if (!('speechSynthesis' in window)) { toast('이 브라우저는 음성 읽기를 지원하지 않아요'); return shSet('paused'); }
    const u = new SpeechSynthesisUtterance(s.text), v = pickVoice();
    u.lang = v ? v.lang.replace('_', '-') : 'en-US'; u.rate = S.rate; u.pitch = voicePitch(v); if (v) u.voice = v;
    let t0 = 0;
    u.onstart = () => { t0 = Date.now(); };
    u.onend = () => after(t0 ? (Date.now() - t0) / 1000 * S.rate : s.text.split(' ').length * 0.35);
    u.onerror = () => { if (token === SH.token) shSet('paused'); };
    speechSynthesis.speak(u);
  }
}
function shUpdate() {
  if (!SH || !$('#sh')) return;
  const { phase, i, list } = SH;
  view.querySelectorAll('.sh-s').forEach((el, j) => {
    el.classList.toggle('cur', j === i && phase !== 'done');
    el.classList.toggle('past', j < i || phase === 'done');
    el.classList.toggle('blur', S.shHide && j >= i && phase !== 'done' && !(j === i && phase === 'speak'));
  });
  const st = $('#shSt'), bar = $('#shBar');
  st.textContent = phase === 'listen' ? `🎧 듣기${S.shRep > 1 ? ` (${SH.rep}/${S.shRep})` : ''}` : phase === 'speak' ? '🗣️ 따라 말하세요' : phase === 'done' ? '🎉 끝! 처음부터 다시 하거나 다른 답변을 골라 보세요' : phase === 'ready' ? '▶ 시작을 누르면 첫 문장부터 들려줘요' : '⏸ 멈춤 · ▶를 누르면 이 문장부터';
  st.className = 'sh-st ' + phase;
  bar.style.transition = 'none'; bar.style.width = phase === 'speak' ? '100%' : '0';
  if (phase === 'speak') { void bar.offsetWidth; bar.style.transition = `width ${SH.wait}s linear`; bar.style.width = '0'; }
  $('#shN').textContent = `${Math.min(i + 1, list.length)} / ${list.length}`;
  $('#shPlay').innerHTML = phase === 'listen' || phase === 'speak' ? I.stop + '멈춤' : I.play + (phase === 'done' ? '처음부터' : phase === 'ready' ? '시작' : '계속');
  if (phase === 'listen' || phase === 'speak') view.querySelector('.sh-s.cur')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
}
function renderShadow(id) {
  setHeader('🗣️ 쉐도잉', true);
  shStop();
  let it = id && byId(id);
  if (!it) { it = pick(shPool()); history.replaceState(null, '', '#/shadow/' + it.id); }
  SH = { id: it.id, list: shSentences(it), i: 0, rep: 1, phase: 'ready', token: 0, timer: 0, raf: 0, wait: 0 };
  const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${S[key] === v ? 'on' : ''}" data-act="shOpt" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;
  let lastK = -1;
  view.innerHTML = `<div class="fade" id="sh">
    <div class="card sh-q"><div class="qa-row"><span class="badge ${badgeCls(it.t)}">${esc(it.t)}</span><span class="qnum">${esc(it.topic.icon + ' ' + it.topic.title)}</span></div>
      <div class="qtext">${esc(it.q)}</div>
      <p class="small hint">한 문장씩 듣고, 막대가 줄어드는 동안 똑같은 억양과 속도로 따라 말하세요. 문장을 누르면 거기서부터 시작해요.</p></div>
    <div class="card sh-opts">
      <div class="row"><label>반복</label>${seg('shRep', [[1, '1번'], [2, '2번'], [3, '3번']])}</div>
      <div class="row"><label>말할 시간</label>${seg('shGap', [[1, '1배'], [1.5, '1.5배'], [2, '2배']])}</div>
      <div class="row"><label>문장 글자</label>${seg('shHide', [[false, '보이기'], [true, '듣고 나서']])}</div>
    </div>
    <div class="sh-list">${SH.list.map((s, j) => { const head = s.k !== lastK ? `<div class="sh-lbl">${esc(it.p[s.k][0])}</div>` : ''; lastK = s.k; return `${head}<button class="sh-s" data-act="shGo" data-i="${j}"><span>${esc(s.text)}</span></button>`; }).join('')}</div>
    <div class="sh-ctl">
      <div class="sh-top"><span id="shSt" class="sh-st"></span><span id="shN" class="small"></span></div>
      <div class="sh-bar"><i id="shBar"></i></div>
      <div class="sh-btns">
        <button class="btn ghost" data-act="shStep" data-v="-1" aria-label="이전 문장">⏮</button>
        <button class="btn" id="shPlay" data-act="shToggle"></button>
        <button class="btn ghost" data-act="shStep" data-v="1" aria-label="다음 문장">⏭</button>
      </div>
      <div class="sh-more"><a class="link" href="#/t/${it.topic.id}/${it.n}">답변 전체 보기</a><button class="link" data-act="shNext">다른 답변 →</button></div>
    </div></div>`;
  shUpdate();
}
function shToggle() {
  if (!SH) return;
  if (SH.phase === 'listen' || SH.phase === 'speak') { shStop(); SH.rep = 1; shSet('paused'); return; }
  if (SH.phase === 'done') { SH.i = 0; SH.rep = 1; }
  shPlay();
}
function shJump(i) {
  if (!SH) return;
  SH.i = Math.max(0, Math.min(SH.list.length - 1, i)); SH.rep = 1;
  shPlay();
}

/* ---------- 이어 듣기: 영어 → 한국어 뜻 → (영어 한 번 더)를 끝없이 반복 · 이어폰·화면 꺼짐용 ---------- */
// 한 개의 <audio>로 녹음 파일을 차례로 바꿔 틀고, 쉬는 시간도 무음 mp3로 채움 → 화면이 꺼져도 타이머 없이 다음으로 넘어감
// 한국어 뜻 녹음은 audio-ko/ (tools/tts-collect-ko.js와 같은 규칙)
const AUDIO_KO = new Set((window.AUDIO_KO || '').split(',').filter(Boolean));
const natKo = (ko, exk) => { const m = ko.replace(/\(.*?\)/g, '').replace(/~/g, '').trim(); return exk.includes(m) ? exk : m + '. ' + exk; };
const LS_SRC = [['mine', '내 시험 범위'], ['fav', '즐겨찾기'], ['hard', '헷갈리는 답변'], ['native', '원어민 표현'], ['nhard', '모르는 원어민 표현']];
let LS = null, lsAud = null;
function lsItems(src) {
  if (src === 'native' || src === 'nhard') return (window.NATIVE || []).filter(x => src === 'native' || S.vhard.includes('nat-' + x[1]))
    .map(x => ({ title: '🗣️ ' + x[0], href: '#/expr/native', units: [{ lbl: x[1], en: x[4], ko: natKo(x[2], x[5]) }] }));
  const ids = src === 'fav' ? S.fav : src === 'hard' ? S.hard : null, mine = S.mySurvey.length ? S.mySurvey : SURVEY.map(t => t.id);
  return SORTED.flatMap(t => t.view).filter(it => it.topic.id !== 'intro' && (ids ? ids.includes(it.id) : it.topic.group !== '서베이' || mine.includes(it.topic.id)))
    .map(it => ({ title: it.topic.icon + ' ' + it.topic.title + ' · ' + it.t, href: '#/t/' + it.topic.id + '/' + it.n,
      units: [{ lbl: '질문', en: it.q, ko: it.qk }].concat(it.p.map(p => ({ lbl: p[0], en: p[1], ko: p[2] }))) }));
}
function lsOrder(n, seed) { // 섞기: 저장된 seed로 늘 같은 순서 → 멈췄던 자리에서 이어 듣기
  const a = [...Array(n).keys()]; let s = seed >>> 0 || 1;
  for (let i = n - 1; i > 0; i--) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function lsBuild() {
  const items = lsItems(S.lsSrc), order = S.lsShuf ? lsOrder(items.length, S.lsSeed) : items.map((_, i) => i);
  const units = order.flatMap(i => items[i].units.map(u => ({ ...u, title: items[i].title, href: items[i].href })));
  const was = LS || {};
  LS = { units, items: items.length, i: Math.min(S.lsPos[S.lsSrc] || 0, Math.max(units.length - 1, 0)), step: 0, playing: false, kind: '', errs: 0, until: was.until || 0 };
}
function lsClips(u) {
  const gap = n => Array(n).fill(['gap']);
  return [['en', u.en]].concat(S.lsKo && u.ko ? gap(1).concat([['ko', u.ko]]) : [], S.lsTwice ? gap(1).concat([['en', u.en]]) : [], gap(S.lsGap));
}
function lsSavePos() { S.lsPos[S.lsSrc] = LS.i; save(); }
function lsPlay(skipped = 0) {
  if (!LS || !LS.units.length) return;
  if (skipped > 50) { lsPause(); toast('녹음을 찾지 못했어요'); return; }
  const u = LS.units[LS.i], clips = lsClips(u);
  if (LS.step >= clips.length) { LS.step = 0; LS.i = (LS.i + 1) % LS.units.length; lsSavePos(); return lsPlay(skipped); }
  if (LS.until && Date.now() >= LS.until) { LS.until = 0; lsPause(); toast('⏰ 타이머가 끝나서 멈췄어요'); return; }
  const [kind, text] = clips[LS.step];
  let src = 'audio-ko/gap.mp3';
  if (kind !== 'gap') {
    const k = audioKey(text);
    if (!(kind === 'en' ? AUDIO : AUDIO_KO).has(k)) { LS.step++; return lsPlay(skipped + 1); }
    src = (kind === 'en' ? 'audio/' : 'audio-ko/') + k + '.mp3';
  }
  if (!lsAud) {
    lsAud = new Audio();
    lsAud.onended = () => { if (LS && LS.playing) { LS.step++; lsPlay(); } };
    lsAud.onplaying = () => { if (LS) LS.errs = 0; };
    lsAud.onerror = () => {
      if (!LS || !LS.playing) return;
      if (++LS.errs >= 3) { lsPause(); toast('녹음을 못 불러왔어요 · 인터넷 연결을 확인해 주세요'); return; }
      LS.step++; lsPlay();
    };
    lsMedia();
  }
  LS.playing = true; LS.mid = false; LS.kind = kind;
  lsAud.src = src; lsAud.defaultPlaybackRate = lsAud.playbackRate = kind === 'en' ? S.rate : 1;
  lsAud.play().catch(() => { if (LS && LS.playing && kind !== 'gap') { LS.playing = false; lsShow(); toast('▶를 눌러 시작해 주세요'); } });
  if (kind !== 'gap' || LS.step === 0) lsShow();
}
function lsPause() { if (!LS) return; LS.mid = !!(lsAud && LS.playing && !lsAud.ended && lsAud.currentTime > 0); LS.playing = false; if (lsAud) lsAud.pause(); lsShow(); }
function lsResume() {
  if (!LS) lsBuild();
  if (!LS.units.length) return;
  stopSpeak(); shStop();
  if (LS.mid && lsAud) { LS.mid = false; LS.playing = true; lsAud.play().catch(() => lsPlay()); lsShow(); return; } // 멈췄던 문장 중간부터
  lsPlay();
}
function lsToggle() { if (LS && LS.playing) lsPause(); else lsResume(); }
function lsRebuild() { const was = LS && LS.playing; if (LS) { LS.playing = false; if (lsAud) lsAud.pause(); } lsBuild(); renderListen(); if (was) lsPlay(); }
// 다른 소리(답변 듣기·쉐도잉·녹음)를 틀면 이어 듣기는 멈춤
function lsHalt() { if (LS && LS.playing) lsPause(); }
function lsStep(d) {
  if (!LS) lsBuild();
  if (!LS.units.length) return;
  LS.i = (LS.i + d + LS.units.length) % LS.units.length; LS.step = 0; LS.mid = false; lsSavePos();
  if (LS.playing) lsPlay(); else lsShow();
}
function lsMedia() {
  if (!('mediaSession' in navigator)) return;
  const h = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) {} };
  h('play', lsResume); h('pause', lsPause);
  h('nexttrack', () => lsStep(1)); h('previoustrack', () => lsStep(-1));
}
function lsShow() {
  if (!LS) return;
  const u = LS.units[LS.i];
  if (u && 'mediaSession' in navigator && window.MediaMetadata) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: u.en.length > 90 ? u.en.slice(0, 88) + '…' : u.en, artist: u.title + ' · ' + u.lbl, album: '🎧 OPIc 이어 듣기',
      artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
    navigator.mediaSession.playbackState = LS.playing ? 'playing' : 'paused';
  }
  const pill = $('#lsPill'), here = (location.hash || '').startsWith('#/listen');
  if (pill) pill.hidden = here || !LS.playing;
  if (!here || !$('#ls')) return;
  if (!u) return;
  $('#lsT').innerHTML = `<a class="link" href="${u.href}">${esc(u.title)}</a> · ${esc(u.lbl)}`;
  $('#lsEn').textContent = u.en; $('#lsKo').textContent = u.ko || '';
  $('#lsEn').classList.toggle('on', LS.playing && LS.kind === 'en'); $('#lsKo').classList.toggle('on', LS.playing && LS.kind === 'ko');
  $('#lsKo').hidden = !S.lsKo;
  const left = LS.until ? Math.max(1, Math.ceil((LS.until - Date.now()) / 60000)) : 0;
  $('#lsSt').textContent = LS.playing ? `🎧 재생 중${left ? ` · ${left}분 뒤 정지` : ''}` : '⏸ 멈춤 · ▶를 누르면 이어서 들려줘요';
  $('#lsSt').className = 'sh-st ' + (LS.playing ? 'listen' : '');
  $('#lsN').textContent = `${LS.i + 1} / ${LS.units.length}`;
  $('#lsBar').style.width = (LS.i + 1) / LS.units.length * 100 + '%';
  $('#lsPlay').innerHTML = LS.playing ? I.stop + '멈춤' : I.play + '재생';
}
// 이 범위 녹음 미리 받기: 영어·한국어 녹음과 무음을 오디오 저장소에 넣어 인터넷 없이도 이어 듣기
const LD = { run: 0, done: 0, total: 0, fail: 0 };
function lsUrls() {
  const out = new Set(['audio-ko/gap.mp3']);
  lsItems(S.lsSrc).forEach(x => x.units.forEach(u => {
    const e = audioKey(u.en); if (AUDIO.has(e)) out.add('audio/' + e + '.mp3');
    if (u.ko) { const k = audioKey(u.ko); if (AUDIO_KO.has(k)) out.add('audio-ko/' + k + '.mp3'); }
  }));
  return [...out].map(p => new URL(p, location.href).href);
}
async function lsCached() { return 'caches' in window ? new Set((await (await caches.open('opic-audio')).keys()).map(r => r.url)) : new Set(); }
const lsMB = urls => Math.max(1, Math.round(urls.reduce((a, u) => a + (u.includes('/audio-ko/') ? 0.076 : 0.031), 0))); // 녹음 평균 크기 (한국어가 더 김)
async function lsDlStat() {
  const el = $('#lsDl'), btn = $('#lsDlBtn'); if (!el) return;
  if (LD.run) { el.textContent = `받는 중… ${LD.done} / ${LD.total}${LD.fail ? ` · 실패 ${LD.fail}` : ''}`; btn.textContent = '중지'; btn.disabled = false; return; }
  const urls = lsUrls(), have = await lsCached(), left = urls.filter(u => !have.has(u));
  if (!$('#lsDl') || LD.run) return;
  $('#lsDl').textContent = left.length ? `저장됨 ${urls.length - left.length} / ${urls.length} · 남은 녹음 약 ${lsMB(left)}MB` : `✅ 이 범위 녹음 ${urls.length}개를 다 받아 뒀어요 · 인터넷 없이 들을 수 있어요`;
  $('#lsDlBtn').textContent = left.length ? (left.length < urls.length ? '이어 받기' : '미리 받기') : '받기 완료'; $('#lsDlBtn').disabled = !left.length;
}
async function lsDl() {
  if (LD.run) { LD.run = 0; toast('받기를 멈췄어요 · 다시 누르면 이어 받아요'); return lsDlStat(); } // 받는 중에 다시 누르면 중지
  if (!('caches' in window)) { toast('이 브라우저는 저장을 지원하지 않아요'); return; }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); // 공간이 부족해도 지우지 않게 요청
  const cache = await caches.open('opic-audio'), have = await lsCached(), todo = lsUrls().filter(u => !have.has(u));
  if (!todo.length) { toast('이미 다 받아뒀어요'); return lsDlStat(); }
  const run = Date.now(); Object.assign(LD, { run, done: 0, total: todo.length, fail: 0 });
  lsDlStat();
  let i = 0;
  const worker = async () => {
    while (LD.run === run && i < todo.length) {
      const url = todo[i++];
      try { const res = await fetch(url); if (!res.ok) throw 0; await cache.put(url, res); LD.done++; } catch (e) { LD.fail++; }
      if ((LD.done + LD.fail) % 10 === 0) lsDlStat();
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  if (LD.run === run) { LD.run = 0; toast(LD.fail ? `완료 · ${LD.fail}개는 못 받았어요 (다시 누르면 이어 받아요)` : `녹음 ${LD.done}개를 저장했어요 · 이제 인터넷 없이 들을 수 있어요`); }
  lsDlStat();
}
function renderListen() {
  setHeader('🎧 이어 듣기', true);
  if (!LS || !LS.playing) lsBuild(); // 즐겨찾기·모르는 표현이 바뀌었을 수 있어 멈춰 있을 땐 목록을 새로 만듦
  const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${S[key] === v ? 'on' : ''}" data-act="lsOpt" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;
  const cnt = k => lsItems(k).length, tmin = LS.until ? Math.round((LS.until - Date.now()) / 60000) : 0;
  const timer = [[0, '끄기'], [15, '15분'], [30, '30분'], [60, '1시간']];
  const curT = LS.until ? timer.reduce((a, b) => Math.abs(b[0] - tmin) < Math.abs(a[0] - tmin) ? b : a)[0] : 0;
  view.innerHTML = `<div class="fade" id="ls">
    <div class="card"><p class="small hint" style="margin:0">이어폰을 꽂고 틀어 두면 <b>영어 → 한국어 뜻</b> 순서로 끝없이 반복해요. 화면을 꺼도 계속 나오고, 이어폰 버튼이나 잠금화면에서 멈추고 넘길 수 있어요.</p></div>
    ${LS.units.length ? `<div class="card ls-now"><div class="small" id="lsT"></div><p id="lsEn" class="ls-en"></p><p id="lsKo" class="ls-ko"></p></div>
    <p class="small hint center">${S.lsSrc === 'native' || S.lsSrc === 'nhard' ? '예문을 듣고 뜻을 들어요' : '질문부터 답변 끝까지 문단마다 영어 → 뜻'} · 영어 속도는 설정의 읽기 속도를 따라요</p>` : ''}
    <div class="filters">${LS_SRC.map(([k, l]) => `<button data-act="lsSrc" data-v="${k}" class="${S.lsSrc === k ? 'on' : ''}">${l} ${cnt(k)}</button>`).join('')}</div>
    <div class="card sh-opts">
      <div class="row"><label>한국어 뜻</label>${seg('lsKo', [[true, '들려주기'], [false, '영어만']])}</div>
      <div class="row"><label>영어 다시</label>${seg('lsTwice', [[false, '안 함'], [true, '한 번 더']])}</div>
      <div class="row"><label>쉬는 시간</label>${seg('lsGap', [[1, '1초'], [2, '2초'], [3, '3초']])}</div>
      <div class="row"><label>순서</label>${seg('lsShuf', [[false, '차례대로'], [true, '섞기']])}</div>
      <div class="row"><label>타이머</label><div class="seg">${timer.map(([v, l]) => `<button class="${curT === v ? 'on' : ''}" data-act="lsTimer" data-v="${v}">${l}</button>`).join('')}</div></div>
    </div>
    ${LS.units.length ? `<div class="card ls-dl"><div><b>📥 이 범위 녹음 미리 받기</b><div class="small" id="lsDl">저장 상태 확인 중…</div></div><button class="btn ghost" id="lsDlBtn" data-act="lsDl">미리 받기</button></div>
    <p class="small hint">지하철처럼 인터넷이 끊기는 곳에서도 들으려면 와이파이에서 한 번 받아 두세요. 한 번 들은 녹음은 따로 받지 않아도 저장돼요.</p>` : ''}
    ${LS.units.length ? `    <div class="sh-ctl">
      <div class="sh-top"><span id="lsSt" class="sh-st"></span><span id="lsN" class="small"></span></div>
      <div class="sh-bar"><i id="lsBar" style="background:var(--pri)"></i></div>
      <div class="sh-btns">
        <button class="btn ghost" data-act="lsStep" data-v="-1" aria-label="이전 문장">⏮</button>
        <button class="btn" id="lsPlay" data-act="lsToggle"></button>
        <button class="btn ghost" data-act="lsStep" data-v="1" aria-label="다음 문장">⏭</button>
      </div></div>`
    : `<div class="empty"><div class="e">🎧</div><p>${S.lsSrc === 'fav' ? '즐겨찾기한 답변이 없어요.' : S.lsSrc === 'hard' ? '헷갈림으로 표시한 답변이 없어요.' : '모르는 표현으로 표시한 원어민 표현이 없어요.'}</p></div>`}
  </div>`;
  lsShow(); lsDlStat();
}

/* ---------- vocab cards ---------- */
const VOC = ALL.flatMap(it => it.v.map(([e, k], j) => ({ id: it.id + '-v' + j, e, k, it })));
// 원어민 표현 카드: 답변 표현과 같은 '모르는 표현' 목록을 씀 (id는 표현 글자로 고정)
const NV = (window.NATIVE || []).map(([g, e, k, tip, ex, exk, re, use]) => ({ id: 'nat-' + e, e, k, g, tip, ex, exk, use, re: new RegExp(re, 'i'), nat: true }));
// 드라마 구어체의 시험 사용 여부 배지
const useTag = u => u === 'ok' ? '<span class="use ok">시험 OK</span>' : u === 'casual' ? '<span class="use casual">일상 대화용</span>' : '';
const DECK = VOC.concat(NV);
let C = null;
function cardPool(f) {
  if (f === 'native') return NV;
  if (f === 'hard') return DECK.filter(v => S.vhard.includes(v.id));
  if (f === 'fav') return VOC.filter(v => S.fav.includes(v.it.id));
  if (f === 'mine') return VOC.filter(v => v.it.topic.group !== '서베이' || !S.mySurvey.length || S.mySurvey.includes(v.it.topic.id));
  return VOC;
}
function exampleOf(v) {
  const re = termRe(term(v.e));
  for (const p of v.it.p) {
    const sents = splitSents(p[1]);
    const s = sents.find(x => re.test(x));
    if (s) return highlight(s.trim(), [term(v.e)]);
  }
  return '';
}
function natExample(v) {
  const m = v.re.exec(v.ex);
  return m ? esc(v.ex.slice(0, m.index)) + '<mark>' + esc(m[0]) + '</mark>' + esc(v.ex.slice(m.index + m[0].length)) : esc(v.ex);
}
function renderCards(f) {
  setHeader('🃏 표현 카드', true);
  if (!C) C = { f: S.mySurvey.length ? 'mine' : 'all', order: shuffle(DECK.map((_, i) => i)), i: 0, flip: false };
  if (f && f !== C.f && ['all', 'native', 'mine', 'fav', 'hard'].includes(f)) { C.f = f; C.i = 0; C.flip = false; }
  const pool = new Set(cardPool(C.f));
  const ids = C.order.map(i => DECK[i]).filter(v => pool.has(v));
  const filters = [['all', '답변 표현'], ['native', `원어민 ${NV.length}`], ['mine', '내 서베이'], ['fav', '즐겨찾기'], ['hard', `모르는 표현 ${S.vhard.length}`]];
  let body;
  if (!ids.length) body = `<div class="empty"><div class="e">🃏</div><p>${C.f === 'hard' ? '모르는 표현으로 표시한 카드가 없어요.' : C.f === 'fav' ? '즐겨찾기한 답변이 없어요.' : '카드가 없어요.'}</p></div>`;
  else {
    if (C.i >= ids.length) C.i = 0;
    const v = ids[C.i], front = S.cardKo ? v.k : v.e, back = S.cardKo ? v.e : v.k, known = !S.vhard.includes(v.id);
    const ex = v.nat ? `${natExample(v)}<br><small>${esc(v.exk)}</small>` : exampleOf(v);
    body = `<div class="flash-meta"><span>${C.i + 1} / ${ids.length}</span><span>${esc(v.nat ? '🗣️ 원어민 · ' + v.g : v.it.topic.icon + ' ' + v.it.topic.title)}${v.nat ? useTag(v.use) : ''}</span></div>
      <button class="flash${C.flip ? ' flipped' : ''}" data-act="flip" aria-label="카드 뒤집기">
        <span class="front">${esc(front)}</span>
        ${C.flip ? `<span class="back">${esc(back)}</span>${v.nat ? `<span class="exs">💡 ${esc(v.tip)}</span>` : ''}${ex ? `<span class="exs">${ex}</span>` : ''}` : '<span class="tap">탭해서 뜻 보기</span>'}
      </button>
      <div class="flash-btns">
        <button class="btn ghost" data-act="cardNo">${known ? '모르겠어요' : '아직 몰라요'}</button>
        <button class="say big" data-act="speakWord" data-speak="card-${v.id}" data-text="${esc(v.nat ? v.ex : v.e.replace(/~/g, '').replace(/\(.*?\)/g, ''))}" aria-label="${v.nat ? '예문 듣기' : '발음 듣기'}">${I.play}</button>
        <button class="btn" data-act="cardYes">알아요 →</button>
      </div>
      ${v.nat ? `<a class="link center" href="#/expr/native">원어민 표현 목록 보기</a>` : `<a class="link center" href="#/t/${v.it.topic.id}/${v.it.n}">이 표현이 나온 답변 보기</a>`}`;
  }
  view.innerHTML = `<div class="fade">
    <div class="filters">${filters.map(([k, l]) => `<button data-act="cardF" data-v="${k}" class="${C.f === k ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div class="flash-opts"><label><input type="checkbox" id="ck" ${S.cardKo ? 'checked' : ''}> 뜻 먼저 보기</label><button class="link" data-act="cardShuffle">🔀 섞기</button></div>
    ${body}</div>`;
  $('#ck').onchange = e => { S.cardKo = e.target.checked; save(); C.flip = false; renderCards(); };
  C.ids = ids;
}
function cardMark(known) {
  const v = C.ids[C.i]; if (!v) return;
  S.vhard = known ? S.vhard.filter(x => x !== v.id) : [...new Set([...S.vhard, v.id])]; save();
  C.flip = false;
  if (!(C.f === 'hard' && known)) C.i++;
  renderCards();
}

/* ---------- 표현 탭 ---------- */
// 답변 속 표현을 패턴 · 관용구 · 구동사 · 구문 · 단어로 나눠 보고, 실제 답변 예문을 문장 녹음으로 들음
const PATTERNS = window.PATTERNS || [], IDIOMS = new Set(window.IDIOMS || []), NATIVE = window.NATIVE || [];
const SENTS = [];
ALL.forEach(it => it.p.forEach((p, k) => splitSents(p[1]).forEach(s => { s = s.trim(); if (s) SENTS.push({ it, k, text: s }); })));
const XCATS = [['pattern', '패턴'], ['native', '원어민'], ['idiom', '관용구'], ['phrasal', '구동사'], ['phrase', '구문'], ['word', '단어']];
const PREP = /^(a|an|the|be|in|on|at|of|for|to|by|with|from|as|so|too|way|not|no|all|one|my|your|its|it's|i|i'm|i've|i'd|what|how|that|this|there|get|is|was)$/;
const XPART = /^(up|out|off|on|in|down|back|over|apart|together|away|around|through|into|onto|along|by|ahead)$/;
const XOBJ = /^(~|it|a|oneself|someone|something|me|us|you|this|things)$/;
const NOTVERB = /^(right|upside|left|just|lower|bad|sore|day|and|seats|taste|part|computers|something|well|halfway|close|even|basically|stuck|sold|lit|bang|spread)$/;
function xCat(key) {
  if (IDIOMS.has(key)) return 'idiom';
  const w = key.replace(/[()]/g, '').split(/\s+/);
  if (w.length === 1) return 'word';
  // 구동사: 동사 + (목적어 한 단어) + 소사 + (전치사 하나): pick up, pick ~ up, catch up on
  const j = XPART.test(w[1]) ? 1 : XOBJ.test(w[1]) && XPART.test(w[2] || '') ? 2 : 0;
  if (j && !PREP.test(w[0]) && !NOTVERB.test(w[0]) && /^[a-z]+$/.test(w[0]) && !/(ed|ing)$/.test(w[0])
    && w.length <= j + 2 && (w.length === j + 1 || /^(on|with|to|for|of|into|from|at|~)$/.test(w[j + 1]))) return 'phrasal';
  return 'phrase';
}
// 같은 표현이 여러 답변에 나오면 하나로 묶고, 정리된 답변 수로 자주 쓰는 순서를 매김
const EXPR = (() => {
  const m = new Map();
  VOC.forEach(v => {
    const key = v.e.toLowerCase().trim();
    let x = m.get(key);
    if (!x) m.set(key, x = { key, e: v.e, k: v.k, its: [], cat: xCat(key) });
    if (!x.its.includes(v.it)) x.its.push(v.it);
  });
  return [...m.values()].sort((a, b) => b.its.length - a.its.length || a.key.localeCompare(b.key));
})();
let PAT = null, NAT = null; // 패턴별 예문은 처음 열 때 한 번만 찾음
function natives() {
  const order = [...new Set(NATIVE.map(x => x[0]))]; // 같은 묶음은 한곳에 모음
  if (!NAT) NAT = [...NATIVE].sort((x, y) => order.indexOf(x[0]) - order.indexOf(y[0])).map(([g, e, k, tip, ex, exk, re, use]) => { const r = new RegExp(re, 'i'); return { g, e, k, tip, ex, exk, use, re: r, hits: SENTS.filter(s => r.test(s.text)) }; });
  return NAT;
}
function patterns() {
  if (!PAT) PAT = PATTERNS.map(([g, p, k, tip, re]) => { const r = new RegExp(re, 'i'); return { g, p, k, tip, re: r, hits: SENTS.filter(s => r.test(s.text)) }; });
  return PAT;
}
const X = { cat: 'pattern', q: '', open: new Set() };
const xMine = it => it.topic.id !== 'intro' && !hiddenSurvey(it.topic); // 자기소개는 채점에 안 들어가서 예문에서 뺌
// 예문 한 줄: 문장 녹음 재생 + 표현 강조 + 원래 답변 링크
function xSent(s, mark, key) {
  const m = mark && mark.exec(s.text);
  const body = m ? esc(s.text.slice(0, m.index)) + '<mark>' + esc(m[0]) + '</mark>' + esc(s.text.slice(m.index + m[0].length)) : esc(s.text);
  return `<div class="xs"><button class="say" data-act="xSay" data-speak="${key}" data-it="${s.it.id}" data-k="${s.k}" data-text="${esc(s.text)}" aria-label="예문 듣기">${I.play}</button>
    <div><p>${body}</p><a class="xs-src" href="#/t/${s.it.topic.id}/${s.it.n}">${esc(s.it.topic.icon + ' ' + s.it.topic.title + ' · ' + s.it.t)} →</a></div></div>`;
}
// 여러 주제에서 고르게 예문을 뽑음
function spread(list, n) {
  const out = [], used = new Set();
  list.forEach(s => { if (out.length < n && !used.has(s.it.topic.id)) { out.push(s); used.add(s.it.topic.id); } });
  list.forEach(s => { if (out.length < n && !out.includes(s)) out.push(s); });
  return out;
}
function xExamples(x, idx) {
  const re = termRe(term(x.e)), out = [];
  x.its.filter(xMine).forEach(it => { const s = SENTS.find(s => s.it === it && re.test(s.text)); if (s) out.push(s); });
  return spread(out, 3).map((s, j) => xSent(s, re, `xe-${idx}-${j}`)).join('') || '<p class="small">예문이 없어요</p>';
}
function xList() {
  const q = X.q.trim().toLowerCase();
  if (X.cat === 'pattern') {
    let last = '', h = '';
    patterns().forEach((p, i) => {
      if (q && !(p.p.toLowerCase().includes(q) || p.k.includes(q) || p.g.includes(q))) return;
      const hits = p.hits.filter(s => xMine(s.it)), open = X.open.has('p' + i);
      if (!hits.length) return;
      if (p.g !== last) { h += `<div class="sec-title"><span>${esc(p.g)}</span></div>`; last = p.g; }
      h += `<div class="xp card"><div class="xp-h"><b>${esc(p.p)}</b><span class="xn">${hits.length}문장</span></div>
        <div class="xk">${esc(p.k)}</div><div class="xtip">💡 ${esc(p.tip)}</div>
        ${spread(hits, open ? 8 : 2).map((s, j) => xSent(s, p.re, `xp-${i}-${j}`)).join('')}
        ${hits.length > 2 ? `<button class="link xmore" data-act="xOpen" data-v="p${i}">${open ? '접기' : `예문 더 보기 (${Math.min(hits.length, 8) - 2})`}</button>` : ''}</div>`;
    });
    return h || `<div class="empty"><div class="e">🔍</div>찾는 패턴이 없어요</div>`;
  }
  if (X.cat === 'native') {
    let last = '', h = '';
    natives().forEach((n, i) => {
      if (q && !(n.e.toLowerCase().includes(q) || n.k.includes(q) || n.g.includes(q) || (q.includes('시험') && n.use === 'ok') || (q.includes('일상') && n.use === 'casual') || n.ex.toLowerCase().includes(q))) return;
      const hits = n.hits.filter(s => xMine(s.it)), open = X.open.has('n' + i), m = n.re.exec(n.ex);
      const ex = m ? esc(n.ex.slice(0, m.index)) + '<mark>' + esc(m[0]) + '</mark>' + esc(n.ex.slice(m.index + m[0].length)) : esc(n.ex);
      if (n.g !== last) { h += `<div class="sec-title"><span>${esc(n.g)}</span></div>`; last = n.g; }
      h += `<div class="xp card"><div class="xp-h"><b>${esc(n.e)}</b>${useTag(n.use)}${hits.length ? `<span class="xn">답변 ${hits.length}곳</span>` : ''}</div>
        <div class="xk">${esc(n.k)}</div><div class="xtip">💡 ${esc(n.tip)}</div>
        <div class="xs"><button class="say" data-act="speakWord" data-speak="xn-${i}" data-text="${esc(n.ex)}" aria-label="예문 듣기">${I.play}</button>
          <div><p>${ex}</p><p class="small">${esc(n.exk)}</p></div></div>
        ${open ? spread(hits, 4).map((s, j) => xSent(s, n.re, `xn-${i}-${j}`)).join('') : ''}
        ${hits.length ? `<button class="link xmore" data-act="xOpen" data-v="n${i}">${open ? '접기' : `답변 속 쓰임 보기 (${Math.min(hits.length, 4)})`}</button>` : ''}</div>`;
    });
    return h || `<div class="empty"><div class="e">🔍</div>찾는 표현이 없어요</div>`;
  }
  const list = EXPR.filter(x => x.cat === X.cat && x.its.some(xMine) && (!q || x.key.includes(q) || x.k.includes(q)));
  if (!list.length) return `<div class="empty"><div class="e">🔍</div>찾는 표현이 없어요</div>`;
  return `<div class="xrows card">${list.map(x => { const i = EXPR.indexOf(x), open = X.open.has('e' + i), n = x.its.filter(xMine).length;
    return `<div class="xr${open ? ' open' : ''}"><button class="xr-h" data-act="xOpen" data-v="e${i}"><span class="xe">${esc(x.e)}<small>${esc(x.k)}</small></span>${n > 1 ? `<span class="xn">${n}곳</span>` : ''}${I.chev}</button>
      ${open ? `<div class="xr-b"><div class="xr-say"><button class="say" data-act="speakWord" data-speak="xw-${i}" data-text="${esc(x.e.replace(/~/g, '').replace(/\(.*?\)/g, ''))}" aria-label="발음 듣기">${I.play}</button><span class="small">표현 발음 듣기</span></div>${xExamples(x, i)}</div>` : ''}</div>`; }).join('')}</div>`;
}
function xCount(cat) { return cat === 'native' ? NATIVE.length : cat === 'pattern' ? patterns().filter(p => p.hits.some(s => xMine(s.it))).length : EXPR.filter(x => x.cat === cat && x.its.some(xMine)).length; }
function renderExpr(cat) {
  setHeader('📚 표현', false);
  if (cat && XCATS.some(c => c[0] === cat)) X.cat = cat;
  const mine = S.onlyMine && S.mySurvey.length > 0;
  view.innerHTML = `<div class="fade">
    <div class="tdesc">예시답변에 나온 표현을 종류별로 모았어요. <b>패턴</b>은 처음 보는 질문에도 바로 문장을 시작할 수 있는 틀이고, <b>원어민</b>은 원어민이 말할 때 자주 쓰는 구어 표현이에요. 표현을 누르면 실제 답변 속 예문과 녹음이 나와요.${mine ? ' 지금은 <b>내 서베이</b> 답변만 보여요.' : ''}</div>
    <a class="pcard" href="#/cards${X.cat === 'native' ? '/native' : ''}"><span class="ic">🃏</span><span class="tx"><b>${X.cat === 'native' ? '원어민 표현 카드로 외우기' : '표현 카드로 외우기'}</b>
      <small>${X.cat === 'native' ? `원어민 표현 ${NV.length}개를 예문 녹음과 함께 카드로 외우기` : `답변 속 표현 ${VOC.length}개를 카드로 넘기며 외우기`}${S.vhard.length ? ` · 모르는 표현 ${S.vhard.length}개` : ''}</small></span></a>
    <div class="filters" role="tablist" aria-label="표현 종류">${XCATS.map(([k, l]) => `<a role="tab" href="#/expr/${k}" class="xtab${X.cat === k ? ' on' : ''}" aria-selected="${X.cat === k}">${l} <small>${xCount(k)}</small></a>`).join('')}</div>
    <div class="search">${I.search}<input id="xq" type="search" placeholder="${X.cat === 'pattern' ? '패턴 검색 (예: used to, 비교)' : X.cat === 'native' ? '표현·뜻 검색 (예: I mean, 드라마, 시험)' : '표현·뜻 검색 (예: pick up, 자랑)'}" autocomplete="off" enterkeyhint="search"></div>
    <div id="xl">${xList()}</div></div>`;
  const inp = $('#xq'); inp.value = X.q;
  inp.addEventListener('input', () => { X.q = inp.value; $('#xl').innerHTML = xList(); markPlaying(); });
}
// 예문 한 문장만 재생: 남성 녹음이면 문단 mp3를 sent.js 경계 시간으로 잘라서, 아니면 기기 음성으로
function sayClip(text, key, it, k) {
  if (speakKey === key) { stopSpeak(); return; }
  const head = text.slice(0, 30);
  const seg = useRec() && shSentences(it).find(s => s.k === k && s.h && s.text.includes(head));
  if (!seg) return speak(text, key);
  stopSpeak(); speakKey = key; markPlaying();
  const token = speakToken, src = 'audio/' + seg.h + '.mp3';
  if (!aud) aud = new Audio();
  const fail = () => { if (token === speakToken) { speakKey = null; deviceSpeak(text, key); } };
  const watch = () => {
    if (token !== speakToken) return;
    if (aud.ended || (seg.t1 != null && aud.currentTime >= seg.t1 - 0.04)) { aud.pause(); speakKey = null; markPlaying(); return; }
    requestAnimationFrame(watch);
  };
  const start = () => { if (token !== speakToken) return; aud.currentTime = seg.t0; aud.playbackRate = S.rate; aud.play().then(watch).catch(fail); };
  aud.onended = null; aud.onerror = fail;
  if (aud.getAttribute('src') === src && aud.readyState >= 1) start();
  else { aud.onloadedmetadata = () => { aud.onloadedmetadata = null; start(); }; aud.src = src; aud.load(); }
}

function renderTips() {
  setHeader('💡 AL 공략', false);
  view.innerHTML = `<div class="fade">
    <div class="card"><h3>🗺️ 난이도 6-6 문제 구성 (15문항)</h3>
      <table class="tbl">${TIPS.layout.map(r => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>
      <p class="small" style="margin:10px 0 0">※ 콤보 배치는 회차마다 조금씩 달라질 수 있어요.</p></div>
    <div class="card"><h3>🎯 AL을 만드는 핵심 원칙</h3>
      ${TIPS.rules.map((r, i) => `<div class="rule"><b><span>${String(i + 1).padStart(2, '0')}</span>${esc(r[0])}</b><p>${esc(r[1])}</p></div>`).join('')}</div>
    <div class="card"><h3>🧱 유형별 답변 구조</h3>
      ${TIPS.structures.map(s => `<div class="struct"><span class="small">${esc(s[0])}</span><code>${esc(s[1])}</code></div>`).join('')}
      <p class="small" style="margin:10px 0 0">각 예시답변의 문단 위 라벨(MP · PAST · PRESENT …)이 이 구조를 표시해요.</p></div>
    <div class="card"><h3>🗣️ 만능 연결 표현 <span class="small">(탭하면 발음)</span></h3>
      ${TIPS.phrases.map(([g, arr], gi) => `<div class="small" style="font-weight:700;margin-top:6px">${esc(g)}</div>
        <div class="chips">${arr.map((p, pi) => `<button class="chip" data-act="speakWord" data-speak="tip-${gi}-${pi}" data-text="${esc(p.replace(/~/g, ''))}">${I.play}${esc(p)}</button>`).join('')}</div>`).join('')}</div>
  </div>`;
}
function renderMe() {
  setHeader('🪪 내 설정 요약', true);
  view.innerHTML = `<div class="fade">
    <div class="tdesc">모든 예시답변이 공유하는 설정이에요. 시험 전에 훑어보면 답변끼리 나이·가족·장소가 엇갈리지 않아요. 영어 문장을 탭하면 발음을 들을 수 있어요.</div>
    ${PERSONA.map(([h, rows], si) => `<div class="card"><h3>${esc(h)}</h3>
      ${rows.map(([l, ko, en], ri) => `<div class="prow"><span class="pl">${esc(l)}</span><div><div class="pk">${esc(ko)}</div>
        <button class="pe" data-act="speakWord" data-speak="me-${si}-${ri}" data-text="${esc(en)}">${esc(en)}</button></div></div>`).join('')}</div>`).join('')}
  </div>`;
}
function renderStories() {
  setHeader('🧩 스토리 재활용 지도', true);
  const link = id => { const it = byId(id); return it ? `<a class="sl" href="#/t/${it.topic.id}/${it.n}">${it.topic.icon} ${esc(it.topic.title)} · ${esc(it.t)}</a>` : ''; };
  const topic = id => TOPICS.find(t => t.id === id);
  view.innerHTML = `<div class="fade">
    <div class="tdesc">AL은 이야기를 많이 외우는 것보다 <b>몇 개의 이야기를 여러 질문에 돌려 쓰는</b> 게 핵심이에요. 아래 에피소드는 원래 답변(굵은 링크) 외에 오른쪽 질문들에도 그대로 쓸 수 있어요.</div>
    ${STORIES.map(s => `<div class="card story"><h3>${s.icon} ${esc(s.title)}</h3>
      <p class="sline">${esc(s.line)}</p>
      <div class="small" style="font-weight:700">📍 이 이야기가 나오는 답변</div>
      <div class="slinks">${[s.home, ...s.also].map(link).join('')}</div>
      <div class="small" style="font-weight:700;margin-top:8px">♻️ 이렇게도 쓸 수 있어요</div>
      <ul class="sfit">${s.fit.map(([tid, how]) => { const t = topic(tid); return t ? `<li><a href="#/t/${t.id}">${t.icon} ${esc(t.title)}</a> <span>${esc(how)}</span></li>` : ''; }).join('')}</ul></div>`).join('')}
  </div>`;
}
// 휴대폰에서 어떤 음성이 잡히는지 그대로 보여줘서 원인을 찾게 함
function voiceDiag() {
  if (!('speechSynthesis' in window)) return '이 브라우저는 음성 읽기를 지원하지 않아요';
  const all = speechSynthesis.getVoices() || [], cur = pickVoice();
  return `브라우저: ${esc((navigator.userAgent.match(/(SamsungBrowser|Edg|CriOS|Chrome|Firefox|Version)\/[\d.]+/) || ['?'])[0])}<br>
    전체 음성 ${all.length}개 · 영어 ${voices.length}개<br>
    사용 중: ${cur ? esc(cur.name) + ' / ' + esc(cur.lang) + (cur.localService ? ' / 기기 음성' : ' / 온라인 음성') : '없음 (브라우저 기본)'} · 높낮이 ${voicePitch(cur).toFixed(2)}<br>
    ${voices.map(v => '• ' + esc(v.name) + ' (' + esc(v.lang) + (v.default ? ', 기본' : '') + (v.localService ? '' : ', 온라인') + ')').join('<br>')}`;
}
/* ---------- 남성 녹음 미리 받기 ---------- */
// mine: 내가 고른 서베이 + 돌발·롤플레이·어드밴스·자기소개 (시험에 나오는 범위), all: 앱의 모든 녹음
const REC_AVG_MB = 0.033;
function recKeys(scope) {
  const vClean = e => e.replace(/~/g, '').replace(/\(.*?\)/g, '');
  const texts = [];
  TOPICS.filter(t => scope === 'all' || t.group !== '서베이' || !S.mySurvey.length || S.mySurvey.includes(t.id))
    .forEach(t => {
      t.items.forEach(it => { texts.push(it.q); it.p.forEach(p => texts.push(p[1])); (it.v || []).forEach(v => texts.push(vClean(v[0]))); });
      (VARIANTS[t.id] || []).forEach(x => texts.push(x[0], x[4])); // 변형 질문과 첫 문장
    });
  if (scope === 'all') {
    TIPS.phrases.forEach(([, arr]) => arr.forEach(p => texts.push(p.replace(/~/g, ''))));
    PERSONA.forEach(([, rows]) => rows.forEach(r => texts.push(r[2])));
  }
  return [...new Set(texts.map(audioKey))].filter(k => AUDIO.has(k));
}
const recUrl = k => new URL('audio/' + k + '.mp3', location.href).href;
async function recCached() {
  if (!('caches' in window)) return new Set();
  const ks = await (await caches.open('opic-audio')).keys();
  return new Set(ks.map(r => (r.url.match(/([0-9a-f]{8})\.mp3/) || [])[1]).filter(Boolean));
}
const DL = { run: 0, done: 0, total: 0, fail: 0, scope: '' };
async function recStat() {
  const el = $('#dlStat'); if (!el) return;
  if (DL.run) { document.querySelectorAll('[data-act=dlRec]').forEach(b => { b.textContent = b.dataset.v === DL.scope ? '중지' : '받기'; b.disabled = b.dataset.v !== DL.scope; }); el.textContent = `받는 중… ${DL.done} / ${DL.total}${DL.fail ? ` · 실패 ${DL.fail}` : ''}`; return; }
  const have = await recCached(), cnt = ks => ks.filter(k => have.has(k)).length, m = recKeys('mine'), a = recKeys('all');
  if (!$('#dlStat')) return;
  $('#dlStat').textContent = `저장됨: 내 시험 범위 ${cnt(m)} / ${m.length} · 전체 ${cnt(a)} / ${a.length}`;
  document.querySelectorAll('[data-act=dlRec]').forEach(b => { b.textContent = '받기'; b.disabled = false; });
}
async function dlRec(scope) {
  if (DL.run) { DL.run = 0; toast('받기를 멈췄어요'); return; } // 받는 중에 다시 누르면 중지
  if (!('caches' in window)) { toast('이 브라우저는 저장을 지원하지 않아요'); return; }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); // 브라우저가 공간 부족 때 지우지 않게 요청
  const cache = await caches.open('opic-audio'), have = await recCached(), todo = recKeys(scope).filter(k => !have.has(k));
  if (!todo.length) { toast('이미 다 받아뒀어요'); return; }
  const run = Date.now(); Object.assign(DL, { run, done: 0, total: todo.length, fail: 0, scope });
  document.querySelectorAll('[data-act=dlRec]').forEach(b => { b.textContent = b.dataset.v === scope ? '중지' : '받기'; b.disabled = b.dataset.v !== scope; });
  recStat();
  let i = 0;
  const worker = async () => {
    while (DL.run === run && i < todo.length) {
      const url = recUrl(todo[i++]);
      try { const res = await fetch(url); if (!res.ok) throw 0; await cache.put(url, res); DL.done++; } catch (e) { DL.fail++; }
      if ((DL.done + DL.fail) % 10 === 0) recStat();
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  if (DL.run === run) { DL.run = 0; toast(DL.fail ? `완료 · ${DL.fail}개는 못 받았어요 (다시 누르면 이어 받아요)` : `녹음 ${DL.done}개를 저장했어요 · 이제 인터넷 없이 들을 수 있어요`); }
  recStat();
}
function renderSettings() {
  setHeader('⚙️ 설정', false);
  const list = genderPool(), cur = pickVoice();
  const vopts = ['<option value="">자동</option>'].concat(list.map(v => `<option ${S.voice === v.name ? 'selected' : ''} value="${esc(v.name)}">${esc(voiceLabel(v))}</option>`)).join('');
  const vnote = !voices.length ? '이 브라우저엔 영어 음성이 없어요' : cur ? '사용 중: ' + voiceLabel(cur) + (voicePitch(cur) !== 1 ? ' (높낮이 조절)' : '') : '';
  const vhelp = S.gender && voices.length && !voices.some(v => vGender(v) === S.gender)
    ? `<div class="small" style="padding:4px 0 10px;line-height:1.55">이 기기는 음성 이름에 나라만 있어서 남자·여자를 구분할 수 없어요. ${S.gender === 'm' ? '그래서 목소리를 낮춰서 남성처럼 들리게 해요. ' : ''}<b>진짜 ${S.gender === 'm' ? '남성' : '여성'} 목소리</b>로 바꾸려면 휴대폰 <b>설정</b>에서 ‘<b>텍스트 음성 변환</b>’을 검색 → 기본 엔진을 <b>Google</b>로 → ⚙️ → <b>음성 데이터 설치 → English (United States)</b>에서 원하는 목소리를 고르세요. 앱의 음성은 ‘자동’으로 두면 돼요.</div>` : '';
  view.innerHTML = `<div class="fade"><div class="card">
    <div class="row"><label>내 서베이<small>${S.mySurvey.length ? `${S.mySurvey.length}개 선택됨` : '아직 고르지 않았어요'}</small></label><a class="btn ghost" href="#/pick" style="display:grid;place-items:center">고르기</a></div>
    <div class="row"><label>테마</label><select id="sTheme">
      ${[['auto', '시스템 설정'], ['light', '라이트'], ['dark', '다크']].map(([k, l]) => `<option value="${k}" ${S.theme === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="row"><label>읽기 속도<small id="rateV">${S.rate.toFixed(2)}배</small></label><input id="sRate" type="range" min="0.6" max="1.3" step="0.05" value="${S.rate}"></div>
    <div class="row"><label>목소리<small>남성은 원어민 녹음, 여성·자동은 휴대폰 음성</small></label><div class="seg" style="flex:0 0 auto;min-width:190px">${[['', '자동'], ['m', '남성'], ['f', '여성']].map(([k, l]) => `<button class="${S.gender === k ? 'on' : ''}" data-act="gender" data-v="${k}">${l}</button>`).join('')}</div></div>
    ${useRec() ? `<div class="row"><label>음성<small>🎙️ 미국 원어민 남성 녹음 (Andrew) · 인터넷이 필요하고, 한 번 들은 건 오프라인에서도 나와요</small></label></div>` : `
    <div class="row"><label>목소리 높낮이<small id="pitchV">${voicePitch(cur).toFixed(2)}${S.pitch == null ? ' (자동)' : ''} · 낮을수록 굵은 목소리</small></label><input id="sPitch" type="range" min="0.1" max="2" step="0.05" value="${voicePitch(cur)}"></div>
    <div class="row"><label>음성<small>${esc(vnote)}</small></label><select id="sVoice">${vopts}</select></div>${vhelp}
    <details class="small" style="padding:4px 0 8px"><summary style="cursor:pointer">🔍 음성 정보 (목소리가 안 바뀔 때 확인)</summary>
      <div style="padding-top:6px;line-height:1.6;word-break:break-all">${voiceDiag()}</div></details>`}
    <div class="row"><label>음성 테스트</label><button class="btn ghost" data-act="speakWord" data-speak="test" data-text="Hi, I'm ready for the OPIc test. Let's get that AL!">▶ 재생</button></div>
  </div>
  ${AUDIO.size ? (() => { const m = recKeys('mine').length, a = recKeys('all').length, mb = n => Math.round(n * REC_AVG_MB);
    return `<div class="card"><h3>🎧 남성 녹음 미리 받기</h3>
    <p class="small" style="margin:0 0 4px">인터넷이 약한 곳에서도 남성 목소리를 들을 수 있게 휴대폰에 저장해요. 와이파이에서 받으세요.</p>
    <div class="row"><label>내 시험 범위<small>${S.mySurvey.length ? `내 서베이 ${S.mySurvey.length}개 + 돌발·롤플레이·어드밴스` : '서베이를 안 골라서 서베이 전체 포함'} · ${m}개 · 약 ${mb(m)}MB</small></label><button class="btn" data-act="dlRec" data-v="mine">받기</button></div>
    <div class="row"><label>전체<small>${a}개 · 약 ${mb(a)}MB</small></label><button class="btn ghost" data-act="dlRec" data-v="all">받기</button></div>
    <div class="row"><label><small id="dlStat">저장된 녹음 확인 중…</small></label><button class="btn ghost" data-act="delRec">지우기</button></div></div>`; })() : ''}
  <div class="card">
    <div class="row"><label>학습 기록<small>외움 ${S.done.length} · 헷갈림 ${S.hard.length} · 즐겨찾기 ${S.fav.length} · 모르는 표현 ${S.vhard.length}</small></label><button class="btn ghost" data-act="reset">초기화</button></div>
    ${deferredPrompt ? '<div class="row"><label>홈 화면에 설치</label><button class="btn" data-act="install">설치</button></div>' : ''}
  </div>
  <div class="card small">
    <b style="color:var(--text)">📲 폰에 앱으로 설치하기</b><br>
    Android 크롬: 주소창 오른쪽 ⋮ 메뉴 → <b>앱 설치</b> (또는 홈 화면에 추가)<br>
    iPhone 사파리: 공유 버튼 → <b>홈 화면에 추가</b><br>
    설치 후에는 인터넷 없이도 열려요.</div></div>`;
  $('#sTheme').onchange = e => { S.theme = e.target.value; save(); applyTheme(); };
  if ($('#sPitch')) $('#sPitch').oninput = e => { S.pitch = +e.target.value; $('#pitchV').textContent = S.pitch.toFixed(2) + ' · 낮을수록 굵은 목소리'; save(); };
  if ($('#sPitch')) $('#sPitch').onchange = () => { stopSpeak(); speak("Hi, I'm ready for the OPIc test.", 'test'); };
  $('#sRate').oninput = e => { S.rate = +e.target.value; $('#rateV').textContent = S.rate.toFixed(2) + '배'; save(); };
  if ($('#sVoice')) $('#sVoice').onchange = e => { S.voice = e.target.value; save(); renderSettings(); };
  recStat();
}

function setHeader(title, back) {
  $('#title').textContent = title;
  $('#back').hidden = !back;
}

/* ---------- router ---------- */
function go(h) { location.hash = h; }
const NAV = { t: 'home', pick: 'home', mock: 'practice', shadow: 'practice', listen: 'practice', cards: 'expr', hard: 'practice', me: 'practice', stories: 'practice' };
function route() {
  stopSpeak(); shStop(); clearInterval(mTimer);
  const parts = (location.hash || '#/').slice(2).split('/');
  if (parts[0] !== 'mock') { if (rec) rec.stop(); if (M) leaveQ(); }
  const nav = NAV[parts[0]] || parts[0] || 'home';
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
  if (parts[0] === 't') renderTopic(parts[1], parts[2]);
  else if (parts[0] === 'fav') renderFav();
  else if (parts[0] === 'hard') renderHard();
  else if (parts[0] === 'practice') renderPractice();
  else if (parts[0] === 'mock') renderMock();
  else if (parts[0] === 'shadow') renderShadow(parts[1]);
  else if (parts[0] === 'listen') renderListen();
  else if (parts[0] === 'cards') renderCards(parts[1]);
  else if (parts[0] === 'expr') renderExpr(parts[1]);
  else if (parts[0] === 'pick') renderPick();
  else if (parts[0] === 'tips') renderTips();
  else if (parts[0] === 'me') renderMe();
  else if (parts[0] === 'stories') renderStories();
  else if (parts[0] === 'set') renderSettings();
  else renderHome();
  if (!(parts[0] === 't' && parts[2] != null)) window.scrollTo(0, 0);
  lsShow(); // 다른 화면에선 '이어 듣기 중' 표시
}
window.addEventListener('hashchange', route);
let inAppNav = 0;
window.addEventListener('hashchange', () => inAppNav++);
$('#back').onclick = () => { if (inAppNav > 0) history.back(); else go('#/'); };
window.addEventListener('scroll', () => $('#top').classList.toggle('scrolled', scrollY > 4), { passive: true });

/* ---------- events ---------- */
function toggleIn(key, id) { const has = S[key].includes(id); S[key] = has ? S[key].filter(x => x !== id) : [...S[key], id]; return !has; }
function refreshCard(card) {
  const id = card.dataset.id;
  card.querySelector('.flags').innerHTML = flagsHtml(id);
  const acts = card.querySelector('.actions');
  acts.querySelectorAll('[data-act=fav],[data-act=done],[data-act=hard]').forEach(b => b.remove());
  acts.insertAdjacentHTML('beforeend', stateBtns(id));
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const card = el.closest('.qa'), id = card?.dataset.id;
  switch (el.dataset.act) {
    case 'toggle': {
      const open = !card.classList.contains('open');
      card.classList.toggle('open', open); el.setAttribute('aria-expanded', open);
      if (open) { S.last = id; save(); const r = card.getBoundingClientRect(); if (r.top < 100) card.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
      break;
    }
    case 'goto': {
      const it = byId(el.dataset.to); stopSpeak();
      card.classList.remove('open');
      const nc = document.getElementById('q-' + it.id); nc.classList.add('open');
      S.last = it.id; save();
      nc.scrollIntoView({ block: 'start', behavior: 'smooth' });
      break;
    }
    case 'fav': { const on = toggleIn('fav', id); save(); refreshCard(card); toast(on ? '⭐ 즐겨찾기에 저장했어요' : '즐겨찾기에서 뺐어요'); break; }
    case 'done': {
      const on = toggleIn('done', id); if (on) S.hard = S.hard.filter(x => x !== id); save(); refreshCard(card);
      toast(on ? `✅ 외움! (${S.done.length}/${ALL.length})` : '외움 표시를 해제했어요'); break;
    }
    case 'hard': {
      const on = toggleIn('hard', id); if (on) S.done = S.done.filter(x => x !== id); save(); refreshCard(card);
      toast(on ? '🤔 헷갈림 목록에 넣었어요 · 연습 탭에서 모아 봐요' : '헷갈림 표시를 해제했어요'); break;
    }
    case 'speakAll': speak(card.querySelector('.ans').dataset.full, el.dataset.speak, [...card.querySelectorAll('.para .en')].map(p => p.textContent)); break;
    case 'speakPara': speak(el.parentElement.querySelector('.en').textContent, el.dataset.speak); break;
    case 'speakWord': speak(el.dataset.text, el.dataset.speak); break;
    case 'reveal': if (S.hide) el.classList.toggle('rev'); break;
    case 'lang':
      S.lang = el.dataset.v; save(); applyBody();
      el.parentElement.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b === el); b.setAttribute('aria-selected', b === el); });
      break;
    case 'hide':
      S.hide = !S.hide; save(); applyBody();
      document.querySelectorAll('.en.rev').forEach(x => x.classList.remove('rev'));
      el.classList.toggle('on', S.hide); el.setAttribute('aria-pressed', S.hide);
      toast(S.hide ? '영어 답변을 가렸어요 · 문단을 탭하면 보여요' : '가리기 해제');
      break;
    case 'kw':
      S.kw = !S.kw; save(); applyBody();
      document.querySelectorAll('.para.rev').forEach(x => x.classList.remove('rev'));
      el.classList.toggle('on', S.kw); el.setAttribute('aria-pressed', S.kw);
      toast(S.kw ? '키워드만 보여요 · 탭하면 원문' : '키워드 모드 해제');
      break;
    case 'gender': S.gender = el.dataset.v; S.voice = ''; S.pitch = null; save(); stopSpeak(); renderSettings(); speak("Hi, I'm ready for the OPIc test.", 'test'); break;
    case 'kwrev': el.closest('.para').classList.toggle('rev'); break;
    case 'filter': S.filter = el.dataset.v; save(); renderHome(); break;
    case 'onlyMine': S.onlyMine = !S.onlyMine; save(); renderHome(); break;
    case 'pick': {
      const on = toggleIn('mySurvey', el.dataset.v); save();
      el.classList.toggle('on', on); el.setAttribute('aria-pressed', on);
      $('#pickN').textContent = S.mySurvey.length + '개 선택';
      break;
    }
    case 'mockStart': buildMock(); mockGo(1); break;
    case 'mockNext': mockGo(1); break;
    case 'mockPrev': mockGo(-1); break;
    case 'mockSay': mockPlay(); break;
    case 'xOpen': { const v = el.dataset.v; X.open.has(v) ? X.open.delete(v) : X.open.add(v); stopSpeak(); $('#xl').innerHTML = xList(); break; }
    case 'xSay': sayClip(el.dataset.text, el.dataset.speak, byId(el.dataset.it), +el.dataset.k); break;
    case 'shToggle': shToggle(); break;
    case 'lsToggle': lsToggle(); break;
    case 'lsDl': lsDl(); break;
    case 'lsStep': lsStep(+el.dataset.v); break;
    case 'lsSrc': S.lsSrc = el.dataset.v; save(); lsRebuild(); break;
    case 'lsOpt': { const k = el.dataset.k, v = el.dataset.v; S[k] = v === 'true' ? true : v === 'false' ? false : +v;
      if (k === 'lsShuf') { S.lsSeed = Date.now() % 1e9; S.lsPos = {}; }
      save(); if (k === 'lsShuf') lsRebuild(); else renderListen(); break; }
    case 'lsTimer': LS.until = +el.dataset.v ? Date.now() + el.dataset.v * 60000 : 0; renderListen(); break;
    case 'shStep': shJump(SH.i + +el.dataset.v); break;
    case 'shGo': shJump(+el.dataset.i); break;
    case 'shNext': shStop(); go('#/shadow'); break;
    case 'shOpt': { const k = el.dataset.k, v = el.dataset.v; S[k] = k === 'shHide' ? v === 'true' : +v; save();
      el.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); shUpdate(); break; }
    case 'mockShowQ': M.showQ = true; renderMock(); break;
    case 'mockEx': { const it = byId(M.list[+el.dataset.i].id); view.querySelectorAll('.cmp audio').forEach(a => a.pause());
      speak(exParts(it).join(' '), el.dataset.speak, exParts(it)); break; }
    case 'mockKo': M.showKo = !M.showKo; renderMock(); break;
    case 'mockAns': M.showAns = !M.showAns; stopSpeak(); renderMock(); break;
    case 'rec': toggleRec(); break;
    case 'flip': C.flip = !C.flip; renderCards(); break;
    case 'cardYes': cardMark(true); break;
    case 'cardNo': cardMark(false); break;
    case 'cardF': C.f = el.dataset.v; C.i = 0; C.flip = false; renderCards(); break;
    case 'cardShuffle': C.order = shuffle(C.order); C.i = 0; C.flip = false; renderCards(); toast('카드를 섞었어요'); break;
    case 'install':
      if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.finally(() => { deferredPrompt = null; route(); }); }
      break;
    case 'dlRec': dlRec(el.dataset.v); break;
    case 'delRec':
      if (DL.run) { toast('받는 중에는 지울 수 없어요'); break; }
      if (confirm('저장한 남성 녹음을 모두 지울까요? 다시 들을 때는 인터넷으로 받아요.')) caches.delete('opic-audio')
        // 옛 문단 녹음 정리 표시(sw.js의 rev-sent-1)를 다시 남김: 없으면 다음 업데이트 때 새로 받은 문단 녹음까지 또 지움
        .then(() => caches.open('opic-audio')).then(c => c.put('rev-sent-1', new Response('1'))).then(() => { toast('저장한 녹음을 지웠어요'); recStat(); });
      break;
    case 'reset':
      if (confirm('외움·헷갈림 표시, 즐겨찾기, 모르는 표현 기록을 모두 지울까요? (내 서베이 선택은 유지돼요)')) {
        S.done = []; S.fav = []; S.hard = []; S.vhard = []; S.last = null; save(); renderSettings(); toast('초기화했어요');
      }
      break;
  }
});

/* ---------- PWA ---------- */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferredPrompt = e;
  const h = location.hash || '#/'; if (h === '#/' || h === '#/set') route();
});
window.addEventListener('appinstalled', () => { deferredPrompt = null; toast('📲 앱이 설치됐어요'); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  // 새 버전이 설치되면 한 번 새로고침해서 바로 적용 (처음 설치 때는 제외)
  const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadSW && !reloaded) { reloaded = true; location.reload(); } });
}

applyTheme(); applyBody(); route();
})();
