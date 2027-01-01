/* 🍫 두바이 키캡 — 전용 서비스 워커 (단독 홈화면 PWA)
 * scope: ./dubai-keycap.html (이 페이지만 담당 — 공용 sw.js·다른 앱과 완전히 분리)
 * 캐시 이름 'dubai-keycap-v2' 만 사용하고, activate 때 같은 접두사의 옛 캐시만 지운다.
 * 전략:
 *   - 같은 출처 GET = 네트워크 우선(항상 최신 HTML) → 실패(오프라인) 시 캐시 폴백, 페이지 요청은 dubai-keycap.html 로 폴백
 *   - 다른 출처 = 가로채지 않고 그대로 통과
 * 실녹음 오디오(duck-audio·slime-audio, 전부 CC0)도 install 때 미리 캐시해 오프라인에서도 소리가 난다.
 * (페이지 JS 는 fetch 실패 시 caches.match 로 같은 오디오를 직접 읽는다 — scope 밖 요청이라 SW fetch 핸들러는 지나가지만 Cache Storage 는 출처 공용)
 */
const CACHE = 'dubai-keycap-v2';
const CACHE_PREFIX = 'dubai-keycap-';
const PAGE = './dubai-keycap.html';
const FILES = [
  './dubai-keycap.html',
  './dubai-keycap.webmanifest',
  './icon-dubai-keycap-180.png',
  './icon-dubai-keycap-192.png',
  './icon-dubai-keycap-512.png',
  './duck-audio/key-clack1.mp3',
  './duck-audio/key-clack2.mp3',
  './duck-audio/key-clack3.mp3',
  './duck-audio/key-thock1.mp3',
  './duck-audio/key-thock2.mp3',
  './duck-audio/key-thock3.mp3',
  './duck-audio/key-cream1.mp3',
  './duck-audio/key-cream2.mp3',
  './duck-audio/key-cream3.mp3',
  './duck-audio/wax-crunch.mp3',
  './duck-audio/ding-sparkle.mp3',
  './duck-audio/chime.mp3',
  './duck-audio/pop.mp3',
  './slime-audio/crunch-candy.mp3',
  './slime-audio/crunch-crack.mp3',
  './slime-audio/crunch-crisp.mp3',
  './slime-audio/crunch-chew.mp3'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(FILES.map(function (u) {
        return cache.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (n) {
        if (n !== CACHE && n.indexOf(CACHE_PREFIX) === 0) return caches.delete(n);
        return Promise.resolve();
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy).catch(function () {}); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match(PAGE);
        return new Response('', { status: 504, statusText: 'offline' });
      });
    })
  );
});
