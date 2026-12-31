/* ============================================================
   초등 수학 (math-elementary-course-data.js)
   · 2022 개정 초등 수학 흐름 — 초3 6단원 · 초4 6단원 · 초5 10단원 · 초6 10단원 (총 32단원)
   · 모든 강의(videos)는 YouTube oEmbed HTTP 200 + 썸네일 HTTP 200 + 헤드리스 Chromium 임베드 실측 완료.
   · 핵심 개념 96 · 공식 박스 32 · 인라인 SVG 도해 32 · 대표 예제 64(단계별 풀이 194단계) · 자주 하는 실수 96 · 확인 퀴즈 148문항(전수 Python 검산).
   · 저장 키: mathElemCourse.v1 (math-elementary-course.html 안의 STATE)
   ============================================================ */
window.MATH_ELEM = {
 "version": "2026-12-31",
 "grades": [
  {
   "id": "g3",
   "label": "초3",
   "full": "초등 3학년",
   "color": "#16A36A",
   "soft": "#E7F8EF",
   "tagline": "세 자리 수 계산부터 분수·소수까지 — 초등 수학의 첫 단추",
   "areas": [
    {
     "name": "수·연산",
     "color": "#2F6BFF"
    },
    {
     "name": "도형",
     "color": "#E0662A"
    },
    {
     "name": "측정",
     "color": "#0F8F8F"
    }
   ],
   "units": [
    {
     "id": "g3u1",
     "no": 1,
     "area": "수·연산",
     "title": "덧셈과 뺄셈 (세 자리 수)",
     "sub": "받아올림·받아내림이 있는 세 자리 수의 덧셈과 뺄셈",
     "goal": "같은 자리끼리 맞추어 일의 자리부터 계산하고, 받아올림·받아내림을 바르게 처리할 수 있어요.",
     "concept": {
      "points": [
       "덧셈과 뺄셈은 같은 자리끼리 세로로 맞추어 일의 자리부터 계산해요.",
       "받아올림이 있으면 윗자리로 1을 올리고, 받아내림이 있으면 윗자리에서 1을 빌려와 10으로 바꿔요.",
       "어림한 값과 계산한 값이 비슷한지 비교하면 실수를 잘 찾을 수 있어요."
      ],
      "formula": {
       "title": "세 자리 수 계산 순서",
       "lines": [
        "① 같은 자리끼리 세로로 맞춰요",
        "② 일의 자리부터 계산해요",
        "③ 받아올림은 윗자리로 1, 받아내림은 윗자리에서 1을 빌려와요",
        "④ 어림값(348+275 ≈ 350+280=630)과 비교해 확인해요"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='348 더하기 275 세로셈'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><circle cx='160' cy='27' r='11' fill='#FFE7C2'/><text x='160' y='32' font-size='14' font-weight='900' text-anchor='middle' fill='#C2410C'>1</text><circle cx='120' cy='27' r='11' fill='#FFE7C2'/><text x='120' y='32' font-size='14' font-weight='900' text-anchor='middle' fill='#C2410C'>1</text><text x='72' y='62' font-size='24' font-weight='900' text-anchor='middle' fill='#94A3B8'>+</text><text x='120' y='62' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>3</text><text x='160' y='62' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>4</text><text x='200' y='62' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>8</text><text x='120' y='96' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>2</text><text x='160' y='96' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>7</text><text x='200' y='96' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>5</text><line x1='92' y1='106' x2='228' y2='106' stroke='#141A38' stroke-width='3'/><text x='120' y='138' font-size='26' font-weight='900' text-anchor='middle' fill='#2F6BFF'>6</text><text x='160' y='138' font-size='26' font-weight='900' text-anchor='middle' fill='#2F6BFF'>2</text><text x='200' y='138' font-size='26' font-weight='900' text-anchor='middle' fill='#2F6BFF'>3</text><text x='272' y='62' font-size='12' font-weight='800' text-anchor='middle' fill='#C2410C'>올림</text><text x='272' y='78' font-size='11' font-weight='700' text-anchor='middle' fill='#94A3B8'>받아올림</text></svg>",
      "svgCap": "348 + 275: 일의 자리 8+5=13 → 3을 쓰고 1을 올려요. 십의 자리 4+7+1=12 → 2를 쓰고 1을 올려요. 답은 623."
     },
     "examples": [
      {
       "q": "456 + 287을 계산해 보세요.",
       "steps": [
        "일의 자리: 6 + 7 = 13 → 3을 쓰고, 1을 십의 자리로 올려요.",
        "십의 자리: 5 + 8 + 1(올린 수) = 14 → 4를 쓰고, 1을 백의 자리로 올려요.",
        "백의 자리: 4 + 2 + 1 = 7 → 7을 써요.",
        "어림해 보면 460 + 290 = 750이에요. 743과 비슷하니 맞아요."
       ],
       "answer": "743"
      },
      {
       "q": "502 - 268을 계산해 보세요.",
       "steps": [
        "일의 자리 2에서 8을 뺄 수 없어요. 그런데 십의 자리가 0이라서 바로 빌려올 수 없어요.",
        "백의 자리 5에서 1을 빌려오면 백의 자리는 4, 십의 자리는 10이 돼요.",
        "십의 자리 10에서 다시 1을 빌려주면 십의 자리는 9, 일의 자리는 12가 돼요.",
        "일의 자리 12 - 8 = 4, 십의 자리 9 - 6 = 3, 백의 자리 4 - 2 = 2 → 234예요."
       ],
       "answer": "234"
      }
     ],
     "mistakes": [
      "받아올림한 1을 윗자리에 더하지 않고 그냥 넘어가요. (356 + 178에서 십의 자리는 5 + 7 + 1 = 13이에요)",
      "십의 자리가 0일 때 백의 자리에서 일의 자리로 바로 빌려온다고 착각해요. 502 - 268처럼 0을 지나서 빌려오면 십의 자리는 9가 돼요.",
      "뺄셈에서 위 숫자가 아래 숫자보다 작아도 그냥 빼 버려요. (502 - 268에서 0 - 6을 6이라고 쓰는 실수)"
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "437 + 286을 계산하면 얼마일까요?",
       "options": [
        "623",
        "723",
        "613",
        "713"
       ],
       "answer": 1,
       "calc": "437+286",
       "why": "일의 자리 7+6=13 → 3을 쓰고 1을 올려요. 십의 자리 3+8+1=12 → 2를 쓰고 1을 올려요. 백의 자리 4+2+1=7 → 답은 723이에요."
      },
      {
       "type": "num",
       "q": "624 - 358을 계산하면 얼마일까요?",
       "answer": "266",
       "accept": [
        "266"
       ],
       "calc": "624-358",
       "why": "일의 자리 14-8=6(십의 자리에서 1을 빌려와요), 십의 자리 11-5=6(백의 자리에서 1을 빌려와요), 백의 자리 5-3=2 → 266이에요."
      },
      {
       "type": "mc",
       "q": "509 + 287 - 398을 계산하면 얼마일까요?",
       "options": [
        "398",
        "408",
        "298",
        "488"
       ],
       "answer": 0,
       "calc": "509+287-398",
       "why": "앞에서부터 차례로 계산해요. 509+287=796, 796-398=398이에요."
      },
      {
       "type": "ox",
       "q": "523 - 347의 차는 186이다.",
       "answer": false,
       "calc": "523-347==186",
       "why": "523-347은 일의 자리 13-7=6, 십의 자리 11-4=7, 백의 자리 4-3=1 → 176이에요. 186은 십의 자리에서 받아내림한 1을 빼지 않은 실수예요."
      }
     ],
     "videos": [
      {
       "id": "v3Q66eG3a6w",
       "title": "3학년 수학 / 덧셈과 뺄셈 / 2023.04.19.",
       "ch": "온학교",
       "ep": "2023.04.19 · EBS 온학교",
       "embed": true
      },
      {
       "id": "9sBqNWpvoMw",
       "title": "초등수학 3학년 1학기 1단원_덧셈과 뺄셈_① 받아올림이 없는 (세 자리 수)+(세 자리 수)",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 1단원 ① 받아올림이 없는 (세 자리 수)+(세 자리 수)",
       "embed": true
      },
      {
       "id": "p_HX_awFR2k",
       "title": "초등수학 3학년 1학기 1단원_덧셈과 뺄셈_⑤ 십의 자리에서 받아내림이 있는 (세 자리 수)-(세 자리 수)",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 1단원 ⑤ 십의 자리에서 받아내림",
       "embed": true
      }
     ]
    },
    {
     "id": "g3u2",
     "no": 2,
     "area": "도형",
     "title": "평면도형 (선분·각·직각삼각형·정사각형)",
     "sub": "선분·각·직각을 알고 직각삼각형·직사각형·정사각형 알아보기",
     "goal": "각의 크기는 변의 길이가 아니라 벌어진 정도임을 알고, 직각을 기준으로 도형을 분류할 수 있어요.",
     "concept": {
      "points": [
       "선분은 두 점을 곧게 이은 선, 반직선은 한 점에서 한쪽으로 끝없이 이은 선, 직선은 양쪽으로 끝없이 이은 선이에요.",
       "각은 한 점에서 시작하는 두 선분이 이루는 도형이고, 각의 크기는 두 변이 벌어진 정도로 정해요.",
       "직각은 종이의 모서리처럼 반듯하게 선 각(90°)이에요. 한 각이 직각인 삼각형은 직각삼각형, 네 각이 모두 직각인 사각형은 직사각형, 네 각이 직각이고 네 변의 길이가 같으면 정사각형이에요."
      ],
      "formula": {
       "title": "도형의 이름 정리",
       "lines": [
        "각의 크기는 변의 길이가 아니라 벌어진 정도예요",
        "직각삼각형 = 한 각이 직각인 삼각형",
        "직사각형 = 네 각이 모두 직각인 사각형",
        "정사각형 = 네 각이 모두 직각 + 네 변의 길이가 모두 같음"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='직각삼각형 직사각형 정사각형'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><polygon points='34,108 34,44 104,108' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='3'/><rect x='34' y='94' width='14' height='14' fill='none' stroke='#E0662A' stroke-width='2'/><text x='68' y='132' font-size='11.5' font-weight='800' text-anchor='middle' fill='#334155'>직각삼각형</text><rect x='128' y='56' width='84' height='52' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='3'/><rect x='128' y='94' width='14' height='14' fill='none' stroke='#E0662A' stroke-width='2'/><text x='170' y='132' font-size='11.5' font-weight='800' text-anchor='middle' fill='#334155'>직사각형</text><rect x='240' y='52' width='56' height='56' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='3'/><rect x='240' y='94' width='14' height='14' fill='none' stroke='#E0662A' stroke-width='2'/><text x='268' y='132' font-size='11.5' font-weight='800' text-anchor='middle' fill='#334155'>정사각형</text><text x='160' y='24' font-size='12' font-weight='800' text-anchor='middle' fill='#E0662A'>■ 표시 = 직각 (90°)</text></svg>",
      "svgCap": "직각 표시(작은 네모)가 있는지, 네 변의 길이가 같은지 차례로 확인해요."
     },
     "examples": [
      {
       "q": "네 각이 모두 직각이고 네 변의 길이가 모두 4cm로 같은 사각형의 이름은 무엇일까요?",
       "steps": [
        "네 각이 모두 직각이니까 직사각형의 조건을 만족해요.",
        "그런데 네 변의 길이까지 모두 같으므로 직사각형보다 더 좁은 이름이 붙어요.",
        "네 각이 직각이고 네 변이 모두 같으면 정사각형이에요."
       ],
       "answer": "정사각형"
      },
      {
       "q": "직각삼각형에서 직각을 낀 두 변의 길이가 5cm, 3cm이고 나머지 한 변이 6cm일 때, 세 변의 길이의 합은 몇 cm일까요?",
       "steps": [
        "세 변의 길이를 모두 더하면 돼요.",
        "5 + 3 = 8, 8 + 6 = 14예요."
       ],
       "answer": "14cm"
      }
     ],
     "mistakes": [
      "각의 크기를 변의 길이로 비교해요. 변이 길어도 두 변이 덜 벌어지면 각은 더 작아요.",
      "정사각형을 '네 변의 길이가 같은 사각형'으로만 기억해요. 네 각이 모두 직각이어야 정사각형이에요.",
      "직각이 없는 삼각형을 직각삼각형이라고 해요. 직각삼각형은 직각이 꼭 한 개 있어야 해요."
     ],
     "quiz": [
      {
       "type": "ox",
       "q": "각의 크기는 두 변이 벌어진 정도에 따라 달라진다.",
       "answer": true,
       "calc": "True",
       "why": "각의 크기는 변의 길이가 아니라 두 변이 벌어진 정도로 정해요. 종이 위에 크게 그린 각도 벌어짐이 작으면 작은 각이에요."
      },
      {
       "type": "mc",
       "q": "네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형은 무엇일까요?",
       "options": [
        "직사각형",
        "정사각형",
        "직각삼각형",
        "평행사변형"
       ],
       "answer": 1,
       "calc": "'정사각형'",
       "why": "네 각이 모두 직각이고 네 변의 길이까지 모두 같으면 정사각형이에요."
      },
      {
       "type": "num",
       "q": "한 변이 7cm인 정사각형의 네 변의 길이의 합은 몇 cm일까요?",
       "answer": "28",
       "accept": [
        "28",
        "28cm"
       ],
       "calc": "7*4",
       "why": "정사각형은 네 변의 길이가 모두 같아요. 7 × 4 = 28cm예요."
      },
      {
       "type": "ox",
       "q": "직각삼각형은 직각이 두 개 있는 삼각형이다.",
       "answer": false,
       "calc": "True and False",
       "why": "직각삼각형은 직각이 한 개 있는 삼각형이에요. 직각이 두 개 있으면 삼각형이 될 수 없어요."
      }
     ],
     "videos": [
      {
       "id": "qn2MV6zLBg0",
       "title": "3학년 수학 / 평면도형 / 2023.04.26.",
       "ch": "온학교",
       "ep": "2023.04.26 · EBS 온학교",
       "embed": true
      },
      {
       "id": "dP7GynHf3SI",
       "title": "초등수학 3학년 1학기 2단원_평면도형_① 선분, 반직선, 직선 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 2단원 ① 선분, 반직선, 직선",
       "embed": true
      },
      {
       "id": "9M5Bj6rHEg8",
       "title": "초등수학 3학년 1학기 2단원_평면도형_④ 직각삼각형 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 2단원 ④ 직각삼각형",
       "embed": true
      }
     ]
    },
    {
     "id": "g3u3",
     "no": 3,
     "area": "수·연산",
     "title": "나눗셈",
     "sub": "똑같이 나누기, 곱셈구구로 몫 구하기, 나머지가 있는 나눗셈",
     "goal": "똑같이 나누는 상황을 나눗셈으로 나타내고, 곱셈구구를 이용해 몫과 나머지를 구할 수 있어요.",
     "concept": {
      "points": [
       "나눗셈(÷)은 어떤 수를 똑같이 몇 묶음으로 나누거나 몇 개씩 묶는 것을 한 기호로 나타낸 거예요.",
       "곱셈과 나눗셈은 서로 반대예요. 4 × 6 = 24 → 24 ÷ 4 = 6, 24 ÷ 6 = 4.",
       "몫은 곱셈구구로 찾아요. □ × 4 = 24에서 □ = 6이므로 24 ÷ 4 = 6이에요. 똑같이 나누고 남으면 나머지라고 해요."
      ],
      "formula": {
       "title": "나눗셈의 원리",
       "lines": [
        "24 ÷ 4 = 6 → 24를 4묶음으로 나눈 한 묶음의 수",
        "4 × □ = 24 → 곱셈구구에서 □를 찾아요 (□ = 6)",
        "나머지는 나누는 수보다 작아요 (13 ÷ 4 = 3…1, 1 < 4)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='12개를 3묶음으로 나누면 4개씩'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><rect x='16' y='26' width='88' height='66' rx='12' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2.5'/><rect x='116' y='26' width='88' height='66' rx='12' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2.5'/><rect x='216' y='26' width='88' height='66' rx='12' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2.5'/><circle cx='38' cy='48' r='9' fill='#16A36A'/><circle cx='60' cy='48' r='9' fill='#16A36A'/><circle cx='82' cy='48' r='9' fill='#16A36A'/><circle cx='38' cy='72' r='9' fill='#16A36A'/><circle cx='138' cy='48' r='9' fill='#16A36A'/><circle cx='160' cy='48' r='9' fill='#16A36A'/><circle cx='182' cy='48' r='9' fill='#16A36A'/><circle cx='138' cy='72' r='9' fill='#16A36A'/><circle cx='238' cy='48' r='9' fill='#16A36A'/><circle cx='260' cy='48' r='9' fill='#16A36A'/><circle cx='282' cy='48' r='9' fill='#16A36A'/><circle cx='238' cy='72' r='9' fill='#16A36A'/><text x='160' y='124' font-size='17' font-weight='900' text-anchor='middle' fill='#141A38'>12 ÷ 3 = 4</text><text x='160' y='142' font-size='11' font-weight='700' text-anchor='middle' fill='#5A6690'>한 묶음에 4개씩</text></svg>",
      "svgCap": "12개를 3묶음으로 똑같이 나누면 한 묶음에 4개씩이에요."
     },
     "examples": [
      {
       "q": "24 ÷ 4의 몫을 구해 보세요.",
       "steps": [
        "몫은 '4 × □ = 24'에서 □를 찾는 것과 같아요.",
        "곱셈구구에서 4 × 6 = 24이므로 □ = 6이에요.",
        "따라서 24 ÷ 4 = 6이에요."
       ],
       "answer": "6"
      },
      {
       "q": "사탕 45개를 5명에게 똑같이 나누면 한 사람에게 몇 개씩 갈까요?",
       "steps": [
        "5 × □ = 45에서 □를 찾아요.",
        "5 × 9 = 45이므로 □ = 9예요.",
        "한 사람에게 9개씩 갑니다."
       ],
       "answer": "9개"
      }
     ],
     "mistakes": [
      "나누는 수와 몫의 자리를 바꿔요. 24 ÷ 4는 '4 × □ = 24'로 생각해서 몫이 6이에요.",
      "똑같이 나누지 않고 한 묶음만 크게 만들어요. 나눗셈은 모든 묶음의 수가 같아야 해요.",
      "나머지가 나누는 수보다 커요. 13 ÷ 4에서 4씩 3묶음(12개)을 빼면 1이 남는데, 이 1은 4보다 작아야 나눗셈이 끝난 거예요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "32 ÷ 4 = ?",
       "options": [
        "6",
        "7",
        "8",
        "9"
       ],
       "answer": 2,
       "calc": "32//4",
       "why": "4 × □ = 32인 □를 곱셈구구에서 찾으면 4 × 8 = 32이므로 몫은 8이에요."
      },
      {
       "type": "num",
       "q": "54 ÷ 6의 몫은 얼마일까요?",
       "answer": "9",
       "accept": [
        "9"
       ],
       "calc": "54//6",
       "why": "6 × 9 = 54이므로 54 ÷ 6 = 9예요."
      },
      {
       "type": "mc",
       "q": "17 ÷ 5의 몫과 나머지로 알맞은 것은?",
       "options": [
        "3…2",
        "2…3",
        "3…1",
        "4…2"
       ],
       "answer": 0,
       "calc": "(17//5, 17%5)",
       "why": "5 × 3 = 15이고 17 - 15 = 2예요. 나머지 2는 나누는 수 5보다 작으므로 몫 3, 나머지 2가 맞아요."
      },
      {
       "type": "ox",
       "q": "곱셈과 나눗셈은 서로 반대되는 계산이다.",
       "answer": true,
       "calc": "True",
       "why": "3 × 4 = 12이면 12 ÷ 3 = 4, 12 ÷ 4 = 3이에요. 곱셈과 나눗셈은 서로 반대예요."
      }
     ],
     "videos": [
      {
       "id": "hXE54fZKxlY",
       "title": "초등 수학 개념잡기 - 04강 나눗셈의 원리    _#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 04강 ①",
       "embed": false
      },
      {
       "id": "CSwducoGDq4",
       "title": "초등수학 3학년 1학기 3단원_나눗셈_① 전체를 똑같이 몇 묶음으로 나누어보기",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 3단원 ① 똑같이 몇 묶음으로 나누기",
       "embed": true
      },
      {
       "id": "ORY1pq9KQ0M",
       "title": "[초등 3학년 | 수학] 나눗셈을 알아볼까요? | 나눗셈 | 나누기 | 수와 연산",
       "ch": "밀크티타임",
       "ep": "3학년 나눗셈을 알아볼까요",
       "embed": true
      }
     ]
    },
    {
     "id": "g3u4",
     "no": 4,
     "area": "수·연산",
     "title": "곱셈 (두 자리 수)",
     "sub": "(몇십)×(몇), (몇십몇)×(몇), (몇십몇)×(몇십몇)",
     "goal": "두 자리 수의 곱셈을 자리별로 나누어 곱한 뒤 더해서 계산할 수 있어요.",
     "concept": {
      "points": [
       "(몇십) × (몇)은 (몇 × 몇)을 계산한 뒤 0을 하나 붙여요. 30 × 3 → 3 × 3 = 9 → 90.",
       "(몇십몇) × (몇)은 십의 자리와 일의 자리로 나누어 곱하고 더해요. 23 × 4 = 20 × 4 + 3 × 4 = 80 + 12 = 92.",
       "(몇십몇) × (몇십몇)은 네 가지 곱(십×십, 십×일, 일×십, 일×일)을 더하거나, (몇십몇)×(몇십)과 (몇십몇)×(몇)을 더해요. 34 × 26 = 34 × 20 + 34 × 6."
      ],
      "formula": {
       "title": "두 자리 수 곱셈",
       "lines": [
        "30 × 3 = (3 × 3) × 10 = 90",
        "23 × 4 = 20 × 4 + 3 × 4 = 80 + 12 = 92",
        "34 × 26 = 34 × 20 + 34 × 6 = 680 + 204 = 884"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='23 곱하기 14 넓이 모형'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><rect x='46' y='26' width='200' height='50' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2'/><rect x='246' y='26' width='30' height='50' fill='#FFE7C2' stroke='#E0662A' stroke-width='2'/><rect x='46' y='76' width='200' height='40' fill='#E4F8EE' stroke='#16A36A' stroke-width='2'/><rect x='246' y='76' width='30' height='40' fill='#FFE0EC' stroke='#D6457A' stroke-width='2'/><text x='146' y='56' font-size='15' font-weight='900' text-anchor='middle' fill='#1E3A8A'>20 × 10 = 200</text><text x='261' y='56' font-size='12' font-weight='900' text-anchor='middle' fill='#C2410C'>30</text><text x='146' y='101' font-size='15' font-weight='900' text-anchor='middle' fill='#0B6B48'>20 × 4 = 80</text><text x='261' y='101' font-size='12' font-weight='900' text-anchor='middle' fill='#9D174D'>12</text><text x='160' y='136' font-size='13' font-weight='900' text-anchor='middle' fill='#141A38'>23 × 14 = 200 + 30 + 80 + 12 = 322</text><text x='160' y='18' font-size='11' font-weight='800' text-anchor='middle' fill='#5A6690'>가로 23, 세로 14</text></svg>",
      "svgCap": "23 × 14는 직사각형을 네 조각으로 나누어 각 넓이를 더한 것과 같아요."
     },
     "examples": [
      {
       "q": "47 × 3을 계산해 보세요.",
       "steps": [
        "47을 40과 7로 나눠요.",
        "40 × 3 = 120, 7 × 3 = 21이에요.",
        "120 + 21 = 141이에요."
       ],
       "answer": "141"
      },
      {
       "q": "34 × 26을 계산해 보세요.",
       "steps": [
        "34 × 26 = 34 × 20 + 34 × 6으로 나눠요.",
        "34 × 20 = 680이에요(34 × 2 = 68에 0을 하나 붙여요).",
        "34 × 6 = 204예요(30 × 6 = 180, 4 × 6 = 24, 180 + 24 = 204).",
        "680 + 204 = 884예요."
       ],
       "answer": "884"
      }
     ],
     "mistakes": [
      "십의 자리 곱의 자리를 맞추지 않아요. 34 × 26에서 34 × 20 = 680은 일의 자리 0부터 써야 해요.",
      "0 붙이기를 잊어요. 40 × 3은 12가 아니라 120이에요.",
      "(몇십몇) × (몇십몇)에서 네 곱 중 하나를 빼먹어요. 23 × 14는 200 + 30 + 80 + 12 네 조각을 모두 더해야 해요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "40 × 7 = ?",
       "options": [
        "280",
        "240",
        "210",
        "28"
       ],
       "answer": 0,
       "calc": "40*7",
       "why": "4 × 7 = 28을 계산하고 0을 하나 붙이면 280이에요."
      },
      {
       "type": "num",
       "q": "36 × 4 = ?",
       "answer": "144",
       "accept": [
        "144"
       ],
       "calc": "36*4",
       "why": "30 × 4 = 120, 6 × 4 = 24, 120 + 24 = 144예요."
      },
      {
       "type": "mc",
       "q": "23 × 15 = ?",
       "options": [
        "345",
        "315",
        "335",
        "305"
       ],
       "answer": 0,
       "calc": "23*15",
       "why": "23 × 10 = 230, 23 × 5 = 115, 230 + 115 = 345예요."
      },
      {
       "type": "ox",
       "q": "52 × 3은 50 × 3 + 2 × 3으로 구할 수 있다.",
       "answer": true,
       "calc": "50*3+2*3==52*3",
       "why": "52를 50과 2로 나누어 각각 3을 곱한 뒤 더하면 150 + 6 = 156으로 52 × 3과 같아요."
      }
     ],
     "videos": [
      {
       "id": "CJqY3EMfYSo",
       "title": "초등 수학 개념잡기 - 03강 곱셈의 계산 원리_#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 03강 ①",
       "embed": false
      },
      {
       "id": "8F63V2_1c20",
       "title": "초등수학 3학년 1학기 4단원_곱셈_② 곱이 두 자리 수인 (몇십 몇)×(몇)을 구하기",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 4단원 ② 곱이 두 자리 수인 (몇십 몇)×(몇)",
       "embed": true
      },
      {
       "id": "5ZXRCuGBRuM",
       "title": "초등수학 3학년 2학기 1단원_곱셈_⑦ 올림이 여러 번 있는 (몇십몇)×(몇십몇)",
       "ch": "수학공장 Math Factory",
       "ep": "3-2 1단원 ⑦ 올림이 여러 번 있는 (몇십몇)×(몇십몇)",
       "embed": true
      }
     ]
    },
    {
     "id": "g3u5",
     "no": 5,
     "area": "측정",
     "title": "길이와 시간",
     "sub": "1cm=10mm, 1m=100cm, 1km=1000m · 1분=60초, 1시간=60분",
     "goal": "길이와 시간의 단위를 서로 바꾸고, 단위를 맞추어 합과 차를 계산할 수 있어요.",
     "concept": {
      "points": [
       "길이: 1cm = 10mm, 1m = 100cm, 1km = 1000m예요.",
       "시간: 1분 = 60초, 1시간 = 60분, 1일 = 24시간이에요.",
       "단위가 다르면 같은 단위로 바꾼 뒤 계산하고, 시간은 60씩 묶어서 '몇 시 몇 분'으로 나타내요."
      ],
      "formula": {
       "title": "단위 바꾸기",
       "lines": [
        "1cm = 10mm, 1m = 100cm, 1km = 1000m",
        "1시간 = 60분, 1분 = 60초, 1일 = 24시간",
        "2cm 7mm + 1cm 8mm = 27mm + 18mm = 45mm = 4cm 5mm"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='자로 잰 3cm 4mm'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><rect x='20' y='52' width='280' height='46' rx='6' fill='#FFF8E1' stroke='#E0A100' stroke-width='2'/><g stroke='#7C4A03' stroke-width='1.5'><line x1='34' y1='52' x2='34' y2='70'/><line x1='76' y1='52' x2='76' y2='62'/><line x1='118' y1='52' x2='118' y2='62'/><line x1='160' y1='52' x2='160' y2='62'/><line x1='202' y1='52' x2='202' y2='62'/><line x1='244' y1='52' x2='244' y2='62'/><line x1='286' y1='52' x2='286' y2='70'/></g><text x='34' y='94' font-size='11' font-weight='800' text-anchor='middle' fill='#7C4A03'>0</text><text x='76' y='94' font-size='11' font-weight='800' text-anchor='middle' fill='#7C4A03'>1</text><text x='118' y='94' font-size='11' font-weight='800' text-anchor='middle' fill='#7C4A03'>2</text><text x='160' y='94' font-size='11' font-weight='800' text-anchor='middle' fill='#7C4A03'>3</text><text x='202' y='94' font-size='11' font-weight='800' text-anchor='middle' fill='#7C4A03'>4</text><text x='244' y='94' font-size='11' font-weight='800' text-anchor='middle' fill='#7C4A03'>5</text><text x='286' y='94' font-size='11' font-weight='800' text-anchor='middle' fill='#7C4A03'>6</text><rect x='34' y='30' width='144' height='10' rx='5' fill='#2F6BFF'/><text x='106' y='26' font-size='12' font-weight='900' text-anchor='middle' fill='#2F6BFF'>3cm 4mm</text><line x1='178' y1='35' x2='178' y2='122' stroke='#E0662A' stroke-width='2' stroke-dasharray='4 3'/><text x='178' y='138' font-size='12' font-weight='900' text-anchor='middle' fill='#C2410C'>3cm 4mm = 34mm</text></svg>",
      "svgCap": "1cm는 10mm이므로 3cm 4mm는 30mm + 4mm = 34mm예요."
     },
     "examples": [
      {
       "q": "2cm 7mm + 1cm 8mm를 계산해 보세요.",
       "steps": [
        "mm로 바꾸면 2cm 7mm = 27mm, 1cm 8mm = 18mm예요.",
        "27 + 18 = 45mm예요.",
        "45mm = 40mm + 5mm = 4cm 5mm예요."
       ],
       "answer": "4cm 5mm"
      },
      {
       "q": "오후 2시 40분에서 55분이 지나면 몇 시 몇 분일까요?",
       "steps": [
        "2시 40분에 55분을 더하면 2시 95분이에요.",
        "60분이 모이면 1시간이에요. 95분 = 1시간 35분이에요.",
        "2시 + 1시간 35분 = 3시 35분이에요."
       ],
       "answer": "3시 35분"
      }
     ],
     "mistakes": [
      "1cm를 100mm로 잘못 알아요. 1cm = 10mm예요.",
      "시간을 100씩 묶어요. 시간은 60씩 묶어서 2시 95분 → 3시 35분이 돼요.",
      "단위를 바꾸지 않고 숫자만 더해요. 2cm + 30mm를 32cm라고 쓰면 안 돼요."
     ],
     "quiz": [
      {
       "type": "num",
       "q": "3cm는 몇 mm일까요?",
       "answer": "30",
       "accept": [
        "30",
        "30mm"
       ],
       "calc": "3*10",
       "why": "1cm = 10mm이므로 3cm = 3 × 10 = 30mm예요."
      },
      {
       "type": "mc",
       "q": "2km는 몇 m일까요?",
       "options": [
        "20",
        "200",
        "2000",
        "20000"
       ],
       "answer": 2,
       "calc": "2*1000",
       "why": "1km = 1000m이므로 2km = 2 × 1000 = 2000m예요."
      },
      {
       "type": "mc",
       "q": "오후 1시 50분에서 25분이 지나면 몇 시 몇 분일까요?",
       "options": [
        "2시 15분",
        "2시 25분",
        "1시 75분",
        "3시 15분"
       ],
       "answer": 0,
       "calc": "'%d시 %d분' % divmod(1*60+50+25, 60)",
       "why": "1시 50분 + 25분 = 1시 75분이에요. 75분 = 1시간 15분이므로 2시 15분이에요."
      },
      {
       "type": "ox",
       "q": "1시간은 100분이다.",
       "answer": false,
       "calc": "60==100",
       "why": "1시간은 60분이에요. 100초는 1분 40초예요."
      }
     ],
     "videos": [
      {
       "id": "rY3TbfdoIqw",
       "title": "초등 수학 개념잡기 - 16강 길이와 시간 알고, 합과 차 구하기  _#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 16강 ①",
       "embed": false
      },
      {
       "id": "PP0KQVsLuek",
       "title": "초등수학 3학년 1학기 5단원_길이와 시간_① 1cm보다 작은 단위, 1mm",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 5단원 ① 1cm보다 작은 단위, 1mm",
       "embed": true
      },
      {
       "id": "3TtUM3Aw3hM",
       "title": "초등수학 3학년 1학기 5단원_길이와 시간_② 1m보다 큰 단위, 1km",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 5단원 ② 1m보다 큰 단위, 1km",
       "embed": true
      }
     ]
    },
    {
     "id": "g3u6",
     "no": 6,
     "area": "수·연산",
     "title": "분수와 소수",
     "sub": "똑같이 나눈 것 중 몇 → 분수, 0.1 = 1/10",
     "goal": "전체를 똑같이 나눈 부분을 분수로, 0.1 단위의 크기를 소수로 나타낼 수 있어요.",
     "concept": {
      "points": [
       "분수는 전체를 똑같이 나눈 것 중 몇 부분인지를 나타내요. 1/4은 전체를 4등분한 것 중 1개예요.",
       "분자가 분모보다 작으면 진분수, 분자가 분모보다 크거나 같으면 가분수예요.",
       "소수: 0.1은 1/10, 0.01은 1/100이에요. 0.1이 3개면 0.3, 1/10이 3개면 3/10이에요."
      ],
      "formula": {
       "title": "분수와 소수",
       "lines": [
        "1/4 = 전체를 4등분한 것 중 1개",
        "0.1 = 1/10, 0.01 = 1/100",
        "3/10 = 0.3, 25/100 = 0.25, 7/100 = 0.07"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='10칸 중 3칸 색칠 = 3/10 = 0.3'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#94A3B8' stroke-width='1.5' fill='#FFFFFF'><rect x='16' y='30' width='28' height='56'/><rect x='44' y='30' width='28' height='56'/><rect x='72' y='30' width='28' height='56'/><rect x='100' y='30' width='28' height='56'/><rect x='128' y='30' width='28' height='56'/><rect x='156' y='30' width='28' height='56'/><rect x='184' y='30' width='28' height='56'/><rect x='212' y='30' width='28' height='56'/><rect x='240' y='30' width='28' height='56'/><rect x='268' y='30' width='28' height='56'/></g><rect x='16' y='30' width='84' height='56' fill='#7B3FD8' opacity='0.85'/><text x='20' y='20' font-size='11' font-weight='800' fill='#7B3FD8'>1</text><text x='160' y='116' font-size='17' font-weight='900' text-anchor='middle' fill='#141A38'>3/10 = 0.3</text><text x='160' y='138' font-size='11.5' font-weight='700' text-anchor='middle' fill='#5A6690'>10칸 중 3칸을 색칠했어요</text></svg>",
      "svgCap": "전체를 10등분한 것 중 3개는 분수로 3/10, 소수로 0.3이에요."
     },
     "examples": [
      {
       "q": "전체를 8등분한 것 중 5개를 분수로 나타내 보세요.",
       "steps": [
        "전체를 똑같이 8등분했으므로 분모는 8이에요.",
        "그중 5개를 색칠했으므로 분자는 5예요.",
        "분수로 5/8이에요. 5가 8보다 작으니 진분수예요."
       ],
       "answer": "5/8"
      },
      {
       "q": "0.7을 분수로 나타내 보세요.",
       "steps": [
        "0.1은 1/10이에요.",
        "0.7은 0.1이 7개이므로 1/10이 7개예요.",
        "그래서 7/10이에요."
       ],
       "answer": "7/10"
      }
     ],
     "mistakes": [
      "똑같이 나누지 않은 조각을 분수로 써요. 조각의 크기가 다르면 분수로 나타낼 수 없어요.",
      "소수와 분수의 자리를 헷갈려요. 0.07은 7/100이고, 0.7은 7/10이에요.",
      "분모와 분자를 거꾸로 써요. 8등분한 것 중 5개는 5/8이에요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "전체를 6등분한 것 중 2개를 분수로 나타내면?",
       "options": [
        "2/6",
        "6/2",
        "2/8",
        "1/6"
       ],
       "answer": 0,
       "calc": "Fraction(2,6)",
       "why": "전체를 6등분했으니 분모는 6, 그중 2개이니 분자는 2 → 2/6이에요. 약분하면 1/3과 같아요."
      },
      {
       "type": "ox",
       "q": "분자가 분모보다 큰 분수를 진분수라고 한다.",
       "answer": false,
       "calc": "True and False",
       "why": "분자가 분모보다 작은 분수가 진분수예요. 분자가 분모보다 크거나 같으면 가분수예요."
      },
      {
       "type": "num",
       "q": "0.1이 7개이면 얼마일까요? (소수로)",
       "answer": "0.7",
       "accept": [
        "0.7"
       ],
       "calc": "Fraction(7,10)",
       "why": "0.1이 7개면 0.7이에요. 분수로는 7/10이에요."
      },
      {
       "type": "mc",
       "q": "다음 중 가분수는 무엇일까요?",
       "options": [
        "3/5",
        "4/4",
        "2/7",
        "1/2"
       ],
       "answer": 1,
       "calc": "'4/4'",
       "why": "4/4는 분자 4가 분모 4와 같아서 가분수예요. 3/5, 2/7, 1/2은 분자가 분모보다 작은 진분수예요."
      }
     ],
     "videos": [
      {
       "id": "WptGW1txi7g",
       "title": "초등 수학 개념잡기 - 06강 분수 이해하기   _#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 06강 ①",
       "embed": false
      },
      {
       "id": "nbiOWyf4rXw",
       "title": "초등 수학 개념잡기 - 07강 소수 이해하기   _#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 07강 ①",
       "embed": false
      },
      {
       "id": "ueq6aMuor8M",
       "title": "초등수학 3학년 1학기 6단원_분수와 소수_⑥ 소수 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "3-1 6단원 ⑥ 소수 알아보기",
       "embed": true
      }
     ]
    }
   ]
  },
  {
   "id": "g4",
   "label": "초4",
   "full": "초등 4학년",
   "color": "#2F6BFF",
   "soft": "#E9EFFF",
   "tagline": "큰 수·각도·세 자리 곱셈과 나눗셈·분수와 소수 계산·규칙과 그래프",
   "areas": [
    {
     "name": "수·연산",
     "color": "#2F6BFF"
    },
    {
     "name": "도형",
     "color": "#E0662A"
    },
    {
     "name": "규칙성",
     "color": "#7B3FD8"
    }
   ],
   "units": [
    {
     "id": "g4u1",
     "no": 1,
     "area": "수·연산",
     "title": "큰 수",
     "sub": "만·억·조, 자리값, 큰 수 읽기와 크기 비교",
     "goal": "만·억·조 단위를 알고, 큰 수를 읽고 쓰며 크기를 비교할 수 있어요.",
     "concept": {
      "points": [
       "1000이 10개면 1만, 1만이 10개면 10만 … 1만이 10000개면 1억, 1억이 10000개면 1조예요.",
       "같은 숫자라도 어느 자리에 있느냐에 따라 값이 달라요. 2534에서 2는 2000, 5는 500을 나타내요.",
       "큰 수는 오른쪽부터 네 자리씩 끊어 '만', '억', '조'를 붙여 읽어요. 4635만 2718처럼요."
      ],
      "formula": {
       "title": "큰 수의 단위",
       "lines": [
        "1만 = 10000 (0이 4개)",
        "1억 = 10000만 = 100000000 (0이 8개)",
        "1조 = 10000억 = 1000000000000 (0이 12개)",
        "4자리씩 끊어 만 → 억 → 조를 붙여 읽어요"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='4635만 2718 자리표'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g font-size='11' font-weight='800' text-anchor='middle' fill='#5A6690'><text x='38' y='30'>천만</text><text x='72' y='30'>백만</text><text x='106' y='30'>십만</text><text x='140' y='30'>만</text><text x='188' y='30'>천</text><text x='222' y='30'>백</text><text x='256' y='30'>십</text><text x='290' y='30'>일</text></g><rect x='18' y='40' width='252' height='52' rx='10' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2'/><line x1='158' y1='40' x2='158' y2='92' stroke='#2F6BFF' stroke-width='2' stroke-dasharray='4 3'/><g font-size='24' font-weight='900' text-anchor='middle' fill='#141A38'><text x='38' y='76'>4</text><text x='72' y='76'>6</text><text x='106' y='76'>3</text><text x='140' y='76'>5</text><text x='188' y='76'>2</text><text x='222' y='76'>7</text><text x='256' y='76'>1</text><text x='290' y='76'>8</text></g><text x='160' y='122' font-size='16' font-weight='900' text-anchor='middle' fill='#2F6BFF'>4635만 2718</text><text x='160' y='140' font-size='11' font-weight='700' text-anchor='middle' fill='#5A6690'>네 자리씩 끊어 읽어요</text></svg>",
      "svgCap": "오른쪽부터 네 자리씩 끊으면 4635 / 2718 → '4635만 2718'로 읽어요."
     },
     "examples": [
      {
       "q": "1000이 235개인 수를 구해 보세요.",
       "steps": [
        "1000이 235개면 1000 × 235와 같아요.",
        "235에 0을 세 개 붙이면 235000이에요.",
        "네 자리씩 끊으면 23만 5000이에요."
       ],
       "answer": "235000"
      },
      {
       "q": "5472만 3000을 숫자로 써 보세요.",
       "steps": [
        "'5472만'은 5472 뒤에 0을 네 개 붙인 54720000이에요.",
        "여기에 3000을 더하면 54723000이에요."
       ],
       "answer": "54723000"
      }
     ],
     "mistakes": [
      "0의 개수를 잘못 세요. 1만은 0이 4개, 1억은 0이 8개, 1조는 0이 12개예요.",
      "네 자리씩 끊지 않고 세 자리씩 끊어 읽어요. 12345678은 1234만 5678로 읽어요.",
      "큰 수의 크기를 비교할 때 맨 앞 숫자만 봐요. 자리 수가 많은 수가 더 큰 수예요. (9999 < 10000)"
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "1000이 47개인 수는 무엇일까요?",
       "options": [
        "4700",
        "47000",
        "407000",
        "470000"
       ],
       "answer": 1,
       "calc": "1000*47",
       "why": "47에 0을 세 개 붙이면 47000이에요."
      },
      {
       "type": "mc",
       "q": "1억은 1만이 몇 개인가요?",
       "options": [
        "10",
        "100",
        "1000",
        "10000"
       ],
       "answer": 3,
       "calc": "100000000//10000",
       "why": "1만이 10000개 모이면 1억이에요. 10000 × 10000 = 100000000이에요."
      },
      {
       "type": "num",
       "q": "3050만을 숫자로 쓰면 얼마일까요?",
       "answer": "30500000",
       "accept": [
        "30500000",
        "30,500,000"
       ],
       "calc": "3050*10000",
       "why": "3050 뒤에 0을 네 개 붙이면 30500000이에요."
      },
      {
       "type": "ox",
       "q": "9999는 10000보다 크다.",
       "answer": false,
       "calc": "9999>10000",
       "why": "9999는 네 자리 수, 10000은 다섯 자리 수예요. 자리 수가 많은 10000이 더 커요."
      }
     ],
     "videos": [
      {
       "id": "k_g7sBJ3fBg",
       "title": "초등 수학 개념잡기 - 01강 네자리수와 큰 수_#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 01강 ①",
       "embed": false
      },
      {
       "id": "4tNpGxXRsp4",
       "title": "초등수학 4학년 1학기 1단원_큰 수_③ 십만, 백만, 천만을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "4-1 1단원 ③ 십만, 백만, 천만",
       "embed": true
      },
      {
       "id": "-QHI2PxxDPA",
       "title": "[초등 4학년 | 수학] 십만, 백만, 천만을 알아볼까요 | 십만, 백만, 천만 | 수와 연산 | 큰 수",
       "ch": "밀크티타임",
       "ep": "4학년 십만, 백만, 천만을 알아볼까요",
       "embed": true
      }
     ]
    },
    {
     "id": "g4u2",
     "no": 2,
     "area": "도형",
     "title": "각도",
     "sub": "예각·직각·둔각·평각, 각도기로 재기, 삼각형·사각형의 각의 합",
     "goal": "각의 종류를 알고, 삼각형의 세 각의 합이 180°, 사각형의 네 각의 합이 360°임을 이용해 모르는 각을 구할 수 있어요.",
     "concept": {
      "points": [
       "각도는 각의 크기를 나타내는 단위(°)예요. 반직선을 한 바퀴 돌리면 360°예요.",
       "예각은 90°보다 작은 각, 직각은 90°, 둔각은 90°보다 크고 180°보다 작은 각, 평각은 180°예요.",
       "삼각형의 세 각의 합은 180°, 사각형의 네 각의 합은 360°예요."
      ],
      "formula": {
       "title": "각도 정리",
       "lines": [
        "예각 < 90°(직각) < 둔각 < 180°(평각)",
        "삼각형 세 각의 합 = 180°",
        "사각형 네 각의 합 = 360°",
        "모르는 각 = 전체 합 - 아는 각들의 합"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='예각 직각 둔각'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#2F6BFF' stroke-width='3' fill='none'><path d='M24 108 L92 108'/><path d='M24 108 L76 62'/></g><path d='M52 108 A28 28 0 0 0 45 89' fill='none' stroke='#E0662A' stroke-width='2.5'/><text x='58' y='134' font-size='12' font-weight='800' text-anchor='middle' fill='#334155'>예각 (45°)</text><g stroke='#16A36A' stroke-width='3' fill='none'><path d='M112 108 L180 108'/><path d='M112 108 L112 40'/></g><rect x='112' y='94' width='14' height='14' fill='none' stroke='#0B6B48' stroke-width='2.5'/><text x='146' y='134' font-size='12' font-weight='800' text-anchor='middle' fill='#334155'>직각 (90°)</text><g stroke='#7B3FD8' stroke-width='3' fill='none'><path d='M200 108 L268 108'/><path d='M200 108 L230 46'/></g><path d='M230 108 A30 30 0 0 0 214 66' fill='none' stroke='#5B21B6' stroke-width='2.5'/><text x='238' y='134' font-size='12' font-weight='800' text-anchor='middle' fill='#334155'>둔각 (135°)</text><text x='160' y='24' font-size='12' font-weight='800' text-anchor='middle' fill='#5A6690'>각의 크기는 두 변이 벌어진 정도</text></svg>",
      "svgCap": "벌어짐이 90°이면 직각, 그보다 작으면 예각, 크고 180°보다 작으면 둔각이에요."
     },
     "examples": [
      {
       "q": "삼각형의 두 각이 65°, 48°일 때 나머지 한 각은 몇 도일까요?",
       "steps": [
        "삼각형의 세 각의 합은 180°예요.",
        "아는 두 각을 더하면 65 + 48 = 113°예요.",
        "180 - 113 = 67°예요."
       ],
       "answer": "67°"
      },
      {
       "q": "사각형의 세 각이 110°, 80°, 70°일 때 나머지 한 각은 몇 도일까요?",
       "steps": [
        "사각형의 네 각의 합은 360°예요.",
        "아는 세 각을 더하면 110 + 80 + 70 = 260°예요.",
        "360 - 260 = 100°예요."
       ],
       "answer": "100°"
      }
     ],
     "mistakes": [
      "각도기의 안쪽 눈금과 바깥쪽 눈금을 바꿔 읽어요. 90°보다 큰 각인지 작은 각인지 먼저 확인해요.",
      "삼각형과 사각형의 각의 합을 바꿔 기억해요. 삼각형은 180°, 사각형은 360°예요.",
      "각도기의 중심을 각의 꼭짓점에 맞추지 않아요. 중심과 꼭짓점, 0° 선과 한 변을 꼭 맞춰요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "90°보다 크고 180°보다 작은 각은 무엇일까요?",
       "options": [
        "예각",
        "직각",
        "둔각",
        "평각"
       ],
       "answer": 2,
       "calc": "'둔각'",
       "why": "90°보다 크고 180°보다 작은 각은 둔각이에요."
      },
      {
       "type": "num",
       "q": "삼각형의 두 각이 72°, 55°일 때 나머지 한 각은 몇 도일까요?",
       "answer": "53",
       "accept": [
        "53",
        "53°",
        "53도"
       ],
       "calc": "180-72-55",
       "why": "180 - 72 - 55 = 53°예요."
      },
      {
       "type": "mc",
       "q": "사각형의 세 각이 120°, 90°, 75°일 때 나머지 한 각은 몇 도일까요?",
       "options": [
        "65°",
        "75°",
        "85°",
        "95°"
       ],
       "answer": 1,
       "calc": "360-120-90-75",
       "why": "360 - (120 + 90 + 75) = 360 - 285 = 75°예요."
      },
      {
       "type": "ox",
       "q": "삼각형의 세 각의 크기의 합은 360°이다.",
       "answer": false,
       "calc": "180==360",
       "why": "삼각형의 세 각의 합은 180°이고, 사각형의 네 각의 합이 360°예요."
      }
     ],
     "videos": [
      {
       "id": "T_uGYHVEC4A",
       "title": "4학년 수학(5월 4일) 각도",
       "ch": "온학교",
       "ep": "2023.05.04 · EBS 온학교",
       "embed": true
      },
      {
       "id": "FL69xJrVnd0",
       "title": "초등수학 4학년 1학기 2단원_각도_② 각의 크기를 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "4-1 2단원 ② 각의 크기를 알아보기",
       "embed": true
      },
      {
       "id": "1eeglGJWXZw",
       "title": "초등수학 4학년 1학기 2단원_각도_④ 예각과 둔각을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "4-1 2단원 ④ 예각과 둔각",
       "embed": true
      }
     ]
    },
    {
     "id": "g4u3",
     "no": 3,
     "area": "수·연산",
     "title": "곱셈과 나눗셈 (세 자리 수)",
     "sub": "(세 자리 수)×(두 자리 수), (세 자리 수)÷(두 자리 수)",
     "goal": "(세 자리 수)×(두 자리 수)와 (세 자리 수)÷(두 자리 수)를 어림하여 계산하고 나머지를 확인할 수 있어요.",
     "concept": {
      "points": [
       "(세 자리 수) × (두 자리 수)는 (세 자리 수) × (몇십)과 (세 자리 수) × (몇)을 따로 구해서 더해요. 316 × 24 = 316 × 20 + 316 × 4.",
       "(몇십)으로 나눌 때는 나누어지는 수와 나누는 수의 0을 같은 수만큼 지우면 계산이 쉬워요. 540 ÷ 30 = 54 ÷ 3 = 18.",
       "(세 자리 수) ÷ (두 자리 수)는 '나누는 수 × □'가 나누어지는 수보다 작거나 같도록 가장 큰 □를 찾고, 빼서 나머지를 구해요. 나머지는 나누는 수보다 작아야 해요."
      ],
      "formula": {
       "title": "계산 방법",
       "lines": [
        "316 × 24 = 316 × 20 + 316 × 4 = 6320 + 1264 = 7584",
        "540 ÷ 30 = 54 ÷ 3 = 18 (0을 같은 수만큼 지우기)",
        "187 ÷ 24 → 24 × 7 = 168, 187 - 168 = 19 → 몫 7, 나머지 19",
        "확인: 24 × 7 + 19 = 187, 나머지 19 < 24"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='187 나누기 24 세로셈'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><text x='48' y='64' font-size='19' font-weight='900' text-anchor='middle' fill='#141A38'>24</text><text x='76' y='64' font-size='19' font-weight='900' fill='#94A3B8'>)</text><text x='142' y='64' font-size='23' font-weight='900' text-anchor='middle' fill='#141A38'>1 8 7</text><text x='170' y='32' font-size='20' font-weight='900' text-anchor='middle' fill='#2F6BFF'>7</text><line x1='96' y1='42' x2='188' y2='42' stroke='#2F6BFF' stroke-width='2.5'/><text x='142' y='88' font-size='20' font-weight='900' text-anchor='middle' fill='#E0662A'>1 6 8</text><line x1='104' y1='97' x2='180' y2='97' stroke='#141A38' stroke-width='2.5'/><text x='142' y='124' font-size='20' font-weight='900' text-anchor='middle' fill='#16A36A'>1 9</text><text x='204' y='40' font-size='12' font-weight='800' fill='#2F6BFF'>몫 7</text><text x='204' y='66' font-size='12' font-weight='800' fill='#E0662A'>24 × 7 = 168</text><text x='204' y='92' font-size='12' font-weight='800' fill='#16A36A'>나머지 19</text><text x='204' y='118' font-size='11' font-weight='700' fill='#5A6690'>19 &lt; 24 ✓</text></svg>",
      "svgCap": "187 ÷ 24: 24 × 7 = 168을 빼면 나머지가 19예요. 나머지 19는 24보다 작으니 몫은 7이에요."
     },
     "examples": [
      {
       "q": "316 × 24를 계산해 보세요.",
       "steps": [
        "316 × 20 = 6320이에요(316 × 2 = 632에 0을 하나 붙여요).",
        "316 × 4 = 1264예요(300 × 4 = 1200, 16 × 4 = 64).",
        "6320 + 1264 = 7584예요."
       ],
       "answer": "7584"
      },
      {
       "q": "187 ÷ 24의 몫과 나머지를 구해 보세요.",
       "steps": [
        "24 × 7 = 168이고, 24 × 8 = 192라서 187보다 커요. 그래서 몫은 7이에요.",
        "187 - 168 = 19예요.",
        "나머지 19는 나누는 수 24보다 작으니 맞아요. 확인: 24 × 7 + 19 = 187."
       ],
       "answer": "몫 7, 나머지 19"
      }
     ],
     "mistakes": [
      "316 × 24에서 316 × 2 = 632를 그대로 쓰고 0을 붙이지 않아요. 316 × 20 = 6320이에요.",
      "몫을 너무 크게 잡아 뺐더니 나머지가 나누는 수보다 커져요. 나머지는 나누는 수보다 작아야 해요.",
      "540 ÷ 30에서 0을 지운 뒤 다시 0을 붙여 180이라고 해요. 54 ÷ 3 = 18이 그대로 답이에요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "213 × 32 = ?",
       "options": [
        "6816",
        "6916",
        "6616",
        "6806"
       ],
       "answer": 0,
       "calc": "213*32",
       "why": "213 × 30 = 6390, 213 × 2 = 426, 6390 + 426 = 6816이에요."
      },
      {
       "type": "mc",
       "q": "560 ÷ 40 = ?",
       "options": [
        "14",
        "140",
        "16",
        "15"
       ],
       "answer": 0,
       "calc": "560//40",
       "why": "0을 하나씩 지우면 56 ÷ 4 = 14예요."
      },
      {
       "type": "mc",
       "q": "256 ÷ 32의 몫은 얼마일까요?",
       "options": [
        "7",
        "8",
        "9",
        "6"
       ],
       "answer": 1,
       "calc": "256//32",
       "why": "32 × 8 = 256이므로 몫은 8이에요."
      },
      {
       "type": "num",
       "q": "387 ÷ 45의 나머지는 얼마일까요?",
       "answer": "27",
       "accept": [
        "27",
        "27개"
       ],
       "calc": "387%45",
       "why": "45 × 8 = 360이고 387 - 360 = 27이에요. 27은 45보다 작으니 나머지는 27이에요."
      }
     ],
     "videos": [
      {
       "id": "DIONY3EKLaA",
       "title": "초등수학 4학년 1학기 3단원_곱셈과 나눗셈_② (세 자리 수)×(두 자리 수)",
       "ch": "수학공장 Math Factory",
       "ep": "4-1 3단원 ② (세 자리 수)×(두 자리 수)",
       "embed": true
      },
      {
       "id": "hR5xdhh56Tw",
       "title": "초등수학 4학년 1학기 3단원_곱셈과 나눗셈_⑥ 몫이 두 자리 수인 (세 자리 수)÷(두 자리 수)",
       "ch": "수학공장 Math Factory",
       "ep": "4-1 3단원 ⑥ 몫이 두 자리 수인 (세 자리 수)÷(두 자리 수)",
       "embed": true
      },
      {
       "id": "7CPYJkPxTUc",
       "title": "[초등 4학년 | 수학] 세 자리 수에 몇십을 곱해 볼까요 | 초등수학 | 곱셈과 나눗셈 | 수와 연산",
       "ch": "밀크티타임",
       "ep": "4학년 세 자리 수에 몇십을 곱해 볼까요",
       "embed": true
      }
     ]
    },
    {
     "id": "g4u4",
     "no": 4,
     "area": "수·연산",
     "title": "분수의 덧셈과 뺄셈",
     "sub": "분모가 같은 분수, 대분수, 가분수, 1에서 빼기",
     "goal": "분모가 같은 분수의 덧셈과 뺄셈을 하고, 결과를 대분수로 바꾸거나 약분할 수 있어요.",
     "concept": {
      "points": [
       "분모가 같은 분수는 분모는 그대로 두고 분자끼리만 더하거나 빼요. 분모는 절대 더하지 않아요.",
       "합이 가분수이면 대분수로 바꿔요. 5/4 = 4/4 + 1/4 = 1과 1/4.",
       "대분수의 뺄셈에서 분수 부분을 뺄 수 없으면 자연수에서 1을 빌려와 분모와 같은 분수로 바꿔요. 1 = 4/4, 5/5처럼요."
      ],
      "formula": {
       "title": "분수 계산 규칙",
       "lines": [
        "분모가 같으면 분자끼리만 계산 (분모는 그대로)",
        "합이 가분수 → 대분수로 (7/4 = 1과 3/4)",
        "결과는 약분할 수 있으면 약분해요",
        "1 = 분모/분모 (예: 1 = 5/5)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='2/5 더하기 1/5은 3/5'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#94A3B8' stroke-width='1.5' fill='#FFFFFF'><rect x='40' y='26' width='48' height='34'/><rect x='88' y='26' width='48' height='34'/><rect x='136' y='26' width='48' height='34'/><rect x='184' y='26' width='48' height='34'/><rect x='232' y='26' width='48' height='34'/></g><rect x='40' y='26' width='96' height='34' fill='#7B3FD8' opacity='.85'/><text x='40' y='20' font-size='12' font-weight='900' fill='#7B3FD8'>2/5</text><g stroke='#94A3B8' stroke-width='1.5' fill='#FFFFFF'><rect x='40' y='80' width='48' height='34'/><rect x='88' y='80' width='48' height='34'/><rect x='136' y='80' width='48' height='34'/><rect x='184' y='80' width='48' height='34'/><rect x='232' y='80' width='48' height='34'/></g><rect x='40' y='80' width='48' height='34' fill='#E0662A' opacity='.85'/><text x='40' y='74' font-size='12' font-weight='900' fill='#C2410C'>+ 1/5</text><text x='280' y='50' font-size='18' font-weight='900' text-anchor='middle' fill='#7B3FD8'>2/5</text><text x='280' y='104' font-size='18' font-weight='900' text-anchor='middle' fill='#C2410C'>1/5</text><text x='160' y='140' font-size='15' font-weight='900' text-anchor='middle' fill='#141A38'>2/5 + 1/5 = 3/5</text></svg>",
      "svgCap": "5칸 중 2칸 + 1칸 = 3칸이에요. 분모 5는 그대로 두고 분자 2 + 1 = 3만 계산해요."
     },
     "examples": [
      {
       "q": "5/8 + 7/8을 계산해 보세요.",
       "steps": [
        "분모는 8 그대로 두고 분자끼리 더해요. 5 + 7 = 12 → 12/8이에요.",
        "12/8은 가분수이므로 대분수로 바꾸면 1과 4/8이에요.",
        "4/8은 4로 약분해서 1/2이에요. 그래서 1과 1/2이에요."
       ],
       "answer": "1과 1/2"
      },
      {
       "q": "3과 1/4 - 1과 3/4을 계산해 보세요.",
       "steps": [
        "분수 부분 1/4에서 3/4을 뺄 수 없어요.",
        "3과 1/4에서 1을 빌려오면 2와 5/4가 돼요.",
        "자연수 2 - 1 = 1, 분수 5/4 - 3/4 = 2/4예요.",
        "2/4를 약분하면 1/2 → 답은 1과 1/2이에요."
       ],
       "answer": "1과 1/2"
      }
     ],
     "mistakes": [
      "분모끼리도 더해요. 2/5 + 1/5을 3/10이라고 쓰면 안 돼요. 분모는 그대로 5예요.",
      "가분수 12/8을 그대로 두고 끝내요. 대분수 1과 4/8로 바꾸고 약분해요.",
      "대분수 뺄셈에서 분수 부분을 빌려오지 않고 큰 수에서 작은 수를 빼요. 1/4 - 3/4은 뺄 수 없으니 1을 빌려와요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "3/7 + 2/7 = ?",
       "options": [
        "5/7",
        "5/14",
        "6/7",
        "1/7"
       ],
       "answer": 0,
       "calc": "Fraction(3,7)+Fraction(2,7)",
       "why": "분모 7은 그대로, 분자 3 + 2 = 5 → 5/7이에요."
      },
      {
       "type": "mc",
       "q": "7/9 - 4/9 = ?",
       "options": [
        "3/9",
        "3/0",
        "11/9",
        "4/9"
       ],
       "answer": 0,
       "calc": "Fraction(7,9)-Fraction(4,9)",
       "why": "분자 7 - 4 = 3 → 3/9예요. 3/9는 약분하면 1/3이에요."
      },
      {
       "type": "num",
       "q": "1 - 3/7을 분수로 나타내면?",
       "answer": "4/7",
       "accept": [
        "4/7"
       ],
       "calc": "1-Fraction(3,7)",
       "why": "1을 7/7로 바꾸면 7/7 - 3/7 = 4/7이에요."
      },
      {
       "type": "ox",
       "q": "분수의 덧셈에서 분모는 그대로 두고 분자끼리 더한다.",
       "answer": true,
       "calc": "Fraction(2,5)+Fraction(1,5)==Fraction(3,5)",
       "why": "분모가 같은 분수는 분모를 그대로 두고 분자끼리 더해요. 2/5 + 1/5 = 3/5예요."
      }
     ],
     "videos": [
      {
       "id": "kmMg4YWcxL4",
       "title": "4학년 수학 / 1. 분수의 덧셈과 뺄셈 / 2023. 9. 20.",
       "ch": "온학교",
       "ep": "2023.09.20 · EBS 온학교",
       "embed": true
      },
      {
       "id": "myyE64-lltE",
       "title": "초등수학 4학년 2학기 1단원_분수의 덧셈과 뺄셈_① 진분수의 덧셈을 계산하기",
       "ch": "수학공장 Math Factory",
       "ep": "4-2 1단원 ① 진분수의 덧셈",
       "embed": true
      },
      {
       "id": "giF_f0AEgb8",
       "title": "초등 수학 개념잡기 - 27강 분수의 덧셈과 뺄셈   _#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 27강 ①",
       "embed": false
      }
     ]
    },
    {
     "id": "g4u5",
     "no": 5,
     "area": "수·연산",
     "title": "소수의 덧셈과 뺄셈",
     "sub": "소수 두 자리 수, 소수 사이의 관계, 소수점 맞추어 계산하기",
     "goal": "소수 사이의 관계를 알고, 소수점을 맞추어 소수의 덧셈과 뺄셈을 할 수 있어요.",
     "concept": {
      "points": [
       "소수점 아래 첫째 자리는 0.1, 둘째 자리는 0.01, 셋째 자리는 0.001의 자리예요.",
       "0.1은 0.01이 10개, 0.01은 0.001이 10개예요. 그래서 3.5 = 3.50처럼 자리가 비면 0을 채울 수 있어요.",
       "소수의 덧셈과 뺄셈은 소수점의 자리를 맞추어 세로로 쓰고, 같은 자리끼리 계산해요."
      ],
      "formula": {
       "title": "소수 계산 규칙",
       "lines": [
        "소수점 자리를 맞춰 세로로 써요",
        "자리가 비면 0을 채워요 (4.6 = 4.60)",
        "0.1 = 0.01 × 10, 4.60 = 4.6 (끝의 0은 값이 같아요)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='4.60 더하기 2.75는 7.35'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><text x='64' y='56' font-size='24' font-weight='900' text-anchor='middle' fill='#94A3B8'>+</text><text x='118' y='56' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>4</text><text x='150' y='56' font-size='26' font-weight='900' text-anchor='middle' fill='#E0662A'>.</text><text x='176' y='56' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>6</text><text x='202' y='56' font-size='26' font-weight='900' text-anchor='middle' fill='#94A3B8'>0</text><text x='118' y='92' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>2</text><text x='150' y='92' font-size='26' font-weight='900' text-anchor='middle' fill='#E0662A'>.</text><text x='176' y='92' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>7</text><text x='202' y='92' font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'>5</text><line x1='92' y1='102' x2='226' y2='102' stroke='#141A38' stroke-width='3'/><text x='118' y='136' font-size='26' font-weight='900' text-anchor='middle' fill='#2F6BFF'>7</text><text x='150' y='136' font-size='26' font-weight='900' text-anchor='middle' fill='#E0662A'>.</text><text x='176' y='136' font-size='26' font-weight='900' text-anchor='middle' fill='#2F6BFF'>3</text><text x='202' y='136' font-size='26' font-weight='900' text-anchor='middle' fill='#2F6BFF'>5</text><line x1='150' y1='26' x2='150' y2='142' stroke='#E0662A' stroke-width='1.5' stroke-dasharray='3 4'/><text x='276' y='70' font-size='12' font-weight='800' text-anchor='middle' fill='#E0662A'>소수점끼리</text><text x='276' y='88' font-size='12' font-weight='800' text-anchor='middle' fill='#E0662A'>세로로 맞춤</text></svg>",
      "svgCap": "4.6은 4.60으로 자리를 채워요. 소수점끼리 세로로 맞추면 일의 자리 4+2, 소수 첫째 자리 6+7, 소수 둘째 자리 0+5예요."
     },
     "examples": [
      {
       "q": "4.6 + 2.75를 계산해 보세요.",
       "steps": [
        "4.6을 4.60으로 고쳐 자리를 맞춰요.",
        "소수점끼리 맞춰 세로로 써요: 4.60 + 2.75.",
        "소수 둘째 자리 0 + 5 = 5, 소수 첫째 자리 6 + 7 = 13 → 3을 쓰고 1을 일의 자리로 올려요.",
        "일의 자리 4 + 2 + 1 = 7 → 답은 7.35예요."
       ],
       "answer": "7.35"
      },
      {
       "q": "6.02 - 2.7을 계산해 보세요.",
       "steps": [
        "2.7을 2.70으로 고쳐 소수점을 맞춰요.",
        "소수 둘째 자리: 2 - 0 = 2예요.",
        "소수 첫째 자리: 0에서 7을 뺄 수 없어 일의 자리 6에서 1을 빌려와 10 - 7 = 3이에요.",
        "일의 자리: 5 - 2 = 3 → 답은 3.32예요."
       ],
       "answer": "3.32"
      }
     ],
     "mistakes": [
      "소수점을 맞추지 않고 오른쪽 끝을 맞춰요. 4.6 + 2.75에서 4.6을 4.06처럼 쓴 것과 같아요.",
      "받아내림을 잊고 6.02 - 2.7을 4.32라고 써요. 0에서 7을 뺄 수 없으니 빌려와 3.32예요.",
      "3.50 = 3.5(끝의 0은 값이 같음)와 3.05(자리가 다름)를 헷갈려요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "3.7 + 2.45 = ?",
       "options": [
        "6.15",
        "5.82",
        "6.05",
        "6.12"
       ],
       "answer": 0,
       "calc": "Fraction(37,10)+Fraction(245,100)",
       "why": "3.70 + 2.45 = 6.15예요. 소수점을 맞춰 3.70으로 자리를 채워요."
      },
      {
       "type": "mc",
       "q": "8.03 - 4.6 = ?",
       "options": [
        "3.43",
        "4.43",
        "3.57",
        "3.47"
       ],
       "answer": 0,
       "calc": "Fraction(803,100)-Fraction(46,10)",
       "why": "8.03 - 4.60 = 3.43이에요. 소수 첫째 자리 0에서 6을 못 빼니 빌려와 10 - 6 = 4예요."
      },
      {
       "type": "num",
       "q": "0.1은 0.01이 몇 개일까요?",
       "answer": "10",
       "accept": [
        "10",
        "10개"
       ],
       "calc": "Fraction(1,10)/Fraction(1,100)",
       "why": "0.01이 10개 모이면 0.1이에요."
      },
      {
       "type": "ox",
       "q": "4.7 = 4.70이다.",
       "answer": true,
       "calc": "Fraction(47,10)==Fraction(470,100)",
       "why": "소수점 아래 끝에 0을 붙이거나 떼어도 값은 같아요. 4.7 = 4.70이에요."
      }
     ],
     "videos": [
      {
       "id": "KQrjoVBkwnY",
       "title": "4학년 수학/ 3. 소수의 덧셈과 뺄셈/ 2023.10.11.",
       "ch": "온학교",
       "ep": "2023.10.11 · EBS 온학교",
       "embed": true
      },
      {
       "id": "DFDYL9-JnD4",
       "title": "초등 수학 개념잡기 - 09강 소수의 덧셈과 뺄셈의 원리    _#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 09강 ①",
       "embed": false
      },
      {
       "id": "GjKogjVzug0",
       "title": "초등수학 4학년 2학기 3단원_소수의 덧셈과 뺄셈_⑤ 소수 한 자리 수의 덧셈을 계산하기",
       "ch": "수학공장 Math Factory",
       "ep": "4-2 3단원 ⑤ 소수 한 자리 수의 덧셈",
       "embed": true
      }
     ]
    },
    {
     "id": "g4u6",
     "no": 6,
     "area": "규칙성",
     "title": "다각형·규칙 찾기 (막대·꺾은선 그래프)",
     "sub": "정다각형, 규칙 찾기, 막대그래프와 꺾은선그래프",
     "goal": "다각형과 정다각형을 구별하고, 수와 도형의 규칙을 찾으며, 그래프로 나타난 자료를 읽을 수 있어요.",
     "concept": {
      "points": [
       "다각형은 선분으로만 둘러싸인 도형이에요. 변의 수에 따라 삼각형, 사각형, 오각형…이 되고, 변의 길이와 각의 크기가 모두 같으면 정다각형이에요.",
       "규칙 찾기는 이웃한 수의 차나 곱이 어떻게 변하는지 살펴보고, 표나 식으로 나타내 다음 것을 예상하는 거예요.",
       "막대그래프는 자료의 양을 막대 길이로 나타내고, 꺾은선그래프는 점을 선으로 이어 시간에 따른 변화를 한눈에 보여 줘요."
      ],
      "formula": {
       "title": "규칙과 그래프",
       "lines": [
        "다각형 = 선분으로만 둘러싸인 도형 (곡선 없음)",
        "정다각형 = 변의 길이 모두 같음 + 각의 크기 모두 같음",
        "꺾은선그래프: 가파른 곳 = 변화가 큰 곳, 평평한 곳 = 변하지 않는 곳"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='꺾은선그래프'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><line x1='46' y1='22' x2='46' y2='112' stroke='#94A3B8' stroke-width='2'/><line x1='46' y1='112' x2='296' y2='112' stroke='#94A3B8' stroke-width='2'/><g stroke='#E2E8F0' stroke-width='1'><line x1='46' y1='82' x2='296' y2='82'/><line x1='46' y1='52' x2='296' y2='52'/></g><polyline points='86,90 146,74 206,94 266,34' fill='none' stroke='#2F6BFF' stroke-width='3'/><g fill='#2F6BFF'><circle cx='86' cy='90' r='5'/><circle cx='146' cy='74' r='5'/><circle cx='206' cy='94' r='5'/><circle cx='266' cy='34' r='5'/></g><g font-size='11' font-weight='700' text-anchor='middle' fill='#5A6690'><text x='86' y='128'>1일</text><text x='146' y='128'>2일</text><text x='206' y='128'>3일</text><text x='266' y='128'>4일</text><text x='86' y='82'>12</text><text x='146' y='66'>15</text><text x='206' y='86'>11</text><text x='266' y='26'>18</text></g><text x='34' y='30' font-size='10' font-weight='700' fill='#94A3B8'>(개)</text></svg>",
      "svgCap": "꺾은선그래프는 2일에서 3일처럼 선이 내려가면 값이 줄었다는 뜻이고, 3일에서 4일처럼 가파르게 올라가면 변화가 크다는 뜻이에요."
     },
     "examples": [
      {
       "q": "3, 7, 11, 15, □에서 □에 알맞은 수를 구해 보세요.",
       "steps": [
        "이웃한 두 수의 차를 구해요: 7 - 3 = 4, 11 - 7 = 4, 15 - 11 = 4.",
        "4씩 커지는 규칙이에요.",
        "15 + 4 = 19이므로 □ = 19예요."
       ],
       "answer": "19"
      },
      {
       "q": "1, 2, 4, 7, 11, □의 규칙을 찾아 □를 구해 보세요.",
       "steps": [
        "이웃한 두 수의 차를 구해요: 1, 2, 3, 4.",
        "차가 1씩 커지는 규칙이에요.",
        "다음 차는 5이므로 11 + 5 = 16이에요."
       ],
       "answer": "16"
      }
     ],
     "mistakes": [
      "꺾은선그래프에서 선이 가파른 곳을 '값이 가장 큰 곳'이라고 착각해요. 가파른 곳은 '변화가 큰 곳'이에요.",
      "규칙을 찾을 때 첫 수와 마지막 수만 비교해요. 이웃한 수들의 차를 차례로 확인해요.",
      "정다각형을 변의 길이만 같은 다각형이라고 생각해요. 각의 크기도 모두 같아야 정다각형이에요."
     ],
     "quiz": [
      {
       "type": "num",
       "q": "2, 5, 8, 11, □에서 □는 얼마일까요?",
       "answer": "14",
       "accept": [
        "14"
       ],
       "calc": "2+3*4",
       "why": "3씩 커지는 규칙이에요. 11 + 3 = 14예요."
      },
      {
       "type": "mc",
       "q": "변의 길이가 모두 같고 각의 크기도 모두 같은 오각형의 이름은?",
       "options": [
        "오각뿔",
        "정오각형",
        "직사각형",
        "정삼각형"
       ],
       "answer": 1,
       "calc": "'정오각형'",
       "why": "변의 길이와 각의 크기가 모두 같은 다각형이 정다각형이에요. 다섯 변이면 정오각형이에요."
      },
      {
       "type": "ox",
       "q": "꺾은선그래프는 시간에 따라 변하는 양의 변화를 나타내기에 알맞다.",
       "answer": true,
       "calc": "True",
       "why": "꺾은선그래프는 점을 선으로 이어 값이 어떻게 변하는지 보여 주기 때문에 변화를 나타내기에 알맞아요."
      },
      {
       "type": "num",
       "q": "1, 3, 6, 10, 15, □ (차가 1, 2, 3, 4, 5씩 커짐)에서 □는 얼마일까요?",
       "answer": "21",
       "accept": [
        "21"
       ],
       "calc": "15+6",
       "why": "차가 1, 2, 3, 4, 5씩 커지므로 다음 차는 6이에요. 15 + 6 = 21이에요."
      }
     ],
     "videos": [
      {
       "id": "zaMfgAQyHPU",
       "title": "4학년 수학 / 6.다각형 / 2023.12.6.",
       "ch": "온학교",
       "ep": "2023.12.06 · EBS 온학교",
       "embed": true
      },
      {
       "id": "B-vKH0IwkBo",
       "title": "초등수학 4학년 2학기 6단원_다각형_① 다각형을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "4-2 6단원 ① 다각형을 알아보기",
       "embed": true
      },
      {
       "id": "2AX8kKy2EZo",
       "title": "초등수학 4학년 2학기 5단원_꺾은선그래프_① 꺾은선그래프를 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "4-2 5단원 ① 꺾은선그래프를 알아보기",
       "embed": true
      }
     ]
    }
   ]
  },
  {
   "id": "g5",
   "label": "초5",
   "full": "초등 5학년",
   "color": "#7B3FD8",
   "soft": "#F1E9FF",
   "tagline": "혼합 계산·약수와 배수·약분과 통분·분수와 소수 곱셈·평균과 가능성",
   "areas": [
    {
     "name": "수·연산",
     "color": "#2F6BFF"
    },
    {
     "name": "규칙성",
     "color": "#7B3FD8"
    },
    {
     "name": "도형",
     "color": "#E0662A"
    }
   ],
   "units": [
    {
     "id": "g5u1",
     "no": 1,
     "area": "수·연산",
     "title": "자연수의 혼합 계산",
     "sub": "괄호 → 곱셈·나눗셈 → 덧셈·뺄셈 순서",
     "goal": "계산 순서를 알고, 괄호가 있는 식까지 차례대로 계산할 수 있어요.",
     "concept": {
      "points": [
       "계산 순서는 ① 괄호 안 → ② 곱셈과 나눗셈 → ③ 덧셈과 뺄셈이에요.",
       "같은 순위끼리(곱셈과 나눗셈, 덧셈과 뺄셈)는 왼쪽에서 오른쪽으로 차례로 계산해요.",
       "( )가 있으면 ( ) 안을 먼저, { }가 있으면 ( )를 계산한 다음 { } 안을 계산해요."
      ],
      "formula": {
       "title": "혼합 계산 순서",
       "lines": [
        "① ( ) 와 { } 안 → ② ×, ÷ → ③ +, -",
        "같은 순위는 왼쪽부터: 36 ÷ 6 × 2 = 6 × 2 = 12",
        "{ }는 ( ) 다음에 계산해요"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='12 더하기 3 곱하기 괄호 8 빼기 5 계산 순서'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><rect x='14' y='16' width='222' height='30' rx='10' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2'/><text x='125' y='36' font-size='15' font-weight='900' text-anchor='middle' fill='#141A38'>12 + 3 × (8 - 5)</text><text x='304' y='37' font-size='11.5' font-weight='900' text-anchor='end' fill='#2F6BFF'>① 괄호</text><path d='M125 46 L125 58' stroke='#94A3B8' stroke-width='2'/><rect x='14' y='60' width='222' height='30' rx='10' fill='#FFF8E1' stroke='#E0A100' stroke-width='2'/><text x='125' y='80' font-size='15' font-weight='900' text-anchor='middle' fill='#7C4A03'>12 + 3 × 3</text><text x='304' y='81' font-size='11.5' font-weight='900' text-anchor='end' fill='#C2410C'>② 곱셈</text><path d='M125 90 L125 100' stroke='#94A3B8' stroke-width='2'/><rect x='44' y='100' width='162' height='30' rx='10' fill='#E4F8EE' stroke='#16A36A' stroke-width='2'/><text x='125' y='120' font-size='15' font-weight='900' text-anchor='middle' fill='#0B6B48'>12 + 9 = 21</text><text x='304' y='121' font-size='11.5' font-weight='900' text-anchor='end' fill='#0B6B48'>③ 덧셈</text><text x='160' y='144' font-size='10.5' font-weight='700' text-anchor='middle' fill='#5A6690'>괄호 → 곱셈 → 덧셈 순서로 계산해요</text></svg>",
      "svgCap": "(8-5)를 먼저 계산해 3을 만들고, 그다음 3×3=9, 마지막으로 12+9=21이에요."
     },
     "examples": [
      {
       "q": "12 + 3 × (8 - 5)를 계산해 보세요.",
       "steps": [
        "괄호 안을 먼저 계산해요: 8 - 5 = 3 → 식은 12 + 3 × 3이 돼요.",
        "곱셈을 먼저 계산해요: 3 × 3 = 9 → 식은 12 + 9가 돼요.",
        "덧셈을 계산해요: 12 + 9 = 21이에요."
       ],
       "answer": "21"
      },
      {
       "q": "36 ÷ (9 - 3) × 2를 계산해 보세요.",
       "steps": [
        "괄호 안: 9 - 3 = 6 → 36 ÷ 6 × 2예요.",
        "나눗셈과 곱셈은 같은 순위이므로 왼쪽부터 계산해요: 36 ÷ 6 = 6.",
        "6 × 2 = 12예요."
       ],
       "answer": "12"
      }
     ],
     "mistakes": [
      "덧셈을 곱셈보다 먼저 계산해요. 2 + 3 × 4에서 2 + 3을 먼저 하면 20이 되지만, 바른 답은 3 × 4 = 12, 2 + 12 = 14예요.",
      "곱셈과 나눗셈이 섞였을 때 오른쪽부터 계산해요. 같은 순위는 왼쪽에서 오른쪽으로 차례로 계산해요.",
      "괄호가 있는데도 곱셈을 먼저 해요. 괄호가 1순위예요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "24 - 6 × 3 = ?",
       "options": [
        "6",
        "54",
        "18",
        "12"
       ],
       "answer": 0,
       "calc": "24-6*3",
       "why": "곱셈을 먼저 해요: 6 × 3 = 18 → 24 - 18 = 6이에요."
      },
      {
       "type": "mc",
       "q": "(15 + 9) ÷ 4 + 3 = ?",
       "options": [
        "9",
        "7",
        "12",
        "8"
       ],
       "answer": 0,
       "calc": "(15+9)/4+3",
       "why": "(15 + 9) = 24 → 24 ÷ 4 = 6 → 6 + 3 = 9예요."
      },
      {
       "type": "num",
       "q": "48 ÷ (12 - 4) × 3 = ?",
       "answer": "18",
       "accept": [
        "18"
       ],
       "calc": "48/(12-4)*3",
       "why": "(12 - 4) = 8 → 48 ÷ 8 = 6 → 6 × 3 = 18이에요. 나눗셈과 곱셈은 왼쪽부터 계산해요."
      },
      {
       "type": "ox",
       "q": "2 + 3 × 4 = 20이다.",
       "answer": false,
       "calc": "2+3*4==20",
       "why": "곱셈을 먼저 해서 3 × 4 = 12, 2 + 12 = 14예요. 20은 덧셈을 먼저 계산한 잘못된 답이에요."
      },
      {
       "type": "num",
       "q": "{20 - (4 + 6)} × 2 = ?",
       "answer": "20",
       "accept": [
        "20"
       ],
       "calc": "(20-(4+6))*2",
       "why": "(4 + 6) = 10 → {20 - 10} = 10 → 10 × 2 = 20이에요."
      }
     ],
     "videos": [
      {
       "id": "l6FUhdq8n5A",
       "title": "5학년 수학 / 1. 자연수의 혼합 계산 / 2023.04.05.",
       "ch": "온학교",
       "ep": "2023.04.05 · EBS 온학교",
       "embed": true
      },
      {
       "id": "MZnGiZPiIsc",
       "title": "초등수학 5학년 1학기 1단원_자연수의 혼합 계산_① 덧셈과 뺄셈이 섞여 있는 식을 계산하기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 1단원 ① 덧셈과 뺄셈이 섞여 있는 식",
       "embed": true
      },
      {
       "id": "fCasxoElCME",
       "title": "[5분정리] 5학년 1학기 수학 1단원. 자연수의 혼합계산 - [진격의홍쌤] / 2020년",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 5-1 1단원 자연수의 혼합계산",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u2",
     "no": 2,
     "area": "수·연산",
     "title": "약수와 배수",
     "sub": "약수·배수, 공약수·최대공약수, 공배수·최소공배수",
     "goal": "약수와 배수의 관계를 알고, 최대공약수와 최소공배수를 구할 수 있어요.",
     "concept": {
      "points": [
       "약수는 어떤 수를 나누어떨어지게 하는 수예요. 12의 약수는 1, 2, 3, 4, 6, 12예요.",
       "배수는 어떤 수를 1배, 2배, 3배… 한 수예요. 12의 배수는 12, 24, 36, 48 …이에요.",
       "두 수의 약수 중 공통인 것이 공약수, 그중 가장 큰 것이 최대공약수(G)예요. 두 수의 배수 중 공통인 것이 공배수, 그중 가장 작은 것이 최소공배수(L)예요."
      ],
      "formula": {
       "title": "약수와 배수",
       "lines": [
        "12의 약수: 1, 2, 3, 4, 6, 12 / 18의 약수: 1, 2, 3, 6, 9, 18",
        "공약수: 1, 2, 3, 6 → 최대공약수 6",
        "12와 18의 최소공배수 = 6 × 2 × 3 = 36",
        "최대공약수 × 최소공배수 = 두 수의 곱 (6 × 36 = 12 × 18 = 216)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='12와 18의 최대공약수 6 최소공배수 36'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g font-size='18' font-weight='900' fill='#141A38' text-anchor='middle'><text x='120' y='38'>12</text><text x='196' y='38'>18</text></g><text x='62' y='38' font-size='16' font-weight='900' fill='#2F6BFF'>2 )</text><line x1='86' y1='48' x2='230' y2='48' stroke='#94A3B8' stroke-width='2'/><g font-size='18' font-weight='900' fill='#141A38' text-anchor='middle'><text x='120' y='72'>6</text><text x='196' y='72'>9</text></g><text x='62' y='72' font-size='16' font-weight='900' fill='#2F6BFF'>3 )</text><line x1='86' y1='82' x2='230' y2='82' stroke='#94A3B8' stroke-width='2'/><g font-size='18' font-weight='900' fill='#141A38' text-anchor='middle'><text x='120' y='106'>2</text><text x='196' y='106'>3</text></g><text x='262' y='60' font-size='13' font-weight='900' text-anchor='middle' fill='#2F6BFF'>G = 2×3 = 6</text><text x='262' y='104' font-size='13' font-weight='900' text-anchor='middle' fill='#16A36A'>L = 6×2×3 = 36</text><text x='160' y='138' font-size='11' font-weight='700' text-anchor='middle' fill='#5A6690'>최대공약수: 왼쪽만 곱해요 / 최소공배수: 왼쪽과 아래를 모두 곱해요</text></svg>",
      "svgCap": "함께 나누는 수 2와 3을 곱하면 최대공약수 6, 6과 아래의 2, 3을 모두 곱하면 최소공배수 36이에요."
     },
     "examples": [
      {
       "q": "18과 24의 최대공약수와 최소공배수를 구해 보세요.",
       "steps": [
        "18과 24를 함께 나눌 수 있는 수로 나눠요: 2로 나누면 9와 12, 3으로 나누면 3과 4예요(더 이상 함께 나눌 수 없어요).",
        "최대공약수 = 2 × 3 = 6이에요.",
        "최소공배수 = 2 × 3 × 3 × 4 = 72예요. (6 × 3 × 4 = 72)"
       ],
       "answer": "최대공약수 6, 최소공배수 72"
      },
      {
       "q": "사과 18개와 귤 24개를 최대한 많은 친구에게 남김없이 똑같이 나누어 주려고 해요. 몇 명에게 나누어 줄 수 있을까요?",
       "steps": [
        "친구 수는 18과 24의 공약수여야 해요. 가장 많은 친구 수는 최대공약수예요.",
        "18과 24의 최대공약수는 6이에요.",
        "그래서 6명에게 나누어 줄 수 있고, 한 사람은 사과 3개, 귤 4개씩 받아요."
       ],
       "answer": "6명"
      }
     ],
     "mistakes": [
      "최대공약수와 최소공배수를 바꿔 써요. 공약수 중 가장 큰 것이 최대공약수, 공배수 중 가장 작은 것이 최소공배수예요.",
      "1은 모든 수의 약수이고, 어떤 수의 가장 작은 배수는 자기 자신이라는 것을 잊어요.",
      "최대공약수를 구할 때 아래 몫까지 곱해요. 최대공약수는 왼쪽(함께 나눈 수)만 곱해요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "24의 약수 중 가장 큰 수는 얼마일까요?",
       "options": [
        "1",
        "24",
        "12",
        "8"
       ],
       "answer": 1,
       "calc": "24",
       "why": "어떤 수의 약수 중 가장 큰 수는 그 수 자신이에요. 24의 약수는 1, 2, 3, 4, 6, 8, 12, 24예요."
      },
      {
       "type": "mc",
       "q": "12와 18의 최대공약수는 얼마일까요?",
       "options": [
        "3",
        "6",
        "9",
        "36"
       ],
       "answer": 1,
       "calc": "gcd(12,18)",
       "why": "12와 18의 공약수는 1, 2, 3, 6이고 그중 가장 큰 수는 6이에요."
      },
      {
       "type": "num",
       "q": "8과 12의 최소공배수는 얼마일까요?",
       "answer": "24",
       "accept": [
        "24"
       ],
       "calc": "lcm(8,12)",
       "why": "8의 배수 8, 16, 24, 32 …와 12의 배수 12, 24, 36 …에서 처음 만나는 수는 24예요."
      },
      {
       "type": "ox",
       "q": "어떤 수의 약수 중 가장 큰 수는 그 수 자신이다.",
       "answer": true,
       "calc": "24%24==0 and all(24%d==0 for d in (1,2,3,4,6,8,12,24))",
       "why": "모든 수는 자기 자신으로 나누어떨어져요. 그래서 약수 중 가장 큰 수는 자기 자신이에요."
      },
      {
       "type": "num",
       "q": "100 이하의 수 중 12의 배수는 모두 몇 개일까요?",
       "answer": "8",
       "accept": [
        "8",
        "8개"
       ],
       "calc": "100//12",
       "why": "12, 24, 36, 48, 60, 72, 84, 96으로 모두 8개예요. 100 ÷ 12 = 8…4예요."
      }
     ],
     "videos": [
      {
       "id": "m6WxQfmz2_A",
       "title": "5학년 수학 / 2. 약수와 배수 / 2023.04.26.",
       "ch": "온학교",
       "ep": "2023.04.26 · EBS 온학교",
       "embed": true
      },
      {
       "id": "R7-gy9VAM8o",
       "title": "초등수학 5학년 1학기 2단원_약수와 배수_④ 최대공약수를 구하는 방법을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 2단원 ④ 최대공약수를 구하는 방법",
       "embed": true
      },
      {
       "id": "mz3H70Eu0dk",
       "title": "초등수학 5학년 1학기 2단원_약수와 배수_⑥ 최소공배수를 구하는 방법을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 2단원 ⑥ 최소공배수를 구하는 방법",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u3",
     "no": 3,
     "area": "규칙성",
     "title": "규칙과 대응",
     "sub": "두 양 사이의 대응 관계를 표와 식으로 나타내기",
     "goal": "두 양 사이의 대응 관계를 찾아 □와 △를 써서 식으로 나타낼 수 있어요.",
     "concept": {
      "points": [
       "한 양이 변함에 따라 다른 양이 변하는 관계를 대응 관계라고 해요.",
       "표를 보고 한쪽이 1씩 커질 때 다른 쪽이 몇씩 커지는지, 처음 값이 얼마인지 확인해요.",
       "대응 관계는 △ = □ × (몇) + (몇) 또는 △ = □ × (몇)처럼 식으로 나타내요."
      ],
      "formula": {
       "title": "규칙을 식으로",
       "lines": [
        "① 표에 두 양을 나란히 적어요",
        "② 한쪽이 1씩 커질 때 다른 쪽이 몇씩 커지는지 봐요",
        "③ △ = □ × (몇) + (몇)으로 식을 만들어요",
        "예: □ 1,2,3,4 / △ 4,7,10,13 → △ = □ × 3 + 1"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='대응 관계 표'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><rect x='34' y='30' width='252' height='36' rx='8' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2'/><rect x='34' y='70' width='252' height='36' rx='8' fill='#E4F8EE' stroke='#16A36A' stroke-width='2'/><g font-size='13' font-weight='900' text-anchor='middle' fill='#141A38'><text x='52' y='52'>□</text><text x='112' y='52'>1</text><text x='160' y='52'>2</text><text x='208' y='52'>3</text><text x='256' y='52'>4</text><text x='52' y='93'>△</text><text x='112' y='93'>4</text><text x='160' y='93'>7</text><text x='208' y='93'>10</text><text x='256' y='93'>13</text></g><path d='M124 56 L148 56' stroke='#E0662A' stroke-width='2'/><path d='M172 56 L196 56' stroke='#E0662A' stroke-width='2'/><text x='160' y='128' font-size='14' font-weight='900' text-anchor='middle' fill='#E0662A'>△ = □ × 3 + 1 (3씩 커져요)</text></svg>",
      "svgCap": "□가 1씩 커질 때 △는 3씩 커져요. □=1일 때 △=4이므로 △ = □ × 3 + 1이에요."
     },
     "examples": [
      {
       "q": "성냥개비로 정사각형을 이어 만들 때 1개에 4개, 2개에 7개, 3개에 10개가 필요해요. 정사각형 10개를 만들 때 성냥개비는 몇 개 필요할까요?",
       "steps": [
        "정사각형이 1개 늘 때마다 성냥개비는 3개씩 늘어나요.",
        "□개일 때의 성냥개비를 △라 하면 △ = □ × 3 + 1이에요. (□=1일 때 4)",
        "□ = 10을 넣으면 10 × 3 + 1 = 31이에요."
       ],
       "answer": "31개"
      },
      {
       "q": "1개에 200원인 사과를 □개 살 때의 값을 △원이라고 해요. □ = 5일 때 △는 얼마일까요?",
       "steps": [
        "한 개에 200원씩이므로 △ = □ × 200이에요.",
        "□ = 5를 넣으면 5 × 200 = 1000이에요.",
        "그래서 1000원이에요."
       ],
       "answer": "1000원"
      }
     ],
     "mistakes": [
      "처음 수만 보고 '3씩 커진다'는 것만 식으로 써요. 1개에 4개, 2개에 7개이므로 △ = □ × 3 + 1처럼 처음 값을 더해야 해요.",
      "□와 △의 자리를 바꿔 써요. '△는 □보다 3 큰 수'라면 △ = □ + 3이에요.",
      "표의 한 줄만 보고 규칙을 정해요. 두 줄, 세 줄 모두 맞는지 확인해요."
     ],
     "quiz": [
      {
       "type": "num",
       "q": "□가 1, 2, 3일 때 △가 5, 9, 13이에요. □가 6일 때 △는 얼마일까요?",
       "answer": "25",
       "accept": [
        "25"
       ],
       "calc": "4*6+1",
       "why": "□가 1씩 커질 때 △는 4씩 커지고, □=1일 때 △=5이므로 △ = □ × 4 + 1이에요. 6 × 4 + 1 = 25예요."
      },
      {
       "type": "mc",
       "q": "들어가는 수가 2, 3, 4일 때 나오는 수가 6, 9, 12예요. 들어가는 수가 10일 때 나오는 수는?",
       "options": [
        "30",
        "27",
        "33",
        "20"
       ],
       "answer": 0,
       "calc": "3*10",
       "why": "들어가는 수가 1 늘 때 나오는 수가 3씩 늘고, 나오는 수 = 들어가는 수 × 3이에요. 10 × 3 = 30이에요."
      },
      {
       "type": "ox",
       "q": "□가 커질수록 △도 일정하게 커지는 대응 관계는 △ = □ × 3처럼 식으로 나타낼 수 있다.",
       "answer": true,
       "calc": "True",
       "why": "한 양이 몇 배씩 변할 때 다른 양도 일정하게 변하면 곱셈식 △ = □ × 3처럼 나타낼 수 있어요."
      },
      {
       "type": "num",
       "q": "1개에 500원인 연필 □개를 살 때의 값 △ = □ × 500이에요. 4개일 때 △는 얼마일까요?",
       "answer": "2000",
       "accept": [
        "2000",
        "2000원"
       ],
       "calc": "4*500",
       "why": "4 × 500 = 2000이므로 2000원이에요."
      },
      {
       "type": "ox",
       "q": "□가 1일 때 △가 6이고, 2일 때 9, 3일 때 12이면 △ = □ × 3 + 3이다.",
       "answer": true,
       "calc": "1*3+3==6 and 2*3+3==9 and 3*3+3==12",
       "why": "□가 1 늘 때 △가 3씩 늘고 □=1일 때 △=6이므로 △ = □ × 3 + 3이에요. (1×3+3=6, 2×3+3=9)"
      }
     ],
     "videos": [
      {
       "id": "aeJCuWYF08g",
       "title": "[5분정리] 5학년 1학기 수학 3단원. 규칙과 대응 - [진격의홍쌤] / 2020년",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 5-1 3단원 규칙과 대응",
       "embed": true
      },
      {
       "id": "J5NTynqENHY",
       "title": "초등수학 5학년 1학기 3단원_규칙과 대응_② 대응 관계를 식으로 나타내는 방법을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 3단원 ② 대응 관계를 식으로 나타내기",
       "embed": true
      },
      {
       "id": "ppC8AVhxRZk",
       "title": "초등수학 5학년 1학기 3단원_규칙과 대응_③ 생활 속에서 대응 관계를 찾아 식으로 나타내기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 3단원 ③ 생활 속에서 대응 관계 찾기",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u4",
     "no": 4,
     "area": "수·연산",
     "title": "약분과 통분",
     "sub": "크기가 같은 분수, 약분과 기약분수, 통분",
     "goal": "분수의 성질을 이용해 약분과 통분을 할 수 있어요.",
     "concept": {
      "points": [
       "분자와 분모에 0이 아닌 같은 수를 곱하거나 나누면 분수의 크기는 그대로예요. 1/2 = 2/4 = 4/8.",
       "약분은 분자와 분모의 공약수로 나누어 간단하게 나타내는 것이고, 더 이상 약분할 수 없는 분수를 기약분수라고 해요.",
       "통분은 분모가 다른 분수들을 분모가 같은 분수로 고치는 것이고, 분모들의 최소공배수를 공통 분모로 삼아요."
      ],
      "formula": {
       "title": "약분과 통분",
       "lines": [
        "분자·분모에 같은 수를 곱하면 크기가 같은 분수",
        "약분: 분자·분모를 최대공약수로 나누기 → 기약분수",
        "통분: 분모들의 최소공배수로 분모를 맞추기",
        "예: 1/4와 5/6 → 최소공배수 12 → 3/12와 10/12"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='1/2 2/4 4/8은 크기가 같은 분수'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#94A3B8' stroke-width='1.2' fill='#FFFFFF'><rect x='56' y='24' width='104' height='24'/><rect x='56' y='60' width='26' height='24'/><rect x='82' y='60' width='26' height='24'/><rect x='108' y='60' width='26' height='24'/><rect x='134' y='60' width='26' height='24'/><rect x='56' y='96' width='13' height='24'/><rect x='69' y='96' width='13' height='24'/><rect x='82' y='96' width='13' height='24'/><rect x='95' y='96' width='13' height='24'/><rect x='108' y='96' width='13' height='24'/><rect x='121' y='96' width='13' height='24'/><rect x='134' y='96' width='13' height='24'/><rect x='147' y='96' width='13' height='24'/></g><rect x='56' y='24' width='52' height='24' fill='#7B3FD8' opacity='.85'/><rect x='56' y='60' width='52' height='24' fill='#7B3FD8' opacity='.85'/><rect x='56' y='96' width='52' height='24' fill='#7B3FD8' opacity='.85'/><g font-size='14' font-weight='900' fill='#141A38'><text x='176' y='42'>1/2</text><text x='176' y='78'>2/4</text><text x='176' y='114'>4/8</text></g><text x='248' y='78' font-size='22' font-weight='900' text-anchor='middle' fill='#2F6BFF'>=</text><text x='160' y='140' font-size='11.5' font-weight='700' text-anchor='middle' fill='#5A6690'>색칠한 부분의 크기는 모두 같아요</text></svg>",
      "svgCap": "1/2, 2/4, 4/8은 색칠한 넓이가 모두 같아서 크기가 같은 분수예요."
     },
     "examples": [
      {
       "q": "18/24를 약분해 보세요.",
       "steps": [
        "18과 24의 최대공약수를 구하면 6이에요.",
        "분자와 분모를 모두 6으로 나눠요: 18 ÷ 6 = 3, 24 ÷ 6 = 4.",
        "3/4은 더 이상 약분할 수 없는 기약분수예요."
       ],
       "answer": "3/4"
      },
      {
       "q": "1/4과 5/6을 통분해 보세요.",
       "steps": [
        "분모 4와 6의 최소공배수는 12예요. 공통 분모를 12로 정해요.",
        "1/4 = 1×3 / 4×3 = 3/12예요.",
        "5/6 = 5×2 / 6×2 = 10/12예요."
       ],
       "answer": "3/12, 10/12"
      }
     ],
     "mistakes": [
      "분자와 분모에 서로 다른 수를 곱해요. 크기가 같은 분수는 꼭 같은 수를 곱해야 해요.",
      "통분할 때 분모끼리만 곱해요. 1/4과 1/6을 24로 통분하면 6/24, 4/24가 되어 계산이 복잡해져요. 최소공배수 12가 더 간단해요.",
      "약분할 때 분모와 분자를 더하거나 빼요. 약분은 나눗셈이에요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "6/8을 약분하면?",
       "options": [
        "3/4",
        "2/4",
        "3/8",
        "6/4"
       ],
       "answer": 0,
       "calc": "Fraction(6,8)",
       "why": "6과 8의 최대공약수 2로 나누면 3/4이에요."
      },
      {
       "type": "num",
       "q": "3/5 = □/20에서 □에 알맞은 수는?",
       "answer": "12",
       "accept": [
        "12"
       ],
       "calc": "3*20//5",
       "why": "분모 5에 4를 곱해 20이 되었으므로 분자 3에도 4를 곱해 12가 돼요."
      },
      {
       "type": "mc",
       "q": "다음 중 2/6과 크기가 같은 분수는?",
       "options": [
        "1/3",
        "2/3",
        "3/6",
        "1/6"
       ],
       "answer": 0,
       "calc": "Fraction(2,6)",
       "why": "2/6을 2로 약분하면 1/3이에요."
      },
      {
       "type": "ox",
       "q": "분모와 분자의 공약수로 나누는 것을 약분이라고 한다.",
       "answer": true,
       "calc": "Fraction(6,8)==Fraction(3,4)",
       "why": "분모와 분자를 공약수로 나누어 간단히 하는 것이 약분이에요. 6/8을 2로 나누면 3/4이에요."
      },
      {
       "type": "num",
       "q": "12/18을 최대공약수로 약분한 분수를 쓰세요.",
       "answer": "2/3",
       "accept": [
        "2/3"
       ],
       "calc": "Fraction(12,18)",
       "why": "12와 18의 최대공약수 6으로 나누면 2/3이에요."
      }
     ],
     "videos": [
      {
       "id": "ZFwIoHsB2w8",
       "title": "5학년 수학 / 4. 약분과 통분 / 2023.05.24.",
       "ch": "온학교",
       "ep": "2023.05.24 · EBS 온학교",
       "embed": true
      },
      {
       "id": "JO7qzBPrIHk",
       "title": "초등 수학 개념잡기 - 26강 약분과 통분   _#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 26강 ①",
       "embed": false
      },
      {
       "id": "iwPvpH97CKk",
       "title": "초등수학 5학년 1학기 4단원_약분과 통분_④ 분모가 같은 분수로 나타내기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 4단원 ④ 분모가 같은 분수로 나타내기",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u5",
     "no": 5,
     "area": "수·연산",
     "title": "분수의 덧셈과 뺄셈 (이분모)",
     "sub": "통분한 뒤 계산하기, 대분수 계산, 1에서 빼기",
     "goal": "분모가 다른 분수의 덧셈과 뺄셈을 통분하여 계산하고, 결과를 대분수나 기약분수로 나타낼 수 있어요.",
     "concept": {
      "points": [
       "분모가 다르면 먼저 통분한 뒤, 분모가 같은 분수처럼 분자끼리 더하거나 빼요.",
       "계산 결과가 가분수이면 대분수로 바꾸고, 약분할 수 있으면 약분해요.",
       "대분수의 뺄셈에서 분수 부분을 뺄 수 없으면 자연수 1을 빌려와 분모와 같은 분수로 바꿔요. 1 = 분모/분모."
      ],
      "formula": {
       "title": "이분모 계산 순서",
       "lines": [
        "① 분모들의 최소공배수로 통분",
        "② 분자끼리 더하기 / 빼기 (분모는 그대로)",
        "③ 가분수 → 대분수, 약분이 되면 약분",
        "예: 1/2 + 1/3 = 3/6 + 2/6 = 5/6"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='1/2 더하기 1/3은 5/6'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#94A3B8' stroke-width='1.2' fill='#FFFFFF'><rect x='60' y='24' width='180' height='26'/><rect x='60' y='60' width='90' height='26'/><rect x='60' y='96' width='60' height='26'/><rect x='120' y='96' width='60' height='26'/><rect x='180' y='96' width='60' height='26'/></g><rect x='60' y='24' width='90' height='26' fill='#7B3FD8' opacity='.8'/><rect x='60' y='60' width='60' height='26' fill='#E0662A' opacity='.8'/><rect x='60' y='96' width='90' height='26' fill='#7B3FD8' opacity='.6'/><rect x='150' y='96' width='30' height='26' fill='#E0662A' opacity='.7'/><g font-size='13' font-weight='900' fill='#141A38'><text x='252' y='43'>1/2 = 3/6</text><text x='252' y='79'>+1/3 = 2/6</text><text x='252' y='115'>= 5/6</text></g><text x='160' y='140' font-size='11' font-weight='700' text-anchor='middle' fill='#5A6690'>통분하면 6칸으로 똑같이 나뉘어요</text></svg>",
      "svgCap": "1/2은 3/6, 1/3은 2/6이에요. 3칸 + 2칸 = 5칸이므로 5/6이에요."
     },
     "examples": [
      {
       "q": "2/3 + 1/4을 계산해 보세요.",
       "steps": [
        "분모 3과 4의 최소공배수 12로 통분해요: 2/3 = 8/12, 1/4 = 3/12.",
        "분자끼리 더해요: 8 + 3 = 11 → 11/12예요.",
        "11/12은 더 이상 약분되지 않아요. 답은 11/12예요."
       ],
       "answer": "11/12"
      },
      {
       "q": "3과 1/2 - 1과 2/3을 계산해 보세요.",
       "steps": [
        "분모 2와 3의 최소공배수 6으로 통분해요: 3과 3/6 - 1과 4/6.",
        "3/6에서 4/6을 뺄 수 없어요. 3과 3/6에서 1을 빌려오면 2와 9/6이 돼요.",
        "2와 9/6 - 1과 4/6 = 1과 5/6이에요."
       ],
       "answer": "1과 5/6"
      }
     ],
     "mistakes": [
      "통분을 하지 않고 분자끼리, 분모끼리 더해요. 1/2 + 1/3을 2/5라고 하면 안 돼요. 답은 5/6이에요.",
      "대분수 뺄셈에서 분수 부분을 큰 수에서 작은 수를 그냥 빼요. 1과 1/2 - 2/3에서 1을 빌려와 계산해야 해요.",
      "계산 결과를 약분하지 않고 끝내요. 4/6은 2/3으로 약분해요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "1/2 + 1/4 = ?",
       "options": [
        "2/6",
        "3/4",
        "3/6",
        "1/6"
       ],
       "answer": 1,
       "calc": "Fraction(1,2)+Fraction(1,4)",
       "why": "1/2 = 2/4로 통분하면 2/4 + 1/4 = 3/4이에요."
      },
      {
       "type": "mc",
       "q": "2/3 + 1/6 = ?",
       "options": [
        "3/9",
        "5/6",
        "4/6",
        "3/6"
       ],
       "answer": 1,
       "calc": "Fraction(2,3)+Fraction(1,6)",
       "why": "2/3 = 4/6으로 통분하면 4/6 + 1/6 = 5/6이에요."
      },
      {
       "type": "num",
       "q": "5/6 - 1/3을 분수로 나타내면?",
       "answer": "1/2",
       "accept": [
        "1/2",
        "3/6"
       ],
       "calc": "Fraction(5,6)-Fraction(1,3)",
       "why": "1/3 = 2/6으로 통분하면 5/6 - 2/6 = 3/6이고, 약분하면 1/2이에요."
      },
      {
       "type": "num",
       "q": "1 - 2/5를 분수로 나타내면?",
       "answer": "3/5",
       "accept": [
        "3/5"
       ],
       "calc": "1-Fraction(2,5)",
       "why": "1을 5/5로 바꾸면 5/5 - 2/5 = 3/5이에요."
      },
      {
       "type": "ox",
       "q": "분모가 다른 분수를 더할 때는 먼저 통분한다.",
       "answer": true,
       "calc": "Fraction(1,2)+Fraction(1,3)==Fraction(5,6)",
       "why": "분모가 다르면 분자끼리 바로 더할 수 없어요. 통분한 뒤 분자끼리 더해요."
      }
     ],
     "videos": [
      {
       "id": "8I8qArWm6xM",
       "title": "5학년 수학 / 5. 분수의 덧셈과 뺄셈 / 2023.06.14",
       "ch": "온학교",
       "ep": "2023.06.14 · EBS 온학교",
       "embed": true
      },
      {
       "id": "-6ZHwD6OQgE",
       "title": "초등수학 5학년 1학기 5단원_분수의 덧셈과 뺄셈_① 분모가 다른 진분수의 덧셈을 계산하기(1)",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 5단원 ① 분모가 다른 진분수의 덧셈",
       "embed": true
      },
      {
       "id": "flsKFKxJCrE",
       "title": "초등수학 5학년 1학기 5단원_분수의 덧셈과 뺄셈_④ 분모가 다른 진분수의 뺄셈을 계산하기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 5단원 ④ 분모가 다른 진분수의 뺄셈",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u6",
     "no": 6,
     "area": "도형",
     "title": "다각형의 둘레와 넓이",
     "sub": "직사각형·평행사변형·삼각형·사다리꼴·마름모의 넓이",
     "goal": "여러 다각형의 둘레와 넓이를 구하는 방법을 이해하고 계산할 수 있어요.",
     "concept": {
      "points": [
       "둘레는 도형의 가장자리 길이를 모두 더한 것이에요.",
       "평행사변형은 밑변 × 높이, 삼각형은 밑변 × 높이 ÷ 2, 사다리꼴은 (윗변 + 아랫변) × 높이 ÷ 2예요.",
       "마름모는 한 대각선 × 다른 대각선 ÷ 2이고, 넓이 단위는 1㎠, 1㎡, 1a(100㎡), 1ha(10000㎡), 1㎢가 있어요."
      ],
      "formula": {
       "title": "다각형의 넓이 공식",
       "lines": [
        "직사각형 = 가로 × 세로 / 정사각형 = 한 변 × 한 변",
        "평행사변형 = 밑변 × 높이",
        "삼각형 = 밑변 × 높이 ÷ 2",
        "사다리꼴 = (윗변 + 아랫변) × 높이 ÷ 2",
        "마름모 = 대각선 × 대각선 ÷ 2"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='삼각형 평행사변형 사다리꼴'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><polygon points='24,96 104,96 60,36' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2.5'/><line x1='60' y1='36' x2='60' y2='96' stroke='#E0662A' stroke-width='2' stroke-dasharray='4 3'/><rect x='60' y='86' width='10' height='10' fill='none' stroke='#E0662A' stroke-width='1.5'/><text x='60' y='112' font-size='11' font-weight='800' text-anchor='middle' fill='#141A38'>밑변</text><text x='70' y='66' font-size='11' font-weight='800' fill='#C2410C'>높이</text><text x='60' y='130' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>삼각형</text><polygon points='120,96 170,96 196,40 146,40' fill='#E4F8EE' stroke='#16A36A' stroke-width='2.5'/><line x1='146' y1='40' x2='146' y2='96' stroke='#E0662A' stroke-width='2' stroke-dasharray='4 3'/><text x='146' y='112' font-size='11' font-weight='800' text-anchor='middle' fill='#141A38'>밑변</text><text x='154' y='70' font-size='11' font-weight='800' fill='#C2410C'>높이</text><text x='158' y='130' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>평행사변형</text><polygon points='216,96 294,96 276,46 234,46' fill='#F1E9FF' stroke='#7B3FD8' stroke-width='2.5'/><line x1='252' y1='46' x2='252' y2='96' stroke='#E0662A' stroke-width='2' stroke-dasharray='4 3'/><text x='252' y='112' font-size='11' font-weight='800' text-anchor='middle' fill='#141A38'>아랫변</text><text x='262' y='72' font-size='11' font-weight='800' fill='#C2410C'>높이</text><text x='254' y='130' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>사다리꼴</text></svg>",
      "svgCap": "높이는 밑변에 수직인 거리예요. 비스듬한 변의 길이가 아니에요."
     },
     "examples": [
      {
       "q": "밑변 12cm, 높이 7cm인 평행사변형의 넓이를 구해 보세요.",
       "steps": [
        "평행사변형의 넓이 = 밑변 × 높이예요.",
        "12 × 7 = 84예요.",
        "넓이의 단위는 ㎠이므로 84㎠예요."
       ],
       "answer": "84㎠"
      },
      {
       "q": "윗변 6cm, 아랫변 10cm, 높이 5cm인 사다리꼴의 넓이를 구해 보세요.",
       "steps": [
        "사다리꼴의 넓이 = (윗변 + 아랫변) × 높이 ÷ 2예요.",
        "윗변 + 아랫변 = 6 + 10 = 16cm예요.",
        "16 × 5 = 80, 80 ÷ 2 = 40 → 40㎠예요."
       ],
       "answer": "40㎠"
      }
     ],
     "mistakes": [
      "삼각형 넓이에서 ÷2를 잊어요. 밑변 × 높이는 삼각형 두 개를 붙여 만든 평행사변형의 넓이예요.",
      "높이를 비스듬한 변의 길이로 잘못 재요. 높이는 밑변에 수직인 거리예요.",
      "넓이 단위를 바꿀 때 100배씩 뛰는 것을 잊어요. 1a = 100㎡, 1ha = 10000㎡예요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "밑변 9cm, 높이 6cm인 삼각형의 넓이는?",
       "options": [
        "54㎠",
        "27㎠",
        "15㎠",
        "108㎠"
       ],
       "answer": 1,
       "calc": "9*6/2",
       "why": "9 × 6 ÷ 2 = 27이므로 27㎠예요."
      },
      {
       "type": "num",
       "q": "가로 8cm, 세로 5cm인 직사각형의 둘레는 몇 cm일까요?",
       "answer": "26",
       "accept": [
        "26",
        "26cm"
       ],
       "calc": "(8+5)*2",
       "why": "직사각형의 둘레 = (가로 + 세로) × 2 = (8 + 5) × 2 = 26cm예요."
      },
      {
       "type": "mc",
       "q": "두 대각선이 8cm, 6cm인 마름모의 넓이는?",
       "options": [
        "48㎠",
        "24㎠",
        "14㎠",
        "12㎠"
       ],
       "answer": 1,
       "calc": "8*6/2",
       "why": "마름모의 넓이 = 한 대각선 × 다른 대각선 ÷ 2 = 8 × 6 ÷ 2 = 24㎠예요."
      },
      {
       "type": "num",
       "q": "1ha는 몇 ㎡일까요?",
       "answer": "10000",
       "accept": [
        "10000",
        "10000㎡"
       ],
       "calc": "100*100",
       "why": "1a가 100㎡이므로 1ha = 100a = 100 × 100 = 10000㎡예요."
      },
      {
       "type": "ox",
       "q": "평행사변형의 넓이는 밑변 × 높이로 구한다.",
       "answer": true,
       "calc": "12*7==84",
       "why": "평행사변형은 직사각형 모양으로 바꾸면 가로가 밑변, 세로가 높이가 되므로 넓이는 밑변 × 높이예요."
      }
     ],
     "videos": [
      {
       "id": "5e8YefLx3Dk",
       "title": "5학년 수학 / 6. 다각형의 둘레와 넓이 / 2023.06.28.",
       "ch": "온학교",
       "ep": "2023.06.28 · EBS 온학교",
       "embed": true
      },
      {
       "id": "DZhXnedee5w",
       "title": "초등수학 5학년 1학기 6단원_다각형의 둘레와 넓이_⑥ 평행사변형의 넓이를 구해 보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 6단원 ⑥ 평행사변형의 넓이",
       "embed": true
      },
      {
       "id": "WbErfg_Qm-U",
       "title": "초등수학 5학년 1학기 6단원_다각형의 둘레와 넓이_⑨ 사다리꼴의 넓이를 구해 보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-1 6단원 ⑨ 사다리꼴의 넓이",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u7",
     "no": 7,
     "area": "수·연산",
     "title": "수의 범위와 어림하기",
     "sub": "이상·이하·초과·미만, 올림·버림·반올림",
     "goal": "이상·이하·초과·미만을 구별하여 수의 범위를 나타내고, 올림·버림·반올림으로 어림할 수 있어요.",
     "concept": {
      "points": [
       "이상과 이하는 그 수를 포함하고, 초과와 미만은 그 수를 포함하지 않아요. 3 이상 5 이하 → 3, 4, 5 / 3 초과 5 미만 → 4.",
       "올림은 원하는 자리 아래를 버리고 그 자리에 1을 더하는 것, 버림은 아래를 그냥 버리는 것이에요.",
       "반올림은 버릴 자리의 숫자가 0~4이면 버리고, 5~9이면 올림해요."
      ],
      "formula": {
       "title": "수의 범위와 어림",
       "lines": [
        "이상(≥), 이하(≤) → 그 수 포함 / 초과(>), 미만(<) → 그 수 포함 안 함",
        "올림: 41 → 50 (십의 자리까지), 버림: 49 → 40",
        "반올림: 44 → 40, 45 → 50 (버릴 자리 숫자가 5 이상이면 올림)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='수직선 41 올림 50, 49 버림 40, 45 반올림 50'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><line x1='26' y1='86' x2='294' y2='86' stroke='#141A38' stroke-width='2.5'/><g stroke='#141A38' stroke-width='2'><line x1='26' y1='80' x2='26' y2='92'/><line x1='160' y1='80' x2='160' y2='92'/><line x1='294' y1='80' x2='294' y2='92'/><line x1='93' y1='82' x2='93' y2='94'/><line x1='227' y1='82' x2='227' y2='94'/></g><g font-size='12' font-weight='800' text-anchor='middle' fill='#141A38'><text x='26' y='108'>40</text><text x='160' y='108'>45</text><text x='294' y='108'>50</text></g><circle cx='42' cy='86' r='5' fill='#E0662A'/><text x='42' y='36' font-size='11' font-weight='900' text-anchor='middle' fill='#C2410C'>41</text><path d='M42 42 Q42 62 34 78' fill='none' stroke='#E0662A' stroke-width='2'/><text x='24' y='58' font-size='10.5' font-weight='800' fill='#C2410C'>올림→50</text><circle cx='276' cy='86' r='5' fill='#16A36A'/><text x='276' y='36' font-size='11' font-weight='900' text-anchor='middle' fill='#0B6B48'>49</text><path d='M276 42 Q276 62 284 78' fill='none' stroke='#16A36A' stroke-width='2'/><text x='296' y='58' font-size='10.5' font-weight='800' text-anchor='end' fill='#0B6B48'>버림→40</text><circle cx='160' cy='86' r='5' fill='#2F6BFF'/><text x='160' y='130' font-size='11' font-weight='900' text-anchor='middle' fill='#2F6BFF'>45 반올림 → 50 (5는 올려요)</text></svg>",
      "svgCap": "십의 자리까지 어림할 때: 41은 올림하면 50, 49는 버림하면 40, 45는 반올림하면 50이에요."
     },
     "examples": [
      {
       "q": "4.73을 소수 첫째 자리까지 반올림해 보세요.",
       "steps": [
        "소수 첫째 자리까지 남기려면 버릴 자리는 소수 둘째 자리예요.",
        "버릴 자리의 숫자는 3이에요. 3은 0~4이므로 버려요.",
        "그래서 4.7이에요."
       ],
       "answer": "4.7"
      },
      {
       "q": "어떤 수를 십의 자리까지 올림했더니 60이 되었어요. 어떤 수의 범위를 구해 보세요.",
       "steps": [
        "올림해서 60이 되었으므로 어떤 수는 50보다 커야 해요. (50을 올림하면 60이에요)",
        "60보다 크면 올림했을 때 70 이상이 되므로 60 이하여야 해요.",
        "그래서 50보다 크고 60 이하예요."
       ],
       "answer": "50보다 크고 60 이하"
      }
     ],
     "mistakes": [
      "이상과 초과를 바꿔 써요. 이상은 그 수를 포함하고, 초과는 그 수를 포함하지 않아요.",
      "올림과 반올림을 헷갈려요. 41을 십의 자리까지 올림하면 50, 반올림하면 40이에요.",
      "반올림에서 버릴 자리 숫자가 5일 때 버려요. 5부터는 올림해요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "43을 십의 자리까지 올림하면 얼마일까요?",
       "options": [
        "40",
        "50",
        "45",
        "30"
       ],
       "answer": 1,
       "calc": "50",
       "why": "십의 자리 아래(일의 자리)를 버리고 십의 자리에 1을 더하므로 40 → 50이에요."
      },
      {
       "type": "mc",
       "q": "47을 십의 자리까지 버림하면 얼마일까요?",
       "options": [
        "40",
        "50",
        "47",
        "30"
       ],
       "answer": 0,
       "calc": "40",
       "why": "십의 자리 아래를 그냥 버리므로 40이에요."
      },
      {
       "type": "num",
       "q": "3.46을 소수 첫째 자리까지 반올림하면 얼마일까요?",
       "answer": "3.5",
       "accept": [
        "3.5"
       ],
       "calc": "3.5",
       "why": "버릴 자리(소수 둘째 자리)의 숫자가 6이므로 올림해요. 3.4 → 3.5예요."
      },
      {
       "type": "ox",
       "q": "'5 이상'은 5를 포함하지 않는다.",
       "answer": false,
       "calc": "False",
       "why": "이상은 그 수를 포함해요. 5 이상은 5, 6, 7, …이에요. 5를 포함하지 않는 것은 '5 초과'예요."
      },
      {
       "type": "mc",
       "q": "다음 중 '어떤 수 초과'를 나타내는 기호는?",
       "options": [
        ">",
        "≥",
        "<",
        "≤"
       ],
       "answer": 0,
       "calc": "'>'",
       "why": "'□ > 5'는 □가 5보다 크다(5 초과)는 뜻이에요. 5는 포함하지 않아요."
      }
     ],
     "videos": [
      {
       "id": "zPYs3KKkdTA",
       "title": "5학년 수학 / 1. 수의 범위와 어림하기 / 2023.09.06.",
       "ch": "온학교",
       "ep": "2023.09.06 · EBS 온학교",
       "embed": true
      },
      {
       "id": "q_gI0tU-xGg",
       "title": "초등수학 5학년 2학기 1단원_수의 범위와 어림하기_① 이상과 이하를 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-2 1단원 ① 이상과 이하",
       "embed": true
      },
      {
       "id": "iooo0k5iStc",
       "title": "초등수학 5학년 2학기 1단원_수의 범위와 어림하기_⑥ 반올림을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-2 1단원 ⑥ 반올림을 알아보기",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u8",
     "no": 8,
     "area": "수·연산",
     "title": "분수의 곱셈",
     "sub": "(분수)×(자연수), (분수)×(분수), 세 분수의 곱셈",
     "goal": "분수끼리의 곱셈과 대분수의 곱셈을 계산하고, 계산 중에 약분할 수 있어요.",
     "concept": {
      "points": [
       "(분수) × (자연수)는 분자에 자연수를 곱하고 분모는 그대로 둬요. (자연수) × (분수)도 같아요.",
       "(분수) × (분수)는 (분자 × 분자)를 분자에, (분모 × 분모)를 분모에 써요.",
       "대분수는 가분수로 고친 뒤 계산하고, 계산 중에 약분하면 더 간단해요. 세 분수의 곱셈은 분자끼리, 분모끼리 모두 곱해요."
      ],
      "formula": {
       "title": "분수의 곱셈",
       "lines": [
        "(분수) × (자연수) = (분자 × 자연수) / 분모",
        "(분수) × (분수) = (분자 × 분자) / (분모 × 분모)",
        "대분수 → 가분수로 고친 뒤 곱하기",
        "1보다 작은 분수를 곱하면 원래 수보다 작아져요"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='2/3 곱하기 3/4 넓이 모형'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#94A3B8' stroke-width='1.2' fill='#FFFFFF'><rect x='70' y='24' width='40' height='27'/><rect x='110' y='24' width='40' height='27'/><rect x='150' y='24' width='40' height='27'/><rect x='70' y='51' width='40' height='27'/><rect x='110' y='51' width='40' height='27'/><rect x='150' y='51' width='40' height='27'/><rect x='70' y='78' width='40' height='27'/><rect x='110' y='78' width='40' height='27'/><rect x='150' y='78' width='40' height='27'/><rect x='70' y='105' width='40' height='27'/><rect x='110' y='105' width='40' height='27'/><rect x='150' y='105' width='40' height='27'/></g><g fill='#7B3FD8' opacity='.35'><rect x='70' y='24' width='80' height='108'/></g><g fill='#E0662A' opacity='.35'><rect x='70' y='24' width='120' height='81'/></g><g fill='#141A38' opacity='.45'><rect x='70' y='24' width='80' height='81'/></g><text x='212' y='50' font-size='13' font-weight='900' fill='#141A38'>가로 2/3</text><text x='212' y='72' font-size='13' font-weight='900' fill='#141A38'>세로 3/4</text><text x='212' y='98' font-size='13.5' font-weight='900' fill='#7B3FD8'>겹친 곳</text><text x='212' y='118' font-size='13.5' font-weight='900' fill='#7B3FD8'>= 6/12 = 1/2</text><text x='130' y='143' font-size='10.5' font-weight='700' text-anchor='middle' fill='#5A6690'>12칸 중 6칸이 겹쳐요</text></svg>",
      "svgCap": "2/3 × 3/4은 가로 2/3과 세로 3/4이 겹치는 부분이에요. 12칸 중 6칸 → 6/12 = 1/2이에요."
     },
     "examples": [
      {
       "q": "3/8 × 4를 계산해 보세요.",
       "steps": [
        "분자에 4를 곱해요: 3 × 4 = 12, 분모는 8 그대로 → 12/8이에요.",
        "12/8은 가분수이므로 대분수로 바꾸면 1과 4/8이에요.",
        "4/8을 약분하면 1/2 → 답은 1과 1/2이에요."
       ],
       "answer": "1과 1/2"
      },
      {
       "q": "2/3 × 6/7을 계산해 보세요.",
       "steps": [
        "계산하기 전에 약분해요. 분자 6과 분모 3을 3으로 나누면 2와 1이 돼요.",
        "2/1 × 2/7 = (2 × 2)/(1 × 7) = 4/7이에요."
       ],
       "answer": "4/7"
      }
     ],
     "mistakes": [
      "(분수) × (분수)에서 분자와 분모를 엇갈려 곱해요. 분자 × 분자, 분모 × 분모예요.",
      "대분수에서 자연수 부분과 분수 부분을 따로 곱해요. 1과 1/2 × 2는 1과 1/4이 아니라 가분수 3/2 × 2 = 3이에요.",
      "곱하면 항상 커진다고 생각해요. 1보다 작은 분수를 곱하면 결과는 원래 수보다 작아져요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "2/5 × 3 = ?",
       "options": [
        "6/5",
        "6/15",
        "2/15",
        "5/6"
       ],
       "answer": 0,
       "calc": "Fraction(2,5)*3",
       "why": "분자 2 × 3 = 6, 분모는 5 그대로 → 6/5예요. (대분수로 1과 1/5)"
      },
      {
       "type": "num",
       "q": "3/4 × 8/9를 기약분수로 나타내면?",
       "answer": "2/3",
       "accept": [
        "2/3"
       ],
       "calc": "Fraction(3,4)*Fraction(8,9)",
       "why": "(3 × 8)/(4 × 9) = 24/36이고, 12로 약분하면 2/3이에요."
      },
      {
       "type": "mc",
       "q": "1과 1/2 × 4 = ?",
       "options": [
        "6",
        "4와 1/2",
        "4와 1/8",
        "3/8"
       ],
       "answer": 0,
       "calc": "(1+Fraction(1,2))*4",
       "why": "1과 1/2을 가분수 3/2로 고치면 3/2 × 4 = 12/2 = 6이에요."
      },
      {
       "type": "ox",
       "q": "0보다 큰 수에 1보다 작은 분수를 곱하면 원래 수보다 작아진다.",
       "answer": true,
       "calc": "Fraction(3,4)*Fraction(1,2) < Fraction(3,4)",
       "why": "1/2을 곱하면 반으로 줄어들어요. 3/4 × 1/2 = 3/8이고 3/8은 3/4보다 작아요."
      },
      {
       "type": "num",
       "q": "5/6 × 2/5를 기약분수로 나타내면?",
       "answer": "1/3",
       "accept": [
        "1/3"
       ],
       "calc": "Fraction(5,6)*Fraction(2,5)",
       "why": "(5 × 2)/(6 × 5) = 10/30이고, 10으로 약분하면 1/3이에요. 5와 5, 2와 6을 먼저 약분해도 1/3이에요."
      }
     ],
     "videos": [
      {
       "id": "5Y7l-rijvqM",
       "title": "5학년 수학 / 2. 분수의 곱셈 / 2023.09.27.",
       "ch": "온학교",
       "ep": "2023.09.27 · EBS 온학교",
       "embed": true
      },
      {
       "id": "-0EbBJ76g1Y",
       "title": "초등수학 5학년 2학기 2단원_분수의 곱셈_① (분수)×(자연수)를 계산하기",
       "ch": "수학공장 Math Factory",
       "ep": "5-2 2단원 ① (분수)×(자연수)",
       "embed": true
      },
      {
       "id": "LKDgtT-BnNg",
       "title": "초등수학 5학년 2학기 2단원_분수의 곱셈_③ (진분수)×(진분수)를 계산하기",
       "ch": "수학공장 Math Factory",
       "ep": "5-2 2단원 ③ (진분수)×(진분수)",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u9",
     "no": 9,
     "area": "도형",
     "title": "합동과 대칭",
     "sub": "합동, 선대칭도형, 점대칭도형과 그 성질",
     "goal": "합동인 도형의 성질과 선대칭도형·점대칭도형의 성질을 알고 대응점·대응변을 찾을 수 있어요.",
     "concept": {
      "points": [
       "합동은 모양과 크기가 같아서 포개어지는 두 도형이에요. 대응하는 변의 길이와 각의 크기가 같아요.",
       "선대칭도형은 어떤 직선을 따라 접으면 완전히 포개어지는 도형이고, 그 직선이 대칭축이에요. 대응점을 이은 선은 대칭축과 수직이고, 대칭축까지의 거리가 같아요.",
       "점대칭도형은 한 점을 중심으로 180° 돌리면 원래 도형과 포개어지는 도형이에요. 대응점을 이은 선은 대칭의 중심을 지나고, 중심까지의 거리가 같아요."
      ],
      "formula": {
       "title": "합동과 대칭의 성질",
       "lines": [
        "합동 = 모양 + 크기가 같음 (대응변·대응각이 같아요)",
        "선대칭: 대응점을 이은 선 ⊥ 대칭축, 대칭축까지 거리 같음",
        "점대칭: 180° 돌리기, 대칭의 중심을 지나고 거리 같음"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='선대칭도형과 점대칭도형'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><line x1='86' y1='18' x2='86' y2='118' stroke='#E0662A' stroke-width='2.5' stroke-dasharray='6 4'/><polygon points='86,26 44,50 44,92 86,106' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2.5'/><polygon points='86,26 128,50 128,92 86,106' fill='#DDEEFF' stroke='#2F6BFF' stroke-width='2.5'/><circle cx='44' cy='50' r='4' fill='#E0662A'/><circle cx='128' cy='50' r='4' fill='#E0662A'/><line x1='44' y1='50' x2='128' y2='50' stroke='#E0662A' stroke-width='1.5' stroke-dasharray='3 3'/><text x='86' y='134' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>선대칭 (대칭축에 수직)</text><rect x='186' y='40' width='96' height='62' fill='#F1E9FF' stroke='#7B3FD8' stroke-width='2.5'/><circle cx='234' cy='71' r='5' fill='#7B3FD8'/><circle cx='186' cy='40' r='4' fill='#E0662A'/><circle cx='282' cy='102' r='4' fill='#E0662A'/><line x1='186' y1='40' x2='282' y2='102' stroke='#E0662A' stroke-width='1.5' stroke-dasharray='3 3'/><text x='234' y='134' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>점대칭 (180° 돌리기)</text></svg>",
      "svgCap": "선대칭은 대칭축을 따라 접었을 때, 점대칭은 중심을 기준으로 180° 돌렸을 때 포개어져요."
     },
     "examples": [
      {
       "q": "선대칭도형에서 대응점을 이은 선의 길이가 10cm일 때, 대응점에서 대칭축까지의 거리는 몇 cm일까요?",
       "steps": [
        "선대칭도형에서 대응점을 이은 선은 대칭축과 수직이에요.",
        "대칭축은 대응점을 이은 선의 한가운데를 지나요.",
        "10 ÷ 2 = 5이므로 대칭축까지의 거리는 5cm예요."
       ],
       "answer": "5cm"
      },
      {
       "q": "합동인 두 도형에서 한 변의 길이가 7cm이고 대응하는 각이 65°일 때, 다른 도형의 대응하는 변의 길이와 각의 크기는 얼마일까요?",
       "steps": [
        "합동인 도형은 대응하는 변의 길이가 같아요 → 다른 도형의 대응변도 7cm예요.",
        "대응하는 각의 크기도 같아요 → 65°예요."
       ],
       "answer": "7cm, 65°"
      }
     ],
     "mistakes": [
      "합동은 크기만 같으면 된다고 생각해요. 모양과 크기가 모두 같아야 합동이에요.",
      "선대칭도형에서 대응점을 이은 선이 대칭축과 평행하다고 생각해요. 대칭축과 수직이에요.",
      "점대칭도형은 90° 돌리는 것이라고 생각해요. 180° 돌려야 원래 모양과 포개어져요."
     ],
     "quiz": [
      {
       "type": "ox",
       "q": "선대칭도형에서 대응점을 이은 선은 대칭축과 수직이다.",
       "answer": true,
       "calc": "True",
       "why": "대응점을 이은 선은 대칭축과 직각(수직)으로 만나고, 대칭축까지의 거리가 같아요."
      },
      {
       "type": "mc",
       "q": "어떤 도형을 한 점을 중심으로 180° 돌렸을 때 원래 도형과 포개어지는 도형은?",
       "options": [
        "선대칭도형",
        "점대칭도형",
        "합동인 도형",
        "닮은 도형"
       ],
       "answer": 1,
       "calc": "'점대칭도형'",
       "why": "한 점을 중심으로 180° 돌렸을 때 원래 도형과 포개어지는 도형이 점대칭도형이에요."
      },
      {
       "type": "num",
       "q": "선대칭도형에서 대응점을 이은 선의 길이가 12cm일 때, 대응점에서 대칭축까지의 거리는 몇 cm일까요?",
       "answer": "6",
       "accept": [
        "6",
        "6cm"
       ],
       "calc": "12/2",
       "why": "대칭축은 대응점을 이은 선의 한가운데를 지나므로 12 ÷ 2 = 6cm예요."
      },
      {
       "type": "mc",
       "q": "합동인 두 도형에서 한 변이 8cm이면 대응하는 변의 길이는?",
       "options": [
        "4cm",
        "8cm",
        "16cm",
        "알 수 없다"
       ],
       "answer": 1,
       "calc": "8",
       "why": "합동인 도형은 대응하는 변의 길이가 서로 같아요. 그래서 8cm예요."
      },
      {
       "type": "ox",
       "q": "합동인 두 도형은 모양과 크기가 모두 같다.",
       "answer": true,
       "calc": "True",
       "why": "합동은 한 도형을 다른 도형 위에 포개었을 때 완전히 겹치는 것이므로 모양과 크기가 모두 같아요."
      }
     ],
     "videos": [
      {
       "id": "4fUILVIr7C8",
       "title": "5학년 수학 / 3. 합동과 대칭 / 2023.10.11.",
       "ch": "온학교",
       "ep": "2023.10.11 · EBS 온학교",
       "embed": true
      },
      {
       "id": "R0Pmtj_GtL8",
       "title": "대칭｜초등수학사전｜#ebsmath #선대칭 #점대칭",
       "ch": "EBSMath",
       "ep": "초등수학사전 · 대칭",
       "embed": true
      },
      {
       "id": "KC7kYhbcUok",
       "title": "초등수학 5학년 2학기 3단원_합동과 대칭_④ 점대칭도형과 그 성질을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-2 3단원 ④ 점대칭도형과 그 성질",
       "embed": true
      }
     ]
    },
    {
     "id": "g5u10",
     "no": 10,
     "area": "수·연산",
     "title": "소수의 곱셈 · 평균과 가능성",
     "sub": "(소수)×(자연수), (소수)×(소수), 평균, 가능성",
     "goal": "소수의 곱셈에서 소수점 위치를 정할 수 있고, 평균을 구하며, 일이 일어날 가능성을 말로 표현할 수 있어요.",
     "concept": {
      "points": [
       "(소수) × (자연수)는 자연수처럼 곱하고, 곱해지는 소수의 소수점 아래 자리 수만큼 결과의 소수점을 왼쪽으로 옮겨요. 0.3 × 4 = 1.2.",
       "(소수) × (소수)는 두 소수의 소수점 아래 자리 수를 더한 만큼 결과의 소수점을 왼쪽으로 옮겨요. 0.2 × 0.3 = 0.06 (1+1=2자리).",
       "평균은 (자료의 값의 합) ÷ (자료의 수)이고, 가능성은 '불가능, ~아닐 것 같다, 반반이다, ~일 것 같다, 확실하다'처럼 말로 표현해요."
      ],
      "formula": {
       "title": "소수의 곱셈과 평균",
       "lines": [
        "(소수) × (자연수): 0.3 × 4 → 3 × 4 = 12 → 1.2 (소수 한 자리)",
        "(소수) × (소수): 0.2 × 0.3 → 2 × 3 = 6 → 0.06 (1+1=2자리)",
        "평균 = (자료의 값의 합) ÷ (자료의 수)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='0.2 곱하기 0.3은 0.06'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#CBD5E1' stroke-width='1' fill='#FFFFFF'><rect x='26' y='20' width='11' height='11'/><rect x='37' y='20' width='11' height='11'/><rect x='48' y='20' width='11' height='11'/><rect x='59' y='20' width='11' height='11'/><rect x='70' y='20' width='11' height='11'/><rect x='81' y='20' width='11' height='11'/><rect x='92' y='20' width='11' height='11'/><rect x='103' y='20' width='11' height='11'/><rect x='114' y='20' width='11' height='11'/><rect x='125' y='20' width='11' height='11'/><rect x='26' y='31' width='11' height='11'/><rect x='37' y='31' width='11' height='11'/><rect x='48' y='31' width='11' height='11'/><rect x='59' y='31' width='11' height='11'/><rect x='70' y='31' width='11' height='11'/><rect x='81' y='31' width='11' height='11'/><rect x='92' y='31' width='11' height='11'/><rect x='103' y='31' width='11' height='11'/><rect x='114' y='31' width='11' height='11'/><rect x='125' y='31' width='11' height='11'/><rect x='26' y='42' width='11' height='11'/><rect x='37' y='42' width='11' height='11'/><rect x='48' y='42' width='11' height='11'/><rect x='59' y='42' width='11' height='11'/><rect x='70' y='42' width='11' height='11'/><rect x='81' y='42' width='11' height='11'/><rect x='92' y='42' width='11' height='11'/><rect x='103' y='42' width='11' height='11'/><rect x='114' y='42' width='11' height='11'/><rect x='125' y='42' width='11' height='11'/><rect x='26' y='53' width='11' height='11'/><rect x='37' y='53' width='11' height='11'/><rect x='48' y='53' width='11' height='11'/><rect x='59' y='53' width='11' height='11'/><rect x='70' y='53' width='11' height='11'/><rect x='81' y='53' width='11' height='11'/><rect x='92' y='53' width='11' height='11'/><rect x='103' y='53' width='11' height='11'/><rect x='114' y='53' width='11' height='11'/><rect x='125' y='53' width='11' height='11'/><rect x='26' y='64' width='11' height='11'/><rect x='37' y='64' width='11' height='11'/><rect x='48' y='64' width='11' height='11'/><rect x='59' y='64' width='11' height='11'/><rect x='70' y='64' width='11' height='11'/><rect x='81' y='64' width='11' height='11'/><rect x='92' y='64' width='11' height='11'/><rect x='103' y='64' width='11' height='11'/><rect x='114' y='64' width='11' height='11'/><rect x='125' y='64' width='11' height='11'/><rect x='26' y='75' width='11' height='11'/><rect x='37' y='75' width='11' height='11'/><rect x='48' y='75' width='11' height='11'/><rect x='59' y='75' width='11' height='11'/><rect x='70' y='75' width='11' height='11'/><rect x='81' y='75' width='11' height='11'/><rect x='92' y='75' width='11' height='11'/><rect x='103' y='75' width='11' height='11'/><rect x='114' y='75' width='11' height='11'/><rect x='125' y='75' width='11' height='11'/><rect x='26' y='86' width='11' height='11'/><rect x='37' y='86' width='11' height='11'/><rect x='48' y='86' width='11' height='11'/><rect x='59' y='86' width='11' height='11'/><rect x='70' y='86' width='11' height='11'/><rect x='81' y='86' width='11' height='11'/><rect x='92' y='86' width='11' height='11'/><rect x='103' y='86' width='11' height='11'/><rect x='114' y='86' width='11' height='11'/><rect x='125' y='86' width='11' height='11'/><rect x='26' y='97' width='11' height='11'/><rect x='37' y='97' width='11' height='11'/><rect x='48' y='97' width='11' height='11'/><rect x='59' y='97' width='11' height='11'/><rect x='70' y='97' width='11' height='11'/><rect x='81' y='97' width='11' height='11'/><rect x='92' y='97' width='11' height='11'/><rect x='103' y='97' width='11' height='11'/><rect x='114' y='97' width='11' height='11'/><rect x='125' y='97' width='11' height='11'/><rect x='26' y='108' width='11' height='11'/><rect x='37' y='108' width='11' height='11'/><rect x='48' y='108' width='11' height='11'/><rect x='59' y='108' width='11' height='11'/><rect x='70' y='108' width='11' height='11'/><rect x='81' y='108' width='11' height='11'/><rect x='92' y='108' width='11' height='11'/><rect x='103' y='108' width='11' height='11'/><rect x='114' y='108' width='11' height='11'/><rect x='125' y='108' width='11' height='11'/><rect x='26' y='119' width='11' height='11'/><rect x='37' y='119' width='11' height='11'/><rect x='48' y='119' width='11' height='11'/><rect x='59' y='119' width='11' height='11'/><rect x='70' y='119' width='11' height='11'/><rect x='81' y='119' width='11' height='11'/><rect x='92' y='119' width='11' height='11'/><rect x='103' y='119' width='11' height='11'/><rect x='114' y='119' width='11' height='11'/><rect x='125' y='119' width='11' height='11'/></g><rect x='26' y='97' width='33' height='22' fill='#7B3FD8' opacity='.8'/><text x='160' y='52' font-size='14' font-weight='900' fill='#141A38'>0.2 × 0.3</text><text x='160' y='78' font-size='14' font-weight='900' fill='#7B3FD8'>= 0.06</text><text x='160' y='104' font-size='11.5' font-weight='700' fill='#5A6690'>100칸 중 6칸</text><text x='114' y='142' font-size='11' font-weight='800' text-anchor='middle' fill='#E0662A'>가로 0.3(3칸), 세로 0.2(2칸) → 6칸</text></svg>",
      "svgCap": "0.3 × 0.2는 10×10칸 중 가로 3칸, 세로 2칸이 겹치는 부분이에요. 100칸 중 6칸이므로 0.06이에요."
     },
     "examples": [
      {
       "q": "0.4 × 0.7을 계산해 보세요.",
       "steps": [
        "자연수처럼 4 × 7 = 28을 계산해요.",
        "0.4는 소수 한 자리, 0.7도 소수 한 자리라서 합하면 두 자리예요.",
        "28의 소수점을 왼쪽으로 두 자리 옮기면 0.28이에요."
       ],
       "answer": "0.28"
      },
      {
       "q": "네 번의 수학 점수가 80점, 90점, 85점, 85점이에요. 평균은 몇 점일까요?",
       "steps": [
        "점수의 합을 구해요: 80 + 90 + 85 + 85 = 340점이에요.",
        "자료의 수는 4개예요.",
        "340 ÷ 4 = 85 → 평균은 85점이에요."
       ],
       "answer": "85점"
      }
     ],
     "mistakes": [
      "(소수) × (소수)에서 소수점을 한 자리만 옮겨요. 0.2 × 0.3 = 0.6이 아니라 0.06이에요.",
      "0.5 × 0.4의 답을 2.0으로 써요. 1보다 작은 수끼리 곱하면 1보다 작아져요(0.5 × 0.4 = 0.2).",
      "평균을 구할 때 자료의 수로 나누는 것을 잊거나, 0도 하나의 자료라는 것을 빼먹어요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "0.6 × 5 = ?",
       "options": [
        "3",
        "0.3",
        "30",
        "0.03"
       ],
       "answer": 0,
       "calc": "Fraction(6,10)*5",
       "why": "6 × 5 = 30이고 소수 한 자리만큼 소수점을 왼쪽으로 옮기면 3.0, 즉 3이에요."
      },
      {
       "type": "mc",
       "q": "0.3 × 0.4 = ?",
       "options": [
        "0.12",
        "1.2",
        "0.7",
        "0.012"
       ],
       "answer": 0,
       "calc": "Fraction(3,10)*Fraction(4,10)",
       "why": "3 × 4 = 12이고 소수 자리가 1+1=2자리이므로 0.12예요."
      },
      {
       "type": "num",
       "q": "0.25 × 4 = ?",
       "answer": "1",
       "accept": [
        "1"
       ],
       "calc": "Fraction(25,100)*4",
       "why": "25 × 4 = 100이고 소수 두 자리만큼 옮기면 1.00, 즉 1이에요."
      },
      {
       "type": "num",
       "q": "자료 3, 5, 7, 9의 평균은 얼마일까요?",
       "answer": "6",
       "accept": [
        "6"
       ],
       "calc": "(3+5+7+9)/4",
       "why": "합은 3 + 5 + 7 + 9 = 24이고 자료가 4개이므로 24 ÷ 4 = 6이에요."
      },
      {
       "type": "mc",
       "q": "주머니에 빨간 공 3개, 파란 공 3개가 들어 있어요. 한 개를 꺼낼 때 빨간 공이 나올 가능성은?",
       "options": [
        "불가능",
        "반반이다",
        "확실하다",
        "~아닐 것 같다"
       ],
       "answer": 1,
       "calc": "'반반이다'",
       "why": "빨간 공과 파란 공의 수가 같아서 어느 쪽이 나올지 비슷해요. 이럴 때 '반반이다'라고 말해요."
      }
     ],
     "videos": [
      {
       "id": "iAG5VkKY4b8",
       "title": "[5분정리] 5학년 2학기 수학 4단원. 소수의 곱셈 - [진격의홍쌤] / 2020년",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 5-2 4단원 소수의 곱셈",
       "embed": true
      },
      {
       "id": "dgQlMV4Ikrs",
       "title": "초등수학 5학년 2학기 4단원_소수의 곱셈_⑤ (소수)×(소수)를 계산하기(1)",
       "ch": "수학공장 Math Factory",
       "ep": "5-2 4단원 ⑤ (소수)×(소수) ⑴",
       "embed": true
      },
      {
       "id": "TvZZlxdGxEM",
       "title": "초등수학 5학년 2학기 6단원_평균과 가능성_① 평균을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "5-2 6단원 ① 평균을 알아보기",
       "embed": true
      },
      {
       "id": "bApbv-Sp17E",
       "title": "[5분정리] 5학년 2학기 수학 6단원. 평균과 가능성 - [진격의홍쌤] / 2020년",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 5-2 6단원 평균과 가능성",
       "embed": true
      }
     ]
    }
   ]
  },
  {
   "id": "g6",
   "label": "초6",
   "full": "초등 6학년",
   "color": "#E0662A",
   "soft": "#FFEFE4",
   "tagline": "분수와 소수의 나눗셈·비와 비율·원의 넓이·입체도형",
   "areas": [
    {
     "name": "수·연산",
     "color": "#2F6BFF"
    },
    {
     "name": "도형",
     "color": "#E0662A"
    },
    {
     "name": "자료·가능성",
     "color": "#D6457A"
    }
   ],
   "units": [
    {
     "id": "g6u1",
     "no": 1,
     "area": "수·연산",
     "title": "분수의 나눗셈",
     "sub": "(분수)÷(자연수), (자연수)÷(분수), (분수)÷(분수)와 역수",
     "goal": "나누는 수의 분모와 분자를 바꾼 수(역수)를 곱하여 분수의 나눗셈을 계산할 수 있어요.",
     "concept": {
      "points": [
       "(분수) ÷ (자연수)는 분자를 자연수로 나누거나, 분모에 자연수를 곱해요. 4/5 ÷ 2 = 4/(5×2) = 2/5.",
       "(자연수) ÷ (분수)는 나누는 분수의 분모와 분자를 바꾼 수(역수)를 곱해요. 3 ÷ 1/2 = 3 × 2 = 6.",
       "(분수) ÷ (분수)도 나누는 수의 역수를 곱해요. 2/3 ÷ 4/5 = 2/3 × 5/4 = 5/6. 대분수는 가분수로 고친 뒤 계산해요."
      ],
      "formula": {
       "title": "분수의 나눗셈",
       "lines": [
        "(분수) ÷ (자연수) = 분자 ÷ 자연수 (또는 분모 × 자연수)",
        "(자연수) ÷ (분수) = 자연수 × (분수의 역수)",
        "(분수) ÷ (분수) = (앞의 분수) × (뒤 분수의 역수)",
        "역수: 분모와 분자를 바꾼 수 (3/8의 역수는 8/3)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='1/2 나누기 1/4은 2'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#94A3B8' stroke-width='1.2' fill='#FFFFFF'><rect x='60' y='42' width='50' height='46'/><rect x='110' y='42' width='50' height='46'/><rect x='160' y='42' width='50' height='46'/><rect x='210' y='42' width='50' height='46'/></g><rect x='60' y='42' width='100' height='46' fill='#7B3FD8' opacity='.6'/><rect x='60' y='42' width='50' height='46' fill='#7B3FD8' opacity='.8'/><path d='M60 98 Q85 112 110 98' fill='none' stroke='#E0662A' stroke-width='2.5'/><path d='M110 98 Q135 112 160 98' fill='none' stroke='#E0662A' stroke-width='2.5'/><text x='85' y='126' font-size='11' font-weight='900' text-anchor='middle' fill='#C2410C'>1/4</text><text x='135' y='126' font-size='11' font-weight='900' text-anchor='middle' fill='#C2410C'>1/4</text><text x='160' y='32' font-size='13' font-weight='900' text-anchor='middle' fill='#7B3FD8'>색칠한 1/2</text><text x='160' y='142' font-size='13' font-weight='900' text-anchor='middle' fill='#141A38'>1/2 ÷ 1/4 = 1/2 × 4 = 2</text><text x='286' y='70' font-size='11' font-weight='800' text-anchor='middle' fill='#5A6690'>1/4이 2개</text></svg>",
      "svgCap": "1/2 안에 1/4이 몇 개 들어갈까요? 2개예요. 그래서 1/2 ÷ 1/4 = 1/2 × 4 = 2예요."
     },
     "examples": [
      {
       "q": "3/4 ÷ 3/8을 계산해 보세요.",
       "steps": [
        "나누는 수 3/8의 역수는 8/3이에요. ÷ 3/8을 × 8/3으로 바꿔요.",
        "3/4 × 8/3 = (3 × 8)/(4 × 3) = 24/12예요.",
        "24 ÷ 12 = 2예요."
       ],
       "answer": "2"
      },
      {
       "q": "2과 1/4 ÷ 3/5을 계산해 보세요.",
       "steps": [
        "2과 1/4을 가분수로 고치면 9/4예요. (2 × 4 + 1 = 9)",
        "9/4 ÷ 3/5 = 9/4 × 5/3이에요.",
        "9와 3을 3으로 약분하면 (3 × 5)/(4 × 1) = 15/4예요.",
        "15/4을 대분수로 바꾸면 3과 3/4이에요."
       ],
       "answer": "3과 3/4"
      }
     ],
     "mistakes": [
      "나누는 수를 그대로 두고 곱해요. ÷ 3/8은 × 8/3으로 바꿔야 해요.",
      "앞의 수(나누어지는 수)를 거꾸로 뒤집어요. 뒤집는 것은 나누는 수뿐이에요.",
      "대분수를 가분수로 바꿀 때 '자연수 × 분모 + 분자'를 잊어요. 2과 1/4 = (2×4+1)/4 = 9/4예요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "4/5 ÷ 2 = ?",
       "options": [
        "2/5",
        "1/5",
        "8/5",
        "4/5"
       ],
       "answer": 0,
       "calc": "Fraction(4,5)/2",
       "why": "4/5 ÷ 2는 분자를 2로 나누어 4 ÷ 2 = 2 → 2/5예요. (분모에 2를 곱해 4/10 = 2/5로 해도 같아요)"
      },
      {
       "type": "mc",
       "q": "2 ÷ 1/4 = ?",
       "options": [
        "8",
        "2/4",
        "1/8",
        "4"
       ],
       "answer": 0,
       "calc": "2/Fraction(1,4)",
       "why": "1/4의 역수 4를 곱해요. 2 × 4 = 8이에요."
      },
      {
       "type": "num",
       "q": "3/5 ÷ 2/7을 기약분수로 나타내면?",
       "answer": "21/10",
       "accept": [
        "21/10",
        "2와 1/10"
       ],
       "calc": "Fraction(3,5)/Fraction(2,7)",
       "why": "2/7의 역수 7/2를 곱해 (3 × 7)/(5 × 2) = 21/10이에요. 대분수로는 2와 1/10이에요."
      },
      {
       "type": "mc",
       "q": "1과 1/2 ÷ 1/2 = ?",
       "options": [
        "3",
        "3/4",
        "1",
        "2"
       ],
       "answer": 0,
       "calc": "(1+Fraction(1,2))/Fraction(1,2)",
       "why": "1과 1/2 = 3/2 → 3/2 × 2 = 6/2 = 3이에요."
      },
      {
       "type": "ox",
       "q": "분수를 나눌 때는 나누는 수의 분모와 분자를 바꾼 수를 곱한다.",
       "answer": true,
       "calc": "Fraction(2,3)/Fraction(4,5)==Fraction(2,3)*Fraction(5,4)",
       "why": "÷ 4/5는 × 5/4와 같아요. 나누는 수의 역수를 곱하는 것이 분수의 나눗셈이에요."
      }
     ],
     "videos": [
      {
       "id": "lbb0F3JacqU",
       "title": "6학년 수학 / 1. 분수의 나눗셈 / 2023.04.05.",
       "ch": "온학교",
       "ep": "2023.04.05 · EBS 온학교",
       "embed": true
      },
      {
       "id": "808bPy95mAQ",
       "title": "[5분정리] 6학년 1학기 수학 1단원. 분수의 나눗셈 - [진격의홍쌤] / 2020년",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 6-1 1단원 분수의 나눗셈",
       "embed": true
      },
      {
       "id": "mfwNmia2-gU",
       "title": "초등수학 6학년 1학기 1단원_분수의 나눗셈_① (자연수)÷(자연수)의 몫을 분수로 나타내기(1)",
       "ch": "수학공장 Math Factory",
       "ep": "6-1 1단원 ① (자연수)÷(자연수)의 몫을 분수로",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u2",
     "no": 2,
     "area": "도형",
     "title": "각기둥과 각뿔",
     "sub": "각기둥·각뿔의 꼭짓점, 모서리, 면, 전개도",
     "goal": "각기둥과 각뿔의 구성 요소를 알고, 꼭짓점·모서리·면의 수를 셀 수 있어요.",
     "concept": {
      "points": [
       "각기둥은 밑면이 서로 평행하고 합동인 두 개이고, 옆면이 모두 직사각형인 입체도형이에요.",
       "각뿔은 밑면이 다각형 한 개이고, 옆면이 모두 삼각형이며 꼭짓점이 한 점에 모이는 입체도형이에요.",
       "n각기둥은 면이 n+2개, 모서리가 3n개, 꼭짓점이 2n개예요. n각뿔은 면이 n+1개, 모서리가 2n개, 꼭짓점이 n+1개예요."
      ],
      "formula": {
       "title": "각기둥과 각뿔의 수 세기",
       "lines": [
        "n각기둥: 면 n+2개 · 모서리 3n개 · 꼭짓점 2n개",
        "n각뿔: 면 n+1개 · 모서리 2n개 · 꼭짓점 n+1개",
        "각기둥: 밑면 2개, 옆면은 직사각형",
        "각뿔: 밑면 1개, 옆면은 삼각형"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='삼각기둥과 사각뿔'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><polygon points='40,96 108,96 84,128' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2.5'/><polygon points='40,96 108,96 108,44 40,44' fill='none' stroke='#2F6BFF' stroke-width='2.5'/><line x1='40' y1='44' x2='84' y2='76' stroke='#2F6BFF' stroke-width='2.5'/><line x1='108' y1='44' x2='84' y2='76' stroke='#2F6BFF' stroke-width='2.5'/><line x1='84' y1='76' x2='84' y2='128' stroke='#2F6BFF' stroke-width='2.5'/><text x='76' y='142' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>삼각기둥 (밑면 2개)</text><polygon points='190,100 282,100 300,124 208,124' fill='#E4F8EE' stroke='#16A36A' stroke-width='2.5'/><line x1='190' y1='100' x2='236' y2='38' stroke='#16A36A' stroke-width='2.5'/><line x1='282' y1='100' x2='236' y2='38' stroke='#16A36A' stroke-width='2.5'/><line x1='300' y1='124' x2='236' y2='38' stroke='#16A36A' stroke-width='2.5'/><line x1='208' y1='124' x2='236' y2='38' stroke='#16A36A' stroke-width='2.5'/><text x='244' y='142' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>사각뿔 (밑면 1개)</text></svg>",
      "svgCap": "각기둥은 위아래 밑면이 두 개, 각뿔은 밑면이 한 개이고 꼭짓점이 한 점에 모여요."
     },
     "examples": [
      {
       "q": "오각기둥의 면, 모서리, 꼭짓점의 수를 각각 구해 보세요.",
       "steps": [
        "오각기둥은 n = 5인 각기둥이에요.",
        "면 = 5 + 2 = 7개 (밑면 2개 + 옆면 5개)예요.",
        "모서리 = 3 × 5 = 15개, 꼭짓점 = 2 × 5 = 10개예요."
       ],
       "answer": "면 7개, 모서리 15개, 꼭짓점 10개"
      },
      {
       "q": "사각뿔의 면, 모서리, 꼭짓점의 수를 각각 구해 보세요.",
       "steps": [
        "사각뿔은 n = 4인 각뿔이에요.",
        "면 = 4 + 1 = 5개 (밑면 1개 + 옆면 4개)예요.",
        "모서리 = 2 × 4 = 8개, 꼭짓점 = 4 + 1 = 5개예요."
       ],
       "answer": "면 5개, 모서리 8개, 꼭짓점 5개"
      }
     ],
     "mistakes": [
      "각기둥과 각뿔의 밑면 수를 바꿔 기억해요. 각기둥은 밑면 2개, 각뿔은 밑면 1개예요.",
      "각뿔의 옆면이 직사각형이라고 생각해요. 각뿔의 옆면은 모두 삼각형이에요.",
      "육각기둥의 모서리를 6개라고 해요. 모서리는 3 × 6 = 18개예요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "삼각기둥의 면은 모두 몇 개일까요?",
       "options": [
        "5개",
        "6개",
        "4개",
        "3개"
       ],
       "answer": 0,
       "calc": "3+2",
       "why": "밑면 2개 + 옆면 3개 = 5개예요. n각기둥의 면은 n+2개예요."
      },
      {
       "type": "mc",
       "q": "사각뿔의 꼭짓점은 몇 개일까요?",
       "options": [
        "4개",
        "5개",
        "6개",
        "8개"
       ],
       "answer": 1,
       "calc": "4+1",
       "why": "밑면의 꼭짓점 4개와 꼭대기 꼭짓점 1개를 합해 5개예요."
      },
      {
       "type": "num",
       "q": "육각기둥의 모서리는 모두 몇 개일까요?",
       "answer": "18",
       "accept": [
        "18",
        "18개"
       ],
       "calc": "3*6",
       "why": "n각기둥의 모서리는 3n개예요. 3 × 6 = 18개예요."
      },
      {
       "type": "ox",
       "q": "각뿔의 옆면은 모두 삼각형이다.",
       "answer": true,
       "calc": "True",
       "why": "각뿔은 밑면의 각 꼭짓점이 꼭대기 한 점에 모이므로 옆면이 모두 삼각형이에요."
      },
      {
       "type": "num",
       "q": "오각뿔의 면은 모두 몇 개일까요?",
       "answer": "6",
       "accept": [
        "6",
        "6개"
       ],
       "calc": "5+1",
       "why": "밑면 1개 + 옆면 5개 = 6개예요. n각뿔의 면은 n+1개예요."
      }
     ],
     "videos": [
      {
       "id": "Wc373cEeKUw",
       "title": "6학년 수학 / 2. 각기둥과 각뿔 / 2023.04.26.",
       "ch": "온학교",
       "ep": "2023.04.26 · EBS 온학교",
       "embed": true
      },
      {
       "id": "r4_D6XpOO4w",
       "title": "[5분정리] 6학년 1학기 수학 2단원. 각기둥과 각뿔 - [진격의홍쌤] / 2020년",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 6-1 2단원 각기둥과 각뿔",
       "embed": true
      },
      {
       "id": "R0EpBJcZflk",
       "title": "[초6-1 수학] 각기둥 알아보기 | 각기둥과 각뿔 ①",
       "ch": "스톨즈 초등교육",
       "ep": "초6-1 각기둥 알아보기",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u3",
     "no": 3,
     "area": "수·연산",
     "title": "소수의 나눗셈",
     "sub": "(소수)÷(자연수), (소수)÷(소수), 몫의 소수점 위치",
     "goal": "몫의 소수점 위치를 바르게 정하고, (소수)÷(소수)를 (자연수)÷(자연수)로 고쳐 계산할 수 있어요.",
     "concept": {
      "points": [
       "(소수) ÷ (자연수)는 자연수처럼 나누고, 몫의 소수점을 나누어지는 수의 소수점과 맞춰요. 7.2 ÷ 3 = 2.4.",
       "(소수) ÷ (소수)는 나누는 수가 자연수가 되도록 두 수의 소수점을 같은 자리만큼 오른쪽으로 옮겨요. 4.2 ÷ 0.6 = 42 ÷ 6 = 7.",
       "소수점을 옮겨도 몫은 변하지 않아요. 나머지를 구할 때는 옮기기 전 원래 소수점 위치로 돌려야 해요."
      ],
      "formula": {
       "title": "소수의 나눗셈",
       "lines": [
        "(소수) ÷ (자연수): 몫의 소수점을 나누어지는 수의 소수점과 맞추기",
        "(소수) ÷ (소수): 두 수의 소수점을 같은 만큼 오른쪽으로 옮겨 (자연수) ÷ (자연수)로",
        "4.2 ÷ 0.6 → 42 ÷ 6 = 7 (둘 다 ×10)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='4.2 나누기 0.6은 42 나누기 6'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><rect x='22' y='34' width='118' height='52' rx='12' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2'/><text x='81' y='67' font-size='20' font-weight='900' text-anchor='middle' fill='#141A38'>4.2 ÷ 0.6</text><rect x='180' y='34' width='118' height='52' rx='12' fill='#E4F8EE' stroke='#16A36A' stroke-width='2'/><text x='239' y='67' font-size='20' font-weight='900' text-anchor='middle' fill='#0B6B48'>42 ÷ 6 = 7</text><path d='M142 60 L176 60' stroke='#E0662A' stroke-width='3'/><path d='M168 52 L178 60 L168 68' fill='none' stroke='#E0662A' stroke-width='3'/><text x='160' y='28' font-size='11.5' font-weight='900' text-anchor='middle' fill='#C2410C'>둘 다 소수점을 오른쪽으로 1자리</text><text x='160' y='112' font-size='12.5' font-weight='800' text-anchor='middle' fill='#5A6690'>나누는 수 0.6을 자연수 6으로 바꾸면 계산이 쉬워요</text><text x='160' y='134' font-size='12' font-weight='800' text-anchor='middle' fill='#2F6BFF'>몫은 그대로 7</text></svg>",
      "svgCap": "4.2와 0.6의 소수점을 모두 오른쪽으로 1자리 옮기면 42 ÷ 6 = 7이에요. 몫은 변하지 않아요."
     },
     "examples": [
      {
       "q": "7.2 ÷ 3을 계산해 보세요.",
       "steps": [
        "소수점을 잠시 잊고 72 ÷ 3 = 24를 계산해요.",
        "나누어지는 수 7.2의 소수점이 일의 자리와 소수 첫째 자리 사이에 있으므로 몫의 소수점도 그 자리에 맞춰요.",
        "그래서 2.4예요."
       ],
       "answer": "2.4"
      },
      {
       "q": "0.84 ÷ 0.12를 계산해 보세요.",
       "steps": [
        "나누는 수 0.12를 자연수로 만들려고 두 수의 소수점을 오른쪽으로 2자리씩 옮겨요.",
        "84 ÷ 12가 돼요.",
        "84 ÷ 12 = 7이에요."
       ],
       "answer": "7"
      }
     ],
     "mistakes": [
      "몫의 소수점을 맨 앞에 붙여요. 7.2 ÷ 3은 24가 아니라 2.4예요.",
      "소수점을 한쪽만 옮겨요. 나누는 수와 나누어지는 수를 둘 다 같은 자리만큼 옮겨야 몫이 변하지 않아요.",
      "나머지를 구할 때 소수점을 옮기기 전 원래 위치로 돌리지 않아요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "8.4 ÷ 4 = ?",
       "options": [
        "2.1",
        "21",
        "0.21",
        "2.4"
       ],
       "answer": 0,
       "calc": "Fraction(84,10)/4",
       "why": "84 ÷ 4 = 21이고, 8.4의 소수점 위치에 맞추면 2.1이에요."
      },
      {
       "type": "mc",
       "q": "3.6 ÷ 0.4 = ?",
       "options": [
        "9",
        "0.9",
        "90",
        "0.09"
       ],
       "answer": 0,
       "calc": "Fraction(36,10)/Fraction(4,10)",
       "why": "두 수의 소수점을 오른쪽으로 1자리 옮기면 36 ÷ 4 = 9예요."
      },
      {
       "type": "num",
       "q": "1.25 ÷ 0.05 = ?",
       "answer": "25",
       "accept": [
        "25"
       ],
       "calc": "Fraction(125,100)/Fraction(5,100)",
       "why": "소수점을 오른쪽으로 2자리 옮기면 125 ÷ 5 = 25예요."
      },
      {
       "type": "num",
       "q": "5.4 ÷ 6 = ?",
       "answer": "0.9",
       "accept": [
        "0.9"
       ],
       "calc": "Fraction(54,10)/6",
       "why": "54 ÷ 6 = 9이고 소수점 위치를 맞추면 0.9예요."
      },
      {
       "type": "ox",
       "q": "소수의 나눗셈에서 두 수의 소수점을 같은 자리만큼 오른쪽으로 옮겨도 몫은 같다.",
       "answer": true,
       "calc": "Fraction(36,10)/Fraction(4,10)==Fraction(36,10)*10/(Fraction(4,10)*10)",
       "why": "나누는 수와 나누어지는 수를 같은 수(10, 100 …)로 곱하면 몫은 변하지 않아요. 그래서 소수점을 같은 자리만큼 옮겨도 몫이 같아요."
      }
     ],
     "videos": [
      {
       "id": "CA1Heu-4Qrc",
       "title": "6학년 수학 / 2. 소수의 나눗셈 / 2023. 9. 27.",
       "ch": "온학교",
       "ep": "2023.09.27 · EBS 온학교",
       "embed": true
      },
      {
       "id": "VOHEnfCZOBk",
       "title": "[5분정리] 6학년 1학기 수학 3단원. 소수의 나눗셈 - [진격의홍쌤] / 2020년",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 6-1 3단원 소수의 나눗셈",
       "embed": true
      },
      {
       "id": "Q-6aeSJBYYs",
       "title": "초등수학 6학년 1학기 3단원_소수의 나눗셈_② (소수)÷(자연수)를 알아보기(2)",
       "ch": "수학공장 Math Factory",
       "ep": "6-1 3단원 ② (소수)÷(자연수)",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u4",
     "no": 4,
     "area": "수·연산",
     "title": "비와 비율",
     "sub": "비, 전항과 후항, 비율, 백분율(%)",
     "goal": "비율과 백분율을 구하고, 비의 전항과 후항을 바르게 나타낼 수 있어요.",
     "concept": {
      "points": [
       "비는 두 수를 나누어 비교한 것이에요. 3 : 4는 '3 대 4'로 읽고, 3을 전항, 4를 후항이라고 해요.",
       "비율은 (비교하는 양) ÷ (기준이 되는 양)이에요. 3 : 4의 비율은 3/4 = 0.75예요.",
       "백분율은 비율에 100을 곱한 값에 %를 붙인 것이에요. 0.75 → 75%."
      ],
      "formula": {
       "title": "비율과 백분율",
       "lines": [
        "비 a : b → a는 전항, b는 후항, 비의 값 = a ÷ b",
        "비율 = (비교하는 양) ÷ (기준이 되는 양)",
        "백분율 = 비율 × 100 (%)",
        "기준이 되는 양은 '~의', '~에 대한' 바로 앞에 오는 양이에요"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='5칸 중 2칸은 2/5 0.4 40퍼센트'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#94A3B8' stroke-width='1.5' fill='#FFFFFF'><rect x='30' y='30' width='52' height='46'/><rect x='82' y='30' width='52' height='46'/><rect x='134' y='30' width='52' height='46'/><rect x='186' y='30' width='52' height='46'/><rect x='238' y='30' width='52' height='46'/></g><rect x='30' y='30' width='104' height='46' fill='#7B3FD8' opacity='.8'/><text x='160' y='100' font-size='15' font-weight='900' text-anchor='middle' fill='#141A38'>2/5 = 0.4 = 40%</text><text x='160' y='124' font-size='11.5' font-weight='700' text-anchor='middle' fill='#5A6690'>전체 5칸 중 2칸 → 기준은 전체 5칸</text></svg>",
      "svgCap": "전체 5칸 중 2칸을 색칠했어요. 비교하는 양 2, 기준이 되는 양 5 → 비율 2/5 = 0.4 = 40%예요."
     },
     "examples": [
      {
       "q": "축구를 좋아하는 학생이 12명이고 전체가 30명일 때, 전체에 대한 축구를 좋아하는 학생의 비율을 백분율로 구해 보세요.",
       "steps": [
        "기준이 되는 양은 전체 30명, 비교하는 양은 축구를 좋아하는 12명이에요.",
        "비율 = 12 ÷ 30 = 0.4예요.",
        "백분율 = 0.4 × 100 = 40%예요."
       ],
       "answer": "40%"
      },
      {
       "q": "공 25개 중 빨간 공이 10개일 때, 빨간 공의 비율을 소수와 백분율로 나타내 보세요.",
       "steps": [
        "비율 = 10 ÷ 25 = 0.4예요.",
        "백분율 = 0.4 × 100 = 40%예요."
       ],
       "answer": "0.4, 40%"
      }
     ],
     "mistakes": [
      "기준이 되는 양과 비교하는 양을 바꿔 나눠요. '전체에 대한 빨간 공의 비율'에서 기준은 전체예요.",
      "0.4를 백분율로 바꿀 때 4%라고 해요. 0.4 × 100 = 40%예요.",
      "비의 전항과 후항 순서를 바꿔 써요. 3 : 4와 4 : 3은 서로 다른 비예요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "5 : 8의 비율을 소수로 나타내면?",
       "options": [
        "0.625",
        "0.58",
        "1.6",
        "0.62"
       ],
       "answer": 0,
       "calc": "Fraction(5,8)",
       "why": "비율 = 5 ÷ 8 = 0.625예요."
      },
      {
       "type": "num",
       "q": "전체 40명 중 10명이 결석했어요. 결석한 사람의 비율을 백분율로 하면 몇 %일까요?",
       "answer": "25",
       "accept": [
        "25",
        "25%"
       ],
       "calc": "10/40*100",
       "why": "10 ÷ 40 = 0.25이고, 백분율은 0.25 × 100 = 25%예요."
      },
      {
       "type": "mc",
       "q": "비 7 : 10의 전항은 얼마일까요?",
       "options": [
        "7",
        "10",
        "70",
        "0.7"
       ],
       "answer": 0,
       "calc": "7",
       "why": "비 a : b에서 앞에 있는 a가 전항이에요. 7 : 10의 전항은 7이에요."
      },
      {
       "type": "num",
       "q": "1.5는 3의 몇 배인지 비율로 나타내면?",
       "answer": "0.5",
       "accept": [
        "0.5",
        "1/2"
       ],
       "calc": "Fraction(15,10)/3",
       "why": "비율 = 비교하는 양 ÷ 기준이 되는 양 = 1.5 ÷ 3 = 0.5예요."
      },
      {
       "type": "ox",
       "q": "비율 0.75를 백분율로 나타내면 75%이다.",
       "answer": true,
       "calc": "Fraction(3,4)*100==75",
       "why": "백분율 = 비율 × 100이므로 0.75 × 100 = 75%예요."
      }
     ],
     "videos": [
      {
       "id": "ZQmY1XwOe2Q",
       "title": "6학년 수학 / 비와 비율 / 2023.06.14.",
       "ch": "온학교",
       "ep": "2023.06.14 · EBS 온학교",
       "embed": true
      },
      {
       "id": "mKRPvDE7Xws",
       "title": "비｜초등수학사전｜#ebsmath #비율 #백분율",
       "ch": "EBSMath",
       "ep": "초등수학사전 · 비",
       "embed": true
      },
      {
       "id": "aLQbxOiWUww",
       "title": "[5분정리] 6학년 1학기 수학 4단원. 비와 비율 - [진격의홍쌤]",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 6-1 4단원 비와 비율",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u5",
     "no": 5,
     "area": "자료·가능성",
     "title": "여러 가지 그래프",
     "sub": "그림그래프, 띠그래프, 원그래프와 그래프 고르기",
     "goal": "그림그래프·띠그래프·원그래프를 읽고, 자료에 알맞은 그래프를 고를 수 있어요.",
     "concept": {
      "points": [
       "그림그래프는 자료의 양을 그림으로 나타낸 그래프예요. 그림 1개가 나타내는 값을 먼저 확인하고, 반쪽 그림도 세어요.",
       "띠그래프는 전체를 하나의 띠로 보고 각 항목의 비율만큼 띠를 나눈 그래프, 원그래프는 전체를 하나의 원으로 보고 비율만큼 원을 나눈 그래프예요.",
       "시간에 따라 변하는 양은 꺾은선그래프, 전체에 대한 비율은 띠그래프나 원그래프가 알맞아요."
      ],
      "formula": {
       "title": "그래프 읽기",
       "lines": [
        "그림그래프: (그림 1개가 나타내는 값) × 그림의 수",
        "띠그래프·원그래프: 전체에 대한 각 항목의 비율 → 합은 100%",
        "항목의 양 = 전체 × (백분율 ÷ 100)"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='띠그래프 50 30 20 퍼센트'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><rect x='20' y='44' width='140' height='44' fill='#2F6BFF'/><rect x='160' y='44' width='84' height='44' fill='#16A36A'/><rect x='244' y='44' width='56' height='44' fill='#E0662A'/><g font-size='14' font-weight='900' fill='#FFFFFF' text-anchor='middle'><text x='90' y='72'>50%</text><text x='202' y='72'>30%</text><text x='272' y='72'>20%</text></g><g font-size='11.5' font-weight='800' fill='#334155' text-anchor='middle'><text x='90' y='106'>축구</text><text x='202' y='106'>야구</text><text x='272' y='106'>농구</text></g><text x='160' y='30' font-size='12' font-weight='800' text-anchor='middle' fill='#5A6690'>전체 학생이 좋아하는 운동 (띠그래프)</text><text x='160' y='134' font-size='11.5' font-weight='700' text-anchor='middle' fill='#2F6BFF'>50% + 30% + 20% = 100%</text></svg>",
      "svgCap": "띠그래프는 띠 전체를 100%로 보고, 각 항목이 차지하는 비율을 길이로 나타내요."
     },
     "examples": [
      {
       "q": "그림 1개가 10명을 나타내는 그림그래프에서 그림이 3개 반 그려졌어요. 몇 명을 나타낼까요?",
       "steps": [
        "그림 1개는 10명, 반쪽은 5명이에요.",
        "3개면 10 × 3 = 30명이에요.",
        "30 + 5 = 35명이에요."
       ],
       "answer": "35명"
      },
      {
       "q": "어느 반 학생 40명 중 25%가 축구를 좋아해요. 축구를 좋아하는 학생은 몇 명일까요?",
       "steps": [
        "전체 40명의 25%를 구해요.",
        "25% = 0.25이므로 40 × 0.25 = 10이에요.",
        "그래서 10명이에요."
       ],
       "answer": "10명"
      }
     ],
     "mistakes": [
      "그림그래프에서 그림 수만 세고 '그림 1개가 나타내는 값'을 곱하지 않아요.",
      "반쪽 그림을 없는 것으로 세요. 반쪽 그림도 값의 절반을 나타내요.",
      "전체를 1로 볼 때와 100%로 볼 때를 헷갈려요. 25%는 전체를 100으로 볼 때 25, 1로 볼 때 0.25예요."
     ],
     "quiz": [
      {
       "type": "num",
       "q": "그림 1개가 20명을 나타낸다고 해요. 그림 4개 반은 몇 명을 나타낼까요?",
       "answer": "90",
       "accept": [
        "90",
        "90명"
       ],
       "calc": "20*4.5",
       "why": "그림 4개 = 80명, 반쪽 = 10명 → 80 + 10 = 90명이에요."
      },
      {
       "type": "num",
       "q": "전체 200명 중 30%가 좋아하는 운동이에요. 몇 명일까요?",
       "answer": "60",
       "accept": [
        "60",
        "60명"
       ],
       "calc": "200*30/100",
       "why": "200 × 0.3 = 60이므로 60명이에요."
      },
      {
       "type": "ox",
       "q": "시간에 따라 변하는 양을 나타내기에는 꺾은선그래프가 알맞다.",
       "answer": true,
       "calc": "True",
       "why": "꺾은선그래프는 점을 선으로 이어 값의 변화를 한눈에 보여 주기 때문이에요."
      },
      {
       "type": "mc",
       "q": "전체에 대한 각 항목의 비율을 한눈에 보기 좋은 그래프는?",
       "options": [
        "원그래프",
        "꺾은선그래프",
        "표",
        "수직선"
       ],
       "answer": 0,
       "calc": "'원그래프'",
       "why": "원그래프는 원 전체에 대한 각 항목의 비율을 한눈에 보기 좋아요."
      },
      {
       "type": "num",
       "q": "원그래프에서 25%인 부분의 중심각은 몇 도일까요?",
       "answer": "90",
       "accept": [
        "90",
        "90도",
        "90°"
       ],
       "calc": "360*25/100",
       "why": "원 전체의 중심각은 360°이고, 25%는 360 × 0.25 = 90°예요."
      }
     ],
     "videos": [
      {
       "id": "t91M_U5EKzo",
       "title": "6학년 수학 / 여러가지 그래프 / 2023.06.21.",
       "ch": "온학교",
       "ep": "2023.06.21 · EBS 온학교",
       "embed": true
      },
      {
       "id": "bFoGvw5oVmo",
       "title": "초등수학 6학년 1학기 5단원_여러 가지 그래프_① 그림그래프로 나타내기",
       "ch": "수학공장 Math Factory",
       "ep": "6-1 5단원 ① 그림그래프로 나타내기",
       "embed": true
      },
      {
       "id": "V27cYtePuiA",
       "title": "초등수학 6학년 1학기 5단원_여러 가지 그래프_④ 원그래프를 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "6-1 5단원 ④ 원그래프를 알아보기",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u6",
     "no": 6,
     "area": "도형",
     "title": "직육면체의 부피와 겉넓이",
     "sub": "겉넓이 = (세 면의 넓이 합) × 2, 부피 = 가로 × 세로 × 높이",
     "goal": "직육면체와 정육면체의 겉넓이와 부피를 구할 수 있어요.",
     "concept": {
      "points": [
       "겉넓이는 직육면체를 펼쳤을 때 모든 면의 넓이를 더한 것이에요. (가로×세로 + 가로×높이 + 세로×높이) × 2.",
       "부피는 가로 × 세로 × 높이예요. 1㎤는 한 모서리가 1cm인 정육면체의 부피예요.",
       "정육면체는 겉넓이 = (한 모서리 × 한 모서리) × 6, 부피 = 한 모서리 × 한 모서리 × 한 모서리예요."
      ],
      "formula": {
       "title": "직육면체 공식",
       "lines": [
        "겉넓이 = (가로×세로 + 가로×높이 + 세로×높이) × 2",
        "부피 = 가로 × 세로 × 높이",
        "정육면체 겉넓이 = (한 모서리)² × 6",
        "1㎥ = 1000000㎤"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='가로 5cm 세로 4cm 높이 3cm 직육면체'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><polygon points='60,66 200,66 200,118 60,118' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2.5'/><polygon points='60,66 104,36 244,36 200,66' fill='#DDEEFF' stroke='#2F6BFF' stroke-width='2.5'/><polygon points='200,66 244,36 244,88 200,118' fill='#C9DEFF' stroke='#2F6BFF' stroke-width='2.5'/><text x='130' y='136' font-size='12' font-weight='900' text-anchor='middle' fill='#141A38'>가로 5cm</text><text x='262' y='82' font-size='12' font-weight='900' fill='#141A38'>세로</text><text x='262' y='98' font-size='12' font-weight='900' fill='#141A38'>4cm</text><text x='36' y='98' font-size='12' font-weight='900' text-anchor='middle' fill='#E0662A'>높이</text><text x='36' y='114' font-size='12' font-weight='900' text-anchor='middle' fill='#E0662A'>3cm</text><text x='160' y='24' font-size='12' font-weight='800' text-anchor='middle' fill='#5A6690'>겉넓이 = (5×4 + 5×3 + 4×3) × 2 = 94㎠</text><text x='160' y='104' font-size='11.5' font-weight='900' text-anchor='middle' fill='#2F6BFF'>부피 = 5×4×3 = 60㎤</text></svg>",
      "svgCap": "겉넓이는 여섯 면의 넓이를 모두 더한 것, 부피는 가로·세로·높이를 모두 곱한 것이에요."
     },
     "examples": [
      {
       "q": "가로 5cm, 세로 4cm, 높이 3cm인 직육면체의 겉넓이를 구해 보세요.",
       "steps": [
        "세 면의 넓이를 구해요: 가로×세로 = 5 × 4 = 20, 가로×높이 = 5 × 3 = 15, 세로×높이 = 4 × 3 = 12㎠.",
        "세 면의 합은 20 + 15 + 12 = 47㎠예요.",
        "같은 면이 두 개씩 있으므로 47 × 2 = 94㎠예요."
       ],
       "answer": "94㎠"
      },
      {
       "q": "같은 직육면체의 부피를 구해 보세요.",
       "steps": [
        "부피 = 가로 × 세로 × 높이예요.",
        "5 × 4 = 20, 20 × 3 = 60이에요.",
        "부피의 단위는 ㎤이므로 60㎤예요."
       ],
       "answer": "60㎤"
      }
     ],
     "mistakes": [
      "겉넓이에서 × 2를 잊어요. 직육면체의 면은 두 개씩 짝을 이뤄요.",
      "부피와 겉넓이를 바꿔서 생각해요. 부피는 가로 × 세로 × 높이, 겉넓이는 면의 넓이의 합이에요.",
      "부피의 단위를 ㎠로 써요. 부피의 단위는 ㎤예요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "가로 6cm, 세로 3cm, 높이 2cm인 직육면체의 부피는 몇 ㎤일까요?",
       "options": [
        "36",
        "27",
        "18",
        "22"
       ],
       "answer": 0,
       "calc": "6*3*2",
       "why": "6 × 3 × 2 = 36이고 부피의 단위는 ㎤이므로 36㎤예요."
      },
      {
       "type": "num",
       "q": "가로 4cm, 세로 4cm, 높이 5cm인 직육면체의 겉넓이는 몇 ㎠일까요?",
       "answer": "112",
       "accept": [
        "112",
        "112㎠"
       ],
       "calc": "(4*4+4*5+4*5)*2",
       "why": "(4×4 + 4×5 + 4×5) × 2 = (16 + 20 + 20) × 2 = 112㎠예요."
      },
      {
       "type": "mc",
       "q": "한 모서리가 3cm인 정육면체의 겉넓이는?",
       "options": [
        "54㎠",
        "27㎠",
        "36㎠",
        "9㎠"
       ],
       "answer": 0,
       "calc": "3*3*6",
       "why": "정육면체는 똑같은 정사각형 면이 6개예요. 3 × 3 × 6 = 54㎠예요."
      },
      {
       "type": "num",
       "q": "한 모서리가 2cm인 정육면체의 부피는 몇 ㎤일까요?",
       "answer": "8",
       "accept": [
        "8",
        "8㎤"
       ],
       "calc": "2**3",
       "why": "2 × 2 × 2 = 8이므로 8㎤예요."
      },
      {
       "type": "ox",
       "q": "직육면체의 겉넓이는 모든 면의 넓이의 합이다.",
       "answer": true,
       "calc": "(5*4+5*3+4*3)*2==94",
       "why": "겉넓이는 직육면체를 펼쳤을 때 여섯 면의 넓이를 모두 더한 것이에요."
      }
     ],
     "videos": [
      {
       "id": "IpS7pyiMt6M",
       "title": "6학년 수학 / 6단원 직육면체의 부피와 겉넓이 / 2023.07.12.",
       "ch": "온학교",
       "ep": "2023.07.12 · EBS 온학교",
       "embed": true
      },
      {
       "id": "c2iJHtPQFHk",
       "title": "[5분정리] 6학년 1학기 수학 6단원. 직육면체의 부피와 겉넓이 - [진격의홍쌤]",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 6-1 6단원 직육면체의 부피와 겉넓이",
       "embed": true
      },
      {
       "id": "DzBK4oxTrnw",
       "title": "초등수학 6학년 1학기 6단원_직육면체의 부피와 겉넓이_② 직육면체의 부피 구하는 방법을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "6-1 6단원 ② 직육면체의 부피 구하는 방법",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u7",
     "no": 7,
     "area": "도형",
     "title": "공간과 입체",
     "sub": "쌓기나무로 쌓은 모양과 위·앞·옆에서 본 모양",
     "goal": "위·앞·옆에서 본 모양을 보고 쌓기나무의 개수를 정확히 셀 수 있어요.",
     "concept": {
      "points": [
       "쌓기나무로 쌓은 모양은 위, 앞, 옆에서 본 모양으로 나타낼 수 있어요.",
       "위에서 본 모양의 각 자리에 쌓인 쌓기나무의 수(높이)를 적으면 전체 개수를 정확히 셀 수 있어요.",
       "전체 개수는 보이는 쌓기나무만 세지 말고, 뒤나 아래에 가려진 쌓기나무까지 빠뜨리지 않아야 해요."
      ],
      "formula": {
       "title": "쌓기나무 개수 세기",
       "lines": [
        "전체 개수 = 위에서 본 각 자리의 쌓기나무 수의 합",
        "앞에서 본 모양: 각 자리의 가장 높은 층이 보여요",
        "층별로 나누면: 전체 = 1층 + 2층 + 3층 …"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='위에서 본 모양 각 자리 3 1 2 1'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g stroke='#2F6BFF' stroke-width='2' fill='#E9EFFF'><rect x='44' y='30' width='50' height='50'/><rect x='94' y='30' width='50' height='50'/><rect x='44' y='80' width='50' height='50'/><rect x='94' y='80' width='50' height='50'/></g><g font-size='22' font-weight='900' text-anchor='middle' fill='#141A38'><text x='69' y='64'>3</text><text x='119' y='64'>1</text><text x='69' y='114'>2</text><text x='119' y='114'>1</text></g><text x='166' y='52' font-size='12.5' font-weight='800' fill='#334155'>위에서 본 모양에</text><text x='166' y='72' font-size='12.5' font-weight='800' fill='#334155'>각 자리의 쌓은 수를 적어요</text><text x='166' y='98' font-size='14' font-weight='900' fill='#2F6BFF'>3+1+2+1 = 7개</text><text x='160' y='18' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>위에서 본 모양 (숫자 = 그 자리에 쌓인 수)</text></svg>",
      "svgCap": "위에서 본 모양의 같은 자리에 몇 개가 쌓였는지 적으면 3+1+2+1=7개로 정확히 셀 수 있어요."
     },
     "examples": [
      {
       "q": "위에서 본 모양이 2×2이고, 각 자리에 쌓인 쌓기나무 수가 3, 1, 2, 1이에요. 모두 몇 개일까요?",
       "steps": [
        "각 자리에 쌓인 수를 모두 더해요.",
        "3 + 1 = 4, 2 + 1 = 3 → 4 + 3 = 7이에요.",
        "그래서 모두 7개예요."
       ],
       "answer": "7개"
      },
      {
       "q": "쌓기나무 12개로 쌓은 모양에서 1층에 5개, 2층에 4개가 있어요. 3층에는 몇 개가 있을까요?",
       "steps": [
        "전체 개수에서 1층과 2층의 개수를 빼요.",
        "5 + 4 = 9개예요.",
        "12 - 9 = 3 → 3층에는 3개가 있어요."
       ],
       "answer": "3개"
      }
     ],
     "mistakes": [
      "앞에서만 보고 세어 뒤에 가려진 쌓기나무를 빼먹어요. 뒤에 있는 쌓기나무도 지탱을 위해 꼭 있어요.",
      "위에서 본 모양에 높이를 적지 않아요. 같은 위 모양이라도 높이에 따라 전체 개수가 달라져요.",
      "가장 높은 층의 수를 전체 개수로 착각해요. 층별 개수를 모두 더해야 해요."
     ],
     "quiz": [
      {
       "type": "num",
       "q": "위에서 본 모양의 각 자리에 2개, 3개, 1개, 4개가 쌓여 있어요. 모두 몇 개일까요?",
       "answer": "10",
       "accept": [
        "10",
        "10개"
       ],
       "calc": "2+3+1+4",
       "why": "각 자리의 수를 모두 더하면 2 + 3 + 1 + 4 = 10개예요."
      },
      {
       "type": "mc",
       "q": "쌓은 모양을 '위에서 본 모양'으로 바꾸면 알 수 있는 것은?",
       "options": [
        "바닥에 놓인 쌓기나무의 자리",
        "가장 높은 쌓기나무의 수",
        "층별 개수",
        "옆면의 모양"
       ],
       "answer": 0,
       "calc": "'바닥에 놓인 쌓기나무의 자리'",
       "why": "위에서 본 모양은 바닥에 쌓기나무가 놓인 자리의 모양을 보여 줘요. 높이는 알 수 없어요."
      },
      {
       "type": "num",
       "q": "전체 15개를 1층에 6개, 2층에 5개를 놓았어요. 3층에는 몇 개일까요?",
       "answer": "4",
       "accept": [
        "4",
        "4개"
       ],
       "calc": "15-6-5",
       "why": "15 - (6 + 5) = 15 - 11 = 4개예요."
      },
      {
       "type": "ox",
       "q": "쌓기나무로 쌓은 모양을 앞에서 본 모양에서는 가장 높은 층의 수가 보인다.",
       "answer": true,
       "calc": "True",
       "why": "앞에서 보면 각 자리에서 가장 높이 쌓인 층의 모양이 보여요."
      },
      {
       "type": "num",
       "q": "쌓기나무 4개를 한 층에 놓고 3층까지 똑같이 쌓았어요. 모두 몇 개일까요?",
       "answer": "12",
       "accept": [
        "12",
        "12개"
       ],
       "calc": "4*3",
       "why": "한 층에 4개씩 3층이므로 4 × 3 = 12개예요."
      }
     ],
     "videos": [
      {
       "id": "UDOa79ScIL4",
       "title": "6학년 수학-(10월 12일)-공간과 입체",
       "ch": "온학교",
       "ep": "2023.10.12 · EBS 온학교",
       "embed": true
      },
      {
       "id": "LoEZQoMNl3Y",
       "title": "[5분정리] 6학년 2학기 수학 3단원. 공간과 입체 - [진격의홍쌤]",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 6-2 3단원 공간과 입체",
       "embed": true
      },
      {
       "id": "vg95KnAdios",
       "title": "초등수학 6학년 2학기 3단원_공간과 입체_② 쌓은 모양을 보고 개수를 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "6-2 3단원 ② 쌓은 모양을 보고 개수 알아보기",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u8",
     "no": 8,
     "area": "수·연산",
     "title": "비례식과 비례배분",
     "sub": "비의 성질, 비례식의 성질(외항의 곱 = 내항의 곱), 비례배분",
     "goal": "비례식의 성질을 이용해 모르는 항을 구하고, 비례배분으로 전체를 나눌 수 있어요.",
     "concept": {
      "points": [
       "비의 전항과 후항에 0이 아닌 같은 수를 곱하거나 나누어도 비의 값은 같아요. 2 : 3 = 4 : 6.",
       "비례식은 비의 값이 같은 두 비를 등호로 이은 식이에요. 2 : 3 = 4 : 6에서 바깥쪽 2, 6이 외항, 안쪽 3, 4가 내항이에요.",
       "비례식에서 외항의 곱과 내항의 곱은 같아요. (2 × 6 = 3 × 4 = 12) 비례배분은 전체를 어떤 비로 나누는 것이에요."
      ],
      "formula": {
       "title": "비례식과 비례배분",
       "lines": [
        "a : b = c : d → 외항의 곱 a × d = 내항의 곱 b × c",
        "모르는 항이 내항이면 (외항 × 외항) ÷ 아는 내항",
        "비례배분: 전체 ÷ (전항 + 후항) × 각 항",
        "예: 35개를 3 : 4로 → 35 ÷ 7 = 5 → 15개, 20개"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='2 대 3 은 4 대 6 외항의 곱 내항의 곱'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><g font-size='26' font-weight='900' text-anchor='middle' fill='#141A38'><text x='70' y='66'>2</text><text x='106' y='66'>:</text><text x='142' y='66'>3</text><text x='176' y='66'>=</text><text x='210' y='66'>4</text><text x='246' y='66'>:</text><text x='282' y='66'>6</text></g><path d='M70 76 Q110 118 210 108' fill='none' stroke='#2F6BFF' stroke-width='2.5'/><path d='M282 76 Q242 118 142 108' fill='none' stroke='#E0662A' stroke-width='2.5'/><text x='160' y='140' font-size='11.5' font-weight='900' text-anchor='middle' fill='#2F6BFF'>외항의 곱 2 × 6 = 12 = 내항의 곱 3 × 4</text><text x='160' y='22' font-size='11.5' font-weight='900' text-anchor='middle' fill='#C2410C'>내항: 3 × 4 = 12 (안쪽끼리)</text></svg>",
      "svgCap": "바깥쪽 두 수(외항)의 곱과 안쪽 두 수(내항)의 곱은 항상 같아요."
     },
     "examples": [
      {
       "q": "3 : 4 = □ : 20에서 □에 알맞은 수를 구해 보세요.",
       "steps": [
        "□는 내항이에요. 외항의 곱 = 내항의 곱을 써요.",
        "외항의 곱: 3 × 20 = 60 → 내항의 곱: 4 × □ = 60이에요.",
        "60 ÷ 4 = 15 → □ = 15예요."
       ],
       "answer": "15"
      },
      {
       "q": "사탕 35개를 3 : 4로 비례배분하면 각각 몇 개씩 될까요?",
       "steps": [
        "전체를 (3 + 4) = 7로 똑같이 나눠요: 35 ÷ 7 = 5개씩이에요.",
        "앞쪽: 5 × 3 = 15개예요.",
        "뒤쪽: 5 × 4 = 20개예요. (15 + 20 = 35 ✓)"
       ],
       "answer": "15개, 20개"
      }
     ],
     "mistakes": [
      "외항과 내항을 바꿔 곱해요. 3 : 4 = □ : 20에서 3 × 20 = 4 × □예요. (바깥끼리, 안쪽끼리)",
      "비례배분에서 전체를 항의 수로 나누지 않고 그냥 곱해요. 먼저 (전항 + 후항)으로 나눠요.",
      "비의 전항과 후항에 서로 다른 수를 곱해요. 같은 수를 곱해야 비의 값이 그대로예요."
     ],
     "quiz": [
      {
       "type": "num",
       "q": "2 : 5 = □ : 15에서 □에 알맞은 수는?",
       "answer": "6",
       "accept": [
        "6"
       ],
       "calc": "2*15/5",
       "why": "외항의 곱 2 × 15 = 30 → 내항의 곱 5 × □ = 30 → □ = 6이에요."
      },
      {
       "type": "mc",
       "q": "비례식 4 : 9 = 8 : □에서 □에 알맞은 수는?",
       "options": [
        "18",
        "13",
        "16",
        "36"
       ],
       "answer": 0,
       "calc": "9*8/4",
       "why": "외항의 곱 4 × □ = 내항의 곱 9 × 8 = 72 → 72 ÷ 4 = 18이에요."
      },
      {
       "type": "num",
       "q": "48개를 3 : 5로 비례배분하면 큰 쪽은 몇 개일까요?",
       "answer": "30",
       "accept": [
        "30",
        "30개"
       ],
       "calc": "48/(3+5)*5",
       "why": "48 ÷ (3 + 5) = 6 → 큰 쪽은 6 × 5 = 30개예요."
      },
      {
       "type": "ox",
       "q": "비 2 : 3의 전항과 후항에 모두 4를 곱하면 8 : 12가 되어 비의 값이 같다.",
       "answer": true,
       "calc": "Fraction(2,3)==Fraction(8,12)",
       "why": "전항과 후항에 같은 수를 곱하면 비의 값은 그대로예요. 2 : 3과 8 : 12는 둘 다 비의 값이 2/3이에요."
      },
      {
       "type": "num",
       "q": "가로와 세로의 비가 5 : 3이고 둘레가 32cm인 직사각형의 가로는 몇 cm일까요?",
       "answer": "10",
       "accept": [
        "10",
        "10cm"
       ],
       "calc": "(32/2)/(5+3)*5",
       "why": "둘레의 절반인 16cm가 (가로 + 세로)의 합이에요. 16을 5 : 3으로 비례배분하면 16 ÷ 8 = 2, 가로는 2 × 5 = 10cm예요."
      }
     ],
     "videos": [
      {
       "id": "8TNc9L_Vrp8",
       "title": "6학년 수학 / 4. 비례식과 비례배분 / 2023. 11. 8.",
       "ch": "온학교",
       "ep": "2023.11.08 · EBS 온학교",
       "embed": true
      },
      {
       "id": "eqQ7sjFfmDg",
       "title": "[5분정리] 6학년 2학기 수학 4단원. 비례식과 비례배분 - [진격의홍쌤]",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 6-2 4단원 비례식과 비례배분",
       "embed": true
      },
      {
       "id": "1K2KD_yF8kg",
       "title": "초등수학 6학년 2학기 4단원_비례식과 비례배분_⑥ 비례배분을 해보기",
       "ch": "수학공장 Math Factory",
       "ep": "6-2 4단원 ⑥ 비례배분을 해보기",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u9",
     "no": 9,
     "area": "도형",
     "title": "원의 둘레와 넓이",
     "sub": "원주, 원주율 3.14, 원의 넓이 = 반지름 × 반지름 × 원주율",
     "goal": "원주율을 알고, 원의 둘레(원주)와 넓이를 구할 수 있어요.",
     "concept": {
      "points": [
       "원주는 원의 둘레, 즉 굽은 선의 길이예요. 원주 = 지름 × 원주율이에요.",
       "원주율은 (원의 둘레) ÷ (원의 지름)으로, 어떤 원이든 항상 같아요. 계산할 때는 보통 3.14를 사용해요.",
       "원의 넓이 = 반지름 × 반지름 × 원주율이에요. 원을 잘라 이어 붙이면 가로가 원주의 절반, 세로가 반지름인 직사각형이 돼요."
      ],
      "formula": {
       "title": "원의 둘레와 넓이",
       "lines": [
        "원주 = 지름 × 원주율 (지름 = 반지름 × 2)",
        "원의 넓이 = 반지름 × 반지름 × 원주율",
        "원주율 = 원주 ÷ 지름 (문제에서 주지 않으면 3.14)",
        "지름이 주어지면 반지름 = 지름 ÷ 2로 바꿔요"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='반지름 5cm 원'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><circle cx='110' cy='75' r='52' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='3'/><circle cx='110' cy='75' r='4' fill='#2F6BFF'/><line x1='110' y1='75' x2='162' y2='75' stroke='#E0662A' stroke-width='2.5'/><text x='136' y='68' font-size='12' font-weight='900' text-anchor='middle' fill='#C2410C'>반지름 5cm</text><line x1='58' y1='75' x2='162' y2='75' stroke='#16A36A' stroke-width='1.5' stroke-dasharray='4 3'/><text x='210' y='52' font-size='12.5' font-weight='900' fill='#141A38'>원주 = 지름 × 3.14</text><text x='210' y='76' font-size='12.5' font-weight='900' fill='#141A38'>= 10 × 3.14</text><text x='210' y='100' font-size='12.5' font-weight='900' fill='#2F6BFF'>= 31.4cm</text><text x='210' y='126' font-size='12.5' font-weight='900' fill='#7B3FD8'>넓이 = 5×5×3.14</text></svg>",
      "svgCap": "지름 = 5 × 2 = 10cm예요. 원주는 10 × 3.14 = 31.4cm, 넓이는 5 × 5 × 3.14 = 78.5㎠예요."
     },
     "examples": [
      {
       "q": "반지름이 5cm인 원의 원주를 구해 보세요. (원주율 3.14)",
       "steps": [
        "지름 = 반지름 × 2 = 5 × 2 = 10cm예요.",
        "원주 = 지름 × 원주율 = 10 × 3.14예요.",
        "10 × 3.14 = 31.4 → 31.4cm예요."
       ],
       "answer": "31.4cm"
      },
      {
       "q": "반지름이 4cm인 원의 넓이를 구해 보세요. (원주율 3.14)",
       "steps": [
        "원의 넓이 = 반지름 × 반지름 × 원주율이에요.",
        "4 × 4 = 16이에요.",
        "16 × 3.14 = 50.24 → 50.24㎠예요."
       ],
       "answer": "50.24㎠"
      }
     ],
     "mistakes": [
      "원의 넓이를 지름 × 원주율로 계산해요. 넓이는 반지름 × 반지름 × 원주율이에요.",
      "반지름과 지름을 바꿔 넣어요. 원주 = 지름 × 원주율, 지름 = 반지름 × 2예요.",
      "원주율 3.14를 쓰지 않고 3을 쓰거나 문제에서 준 수를 무시해요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "지름이 8cm인 원의 원주는 얼마일까요? (원주율 3.14)",
       "options": [
        "25.12cm",
        "12.56cm",
        "50.24cm",
        "24.8cm"
       ],
       "answer": 0,
       "calc": "8*3.14",
       "why": "원주 = 지름 × 원주율 = 8 × 3.14 = 25.12cm예요."
      },
      {
       "type": "num",
       "q": "반지름이 3cm인 원의 넓이는 몇 ㎠일까요? (원주율 3.14)",
       "answer": "28.26",
       "accept": [
        "28.26",
        "28.26㎠"
       ],
       "calc": "3*3*3.14",
       "why": "3 × 3 × 3.14 = 9 × 3.14 = 28.26㎠예요."
      },
      {
       "type": "mc",
       "q": "지름이 10cm인 원의 넓이는? (원주율 3.14)",
       "options": [
        "78.5㎠",
        "31.4㎠",
        "314㎠",
        "15.7㎠"
       ],
       "answer": 0,
       "calc": "(10/2)**2*3.14",
       "why": "반지름 = 10 ÷ 2 = 5cm → 5 × 5 × 3.14 = 78.5㎠예요."
      },
      {
       "type": "num",
       "q": "지름이 12cm인 원의 원주는 몇 cm일까요? (원주율 3.14)",
       "answer": "37.68",
       "accept": [
        "37.68",
        "37.68cm"
       ],
       "calc": "12*3.14",
       "why": "12 × 3.14 = 37.68cm예요."
      },
      {
       "type": "ox",
       "q": "원의 넓이는 반지름 × 원주율로 구한다.",
       "answer": false,
       "calc": "False",
       "why": "원의 넓이는 반지름 × 반지름 × 원주율이에요. 반지름 × 원주율은 넓이가 아니에요."
      }
     ],
     "videos": [
      {
       "id": "IaZaar3Fi2M",
       "title": "6학년 수학 / 5. 원의 둘레와 넓이 / 2023. 11. 29.",
       "ch": "온학교",
       "ep": "2023.11.29 · EBS 온학교",
       "embed": true
      },
      {
       "id": "LFuZDm5Kzo0",
       "title": "초등 수학 개념잡기 - 35강 원주율과 원의 넓이   _#001",
       "ch": "EBS Learning",
       "ep": "초등 수학 개념잡기 35강 ①",
       "embed": false
      },
      {
       "id": "U8J3zGuemqA",
       "title": "초등수학 6학년 2학기 5단원_원의 넓이_② 원주율을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "6-2 5단원 ② 원주율을 알아보기",
       "embed": true
      }
     ]
    },
    {
     "id": "g6u10",
     "no": 10,
     "area": "도형",
     "title": "원기둥 · 원뿔 · 구",
     "sub": "원기둥, 원뿔, 구의 구성 요소와 회전체",
     "goal": "원기둥·원뿔·구의 특징을 알고, 평면도형을 회전시켜 만든 입체도형을 알아볼 수 있어요.",
     "concept": {
      "points": [
       "원기둥은 서로 평행하고 합동인 원 모양의 밑면이 두 개이고, 옆면은 굽은 면이에요. 옆면을 펼치면 직사각형이 돼요.",
       "원뿔은 원 모양의 밑면이 한 개이고, 꼭짓점이 한 점에 모여요. 옆면은 굽은 면이고 펼치면 부채꼴이 돼요.",
       "구는 공 모양으로 어느 방향에서 보아도 원이고, 중심에서 표면까지의 거리가 항상 같아요."
      ],
      "formula": {
       "title": "입체도형과 회전체",
       "lines": [
        "원기둥 = 밑면(원) 2개 + 옆면(펼치면 직사각형)",
        "원뿔 = 밑면(원) 1개 + 옆면(펼치면 부채꼴)",
        "구 = 어디서 보아도 원",
        "회전체: 직사각형 → 원기둥, 직각삼각형 → 원뿔, 반원 → 구"
       ]
      },
      "svg": "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='원기둥 원뿔 구'><rect width='320' height='150' rx='14' fill='#F7F9FF'/><ellipse cx='62' cy='46' rx='32' ry='11' fill='#DDEEFF' stroke='#2F6BFF' stroke-width='2.5'/><path d='M30 46 L30 100 A32 11 0 0 0 94 100 L94 46' fill='#E9EFFF' stroke='#2F6BFF' stroke-width='2.5'/><ellipse cx='62' cy='100' rx='32' ry='11' fill='none' stroke='#2F6BFF' stroke-width='2.5' stroke-dasharray='4 3'/><text x='62' y='128' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>원기둥 (밑면 2개)</text><ellipse cx='160' cy='104' rx='32' ry='11' fill='#E4F8EE' stroke='#16A36A' stroke-width='2.5'/><path d='M128 104 L160 40 L192 104' fill='#F0FBF5' stroke='#16A36A' stroke-width='2.5'/><text x='160' y='128' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>원뿔 (밑면 1개)</text><circle cx='258' cy='74' r='36' fill='#F1E9FF' stroke='#7B3FD8' stroke-width='2.5'/><ellipse cx='258' cy='74' rx='36' ry='11' fill='none' stroke='#7B3FD8' stroke-width='1.5' stroke-dasharray='4 3'/><text x='258' y='128' font-size='11.5' font-weight='800' text-anchor='middle' fill='#5A6690'>구 (어디서 봐도 원)</text></svg>",
      "svgCap": "원기둥은 밑면이 위아래로 두 개, 원뿔은 밑면이 하나이고 꼭짓점이 한 점이에요. 구는 어느 방향에서 보아도 원이에요."
     },
     "examples": [
      {
       "q": "밑면의 반지름이 5cm인 원기둥이 있어요. 두 밑면의 넓이의 합은 몇 ㎠일까요? (원주율 3.14)",
       "steps": [
        "밑면 한 개의 넓이 = 5 × 5 × 3.14 = 78.5㎠예요.",
        "원기둥은 밑면이 두 개예요.",
        "78.5 × 2 = 157 → 157㎠예요."
       ],
       "answer": "157㎠"
      },
      {
       "q": "원기둥의 옆면을 펼쳤더니 직사각형이 되었고, 가로가 18.84cm였어요. 이 가로는 밑면의 원주와 같아요. 밑면의 지름은 몇 cm일까요? (원주율 3.14)",
       "steps": [
        "원주 = 지름 × 원주율이므로 지름 = 원주 ÷ 원주율이에요.",
        "18.84 ÷ 3.14 = 6이에요.",
        "그래서 밑면의 지름은 6cm예요."
       ],
       "answer": "6cm"
      }
     ],
     "mistakes": [
      "원기둥의 밑면이 하나라고 생각해요. 위아래 두 개의 합동인 원이 있어요.",
      "원뿔의 옆면을 펼치면 직사각형이라고 생각해요. 부채꼴이 돼요.",
      "회전체에서 직각삼각형을 돌리면 원기둥이라고 해요. 직각삼각형 → 원뿔, 직사각형 → 원기둥이에요."
     ],
     "quiz": [
      {
       "type": "mc",
       "q": "원기둥의 밑면은 어떤 모양일까요?",
       "options": [
        "원",
        "삼각형",
        "직사각형",
        "부채꼴"
       ],
       "answer": 0,
       "calc": "'원'",
       "why": "원기둥은 위아래 밑면이 모두 원 모양이에요."
      },
      {
       "type": "mc",
       "q": "직각삼각형을 한 직선을 축으로 하여 1회전시켜 만든 입체도형은?",
       "options": [
        "원뿔",
        "원기둥",
        "구",
        "각뿔"
       ],
       "answer": 0,
       "calc": "'원뿔'",
       "why": "직각삼각형을 한 변을 축으로 1회전시키면 원뿔이 돼요."
      },
      {
       "type": "num",
       "q": "원기둥의 밑면의 반지름이 4cm일 때, 밑면 한 개의 넓이는 몇 ㎠일까요? (원주율 3.14)",
       "answer": "50.24",
       "accept": [
        "50.24",
        "50.24㎠"
       ],
       "calc": "4*4*3.14",
       "why": "4 × 4 × 3.14 = 16 × 3.14 = 50.24㎠예요."
      },
      {
       "type": "ox",
       "q": "구는 어느 방향에서 보아도 원 모양이다.",
       "answer": true,
       "calc": "True",
       "why": "구는 공 모양이므로 어느 방향에서 보아도 원 모양이에요."
      },
      {
       "type": "ox",
       "q": "원뿔의 밑면은 두 개이다.",
       "answer": false,
       "calc": "1==2",
       "why": "원뿔의 밑면은 한 개예요. 밑면이 두 개인 것은 원기둥이에요."
      }
     ],
     "videos": [
      {
       "id": "SDsJpqQwlD0",
       "title": "6학년 수학 / 6. 원기둥, 원뿔, 구  / 2023. 12. 20.",
       "ch": "온학교",
       "ep": "2023.12.20 · EBS 온학교",
       "embed": true
      },
      {
       "id": "7nN6tFe4GtE",
       "title": "[5분정리] 6학년 2학기 수학 6단원. 원기둥, 원뿔, 구 - [진격의홍쌤]",
       "ch": "진격의홍쌤",
       "ep": "5분정리 · 6-2 6단원 원기둥, 원뿔, 구",
       "embed": true
      },
      {
       "id": "eNQ5ax04y_c",
       "title": "초등수학 6학년 2학기 6단원_원기둥, 원뿔, 구_① 원기둥을 알아보기",
       "ch": "수학공장 Math Factory",
       "ep": "6-2 6단원 ① 원기둥을 알아보기",
       "embed": true
      }
     ]
    }
   ]
  }
 ]
};
