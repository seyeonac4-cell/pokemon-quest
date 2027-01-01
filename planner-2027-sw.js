/* 2027 우리 가족 플래너 — 전용 서비스 워커 (단독 PWA)
 * scope: ./planner-2027.html (이 페이지만 담당 — 공용 sw.js 와 완전히 분리)
 * 캐시 이름 'planner-2027-v3' 만 사용하고, activate 때 같은 접두사의 옛 캐시만 지운다.
 * 전략: 같은 출처 GET = 네트워크 우선(최신본) → 오프라인 캐시 폴백, 페이지 요청은 planner-2027.html 로 폴백
 *       다른 출처(Google Fonts) = 그대로 통과 (SW가 가로채지 않음)
 * 알림: notificationclick → 앱 창 포커스(없으면 새로 열기)
 */
const CACHE = 'planner-2027-v3';
const CACHE_PREFIX = 'planner-2027-';
const PAGE = './planner-2027.html';
const FILES = [
  './planner-2027.html',
  './planner-2027.webmanifest',
  './icon-planner-180.png',
  './icon-planner-192.png',
  './icon-planner-512.png'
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
  if (url.origin !== self.location.origin) return;   /* Google Fonts 등 다른 출처는 그대로 통과 */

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
        return Response.error();
      });
    })
  );
});

/* 알림 탭 → 앱 창으로 */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        if (c.url.indexOf('planner-2027.html') >= 0 && 'focus' in c) {
          return c.focus().catch(function () { return self.clients.openWindow(PAGE); });
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(PAGE);
    })
  );
});
