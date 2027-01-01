/* 블록 영어 친구 — 전용 서비스 워커 (독립 PWA)
 * scope: ./block-english.html (이 페이지만 담당 — 공용 sw.js 와 완전히 분리)
 * 캐시 접두사 'block-english-' 만 사용하고, activate 때 같은 접두사의 옛 캐시만 지운다.
 * 전략: 같은 출처 = 네트워크 우선(최신본) → 오프라인 캐시 폴백
 *       다른 출처(Three.js CDN · Google Fonts) = 캐시 우선 → 없으면 받아서 담아 둠
 */
const CACHE = 'block-english-v15';
const CDN_CACHE = 'block-english-cdn-v1';
const FILES = [
  './block-english.html',
  './block-english.webmanifest',
  './assets/block-english/icon-180.png',
  './assets/block-english/icon-192.png',
  './assets/block-english/icon-512.png',
  './assets/block-english/icon-maskable-512.png'
];
const CDN_SEEDS = [
  'https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.module.min.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(FILES.map(function (u) {
        return cache.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () {
      return caches.open(CDN_CACHE).then(function (cache) {
        return Promise.all(CDN_SEEDS.map(function (u) {
          return cache.add(new Request(u, { mode: 'cors' })).catch(function () {});
        }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (n) {
        if (n !== CACHE && n !== CDN_CACHE && n.indexOf('block-english-') === 0) return caches.delete(n);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  if (url.origin !== self.location.origin) {
    // CDN · 폰트: 캐시 우선(오프라인에서도 3D 라이브러리가 뜨게)
    event.respondWith(
      caches.open(CDN_CACHE).then(function (cache) {
        return cache.match(req).then(function (hit) {
          if (hit) return hit;
          return fetch(req).then(function (res) {
            if (res && (res.ok || res.type === 'opaque')) {
              cache.put(req, res.clone()).catch(function () {});
            }
            return res;
          }).catch(function () {
            return caches.match(req).then(function (h2) { return h2 || Response.error(); });
          });
        });
      })
    );
    return;
  }

  // 같은 출처: 네트워크 우선 → 오프라인 캐시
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
        return caches.match('./block-english.html');
      });
    })
  );
});
