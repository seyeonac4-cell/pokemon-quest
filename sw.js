/* 채씨네 가족 앱 서비스 워커 (2026-12-06 개정)
 *
 * 원칙: '오프라인에서도 놀 수 있는 게임'만 캐시한다.
 *  - install: 게임·코디 정적 파일(수박·핀볼·붕어빵·햄버거·초등·중학 수학·성냥개비·패션 코디·무음 셀카·2인용 오락실·지렁이·팩맨·부루마블·터치 피아노·같은 그림 찾기·게임 오락실·직독직해·한→영 말하기 + study-key.js + pwa-install.js + pen-pad.js)과
 *    근무표(shift-seyeon.html·shift.html·shift-sujin.html)를 CACHE_NAME에 프리캐시하고 skipWaiting
 *  - activate: 이전 버전 게임 캐시(pickle-offline-games-*)만 지우고 clients.claim
 *  - fetch: 아래 GAME_PATHS에 들어 있는 경로일 때만 respondWith.
 *           네트워크 우선(Network-First) → 성공하면 캐시 갱신, 실패하면 캐시 폴백.
 *
 * 중요: homet-data.json·idol-data.json·shift-data.json·Firebase API·그 밖의 HTML은
 *       이 워커가 절대 가로채지 않는다(respondWith 미호출 → 지금까지처럼 그대로 네트워크).
 *       그래서 자주 바뀌는 데이터가 옛 캐시에 묶여 화면이 안 바뀌는 일은 없다.
 *       (근무표 HTML 2개는 온라인이면 항상 네트워크에서 새 파일을 받고, 오프라인일 때만 캐시를 쓴다.)
 *
 * 참고: 2026년 기준 Android Chrome은 '앱 설치(WebAPK)'에 서비스 워커를 필수로 보지 않는다.
 * 설치가 '크롬 로고 붙은 바로가기'로 되는지는 매니페스트(id·start_url·scope·icons·display)와
 * Chrome 메뉴에서 '앱 설치'를 골랐는지가 결정한다. 자세한 안내는 apps.html 하단 참고.
 */
const CACHE_NAME = 'pickle-offline-games-v32';

/* 오프라인 플레이에 필요한 파일만 (게임 HTML·물리엔진·매니페스트·아이콘) */
const GAME_FILES = [
  './suika.html',
  './assets/suika/matter.min.js',
  './pwa-install.js',
  './weakness-tracker.js',
  './manifest-suika.json',
  './assets/suika/suika-icon-180.png',
  './assets/suika/suika-icon-192.png',
  './assets/suika/suika-icon-512.png',
  './assets/suika/suika-icon-512-maskable.png',
  './pinball.html',
  './manifest-pinball.json',
  './assets/pinball/pinball-icon-180.png',
  './assets/pinball/pinball-icon-192.png',
  './assets/pinball/pinball-icon-512.png',
  './assets/pinball/pinball-icon-512-maskable.png',
  './bungeoppang.html',
  './manifest-bungeoppang.json',
  './assets/bungeoppang/bungeoppang-icon-180.png',
  './assets/bungeoppang/bungeoppang-icon-192.png',
  './assets/bungeoppang/bungeoppang-icon-512.png',
  './assets/bungeoppang/bungeoppang-icon-512-maskable.png',
  './burger.html',
  './manifest-burger.json',
  './assets/burger/burger-icon-180.png',
  './assets/burger/burger-icon-192.png',
  './assets/burger/burger-icon-512.png',
  './assets/burger/burger-icon-512-maskable.png',
  './math-elementary.html',
  './manifest-math-elementary.json',
  './assets/math-elementary/math-elementary-icon-180.png',
  './assets/math-elementary/math-elementary-icon-192.png',
  './assets/math-elementary/math-elementary-icon-512.png',
  './assets/math-elementary/math-elementary-icon-512-maskable.png',
  './ixl-english.html',
  './ixl-bank.js',
  './manifest-ixl.json',
  './assets/ixl/ixl-icon-180.png',
  './assets/ixl/ixl-icon-192.png',
  './assets/ixl/ixl-icon-512.png',
  './assets/ixl/ixl-icon-512-maskable.png',
  './math-middle.html',
  './manifest-math-middle.json',
  './assets/math-middle/math-middle-icon-180.png',
  './assets/math-middle/math-middle-icon-192.png',
  './assets/math-middle/math-middle-icon-512.png',
  './assets/math-middle/math-middle-icon-512-maskable.png',
  './matchstick.html',
  './matchstick-data.js',
  './manifest-matchstick.json',
  './assets/matchstick/matchstick-icon-180.png',
  './assets/matchstick/matchstick-icon-192.png',
  './assets/matchstick/matchstick-icon-512.png',
  './assets/matchstick/matchstick-icon-512-maskable.png',
  './duo-arcade.html',
  './manifest-duo-arcade.json',
  './assets/duo-arcade/duo-arcade-icon-180.png',
  './assets/duo-arcade/duo-arcade-icon-192.png',
  './assets/duo-arcade/duo-arcade-icon-512.png',
  './assets/duo-arcade/duo-arcade-icon-512-maskable.png',
  './fashion-codi.html',
  './manifest-fashion-codi.json',
  './assets/fashion-codi/fashion-codi-icon-180.png',
  './assets/fashion-codi/fashion-codi-icon-192.png',
  './assets/fashion-codi/fashion-codi-icon-512.png',
  './assets/fashion-codi/fashion-codi-icon-512-maskable.png',
  './selfie-studio.html',
  './manifest-selfie-studio.json',
  './assets/selfie-studio/selfie-studio-icon-180.png',
  './assets/selfie-studio/selfie-studio-icon-192.png',
  './assets/selfie-studio/selfie-studio-icon-512.png',
  './assets/selfie-studio/selfie-studio-icon-512-maskable.png',
  './assets/selfie-studio/sample-face.jpg',
  './snake.html',
  './manifest-snake.json',
  './assets/snake/snake-icon-180.png',
  './assets/snake/snake-icon-192.png',
  './assets/snake/snake-icon-512.png',
  './assets/snake/snake-icon-512-maskable.png',
  './pacman.html',
  './manifest-pacman.json',
  './assets/pacman/pacman-icon-180.png',
  './assets/pacman/pacman-icon-192.png',
  './assets/pacman/pacman-icon-512.png',
  './assets/pacman/pacman-icon-512-maskable.png',
  './marble.html',
  './manifest-marble.json',
  './assets/marble/marble-icon-180.png',
  './assets/marble/marble-icon-192.png',
  './assets/marble/marble-icon-512.png',
  './assets/marble/marble-icon-512-maskable.png',
  './piano.html',
  './manifest-piano.json',
  './assets/piano/piano-icon-180.png',
  './assets/piano/piano-icon-192.png',
  './assets/piano/piano-icon-512.png',
  './assets/piano/piano-icon-512-maskable.png',
  './memory-match.html',
  './manifest-memory-match.json',
  './assets/memory-match/memory-match-icon-180.png',
  './assets/memory-match/memory-match-icon-192.png',
  './assets/memory-match/memory-match-icon-512.png',
  './assets/memory-match/memory-match-icon-512-maskable.png',
  './games.html',
  './manifest-games.json',
  './assets/games/games-icon-180.png',
  './assets/games/games-icon-192.png',
  './assets/games/games-icon-512.png',
  './assets/games/games-icon-512-maskable.png',
  './chunk-reading.html',
  './chunk-data.js',
  './pen-pad.js',
  './manifest-chunk-reading.json',
  './assets/chunk-reading/chunk-icon-180.png',
  './assets/chunk-reading/chunk-icon-192.png',
  './assets/chunk-reading/chunk-icon-512.png',
  './assets/chunk-reading/chunk-icon-512-maskable.png',
  './daily-korean.html',
  './daily-korean-data.js',
  './daily-korean-art.js',
  './manifest-daily-korean.json',
  './assets/daily-korean/favicon.ico',
  './assets/daily-korean/hanji-han.png',
  './assets/daily-korean/dk-icon-180.png',
  './assets/daily-korean/dk-icon-192.png',
  './assets/daily-korean/dk-icon-512.png',
  './assets/daily-korean/dk-icon-512-maskable.png',
  /* 매일국어 낱말 삽화 72장 (256×256 webp, 약 1MB) */
  './assets/daily-korean/art/h01-1.webp',
  './assets/daily-korean/art/h01-2.webp',
  './assets/daily-korean/art/h01-3.webp',
  './assets/daily-korean/art/h02-1.webp',
  './assets/daily-korean/art/h02-2.webp',
  './assets/daily-korean/art/h02-3.webp',
  './assets/daily-korean/art/h03-1.webp',
  './assets/daily-korean/art/h03-2.webp',
  './assets/daily-korean/art/h03-3.webp',
  './assets/daily-korean/art/h04-1.webp',
  './assets/daily-korean/art/h04-2.webp',
  './assets/daily-korean/art/h04-3.webp',
  './assets/daily-korean/art/h05-1.webp',
  './assets/daily-korean/art/h05-2.webp',
  './assets/daily-korean/art/h05-3.webp',
  './assets/daily-korean/art/h06-1.webp',
  './assets/daily-korean/art/h06-2.webp',
  './assets/daily-korean/art/h06-3.webp',
  './assets/daily-korean/art/h07-1.webp',
  './assets/daily-korean/art/h07-2.webp',
  './assets/daily-korean/art/h07-3.webp',
  './assets/daily-korean/art/h08-1.webp',
  './assets/daily-korean/art/h08-2.webp',
  './assets/daily-korean/art/h08-3.webp',
  './assets/daily-korean/art/y01-1.webp',
  './assets/daily-korean/art/y01-2.webp',
  './assets/daily-korean/art/y01-3.webp',
  './assets/daily-korean/art/y01-4.webp',
  './assets/daily-korean/art/y02-1.webp',
  './assets/daily-korean/art/y02-2.webp',
  './assets/daily-korean/art/y02-3.webp',
  './assets/daily-korean/art/y02-4.webp',
  './assets/daily-korean/art/y03-1.webp',
  './assets/daily-korean/art/y03-2.webp',
  './assets/daily-korean/art/y03-3.webp',
  './assets/daily-korean/art/y03-4.webp',
  './assets/daily-korean/art/y04-1.webp',
  './assets/daily-korean/art/y04-2.webp',
  './assets/daily-korean/art/y04-3.webp',
  './assets/daily-korean/art/y04-4.webp',
  './assets/daily-korean/art/y05-1.webp',
  './assets/daily-korean/art/y05-2.webp',
  './assets/daily-korean/art/y05-3.webp',
  './assets/daily-korean/art/y05-4.webp',
  './assets/daily-korean/art/y06-1.webp',
  './assets/daily-korean/art/y06-2.webp',
  './assets/daily-korean/art/y06-3.webp',
  './assets/daily-korean/art/y06-4.webp',
  './assets/daily-korean/art/y07-1.webp',
  './assets/daily-korean/art/y07-2.webp',
  './assets/daily-korean/art/y07-3.webp',
  './assets/daily-korean/art/y07-4.webp',
  './assets/daily-korean/art/y08-1.webp',
  './assets/daily-korean/art/y08-2.webp',
  './assets/daily-korean/art/y08-3.webp',
  './assets/daily-korean/art/y08-4.webp',
  './assets/daily-korean/art/y09-1.webp',
  './assets/daily-korean/art/y09-2.webp',
  './assets/daily-korean/art/y09-3.webp',
  './assets/daily-korean/art/y09-4.webp',
  './assets/daily-korean/art/y10-1.webp',
  './assets/daily-korean/art/y10-2.webp',
  './assets/daily-korean/art/y10-3.webp',
  './assets/daily-korean/art/y10-4.webp',
  './assets/daily-korean/art/y11-1.webp',
  './assets/daily-korean/art/y11-2.webp',
  './assets/daily-korean/art/y11-3.webp',
  './assets/daily-korean/art/y11-4.webp',
  './assets/daily-korean/art/y12-1.webp',
  './assets/daily-korean/art/y12-2.webp',
  './assets/daily-korean/art/y12-3.webp',
  './assets/daily-korean/art/y12-4.webp',
  './korean-to-english.html',
  './kte-data.js',
  './manifest-kte.json',
  './assets/kte/kte-icon-180.png',
  './assets/kte/kte-icon-192.png',
  './assets/kte/kte-icon-512.png',
  './assets/kte/kte-icon-512-maskable.png',
  './study-key.js',
  './geometry-lab.html',
  './geometry-figs.js',
  './geometry-lab.js',
  './manifest-geometry.json',
  './assets/geometry/geometry-icon-180.png',
  './assets/geometry/geometry-icon-192.png',
  './assets/geometry/geometry-icon-512.png',
  './assets/geometry/geometry-icon-512-maskable.png',
  /* 근무표 — 온라인이면 항상 새 파일(네트워크 우선), 오프라인이면 마지막으로 본 화면 */
  './shift-seyeon.html',
  './shift.html',
  './shift-sujin.html',
  /* 웁스튜브 — 껍데기(목록)만 담아 둔다. 영상은 어차피 인터넷이 있어야 나오고,
     온라인이면 이 목록도 항상 네트워크에서 새로 받는다(Network-First). */
  './oopstube.html',
  './oopstube-data.js'
];

/* sw.js 위치를 기준으로 절대 URL/경로를 만든다 (GitHub Pages 하위 경로에서도 동작) */
const GAME_URLS = GAME_FILES.map(function (p) { return new URL(p, self.location).href; });
const GAME_PATHS = {};
GAME_URLS.forEach(function (u) { GAME_PATHS[new URL(u).pathname] = u; });

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // 하나가 실패해도 전체 설치가 깨지지 않게 파일별로 담는다
      return Promise.all(GAME_URLS.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () { /* 개별 실패 무시 */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (n) {
        // 게임 캐시의 옛 버전만 정리 — 다른 캐시는 건드리지 않는다
        if (n !== CACHE_NAME && n.indexOf('pickle-offline-games-') === 0) return caches.delete(n);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;      // 폰트 CDN 등 외부는 손대지 않는다
  const canon = GAME_PATHS[url.pathname];
  if (!canon) return;                                    // 게임 파일이 아니면 그대로 네트워크

  event.respondWith(networkFirst(req, canon));
});

/* 네트워크 우선 + 실패 시 캐시 폴백 (쿼리 스트링은 무시하고 매칭) */
function networkFirst(req, canonUrl) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return fetch(req).then(function (res) {
      if (res && res.ok) {
        const copy = res.clone();
        cache.put(canonUrl, copy).catch(function () {});
      }
      return res;
    }).catch(function () {
      return cache.match(canonUrl, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return cache.match(req, { ignoreSearch: true }).then(function (hit2) {
          if (hit2) return hit2;
          return offlineResponse(req);
        });
      });
    });
  });
}

/* 캐시에도 없을 때의 최소 응답 */
function offlineResponse(req) {
  const isDoc = req.mode === 'navigate' || (req.destination === 'document');
  if (isDoc) {
    return new Response(
      '<!doctype html><html lang="ko"><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>오프라인</title><body style="margin:0;display:grid;place-items:center;min-height:100vh;' +
      'font-family:system-ui,\'Apple SD Gothic Neo\',\'Malgun Gothic\',sans-serif;background:#FFE7C4;color:#4A3226;text-align:center">' +
      '<div><div style="font-size:44px">📴</div><p style="font-size:18px;font-weight:700;margin:12px 0 6px">오프라인 상태예요</p>' +
      '<p style="font-size:14px;color:#8A6C58;margin:0">이 게임은 아직 저장되지 않았어요.<br>인터넷이 될 때 한 번 열어 두면 다음부터는 오프라인에서도 즐길 수 있어요.</p></div></body></html>',
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
  return new Response('offline', { status: 504, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
