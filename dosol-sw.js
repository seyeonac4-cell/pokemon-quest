/* 도솔한방병원 진료부 근무표 — 전용 서비스 워커 (단독 PWA)
 * scope: ./dosol-schedule.html  (이 페이지 하나만 담당 — 가족 앱 sw.js 와 완전히 분리)
 * 캐시 이름도 'dosol-asan-*' 만 사용하고, activate 때 같은 접두사의 옛 캐시만 지운다.
 */
const CACHE = 'dosol-asan-v2';
const FILES = [
  './dosol-schedule.html',
  './dosol-schedule-data.json',
  './manifest-dosol.json',
  './assets/dosol/dosol-icon-180.png',
  './assets/dosol/dosol-icon-192.png',
  './assets/dosol/dosol-icon-512.png',
  './assets/dosol/dosol-icon-512-maskable.png'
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
        if (n !== CACHE && n.indexOf('dosol-asan-') === 0) return caches.delete(n);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* 온라인이면 항상 새 파일(네트워크 우선), 오프라인이면 캐시 → 없으면 저장해 둔 페이지 */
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
        return caches.match('./dosol-schedule.html');
      });
    })
  );
});
