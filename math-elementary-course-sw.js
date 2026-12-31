/* 초등 수학 — 전용 서비스 워커 (독립 PWA)
 * scope: ./math-elementary-course.html (이 페이지만 담당 — 공용 sw.js 와 완전히 분리)
 * 캐시 접두사 'math-elem-course-' 만 사용하고, activate 때 같은 접두사의 옛 캐시만 지운다.
 * 전략: 같은 출처 = 네트워크 우선(최신본) → 오프라인 캐시 폴백
 *       다른 출처(youtube 썸네일 · Pretendard CDN) = 그대로 통과 (SW가 가로채지 않음)
 */
const CACHE = 'math-elem-course-v1';
const FILES = [
  './math-elementary-course.html',
  './math-elementary-course-data.js',
  './manifest-math-elementary-course.json',
  './assets/math-elementary-course/icon-180.png',
  './assets/math-elementary-course/icon-192.png',
  './assets/math-elementary-course/icon-512.png',
  './assets/math-elementary-course/icon-512-maskable.png'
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
        if (n !== CACHE && n.indexOf('math-elem-course-') === 0) return caches.delete(n);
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
        return caches.match('./math-elementary-course.html');
      });
    })
  );
});
