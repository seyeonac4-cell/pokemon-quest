/* 📈 급등주 캐치 — 전용 서비스 워커 (단독 홈화면 PWA)
 * scope: ./surge-catch.html (이 페이지만 담당 — 공용 sw.js·다른 앱과 완전히 분리)
 * 캐시 이름 'surge-catch-v1' 만 사용하고, activate 때 같은 접두사의 옛 캐시만 지운다.
 * 전략:
 *   - 같은 출처 GET = 네트워크 우선(항상 최신 HTML) → 실패(오프라인) 시 캐시 폴백, 페이지 요청은 surge-catch.html 로 폴백
 *   - 다른 출처(PC 단독 서버 http(s)://... 의 /api/* 등) = 가로채지 않고 그대로 통과
 *     (시세를 오래된 캐시로 보여주지 않기 위해서)
 * 알림: notificationclick → 앱 창 포커스(없으면 새로 열기)
 */
const CACHE = 'surge-catch-v1';
const CACHE_PREFIX = 'surge-catch-';
const PAGE = './surge-catch.html';
const FILES = [
  './surge-catch.html',
  './surge-catch.webmanifest',
  './icon-surge-180.png',
  './icon-surge-192.png',
  './icon-surge-512.png'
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
  /* 다른 출처(PC 서버 API 등)는 그대로 네트워크로 통과 — 캐시 금지 */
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
        if (c.url.indexOf('surge-catch.html') >= 0 && 'focus' in c) {
          return c.focus().catch(function () { return self.clients.openWindow(PAGE); });
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(PAGE);
    })
  );
});
