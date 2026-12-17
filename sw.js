// 앱 파일을 캐시해서 오프라인에서도 열리게 합니다. 내용을 고치면 VERSION을 올려주세요.
const VERSION = 'opic-al-v50';
const AUDIO_CACHE = 'opic-audio'; // 녹음 파일은 버전과 상관없이 계속 보관 (파일 이름이 문장 해시라 내용이 바뀌면 이름도 바뀜)
const ASSETS = ['./', 'index.html', 'app.js', 'data.js', 'audio.js', 'audio-ko.js', 'sent.js', 'variants.js', 'expr.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

// 설치 때 브라우저 HTTP 캐시의 옛 파일을 넣지 않도록 cache: 'reload'로 받음
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
// 쉐도잉용으로 답변 문단을 다시 녹음함 → 미리 받아 둔 옛 문단 녹음은 한 번 지워서 문장 경계 시간과 맞춤
const AUDIO_REV = 'rev-sent-1';
async function dropOldParas() {
  const audio = await caches.open(AUDIO_CACHE);
  if (await audio.match(AUDIO_REV)) return;
  const sent = await (await caches.open(VERSION)).match('sent.js');
  if (!sent) return;
  const hashes = (await sent.text()).match(/"[0-9a-f]{8}"/g) || [];
  await Promise.all(hashes.map(h => audio.delete(new URL('audio/' + h.slice(1, -1) + '.mp3', self.registration.scope).href)));
  await audio.put(AUDIO_REV, new Response('1'));
}
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== AUDIO_CACHE).map(k => caches.delete(k))))
    .then(() => dropOldParas().catch(() => {}))
    .then(() => self.clients.claim()));
});
// stale-while-revalidate: 캐시로 즉시 열고, 온라인이면 뒤에서 최신본으로 갱신
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // 녹음: 처음 들을 때 받아서 저장, 다음부터는 저장본 (오디오의 Range 요청 대신 파일 전체를 받아 저장)
  if (/\/audio(-ko)?\//.test(new URL(e.request.url).pathname)) { // 영어 녹음 audio/, 한국어 뜻 audio-ko/
    e.respondWith(caches.open(AUDIO_CACHE).then(async cache => {
      const url = e.request.url.split('?')[0], hit = await cache.match(url);
      if (hit) return hit;
      const res = await fetch(url);
      if (res.ok) cache.put(url, res.clone());
      return res;
    }));
    return;
  }
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => cached);
    return cached || net;
  }));
});
