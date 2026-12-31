/* 시윤이의 키보드 대탈출 — 전용 서비스 워커 (독립 앱)
 * scope: ./keyboard-siyun.html  (이 페이지 하나만 담당 — 공용 sw.js 와 완전히 분리)
 * 캐시 이름도 'siyun-keyboard-*' 만 사용하고, activate 때 같은 접두사의 옛 캐시만 지운다.
 * 전략: 온라인이면 항상 네트워크 우선(최신본), 오프라인이면 캐시 → 없으면 저장해 둔 페이지.
 */
const CACHE = 'siyun-keyboard-v1';
const FILES = [
  './keyboard-siyun.html',
  './keyboard-siyun.webmanifest',
  './icon-siyun-180.png',
  './icon-siyun-192.png',
  './icon-siyun-512.png'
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
        if (n !== CACHE && n.indexOf('siyun-keyboard-') === 0) return caches.delete(n);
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
        return caches.match('./keyboard-siyun.html');
      });
    })
  );
});
