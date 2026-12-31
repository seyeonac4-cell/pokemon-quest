/* 채씨네 가족 앱 서비스 워커 (2026-12-13 개정 — 게임 오락실 전체 오프라인)
 *
 * 원칙: '오프라인에서도 놀 수 있는 것'만 캐시한다.
 *  - install: 게임 오락실(games.html)에 실제로 링크된 게임 18종 전부
 *      (부루마블·2인용 오락실·성냥개비·지렁이·팩맨·같은 그림 찾기·수박·핀볼·
 *       붕어빵·햄버거·탕후루·패션 코디·블록 월드·그로우 어 가든·드레스 투 임프레스·3D 가족 마을·터치 피아노)
 *      + 그들이 쓰는 로컬 자산(matter.min.js·matchstick-data.js·world-*.js·매니페스트·아이콘)
 *      + 학습·코디 정적 파일(초등·중학 수학·성냥개비·무음 셀카·독해·매일국어·직독직해·기하)
 *      + 근무표(shift-seyeon.html·shift.html·shift-sujin.html)를 CACHE_NAME에 프리캐시하고 skipWaiting
 *  - install(CDN): 3D 가족 마을의 three.js를 CDN_CACHE에 미리 담는다
 *      (이게 없으면 3D 화면 자체가 안 뜨기 때문. 글꼴 CSS는 미리 담지 않고, 온라인에 열 때 받아 담는다)
 *  - activate: 이전 버전 게임 캐시(pickle-offline-games-*)만 지우고 clients.claim
 *              (CDN 캐시는 버전과 무관하게 계속 재사용)
 *  - fetch: 아래 GAME_PATHS에 들어 있는 경로 → Stale-While-Revalidate
 *              (캐시가 있으면 '즉시' 보여 주고, 뒤에서 조용히 새 파일로 갱신 → 오프라인에서 바로 뜬다)
 *           근무표·웁스튜브 목록 → Network-First
 *              (온라인이면 항상 새 파일. 근무표를 옛 캐시로 잘못 읽지 않게)
 *           CDN 화이트리스트(jsdelivr·unpkg·cdnjs·Google Fonts) → Cache-First
 *           Firebase SDK·Firebase RTDB·YouTube API·그 밖의 외부는 손대지 않는다(그대로 네트워크).
 *
 * 중요: homet-data.json·idol-data.json·shift-data.json·Firebase API·그 밖의 HTML은
 *       이 워커가 가로채지 않는다(respondWith 미호출 → 지금까지처럼 그대로 네트워크).
 *       그래서 자주 바뀌는 데이터가 옛 캐시에 묶여 화면이 안 바뀌는 일은 없다.
 *
 * 참고: 2026년 기준 Android Chrome은 '앱 설치(WebAPK)'에 서비스 워커를 필수로 보지 않는다.
 * 설치가 '크롬 로고 붙은 바로가기'로 되는지는 매니페스트(id·start_url·scope·icons·display)와
 * Chrome 메뉴에서 '앱 설치'를 골랐는지가 결정한다. 자세한 안내는 apps.html 하단 참고.
 */
const CACHE_NAME = 'pickle-offline-games-v105';   /* v105: 2026-12-31 🎯 키보드 대탈출 문제 퀘스트 매 실행 초기화 — 게임을 실행(페이지 로드·새로고침)할 때마다 잠긴 문 열림(opened)·탄별 문 클리어/해금(cleared)·퀘스트 스위치(quests)·보너스 배터리(gems)·맞힌 문제(solved)를 0/빈 값으로 새로 시작, 입장 배지 '매번 퀘스트·단계 초기화' (코인·트로피·레벨·XP·배터리·구매 장비·캐릭터·설정은 그대로 유지) · */ /* v104: 2026-12-31 🧮 키보드 대탈출 수학 문제 단계·단원 선택을 게임을 껐다 켤 때마다(새로고침 포함) '자동(캐릭터 추천)'으로 초기화 — 입장 박스에 '매번 새로 골라요 · 지금: 초N · 자동' 배지(코인·트로피·장비·기록·캐릭터는 그대로 유지) · */ /* v103: 2026-12-31 🧮 키보드 대탈출 입장 화면 수학 문제 단계 선택 — ▶ 모험 시작하기 바로 위 초1~초6+자동(캐릭터 추천: 윤진 초3·형원 초1·엄마·아빠 초5~6) 7버튼 1탭·'지금: 초N' 배지·localStorage 저장·잠긴 문/수학/바로 풀기 모두 선택 단계에서 출제·문제 고르기(custom) 연동 · */ /* v102: 2026-12-31 💅 네일아트 샵 🖌️ 매니큐어 붓질(따라오는 붓 커서·문질러 칠하기·1탭 붓질 채우기·솜 리무버 문지르기·WebAudio 슥- 소리) + 🔄 손 방향(네일샵 시점 기본·손끝 아래) · */ /* v101: 2026-12-31 💅 네일아트 샵 실사 손으로 교체(실사 손 사진 5손톱 정밀 타원 마스크) + 📷 내 손 사진 업로드·영구 저장·손톱 위치 드래그/슬라이더 조정 · */ /* v100: 2026-12-31 🔨 키보드 대탈출·시윤이의 키보드 대탈출 — 별무늬 뿅망치 비주얼/오른쪽 바깥 스윙 아크·별 반짝임·스쿼시, LEVEL 카드 상단 컴팩트 한 줄(터치), 다음 구역 버튼 문 앞에서만·상단 여백, 기능 아이템(돌진·시간 멈춤·2단 점프·보호막) 1회 1분 유효 + 카운트다운 배지, 공방 ⏱ 1분 유효 / ♾️ 영구 라벨 */ /* v99: 2026-12-31 🔨 키보드 대탈출 윤진 디렉터 기획서 + 🏟️ 스타디움급 4배 넓은 무대(84행×39열·5칸 폭 넓은 길·큰 광장) — 별무늬 뿅망치(뽁! 소리·괴물/쿠키벽/황금벽 부수기)·하트 3개 체력·2~13탄 기믹(바이킹 망치·금 가는 함정·트램펄린 구름·클레이 괴물·펭귄/모닥불·쿠키벽·별똥별·칼림바/기타·사탕 괴물 끈적/굳음·단단한 공룡·스쿠버 장비/거품기둥·푹신 구름 키캡·황금벽/외계인/황금의자 앉기) + CC0 오디오 6개 */ /* v98: 2026-12-30 🌈 네일아트 샵 무지개 별 반짝이 — 무지개 별 파츠(첫 칸 강조)·무지개 별 글리터 페인트·🌈 전체 무지개 별 원터치 뿌리기·UV 굽기 무지개 별 반짝이 폭발·굽은 젤 광택 무지개 별·반짝이 별 파츠 무지개 별로 */ /* v97: 2026-12-30 👨‍👩‍👧‍👧 우리 가족 동시접속 — Firebase RTDB(kbEscape/players) 실시간 친구 아바타·이름표·모자/옷색·거인 2.6배 동기화·밟은 키캡 쿵, HUD 👥 n명 접속 배지·접속 가족 패널·옆으로 이동!·onDisconnect+15초 유령 정리 */ /* v96: 2026-12-30 🦖 거인 치트키 추가 — 상단 🦖 거인 토글·메뉴 퀵 토글 필·키보드 G·2.6배 거인+카메라 뒤로·3×3 멀티 키캡 쿵쿵 스톰프(깊은 CC0 타건음) */ /* v95: 2026-12-30 ⌨️ 키보드 대탈출 13탄 리뉴얼 — 블록월드 1~13탄 테마 대형 지그재그 탐험 맵·퀘스트 스위치/보석/지름길·정답 즉시 닫힘·문 즉시 통과+다음 구역 버튼 */ /* v94: 속도 10.2·키캡 축소·넓은 무대·문 자동 문제·밝은 데리링 정답음(ding 4개) */ /* v93: ⌨️ 윤진·형원 키보드 대탈출 duck-keyboard-escape.html(3D 키캡 오비·가족 아바타·2022 초등수학 1~6학년·실녹음 CC0 duck-audio 19개·PWA 매니페스트/아이콘) */
const CDN_CACHE = 'pickle-offline-cdn-v1';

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
  './tanghulu.html',
  './manifest-tanghulu.json',
  './assets/tanghulu/tanghulu-icon-180.png',
  './assets/tanghulu/tanghulu-icon-192.png',
  './assets/tanghulu/tanghulu-icon-512.png',
  './assets/tanghulu/tanghulu-icon-512-maskable.png',
  './assets/tanghulu/hyungwon-photo.png',
  './assets/tanghulu/bite1.mp3',
  './assets/tanghulu/bite2.mp3',
  './assets/tanghulu/bite3.mp3',
  './assets/tanghulu/bite4.mp3',
  './math.html',
  './math-data.json',
  './manifest-math.json',
  './assets/math/math-icon-180.png',
  './assets/math/math-icon-192.png',
  './assets/math/math-icon-512.png',
  './assets/math/math-icon-512-maskable.png',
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
  './concept-data.js',
  './manifest-math-middle.json',
  './assets/math-middle/math-middle-icon-180.png',
  './assets/math-middle/math-middle-icon-192.png',
  './assets/math-middle/math-middle-icon-512.png',
  './assets/math-middle/math-middle-icon-512-maskable.png',
  './assets/middle-math-hero.webp',
  /* 📐 고등 수학 — 2022 개정 공통수학1·2 12단원 · 개념 카드 52장 · 확인 퀴즈 41문항 */
  './math-high.html',
  './high-concept-data.js',
  './manifest-math-high.json',
  './assets/math-high/math-high-icon-180.png',
  './assets/math-high/math-high-icon-192.png',
  './assets/math-high/math-high-icon-512.png',
  './assets/math-high/math-high-icon-512-maskable.png',
  /* 👀 엄마 라이브 보기 — 공부 앱 5개 실시간 송신(live-watch.js) + 엄마 폰 뷰어(mom-live.html) */
  './live-watch.js',
  './mom-live.html',
  './manifest-mom-live.json',
  './assets/mom-live/mom-live-icon-180.png',
  './assets/mom-live/mom-live-icon-192.png',
  './assets/mom-live/mom-live-icon-512.png',
  './assets/mom-live/mom-live-icon-512-maskable.png',
  /* 📚 오늘의 학습 & 전자도서관 — 윤진·형원 시간표·진도·도장·운영 원칙·책장·교재 로드맵 (Firebase studyLibrary) */
  './study-library.html',
  './manifest-study-library.json',
  './assets/study-library/study-library-icon-180.png',
  './assets/study-library/study-library-icon-192.png',
  './assets/study-library/study-library-icon-512.png',
  './assets/study-library/study-library-icon-512-maskable.png',
  /* 🏛️ 한국사 — 선사~현대 9개 시대 · 카드 54장 · 자체 제작 SVG 삽화 39개 + 시대 대표 장면 9개 */
  './history.html',
  './history-data.js',
  './manifest-history.json',
  './assets/history/history-icon-180.png',
  './assets/history/history-icon-192.png',
  './assets/history/history-icon-512.png',
  './assets/history/history-icon-512-maskable.png',
  './assets/history/era-1.webp',
  './assets/history/era-2.webp',
  './assets/history/era-3.webp',
  './assets/history/era-4.webp',
  './assets/history/era-5.webp',
  './assets/history/era-6.webp',
  './assets/history/era-7.webp',
  './assets/history/era-8.webp',
  './assets/history/era-9.webp',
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
  /* 🧱 로블록스 놀이 월드 4종 — 같이 노는 기능(친구·톡방)은 인터넷이 필요하지만,
     혼자 하는 놀이(점프맵·심기·코디·산책)는 오프라인에서도 열리게 담아 둔다 */
  './block-world.html',
  './manifest-block-world.json',
  './assets/block-world/block-world-icon-180.png',
  './assets/block-world/block-world-icon-192.png',
  './assets/block-world/block-world-icon-512.png',
  './assets/block-world/block-world-icon-512-maskable.png',
  './grow-garden.html',
  './manifest-grow-garden.json',
  './assets/grow-garden/grow-garden-icon-180.png',
  './assets/grow-garden/grow-garden-icon-192.png',
  './assets/grow-garden/grow-garden-icon-512.png',
  './assets/grow-garden/grow-garden-icon-512-maskable.png',
  './dress-up.html',
  './manifest-dress-up.json',
  './assets/dress-up/dress-up-icon-180.png',
  './assets/dress-up/dress-up-icon-192.png',
  './assets/dress-up/dress-up-icon-512.png',
  './assets/dress-up/dress-up-icon-512-maskable.png',
  './world-3d.html',
  './manifest-world-3d.json',
  './assets/world-3d/world-3d-icon-180.png',
  './assets/world-3d/world-3d-icon-192.png',
  './assets/world-3d/world-3d-icon-512.png',
  './assets/world-3d/world-3d-icon-512-maskable.png',
  /* 🏎️ 피클 카트 월드 — three.js 는 CDN_CACHE 에 이미 담겨 있어서 3D 화면까지 오프라인으로 뜬다 */
  './kart-race.html',
  './manifest-kart.json',
  './assets/kart/kart-icon-180.png',
  './assets/kart/kart-icon-192.png',
  './assets/kart/kart-icon-512.png',
  './assets/kart/kart-icon-512-maskable.png',
  './assets/kart/engine.wav',
  /* 놀이 월드 4종이 함께 쓰는 공용 스크립트 */
  './world-coins.js',
  './world-seat.js',
  './world-timer.js',
  './world-voice.js',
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
  './activity-log.js',
  './oops-limit.js',
  './geometry-lab.html',
  './geometry-figs.js',
  './geometry-lab.js',
  './manifest-geometry.json',
  './assets/geometry/geometry-icon-180.png',
  './assets/geometry/geometry-icon-192.png',
  './assets/geometry/geometry-icon-512.png',
  './assets/geometry/geometry-icon-512-maskable.png',
  /* 💅 네일아트 샵 — 손톱 5모양·16색 젤 페인팅·파츠 12종·UV 램프·손님 주문 5종·내 네일 갤러리 + 실녹음 CC0 오디오 8개 */
  './nail-salon.html',
  './manifest-nail.json',
  './assets/nail/nail-icon-180.png',
  './assets/nail/nail-icon-192.png',
  './assets/nail/nail-icon-512.png',
  './assets/nail/nail-icon-512-maskable.png',
  './assets/nail/nail-hand-default.webp',
  './nail-audio/brush.mp3',
  './nail-audio/nail-file.mp3',
  './nail-audio/pop.mp3',
  './nail-audio/spray.mp3',
  './nail-audio/chime.mp3',
  './nail-audio/sparkle.mp3',
  './nail-audio/click.mp3',
  './nail-audio/coin.mp3',
  /* ⌨️ 키보드 대탈출 — 3D 키캡 오비 + 실녹음 CC0 기계식 키캡 소리 + PWA 아이콘/매니페스트 */
  './duck-keyboard-escape.html',
  './manifest-keyboard.json',
  './assets/keyboard/keyboard-icon-180.png',
  './assets/keyboard/keyboard-icon-192.png',
  './assets/keyboard/keyboard-icon-512.png',
  './assets/keyboard/keyboard-icon-512-maskable.png',
  './duck-audio/key-cream1.mp3',
  './duck-audio/key-cream2.mp3',
  './duck-audio/key-cream3.mp3',
  './duck-audio/key-thock1.mp3',
  './duck-audio/key-thock2.mp3',
  './duck-audio/key-thock3.mp3',
  './duck-audio/key-clack1.mp3',
  './duck-audio/key-clack2.mp3',
  './duck-audio/key-clack3.mp3',
  './duck-audio/key-clack4.mp3',
  './duck-audio/key-space.mp3',
  './duck-audio/key-space2.mp3',
  './duck-audio/jump.mp3',
  './duck-audio/chime.mp3',
  './duck-audio/levelup.mp3',
  './duck-audio/pop.mp3',
  './duck-audio/tap.mp3',
  './duck-audio/coin.mp3',
  './duck-audio/unlock.mp3',
  './duck-audio/ding-bell.mp3',
  './duck-audio/ding-sparkle.mp3',
  './duck-audio/ding-shine.mp3',
  './duck-audio/ding-burst.mp3',
  './duck-audio/hammer-pop.mp3',
  './duck-audio/wax-crunch.mp3',
  './duck-audio/pillow-soft.mp3',
  './duck-audio/bubble-rise.mp3',
  './duck-audio/gooey-splat.mp3',
  './duck-audio/candy-crack.mp3',
  /* 근무표 — 온라인이면 항상 새 파일(네트워크 우선), 오프라인이면 마지막으로 본 화면 */
  './shift-seyeon.html',
  './shift.html',
  './shift-sujin.html',
  /* 웁스튜브 — 껍데기(목록)만 담아 둔다. 영상은 어차피 인터넷이 있어야 나오고,
     온라인이면 이 목록도 항상 네트워크에서 새로 받는다(Network-First). */
  './oopstube.html',
  './oopstube-data.js',
  /* 🔒 2026-12-16 오후 1시까지 잠금 — 잠금 스크립트도 담아 둔다
     (오프라인에서 열어도 잠금 화면이 떠야 하므로 꼭 필요) */
  './lock-1300.js'
];

/* 🔒 잠긴 페이지 — 새 서비스 워커가 켜지면 이 페이지를 열어 둔 화면은 한 번 새로 고쳐
   '옛 캐시(잠금 없는 화면)'로 놀고 있는 상태를 바로 잠근다 */
const LOCK_PAGES = [
  'games.html', 'game.html', 'marble.html', 'duo-arcade.html', 'matchstick.html',
  'snake.html', 'pacman.html', 'memory-match.html', 'suika.html', 'pinball.html',
  'bungeoppang.html', 'burger.html', 'tanghulu.html', 'fashion-codi.html',
  'block-world.html', 'grow-garden.html', 'dress-up.html', 'world-3d.html',
  'kart-race.html', 'piano.html', 'cube.html', 'teenieping.html', 'vr.html', 'nail-salon.html', 'duck-keyboard-escape.html',
  'lookalike.html', 'family-look.html', 'oopstube.html', 'idol.html',
  /* 🧪 슬라임·스퀴시 ASMR — 하트·크런치 슬라임 + 키캡 클리커 + 크런치 말랑이 + 실녹음 CC0 오디오 15개 */
  './slime-asmr.html', './assets/slime/slime-icon-180.png', './assets/slime/slime-icon-192.png', './assets/slime/slime-icon-512.png', './assets/slime/slime-icon-512-maskable.png', './slime-audio/bubble1.mp3', './slime-audio/bubble2.mp3',
  './slime-audio/crunch-candy.mp3', './slime-audio/crunch-chew.mp3', './slime-audio/crunch-crack.mp3', './slime-audio/crunch-crisp.mp3', './slime-audio/key-enter.mp3', './slime-audio/key-mech.mp3', './slime-audio/key-tap1.mp3', './slime-audio/slime-gooey.mp3', './slime-audio/slime-impact.mp3', './slime-audio/slime-splat.mp3', './slime-audio/slime-squish1.mp3', './slime-audio/slime-squish2.mp3', './slime-audio/slime-stretch.mp3'
];

/* 🧱 게임이 CDN에서 불러오는 것들 중 '없으면 화면이 못 열리는' 것만 미리 담는다
   (3D 가족 마을의 three.js — 이게 없으면 3D 화면 자체가 안 떠서 꼭 필요하다)
   글꼴 CSS(Pretendard·Jua)는 미리 담지 않는다. 담아 두면 글꼴 파일 요청만 늘고,
   오프라인에서는 어차피 기기 기본 글꼴로 보여 주기 때문. 온라인에 한 번 열면 아래
   Cache-First 화이트리스트가 그때 받아서 담아 둔다. */
const CDN_FILES = [
  /* 3D 가족 마을의 3D 엔진 (world-3d.html 이 차례대로 시도하는 1순위 주소) */
  'https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.module.min.js'
];

/* 온라인이면 항상 새 파일을 먼저 보는 경로 (근무표·웁스튜브 목록) */
const NETWORK_FIRST_PATHS = {
  'shift-seyeon.html': 1, 'shift.html': 1, 'shift-sujin.html': 1,
  'oopstube.html': 1, 'oopstube-data.js': 1,
  'oops-limit.js': 1,      /* 20분 제한 규칙이 바로 반영되도록: 온라인이면 항상 새 파일 */
  'lock-1300.js': 1        /* 잠금 해제가 바로 되도록: 온라인이면 항상 새 파일 */
};

/* sw.js 위치를 기준으로 절대 URL/경로를 만든다 (GitHub Pages 하위 경로에서도 동작) */
const GAME_URLS = GAME_FILES.map(function (p) { return new URL(p, self.location).href; });
const GAME_PATHS = {};
GAME_URLS.forEach(function (u) {
  const path = new URL(u).pathname;
  GAME_PATHS[path] = { url: u, networkFirst: !!NETWORK_FIRST_PATHS[path.split('/').pop()] };
});

/* ---------- 캐시에 담기 (실패해도 설치가 깨지지 않게 하나씩) ---------- */
function addOne(cache, url) {
  return cache.add(new Request(url, { cache: 'reload' })).catch(function () {
    /* CORS 헤더가 없는 파일은 opaque 로라도 담아 둔다 (글꼴 CSS 등) */
    return fetch(url, { mode: 'no-cors', cache: 'reload' })
      .then(function (res) { return cache.put(url, res); })
      .catch(function () { /* 개별 실패 무시 */ });
  });
}

function precacheAll() {
  return Promise.all([
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(GAME_URLS.map(function (url) { return addOne(cache, url); }));
    }),
    caches.open(CDN_CACHE).then(function (cache) {
      return Promise.all(CDN_FILES.map(function (url) { return addOne(cache, url); }));
    })
  ]);
}

self.addEventListener('install', function (event) {
  event.waitUntil(precacheAll().then(function () { return self.skipWaiting(); }));
});

/* 게임 오락실의 '📴 지금 저장' 버튼 → 지금 다시 받아 담는다 */
self.addEventListener('message', function (event) {
  const d = event.data || {};
  if (d.type !== 'ARCADE_PRECACHE') return;
  event.waitUntil(precacheAll().then(function () {
    if (event.source && event.source.postMessage) {
      event.source.postMessage({ type: 'ARCADE_PRECACHE_DONE', total: GAME_FILES.length });
    }
  }).catch(function () {}));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (n) {
        // 게임 캐시의 옛 버전만 정리 — CDN 캐시·다른 캐시는 건드리지 않는다
        if (n !== CACHE_NAME && n.indexOf('pickle-offline-games-') === 0) return caches.delete(n);
      }));
    }).then(function () { return self.clients.claim(); })
      .then(function () {
        /* 잠긴 페이지를 이미 열어 둔 화면은 새 버전으로 한 번 새로 고친다 */
        return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
          list.forEach(function (c) {
            try {
              const name = new URL(c.url).pathname.split('/').pop();
              if (LOCK_PAGES.indexOf(name) >= 0 && c.navigate) {
                c.navigate(c.url).catch(function () { });
              }
            } catch (e) { }
          });
        });
      })
  );
});

/* ---------- CDN 화이트리스트 ---------- */
function isCdnAsset(url) {
  const h = url.host, p = url.pathname;
  if (h === 'cdn.jsdelivr.net') {
    return p.indexOf('/gh/orioncactus/pretendard@') === 0 || p.indexOf('/npm/three@') === 0;
  }
  if (h === 'unpkg.com') return p.indexOf('/three@') === 0;
  if (h === 'cdnjs.cloudflare.com') return p.indexOf('/ajax/libs/three.js/') === 0;
  if (h === 'fonts.googleapis.com') return p.indexOf('/css') === 0;
  if (h === 'fonts.gstatic.com') return true;
  return false;
}

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  if (url.origin !== self.location.origin) {
    /* 외부 CDN에 있는 3D 엔진·글꼴만 캐시 우선. Firebase·YouTube 등은 손대지 않는다. */
    if (isCdnAsset(url)) event.respondWith(cdnFirst(req));
    return;
  }

  const hit = GAME_PATHS[url.pathname];
  if (!hit) return;                                     // 게임 파일이 아니면 그대로 네트워크

  event.respondWith(hit.networkFirst ? networkFirst(req, hit.url) : staleWhileRevalidate(req, hit.url));
});

/* 캐시 먼저 → 있으면 '즉시' 응답하고 뒤에서 조용히 새 파일로 바꿔 둔다 (오프라인에서 바로 뜬다) */
function staleWhileRevalidate(req, canonUrl) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return cache.match(canonUrl, { ignoreSearch: true }).then(function (cached) {
      const fresh = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(canonUrl, res.clone()).catch(function () {});
        return res;
      }).catch(function () { return null; });

      if (cached) {
        fresh.catch(function () {});
        return cached;
      }
      return fresh.then(function (res) {
        if (res) return res;
        return cache.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || offlineResponse(req);
        });
      });
    });
  });
}

/* 네트워크 우선 + 실패 시 캐시 폴백 (근무표·웁스튜브 — 쿼리 스트링은 무시하고 매칭) */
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

/* CDN 파일 — 캐시에 있으면 그대로, 없으면 받아서 담아 둔다 */
function cdnFirst(req) {
  return caches.open(CDN_CACHE).then(function (cache) {
    return cache.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(function () {});
        return res;
      }).catch(function () {
        return new Response('', { status: 504, statusText: 'offline' });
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
