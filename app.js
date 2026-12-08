(() => {
'use strict';
const KEY = 'opic-al-66-v1';
const S = Object.assign({ fav: [], done: [], lang: 'both', hide: false, rate: 0.95, theme: 'auto', voice: '' },
  JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
// 돌발 주제를 주제별로 나누면서 바뀐 ID로 기존 즐겨찾기·외움 기록을 옮김
const MOVED = { 'unexpected-0': 'recycle-0', 'unexpected-1': 'weather-0', 'unexpected-2': 'tech-1', 'unexpected-3': 'transport-0',
  'roleplay-3': 'rp-eva-0', 'advanced-0': 'adv14-0', 'advanced-1': 'adv15-0' };
['fav', 'done'].forEach(k => { S[k] = [...new Set(S[k].map(id => MOVED[id] || id))]; });
save();

const TOPICS = window.TOPICS, TIPS = window.TIPS;
const ALL = [];
TOPICS.forEach(t => t.items.forEach((it, i) => { it.id = t.id + '-' + i; it.topic = t; it.n = i; ALL.push(it); }));
const byId = id => ALL.find(x => x.id === id);
const GROUPS = ['기본', '서베이', '롤플레이', '돌발', '어드밴스'];
// 서베이 카드 표시 순서: 배경 → 여가 → 취미 → 운동 → 여행
const ORDER = ['home', 'work', 'movie', 'concert', 'tv', 'park', 'beach', 'cafe', 'music', 'cook', 'pet',
  'jog', 'bike', 'gym', 'domestic', 'overseas', 'staycation',
  // 돌발: 환경·기술 → 생활 → 사람 → 장소·소비
  'recycle', 'weather', 'tech', 'internet', 'transport', 'bank', 'hotel', 'holiday', 'furniture', 'chores',
  'neighbor', 'friends', 'appoint', 'geo', 'shopping', 'fashion', 'salon', 'health', 'restaurant', 'library'];

const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const I = {
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  starF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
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
}

/* ---------- toast ---------- */
let tt;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 1600);
}

/* ---------- vocab highlight ---------- */
function terms(v) {
  return v.map(([p]) => {
    let s = p.split(/\s*[~/]|\s+\(|\s+A\b|\s+B\b/)[0].replace(/\b(one's|oneself)\b/g, '').trim();
    if (/^be\s/i.test(s) && s.split(' ').length > 2) s = s.replace(/^be\s/i, '');
    return s;
  }).filter(s => s.length > 3 && !/^be\s\w+$/i.test(s));
}
function highlight(text, words) {
  const ranges = [];
  words.forEach(w => {
    const re = new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]") + '\\b', 'i');
    const m = re.exec(text);
    if (m && !ranges.some(r => m.index < r[1] && m.index + m[0].length > r[0])) ranges.push([m.index, m.index + m[0].length]);
  });
  ranges.sort((a, b) => a[0] - b[0]);
  let out = '', last = 0;
  ranges.forEach(([a, b]) => { out += esc(text.slice(last, a)) + '<mark>' + esc(text.slice(a, b)) + '</mark>'; last = b; });
  return out + esc(text.slice(last));
}

/* ---------- speech ---------- */
let voices = [];
function loadVoices() { voices = (speechSynthesis.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang)); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice() {
  if (S.voice) { const v = voices.find(v => v.name === S.voice); if (v) return v; }
  return voices.find(v => /en[-_]US/i.test(v.lang) && /Google|Samantha|Aria|Jenny|Natural/i.test(v.name))
    || voices.find(v => /en[-_]US/i.test(v.lang)) || voices[0];
}
let speakKey = null, speakToken = 0;
function stopSpeak() { speakToken++; speakKey = null; if ('speechSynthesis' in window) speechSynthesis.cancel(); markPlaying(); }
function speak(text, key) {
  if (!('speechSynthesis' in window)) { toast('이 브라우저는 음성 읽기를 지원하지 않아요'); return; }
  if (speakKey === key) { stopSpeak(); return; }
  stopSpeak();
  const token = speakToken, chunks = text.match(/[^.!?]+[.!?'"]*\s*/g) || [text];
  speakKey = key; markPlaying();
  let i = 0;
  const next = () => {
    if (token !== speakToken) return;
    if (i >= chunks.length) { speakKey = null; markPlaying(); return; }
    const u = new SpeechSynthesisUtterance(chunks[i++].trim());
    u.lang = 'en-US'; u.rate = S.rate; const v = pickVoice(); if (v) u.voice = v;
    u.onend = next; u.onerror = () => { if (token === speakToken) { speakKey = null; markPlaying(); } };
    speechSynthesis.speak(u);
  };
  next();
}
function markPlaying() {
  document.querySelectorAll('[data-speak]').forEach(b => {
    const on = b.dataset.speak === speakKey;
    b.classList.toggle('playing', on);
    if (b.classList.contains('act')) b.innerHTML = (on ? I.stop + '정지' : I.play + '전체 듣기');
  });
}

/* ---------- renderers ---------- */
const badgeCls = t => 'b-' + (t.startsWith('RP') ? 'RP' : t);
function qaCard(it, opts = {}) {
  const fav = S.fav.includes(it.id), done = S.done.includes(it.id);
  const words = terms(it.v);
  const full = it.p.map(p => p[1]).join(' ');
  return `<article class="qa${opts.open ? ' open' : ''}" id="q-${it.id}" data-id="${it.id}">
    <button class="qa-head" data-act="toggle" aria-expanded="${!!opts.open}">
      <div class="qa-row"><span class="badge ${badgeCls(it.t)}">${esc(it.t)}</span>
        <span class="qnum">${opts.showTopic ? esc(it.topic.icon + ' ' + it.topic.title) : 'Q' + (it.n + 1)}</span>
        <span class="flags">${fav ? '<span class="s">★</span>' : ''}${done ? '<span class="d">✓</span>' : ''}${I.chev}</span></div>
      <div class="qtext">${esc(it.q)}</div>
      <div class="qko">${esc(it.qk)}</div>
    </button>
    <div class="qa-body">
      <div class="tip"><b>💡 포인트</b> ${esc(it.tip)}</div>
      <div class="actions">
        <button class="act" data-act="speakAll" data-speak="${it.id}">${I.play}전체 듣기</button>
        <button class="act${fav ? ' on-star' : ''}" data-act="fav">${fav ? I.starF : I.star}${fav ? '저장됨' : '즐겨찾기'}</button>
        <button class="act${done ? ' on-done' : ''}" data-act="done">${I.check}${done ? '외웠어요' : '외움 체크'}</button>
      </div>
      <div class="ans" data-full="${esc(full)}">
        ${it.p.map((p, k) => `<div class="para">
          <span class="lbl">${esc(p[0])}</span>
          <button class="say" data-act="speakPara" data-speak="${it.id}-${k}" aria-label="이 문단 듣기">${I.play}</button>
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
function navBar(it) {
  const t = it.topic, prev = t.items[it.n - 1], next = t.items[it.n + 1];
  return `<div class="nextbar">
    ${prev ? `<button class="btn ghost" data-act="goto" data-to="${prev.id}">← 이전 질문</button>` : ''}
    ${next ? `<button class="btn" data-act="goto" data-to="${next.id}">다음 질문 →</button>` : ''}
  </div>`;
}
function toolbar() {
  return `<div class="toolbar">
    <div class="seg" role="tablist" aria-label="표시 언어">
      ${[['en', 'EN'], ['both', 'EN+한글'], ['ko', '한글']].map(([k, l]) => `<button data-act="lang" data-v="${k}" class="${S.lang === k ? 'on' : ''}" role="tab" aria-selected="${S.lang === k}">${l}</button>`).join('')}
    </div>
    <button class="toggle${S.hide ? ' on' : ''}" data-act="hide" aria-pressed="${S.hide}">${I.eye}가리기</button>
  </div>`;
}
const doneCount = t => t.items.filter(i => S.done.includes(i.id)).length;

function renderHome() {
  setHeader('OPIc AL 6-6', false);
  const total = ALL.length, dn = S.done.length, pct = Math.round(dn / total * 100);
  let h = `<div class="fade">
    <section class="hero"><small>난이도 6-6 · 서베이별 영/한 예시답변</small>
      <h2>오늘도 한 문제씩,<br>AL까지 가봐요 💪</h2>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div class="meta"><span>외운 답변 ${dn} / ${total}</span><span>${pct}%</span></div></section>
    ${deferredPrompt ? `<div class="install"><p>📲 홈 화면에 앱으로 설치하면 오프라인에서도 볼 수 있어요.</p><button class="btn" data-act="install">설치</button></div>` : ''}
    <div class="search">${I.search}<input id="q" type="search" placeholder="질문·답변·표현 검색 (예: commute, 반전)" autocomplete="off" enterkeyhint="search"></div>
    <div id="results"></div><div id="cats">`;
  GROUPS.forEach(g => {
    const ts = TOPICS.filter(t => t.group === g)
      .sort((a, b) => (ORDER.indexOf(a.id) + 1 || 99) - (ORDER.indexOf(b.id) + 1 || 99));
    h += `<div class="sec-title">${g}</div><div class="grid">`;
    ts.forEach(t => {
      const d = doneCount(t), n = t.items.length, wide = ts.length < 3;
      h += `<a class="tcard${wide ? ' wide' : ''}" href="#/t/${t.id}">
        <span class="ic">${t.icon}</span>
        ${wide ? '<span class="tx">' : ''}<b>${esc(t.title)}</b>
        <span class="cnt">${n}문항 · ${d}개 외움</span>
        <span class="mini"><i style="width:${d / n * 100}%"></i></span>${wide ? '</span>' : ''}</a>`;
    });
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
  const hits = ALL.map(it => {
    const v = it.v.find(([e, k]) => e.toLowerCase().includes(s) || k.includes(s));
    const p = it.p.find(p => p[1].toLowerCase().includes(s) || p[2].includes(s));
    const qm = it.q.toLowerCase().includes(s) || it.qk.includes(s);
    if (!v && !p && !qm) return null;
    let snip = '';
    if (v) snip = '📌 ' + v[0] + ' — ' + v[1];
    else if (p) { const src = p[1].toLowerCase().includes(s) ? p[1] : p[2]; const i = src.toLowerCase().indexOf(s); snip = (i > 30 ? '…' : '') + src.slice(Math.max(0, i - 30), i + 60) + '…'; }
    return `<a class="result" href="#/t/${it.topic.id}/${it.n}"><div class="rt">${it.topic.icon} ${esc(it.topic.title)} · ${esc(it.t)}</div>
      <div class="rq">${esc(it.q)}</div>${snip ? `<div class="rs">${esc(snip)}</div>` : ''}</a>`;
  }).filter(Boolean);
  box.innerHTML = hits.length ? `<div class="sec-title">검색 결과 ${hits.length}개</div>` + hits.join('')
    : `<div class="empty"><div class="e">🔍</div>검색 결과가 없어요</div>`;
}

function renderTopic(id, n) {
  const t = TOPICS.find(x => x.id === id); if (!t) return go('#/');
  setHeader(t.icon + ' ' + t.title, true);
  const openN = n == null ? 0 : +n;
  view.innerHTML = `<div class="fade"><div class="tdesc">${esc(t.desc)}</div>${toolbar()}
    ${t.items.map((it, i) => qaCard(it, { open: i === openN, nav: true })).join('')}</div>`;
  if (n != null) requestAnimationFrame(() => document.getElementById('q-' + t.items[openN].id)?.scrollIntoView({ block: 'start' }));
}
function renderFav() {
  setHeader('⭐ 즐겨찾기', false);
  const items = S.fav.map(byId).filter(Boolean);
  view.innerHTML = `<div class="fade">${items.length ? toolbar() + items.map((it, i) => qaCard(it, { open: i === 0, showTopic: true })).join('')
    : `<div class="empty"><div class="e">⭐</div><p>아직 저장한 답변이 없어요.<br>답변을 펼쳐서 <b>즐겨찾기</b>를 눌러보세요.</p><a class="btn" href="#/" style="display:inline-grid;place-items:center">주제 보러 가기</a></div>`}</div>`;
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
function renderSettings() {
  setHeader('⚙️ 설정', false);
  const vopts = ['<option value="">자동 (미국 영어)</option>'].concat(voices.map(v => `<option ${S.voice === v.name ? 'selected' : ''} value="${esc(v.name)}">${esc(v.name)} (${esc(v.lang)})</option>`)).join('');
  view.innerHTML = `<div class="fade"><div class="card">
    <div class="row"><label>테마</label><select id="sTheme">
      ${[['auto', '시스템 설정'], ['light', '라이트'], ['dark', '다크']].map(([k, l]) => `<option value="${k}" ${S.theme === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="row"><label>읽기 속도<small id="rateV">${S.rate.toFixed(2)}배</small></label><input id="sRate" type="range" min="0.6" max="1.3" step="0.05" value="${S.rate}"></div>
    <div class="row"><label>음성<small>휴대폰마다 지원 음성이 달라요</small></label><select id="sVoice">${vopts}</select></div>
    <div class="row"><label>음성 테스트</label><button class="btn ghost" data-act="speakWord" data-speak="test" data-text="Hi, I'm ready for the OPIc test. Let's get that AL!">▶ 재생</button></div>
  </div>
  <div class="card">
    <div class="row"><label>학습 기록<small>외움 ${S.done.length}개 · 즐겨찾기 ${S.fav.length}개</small></label><button class="btn ghost" data-act="reset">초기화</button></div>
    ${deferredPrompt ? '<div class="row"><label>홈 화면에 설치</label><button class="btn" data-act="install">설치</button></div>' : ''}
  </div>
  <div class="card small">
    <b style="color:var(--text)">📲 폰에 앱으로 설치하기</b><br>
    Android 크롬: 주소창 오른쪽 ⋮ 메뉴 → <b>앱 설치</b> (또는 홈 화면에 추가)<br>
    iPhone 사파리: 공유 버튼 → <b>홈 화면에 추가</b><br>
    설치 후에는 인터넷 없이도 열려요.</div></div>`;
  $('#sTheme').onchange = e => { S.theme = e.target.value; save(); applyTheme(); };
  $('#sRate').oninput = e => { S.rate = +e.target.value; $('#rateV').textContent = S.rate.toFixed(2) + '배'; save(); };
  $('#sVoice').onchange = e => { S.voice = e.target.value; save(); };
}

function setHeader(title, back) {
  $('#title').textContent = title;
  $('#back').hidden = !back;
}

/* ---------- router ---------- */
function go(h) { location.hash = h; }
function route() {
  stopSpeak();
  const parts = (location.hash || '#/').slice(2).split('/');
  const nav = parts[0] === 't' ? 'home' : (parts[0] || 'home');
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
  if (parts[0] === 't') renderTopic(parts[1], parts[2]);
  else if (parts[0] === 'fav') renderFav();
  else if (parts[0] === 'tips') renderTips();
  else if (parts[0] === 'set') renderSettings();
  else renderHome();
  if (!(parts[0] === 't' && parts[2] != null)) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
let inAppNav = 0;
window.addEventListener('hashchange', () => inAppNav++);
$('#back').onclick = () => { if (inAppNav > 0) history.back(); else go('#/'); };
window.addEventListener('scroll', () => $('#top').classList.toggle('scrolled', scrollY > 4), { passive: true });

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const card = el.closest('.qa'), id = card?.dataset.id;
  switch (el.dataset.act) {
    case 'toggle': {
      const open = !card.classList.contains('open');
      card.classList.toggle('open', open); el.setAttribute('aria-expanded', open);
      if (open) { const r = card.getBoundingClientRect(); if (r.top < 100) card.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
      break;
    }
    case 'goto': {
      const it = byId(el.dataset.to); stopSpeak();
      card.classList.remove('open');
      const nc = document.getElementById('q-' + it.id); nc.classList.add('open');
      nc.scrollIntoView({ block: 'start', behavior: 'smooth' });
      break;
    }
    case 'fav': {
      const has = S.fav.includes(id);
      S.fav = has ? S.fav.filter(x => x !== id) : [...S.fav, id]; save();
      el.classList.toggle('on-star', !has); el.innerHTML = (!has ? I.starF + '저장됨' : I.star + '즐겨찾기');
      refreshFlags(card); toast(has ? '즐겨찾기에서 뺐어요' : '⭐ 즐겨찾기에 저장했어요');
      break;
    }
    case 'done': {
      const has = S.done.includes(id);
      S.done = has ? S.done.filter(x => x !== id) : [...S.done, id]; save();
      el.classList.toggle('on-done', !has); el.innerHTML = I.check + (!has ? '외웠어요' : '외움 체크');
      refreshFlags(card); toast(has ? '외움 표시를 해제했어요' : `✅ 외움! (${S.done.length}/${ALL.length})`);
      break;
    }
    case 'speakAll': speak(card.querySelector('.ans').dataset.full, el.dataset.speak); break;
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
    case 'install':
      if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.finally(() => { deferredPrompt = null; route(); }); }
      break;
    case 'reset':
      if (confirm('외움 체크와 즐겨찾기를 모두 지울까요?')) { S.done = []; S.fav = []; save(); renderSettings(); toast('초기화했어요'); }
      break;
  }
});
function refreshFlags(card) {
  const id = card.dataset.id, f = card.querySelector('.flags');
  f.innerHTML = (S.fav.includes(id) ? '<span class="s">★</span>' : '') + (S.done.includes(id) ? '<span class="d">✓</span>' : '') + I.chev;
}

/* ---------- PWA ---------- */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferredPrompt = e;
  const h = location.hash || '#/'; if (h === '#/' || h === '#/set') route();
});
window.addEventListener('appinstalled', () => { deferredPrompt = null; toast('📲 앱이 설치됐어요'); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

applyTheme(); applyBody(); route();
})();
