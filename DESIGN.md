# DESIGN.md — 채씨네 앱 디자인 시스템 3종

> 이 파일은 `pokemon-quest` 저장소에서 **새 앱을 만들거나 기존 화면을 고칠 때 가장 먼저 읽는 디자인 규칙**이다.
> Claude Code · ECC · 사람(세연님) 모두 같은 기준으로 판단한다.
> 짝 문서: **`TEAM.md`** (역할 분담 · 검수 절차 · `program.md` 자동 점검 체크리스트)

---

## 0. 왜 이 파일이 필요한가

앱이 40개를 넘어가면서 **화면이 점점 다 비슷해졌다**(2026-12-07 세연님: *"어플도 점점 비슷한 스타일로 제작돼서"*).
게임인데 문제지처럼 생기고, 문제지인데 게임처럼 요란하고, 인계 노트인데 장식이 정보를 가리는 일이 생겼다.

그래서 화면을 **세 계열로 나눠 고정**한다. 새 앱은 반드시 셋 중 **하나**를 고르고, 그 계열의 토큰·규칙을 그대로 쓴다.
계열을 섞어야 하면 **섹션 단위로만** 섞는다(예: 게임의 결과 표만 문제지 카드). 한 화면 안에서 두 계열이 반반 섞이면 실패다.

| 계열 | 한 줄 정의 | 대표 앱 |
|---|---|---|
| **A. Playful Arcade** | 만지면 반응하는 장난감. 색·소리·손맛 | 수박게임, 핀볼, 블록 월드 |
| **B. Clean Study Sheet** | 종이 문제지. 읽히고, 쓰이고, 인쇄된다 | 초등·중학 수학, 영단어, 파닉스 |
| **C. Pro Utility** | 생활·업무 도구. 1탭, 0 clutter | 인계 노트, 근무표, 앱 모음 |

---

## 1. 모든 앱 공통 철칙 (예외 없음)

### 1.1 실제로 동작하는 것만

- **가짜 자리표시 금지.** `lorem ipsum`, "준비 중" 카드, 눌러도 아무 일 없는 버튼, 채워 넣은 예시 데이터를 실제 데이터처럼 보여 주는 것을 금지한다.
- 아직 못 만든 부분은 **화면에서 빼거나, "아직 안 됨"이라고 솔직히 한 줄로 적는다.** 그럴듯한 대체물(필터로 흉내낸 효과, 목업 광고, 가짜 랭킹)을 먼저 내놓지 않는다.
- 숫자는 **실제 저장된 값**만 표시한다. 값이 없으면 `0`이 아니라 `—`로 표시해 "없음"과 "0"을 구분한다.

### 1.2 모바일 한 손 우선

세연님 기본 기기는 **갤럭시 Z Fold8 Ultra**(커버 화면 좁음 · 펼치면 태블릿). 아이들은 태블릿·폰을 섞어 쓴다.
데스크톱(갤럭시 북·DeX)은 **두 번째 목표**다.

- 기준 뷰포트: **360×640**(작은 폰) · **412×915**(Fold 커버) · **673×841**(Fold 펼침) · **1280×800**(DeX/북)
- 터치 타깃 **최소 44×44px, 권장 56px**. 손가락 두 개가 붙어도 안 눌리게 간격 8px 이상.
- 주요 동작은 **화면 아래쪽**(엄지 영역). 상단 오른쪽 구석에만 핵심 버튼을 두지 않는다.
- `env(safe-area-inset-*)`를 고려하고, 하단 고정 바는 콘텐츠를 가리지 않게 `padding-bottom`을 준다.
- 가로 스크롤이 생기면 **버그**다. `overflow-x:auto`로 덮지 말고 레이아웃을 고친다.

### 1.3 한글 · 이모지

- `word-break: keep-all;` + `overflow-wrap: anywhere;` — 한국어 단어 중간에서 끊기지 않게.
- 버튼·칩·탭은 **글자가 길어질 때를 기준으로** 만든다. 짧은 영어 라벨로 맞춰 놓고 한글로 바꾸면 넘친다.
- 줄임표는 CSS `text-overflow`로만. 제목을 손으로 잘라 `…`를 붙이지 않는다.
- 이모지는 **의미가 있을 때만**. 장식으로 3개 이상 붙이면 산만해진다(문제지 계열은 특히 금지).

### 1.4 접근성

- 본문 대비 **4.5:1 이상**, 큰 숫자·제목도 3:1 이상.
- **색만으로 정보를 전달하지 않는다.** 정답/오답은 색 + `○/×` + 굵기, 순위는 색 + 숫자.
- `prefers-reduced-motion`이면 큰 모션·자동 재생을 끈다.
- 소리로만 피드백하지 않는다(무음·이어폰·교실 상황). 항상 시각 피드백을 함께 준다.

### 1.5 데이터 · 프라이버시

- **환자 정보(인계 노트)는 폰 브라우저(localStorage) 안에서만.** 공개 저장소·GitHub Pages·커밋·스크린샷에 절대 넣지 않는다.
- Firebase는 기존 구조(`family-lim-7660`)를 그대로 쓰고, 쓰기는 **leaf 경로 단위**로만. 루트 덮어쓰기 금지.
- 토큰·키·비밀번호·PIN 실제 값을 코드·커밋 메시지·예시 데이터에 넣지 않는다.
- 로그인·결제·삭제는 **세연님 확인 후**. (→ `TEAM.md` 4장)

### 1.6 새 앱은 "등록 3종 세트"까지가 완성

배포만 하고 끝내면 앱 모음에서 찾을 수 없다. 아래를 모두 갖춰야 완료다.

1. `manifest-{slug}.json` (+ `icon-192`, `icon-512` PNG, 가능하면 maskable)
2. `<script src="./pwa-install.js"></script>` — 「📲 앱으로 설치」 버튼
3. `apps.html` 카드 등록 (이름 · 한 줄 설명 · 아이콘 · 그룹)
4. 오프라인 대상 게임이면 `sw.js`의 `GAME_FILES` 추가 + `CACHE_NAME` **버전 올리기**
5. `version.json` 갱신 (자동 새로고침 판단용)

### 1.7 오프라인

- **게임은 한 번 열면 인터넷 없이도 되어야 한다**(세연님 명시 요구). 물리엔진·폰트·아이콘까지 `GAME_FILES`에 넣는다.
- 저장은 `localStorage`. 서버 응답이 없어도 최고 기록·진행이 살아 있어야 한다.
- 학습지·인계·근무표는 **온라인 우선 + 오프라인 폴백**(마지막으로 받은 데이터로 읽기 전용).

### 1.8 같은 화면 금지 (다양성 규칙)

새 앱은 **직전에 만든 앱과 최소 2가지가 달라야** 한다.

- (1) 액센트 색 계열, (2) 모서리·질감(하드 섀도 / 종이 / 플랫 카드), (3) 첫 화면의 주인공 요소(캐릭터 / 문제 / 숫자 요약)

같은 계열 안에서도 **액센트 1색만 바꾸는 것**으로 충분히 달라 보인다. 반대로 계열을 바꿔 놓고 색·모서리·레이아웃을 그대로 두면 "또 같은 앱"이 된다.

---

## 2. 시스템 A — Playful Arcade (놀이 · 장난감)

**쓰는 곳** — `suika` · `pinball` · `pacman` · `snake` · `marble` · `matchstick` · `pong/duo-arcade` · `block-world` · `dress-up` · `grow-garden` · `world-3d` · `bungeoppang` · `burger` · `cube` · `game` · `piano` · `vr` · `exercise-time` · `teenieping` · `selfie-studio` · `fashion-codi`(놀이 부분)

**한 줄 목표** — *누르는 순간 손맛이 오고, 3초 안에 뭐 하는 앱인지 보이고, 점수가 오르는 게 즐겁다.*

### 2.1 팔레트

| 역할 | 토큰 | 값 |
|---|---|---|
| 배경(크림) | `--a-bg` | `#FFF8EC` |
| 카드 | `--a-surface` | `#FFFFFF` |
| 잉크 | `--a-ink` | `#241E2B` |
| 보조 글자 | `--a-ink-2` | `#6B6379` |
| 액센트 후보(게임당 **1색**) | `--a-coral` | `#FF6B3D` |
| | `--a-sun` | `#FFD34D` |
| | `--a-mint` | `#2ED3A0` |
| | `--a-sky` | `#2F7BE0` |
| | `--a-grape` | `#7A5CF0` |
| | `--a-pink` | `#FF6FA5` |

- 배경은 크림 단색 + 아주 옅은 패턴(점·줄무늬, 4~6% 불투명도)까지만. **전체 화면 그라데이션 남용 금지.**
- 액센트는 **한 게임에 하나**. 두 번째 색이 필요하면 같은 색의 밝기 차이로 만든다.

### 2.2 타이포 · 숫자

- 폰트: `Pretendard` → `system-ui` → `Apple SD Gothic Neo` → `Malgun Gothic`
- 제목 **22~26px / 900**, 본문 **15~16px / 700**, 캡션 **12~13px / 700**
- 점수·타이머·콤보는 **44~56px / 900 + `font-variant-numeric: tabular-nums`** (자릿수 흔들림 방지)
- 라벨은 짧게: 「시작」 「한 판 더」 「최고 1,240」

### 2.3 형태 · 질감

- 카드 radius **22~28px**, 버튼 **16~18px**, 칩 **999px**
- **하드 섀도**: `0 4px 0 rgba(36,30,43,.18)` — 누르면 `translateY(2px)` + 섀도 `0 2px 0`
- 테두리는 2px 실선. 유리·금속 재질 흉내(blur·광택 레이어)는 **모바일에서 느려지므로 쓰지 않는다**(과거 핀볼에서 제거).
- 배경 장식은 CSS로 그린다(이미지 다운로드 금지 → 오프라인·속도).

### 2.4 레이아웃

- 세로 1열이 기본. 위에서부터 **① 제목/점수 바(고정 56~64px) ② 놀이 영역 ③ 조작 버튼**.
- 놀이 영역은 `flex:1`, 화면 비율이 바뀌어도 **잘리지 않게**. 절대 좌표로 위치를 박지 않는다.
- 조작은 하단 2~4개 큰 버튼. 좌우 이동은 **버튼 + 스와이프/드래그 둘 다** 지원.
- 데스크톱에서는 키보드(←→, Space)도 함께 지원한다.

### 2.5 피드백 (이 계열의 핵심)

- 누름 반응 **100ms 이내** (색 변화 + 살짝 줄어듦).
- 성공: 짧은 상승음 + 파티클 6~12개 + 점수 팝. 실패: 낮은 짧은 음 + 화면 2px 흔들림.
- 사운드는 WebAudio 짧은 톤으로 **합성**(파일 다운로드 없이 오프라인 동작). **음소거 버튼 필수**, 설정은 `localStorage` 기억.
- 진동은 `navigator.vibrate(10)` 정도만(과하면 불쾌).
- 모션 160~220ms, `cubic-bezier(.2,.8,.3,1)`.

### 2.6 하지 말 것

- 회색 미니멀 카드만 늘어놓기(→ Utility 계열과 구분이 사라진다)
- 첫 화면을 설명문으로 채우기 — **설명은 1줄 + 그림/데모**
- 소리만으로 성공/실패 알리기
- 게임 규칙을 바꾸면서 기존 기록을 말없이 초기화하기
- 하루 제한·놀이 시간 같은 **기존 제품 규칙을 디자인 편의로 건드리기** (`study-key.js`가 담당)

---

## 3. 시스템 B — Clean Study Sheet (아이 공부 · 문제지)

**쓰는 곳** — `math-elementary` · `math-middle` · `math` · `vocab` · `phonics` · `sightwords` · `gugudan` · `ixl-english` · `korean-to-english` · `chunk-reading` · `geometry-lab` · `harvest-learning` · `speech-quest` · `ort`(그림책 영상관)

**한 줄 목표** — *종이 문제지처럼 읽히고, S펜으로 바로 쓰고, A4로 뽑으면 그대로 숙제가 된다.*

### 3.1 팔레트 (따뜻한 종이)

| 역할 | 토큰 | 값 |
|---|---|---|
| 종이 | `--s-paper` | `#FFFDF7` |
| 종이(구분면) | `--s-paper-2` | `#F7F2E6` |
| 잉크 | `--s-ink` | `#23262B` |
| 연한 글자 | `--s-ink-2` | `#6E7480` |
| 괘선 | `--s-line` | `#DCD6C6` |
| 형광펜 | `--s-mark` | `#FFE066` |
| 정답(파랑) | `--s-right` | `#2F6BFF` |
| 오답(코랄) | `--s-wrong` | `#E5356B` |
| 선생님 메모 | `--s-teacher` | `#0F766E` |

- 배경에 그라데이션·그림자 카드 금지. **종이 한 장 위에 인쇄된 느낌**이 기준.
- 색은 채점·강조에만. 본문은 거의 검정.

### 3.2 타이포 — **13pt가 하한**

2026-12-05 세연님이 수학 문제지 글씨를 **10.6pt → 13.2pt**로 키우라고 했다. 그 아래로 내리지 않는다.

| 위치 | 크기 |
|---|---|
| 인쇄 본문·문제 | **13pt 이상** (권장 13.5pt) |
| 인쇄 제목 | 15~18pt |
| 인쇄 각주·출처 | 11pt (본문에는 금지) |
| 화면 문제 | 19~22px |
| 화면 보기(①②③④) | 17px, 줄 간격 1.7 |
| 답란 | 높이 44px 이상, 밑줄 또는 빈 칸 |

- 폰트: 인쇄는 `"Noto Serif KR", "Nanum Myeongjo", serif`도 허용(읽기 편한 쪽). 화면은 Pretendard.
- 숫자·수식은 `tabular-nums`, 소수점·분수 정렬이 흐트러지지 않게.

### 3.3 레이아웃

- A4 인쇄 여백 **12mm**, 문제 사이 간격 **26px 이상**, 문항 번호 왼쪽 거터 **28px**.
- **답 쓰는 공간을 실제로 남긴다.** 세로셈이면 줄 높이 28px 이상 3~4줄, 서술형이면 4~6줄.
- 문제와 정답을 **같은 쪽에 붙여 놓지 않는다.** 정답은 「정답 보기」 접힘 또는 별도 정답 쪽(문제 4쪽 / 정답 2쪽처럼 분리).
- 화면에서는 문제 1개씩 크게 + 진행 표시(`3 / 10`), 이전/다음은 하단 고정.

### 3.4 S펜 · 필기

- `pen-pad.js`를 연결한다: `<script src="./pen-pad.js"></script>` → `PenPad.init({container, mount, stem})`, 새 문제마다 `PenPad.onNewQuestion()`.
- 필기 레이어는 **글자를 가리지 않게** 반투명, 지우개·되돌리기·전체 지우기 제공.
- 필기는 저장(문제별)하고, 다시 들어와도 남아 있게.

### 3.5 인쇄

- `@media print`에서 배경색·그림자·버튼·탭바를 모두 제거. `-webkit-print-color-adjust: exact`는 형광펜 표시에만.
- 페이지 나눔: 문제가 중간에 잘리지 않게 `break-inside: avoid`.
- 인쇄 버튼은 **모바일에서도** 잘 보이게(안드로이드 Chrome 인쇄 → PDF).

### 3.6 하지 말 것

- 10pt대 작은 글씨, 촘촘한 2단 문제 배치
- 진한 배경에 흰 글씨 (인쇄하면 잉크 폭발 + 눈 아픔)
- 장식 이모지·캐릭터로 문제 공간 잡아먹기
- 정답을 문제 옆에 흐리게 늘 노출
- 채점 결과를 저장하지 않고 화면에만 보여 주기

---

## 4. 시스템 C — Pro Utility (생활 · 업무 도구)

**쓰는 곳** — `handover` · `shift`(수진샘) · `shift-seyeon`(세연님) · `shift-sujin` · `apps` · `apptech` · `homet` · `board` · `index`(가족 대시보드) · `dubbing` · `video-editor` · `idol`(신문 본문) · `video-call`

**한 줄 목표** — *한 손으로 30초 안에 끝낸다. 정보가 먼저, 장식은 없다.*

### 4.1 팔레트 (쿨 그레이 + 신뢰색)

| 역할 | 토큰 | 값 |
|---|---|---|
| 캔버스 | `--u-canvas` | `#F5F7FA` |
| 카드 | `--u-card` | `#FFFFFF` |
| 잉크 | `--u-ink` | `#101828` |
| 보조 | `--u-ink-2` | `#5A6473` |
| 라인 | `--u-line` | `#E4E8EF` |
| 주요 액션 | `--u-action` | `#0F766E` |
| 보조 액션 | `--u-action-2` | `#1D4ED8` |
| 주의 | `--u-warn` | `#B45309` |
| 위험(삭제) | `--u-danger` | `#B42318` |
| 정상 | `--u-ok` | `#067647` |

- 강조는 **상태와 액션에만**. 카드마다 색을 다르게 칠하지 않는다(앱 모음은 그룹당 1색까지만 허용).

### 4.2 타이포 · 밀도

- 라벨 12~13px / 700, 본문 15px / 500~600, 카드 제목 18~20px / 800, 핵심 숫자 28~34px / 900 + `tabular-nums`
- 표는 `line-height 1.35`, 셀 여백 8~10px. **한 화면에 정보를 많이** — 대신 구분선·정렬로 읽히게.
- 숫자·날짜·환자 번호는 **고정폭 정렬**.

### 4.3 레이아웃

- 상단 **고정 요약 바(56px)**: 오늘 날짜 · 환자/항목 수 · 남은 시간처럼 "지금 상태" 한 줄.
- 그 아래 **세그먼트 탭**(2~4개) 또는 필터 칩. 탭 이동은 스크롤 위치를 기억.
- 카드 그리드: `repeat(auto-fill, minmax(272px, 1fr))`, 400px 이하에서는 1열.
- 주요 동작은 **1탭**. 3탭 이상 필요한 흐름은 설계 실패.
- 하단 고정 액션 바는 1개만(「저장」 「새로 추가」). 위험 동작(삭제·초기화)은 하단에 두지 않는다.

### 4.4 상태 4종 (필수)

- **빈 상태**: 왜 비었는지 + 다음에 할 일 1개 (예: "오늘 올린 근무표가 아직 없어요 · 사진 올리기")
- **로딩**: 스켈레톤 또는 "읽는 중", 3초 넘으면 문구
- **오류**: 무엇이 실패했는지 + 재시도 버튼. 콘솔만 조용히 실패하지 않는다.
- **오프라인**: 마지막 데이터 시각 표시("12-05 09:12에 받은 자료")

### 4.5 입력 · 저장

- 인라인 편집 + **자동 저장**(입력 후 600ms debounce) + "저장됨" 표시.
- 되돌리기 1단계는 항상 제공. **삭제는 확인 1회 + 되돌리기(토스트)**.
- 긴 목록은 검색 1개 + 최근 항목 우선.

### 4.6 하지 말 것

- 장식 그라데이션·큰 일러스트·캐릭터로 첫 화면 채우기
- 같은 정보를 카드 3개에 나눠 보여 주기
- 아이콘만 있고 라벨 없는 버튼(무슨 기능인지 모름)
- 환자 이름·병실·진단을 공개 페이지·예시 데이터·커밋에 넣기
- 앱 모음에 등록하지 않고 링크만 전달하기

---

## 5. 페이지 → 시스템 (2026-12-07 기준)

목록에 없는 새 앱은 **가장 가까운 묶음**을 따르고, 파일 첫 줄 주석에 근거를 적는다.

| 계열 | 페이지 |
|---|---|
| **A. Playful Arcade** | `suika` `pinball` `pacman` `snake` `marble` `matchstick` `duo-arcade` `block-world` `dress-up` `grow-garden` `world-3d` `bungeoppang` `burger` `cube` `game` `piano` `vr` `exercise-time` `teenieping` `selfie-studio` `fashion-codi` `lookalike` `family-look` `skin-sim` `saju-match` |
| **B. Clean Study Sheet** | `math-elementary` `math-middle` `math` `vocab` `phonics` `sightwords` `gugudan` `ixl-english` `korean-to-english` `chunk-reading` `geometry-lab` `harvest-learning` `speech-quest` `ort` |
| **C. Pro Utility** | `handover` `shift` `shift-seyeon` `shift-sujin` `apps` `apptech` `homet` `board` `index` `dubbing` `video-editor` `video-call` `idol` |

**섞임이 허용되는 지점**
- 게임 안의 결과 표·설명 카드 → B의 타이포(13px+)와 여백만 빌려온다.
- 문제지 안의 「놀이 열쇠」 칩·타이머 → A의 액센트 1색만.
- `idol`(신문)은 C 본문 + 액센트 1색. 표지처럼 큰 제목만 예외.
- `apps`(앱 모음)는 C 기본 + 그룹 카드당 1색(기존 `--c` 방식).

---

## 6. 복사용 토큰 (CSS)

```css
/* ---------- A. Playful Arcade ---------- */
:root{
  --a-bg:#FFF8EC; --a-surface:#fff; --a-ink:#241E2B; --a-ink-2:#6B6379;
  --a-accent:#FF6B3D;               /* 게임마다 1색 교체 */
  --a-line:rgba(36,30,43,.14);
  --a-r-card:26px; --a-r-btn:18px;
  --a-shadow:0 4px 0 rgba(36,30,43,.18);
  --a-ease:cubic-bezier(.2,.8,.3,1);
}
.a-btn{
  min-height:56px; padding:0 22px; border:2px solid var(--a-ink); border-radius:var(--a-r-btn);
  background:var(--a-accent); color:#fff; font:800 17px/1 Pretendard,system-ui,sans-serif;
  box-shadow:var(--a-shadow); transition:transform .16s var(--a-ease), box-shadow .16s var(--a-ease);
}
.a-btn:active{ transform:translateY(2px); box-shadow:0 2px 0 rgba(36,30,43,.18); }
.a-score{ font-size:48px; font-weight:900; font-variant-numeric:tabular-nums; letter-spacing:-.02em; }

/* ---------- B. Clean Study Sheet ---------- */
:root{
  --s-paper:#FFFDF7; --s-paper-2:#F7F2E6; --s-ink:#23262B; --s-ink-2:#6E7480;
  --s-line:#DCD6C6; --s-mark:#FFE066; --s-right:#2F6BFF; --s-wrong:#E5356B;
  --s-font:"Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif;
}
.sheet{
  background:var(--s-paper); color:var(--s-ink); font-family:var(--s-font);
  font-size:20px; line-height:1.7; word-break:keep-all; overflow-wrap:anywhere;
  padding:24px 18px; max-width:820px; margin:0 auto;
}
.sheet .q{ margin:0 0 26px; padding-left:28px; position:relative; }
.sheet .q > .no{ position:absolute; left:0; top:0; font-weight:800; }
.sheet .answer{ min-height:44px; border-bottom:1.5px solid var(--s-line); }
@media print{
  @page{ size:A4; margin:12mm; }
  .sheet{ font-size:13.5pt; line-height:1.65; max-width:none; padding:0; background:#fff; }
  .sheet .q{ break-inside:avoid; }
  .no-print{ display:none !important; }
}

/* ---------- C. Pro Utility ---------- */
:root{
  --u-canvas:#F5F7FA; --u-card:#fff; --u-ink:#101828; --u-ink-2:#5A6473;
  --u-line:#E4E8EF; --u-action:#0F766E; --u-action-2:#1D4ED8;
  --u-warn:#B45309; --u-danger:#B42318; --u-ok:#067647;
  --u-r-card:16px; --u-r-input:10px;
}
.u-topbar{
  position:sticky; top:0; z-index:20; height:56px; display:flex; align-items:center; gap:10px;
  padding:0 14px; background:rgba(255,255,255,.94); backdrop-filter:blur(8px);
  border-bottom:1px solid var(--u-line);
}
.u-card{ background:var(--u-card); border:1px solid var(--u-line); border-radius:var(--u-r-card); padding:16px; }
.u-num{ font-size:30px; font-weight:900; font-variant-numeric:tabular-nums; }
```

---

## 7. 새 앱 만들 때 체크리스트

- [ ] 계열 하나를 골랐고, 파일 첫 줄 주석에 `design: arcade | study | utility`를 적었다
- [ ] 그 계열의 팔레트·타이포·모서리 토큰을 썼다 (색을 즉석에서 만들지 않았다)
- [ ] 360px에서 가로 스크롤이 없다
- [ ] 모든 버튼이 44px 이상이고, 한글로 바꿔도 안 넘친다
- [ ] 빈/로딩/오류/오프라인 중 해당 상태를 처리했다
- [ ] 가짜 데이터·"준비 중"·동작 없는 버튼이 없다
- [ ] 문제지면 인쇄 미리보기에서 13pt 이상 · 잘림 없음 · 정답 분리
- [ ] 게임이면 오프라인 재실행 · 소리 끄기 · 최고 기록 저장
- [ ] `manifest-{slug}.json` + 아이콘 + `pwa-install.js` + `apps.html` 등록
- [ ] 오프라인이면 `sw.js` `GAME_FILES` 추가 + `CACHE_NAME` 버전 업, `version.json` 갱신
- [ ] 환자 정보·토큰·PIN 실제 값이 커밋에 없다
- [ ] 직전 앱과 액센트·모서리·주인공 요소 중 2가지가 다르다

---

## 8. 기존 앱을 고칠 때

- **한 번에 한 앱.** 여러 앱을 같은 커밋에서 리디자인하지 않는다(원인 추적이 안 된다).
- 그 앱의 계열을 먼저 확인한다. 계열을 바꾸는 것은 **리디자인**이므로 세연님 확인 후에 한다.
- 아이들이 매일 쓰는 앱(`index`·`games`·`vocab`·`math`)은 **기존 데이터 키·제한값·보상 규칙을 바꾸지 않는다.** 디자인만 바꾼다.
- 고친 뒤에는 `TEAM.md` 6장 `program.md` 점검을 라이브 URL에서 한 번 돌린다.
