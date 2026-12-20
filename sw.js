// 교무수첩 홈 화면 앱 도우미 (service worker)
// 화면 파일(같은 주소의 파일)만 다룹니다. 시트·사진 데이터(앱스 스크립트)는 손대지 않고 그대로 통과시킵니다.
// 방식: 먼저 인터넷에서 최신 화면을 받고(새 버전이 바로 보이게), 인터넷이 안 되면 저장해 둔 화면을 씁니다.
const CACHE = 'gyomu-shell-v2';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./')))
  );
});
