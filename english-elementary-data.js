/* ============================================================
   초등 영어 (english-elementary-data.js)
   · 2022 개정 초등 영어 흐름 — 초3 6단원 · 초4 6단원 · 초5 10단원 · 초6 10단원 (총 32단원)
   · 모든 강의(videos)는 YouTube oEmbed HTTP 200 + 썸네일 HTTP 200 을 실제로 확인한 영상만 넣었어요.
   · 단어(words) · 핵심표현(expressions) · 문법(grammar) · 대화(dialog) · 퀴즈(quiz) 100% 직접 검수.
   · 저장 키: engElem.v1 (english-elementary.html 안의 STATE)
   ============================================================ */
window.ENG_ELEM = {
  "version": "2026-12-31",
  "grades": [
    {
      "id": "g3",
      "label": "초3",
      "full": "초등 3학년",
      "color": "#16A36A",
      "soft": "#E7F8EF",
      "tagline": "처음 배우는 영어 — 인사부터 can까지",
      "areas": [
        { "name": "인사·자기소개", "color": "#16A36A" },
        { "name": "숫자·감정", "color": "#E08A00" },
        { "name": "물건·학교", "color": "#2F6BFF" },
        { "name": "좋아하는 것", "color": "#D6457A" },
        { "name": "위치·집", "color": "#0F8F8F" },
        { "name": "일상·능력", "color": "#7B3FD8" }
      ],
      "units": [
        {
          "id": "g3u1", "no": 1, "area": "인사·자기소개",
          "title": "인사하고 내 이름 말하기",
          "sub": "Hello! I'm Mina. · What's your name?",
          "goal": "처음 만난 친구에게 반갑게 인사하고, 내 이름을 묻고 답할 수 있어요.",
          "expressions": [
            { "en": "Hello! I'm Mina.", "ko": "안녕! 나는 미나야.", "tip": "I'm = I am. I'm 뒤에 내 이름을 붙여요." },
            { "en": "What's your name?", "ko": "이름이 뭐야?", "tip": "What's = What is. 이름을 물을 때 쓰는 말이에요." },
            { "en": "Nice to meet you.", "ko": "만나서 반가워.", "tip": "처음 만난 친구에게 하는 인사말이에요." }
          ],
          "videos": [
            { "id": "hyd4yfmw0PE", "title": "3학년 영어 / 1. Hello, I'm Tibo", "ch": "온학교", "ep": "2023.04.14 · EBS 온학교", "embed": true },
            { "id": "Bg8FnNJnmcE", "title": "이름이 뭐야? 처음 만난 친구와 자기이름 소개하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 6", "embed": false },
            { "id": "uZ9n0cGAT2c", "title": "만나서 반가워! 처음 만난 사람과 다정하게 인사하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 8", "embed": false }
          ],
          "words": [
            { "en": "hello", "ko": "안녕(하세요)", "ex": "Hello, I'm Mina.", "exKo": "안녕, 나는 미나야." },
            { "en": "hi", "ko": "안녕 (편하게)", "ex": "Hi, I'm Jun.", "exKo": "안녕, 나는 준어야." },
            { "en": "name", "ko": "이름", "ex": "My name is Mina.", "exKo": "내 이름은 미나야." },
            { "en": "nice", "ko": "좋은, 반가운", "ex": "Nice to meet you.", "exKo": "만나서 반가워." },
            { "en": "meet", "ko": "만나다", "ex": "Nice to meet you.", "exKo": "만나서 반가워." },
            { "en": "friend", "ko": "친구", "ex": "This is my friend.", "exKo": "이쪽은 내 친구야." },
            { "en": "goodbye", "ko": "안녕 (헤어질 때)", "ex": "Goodbye, Mina!", "exKo": "안녕, 미나!" },
            { "en": "again", "ko": "다시, 또", "ex": "See you again!", "exKo": "또 만나!" }
          ],
          "grammar": {
            "title": "I'm ~ · What's your name?",
            "explain": [
              "내 이름을 말할 때는 I'm 다음에 이름을 붙여요. I'm = I am 이에요.",
              "친구 이름을 물을 때는 What's your name? 이라고 해요. What's = What is 예요.",
              "대답은 I'm Mina. 또는 My name is Mina. 둘 다 좋아요."
            ],
            "pattern": [
              { "en": "I'm Mina.", "ko": "나는 미나야." },
              { "en": "I'm Jun.", "ko": "나는 준어야." },
              { "en": "What's your name?", "ko": "이름이 뭐야?" },
              { "en": "My name is Mina.", "ko": "내 이름은 미나야." }
            ],
            "tips": [
              "이름은 첫 글자를 대문자로 써요. Mina, Jun",
              "I'm은 '아임', name은 '네임'처럼 소리 내어 읽어요."
            ],
            "mistakes": [
              "‘나는 미나야’는 I'm Mina. 예요. I'm 뒤에 name을 붙이면(I'm name...) 틀려요.",
              "이름을 물을 때는 What's your name? 이에요. your를 my로 바꾸면 ‘내 이름’을 묻는 이상한 말이 돼요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Hello! I'm Mina. What's your name?", "ko": "안녕! 나는 미나야. 이름이 뭐야?" },
            { "who": "B", "en": "Hi, Mina. I'm Jun.", "ko": "안녕, 미나. 나는 준어야." },
            { "who": "A", "en": "Nice to meet you, Jun.", "ko": "만나서 반가워, 준." },
            { "who": "B", "en": "Nice to meet you, too.", "ko": "나도 만나서 반가워." },
            { "who": "A", "en": "Goodbye, Jun! See you!", "ko": "안녕, 준! 또 만나!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "이름을 물었어요. 알맞은 대답을 골라요.", "q": "\"What's your name?\" — \"______\"", "options": ["I'm Mina.", "It's a pen.", "I'm nine.", "I'm happy."], "answer": 0, "why": "이름을 물었으니 ‘나는 미나야.’라고 I'm + 이름으로 답해요." },
            { "type": "resp", "prompt": "처음 만난 친구에게 알맞은 대답을 골라요.", "q": "A: Nice to meet you.  →  B: ______", "options": ["Nice to meet you, too.", "Goodbye.", "I'm nine.", "Yes, it is."], "answer": 0, "why": "Nice to meet you. 라고 하면 ‘나도 반가워’라는 뜻의 Nice to meet you, too. 로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 영어로 써요.", "q": "Hello! I ____ Mina.", "qKo": "안녕! 나는 미나야.", "hint": "I'…", "accept": ["i'm", "i am"], "answer": "I'm", "why": "I'm = I am. ‘나는 ~야’라고 이름을 말할 때 써요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "이름이 뭐야?", "words": ["What's", "your", "name?"], "answer": "What's your name?", "why": "What's + your name? 순서로 이름을 물어요." }
          ]
        },
        {
          "id": "g3u2", "no": 2, "area": "숫자·감정",
          "title": "나이 묻고 기분 말하기",
          "sub": "How old are you? · I'm nine. · How are you? · I'm happy.",
          "goal": "나이를 묻고 답하고, 오늘 기분이 어떤지 말할 수 있어요.",
          "expressions": [
            { "en": "How old are you?", "ko": "몇 살이야?", "tip": "나이를 물을 때 How old are you? 라고 해요." },
            { "en": "I'm nine.", "ko": "나는 아홉 살이야.", "tip": "길게 말할 때는 I'm nine years old. 라고 해요." },
            { "en": "How are you? — I'm happy.", "ko": "기분이 어때? — 기뻐.", "tip": "How are you? 는 ‘기분이 어때?’라는 뜻이에요." }
          ],
          "videos": [
            { "id": "hp0PfwqUl0k", "title": "3학년 영어 / 11. How old are you?", "ch": "온학교", "ep": "2023.11.10 · EBS 온학교", "embed": true },
            { "id": "3GDJ4_v7wcg", "title": "3학년 영어 / ★안부 표현 2탄 활용편 How are you?", "ch": "온학교", "ep": "2023.06.16 · EBS 온학교", "embed": true },
            { "id": "nIeCwAI7HMQ", "title": "몇 살인지 맞혀봐! 숫자로 나이 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 11", "embed": false },
            { "id": "IscYYxdX2VQ", "title": "오늘 기분 어때? 친구의 안부를 묻고 내 기분 표현하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 7", "embed": false }
          ],
          "words": [
            { "en": "one", "ko": "하나, 1", "ex": "I have one book.", "exKo": "나는 책을 한 권 가지고 있어." },
            { "en": "two", "ko": "둘, 2", "ex": "I have two pencils.", "exKo": "나는 연필 두 자루가 있어." },
            { "en": "three", "ko": "셋, 3", "ex": "I have three apples.", "exKo": "나는 사과 세 개가 있어." },
            { "en": "nine", "ko": "아홉, 9", "ex": "I'm nine years old.", "exKo": "나는 아홉 살이야." },
            { "en": "old", "ko": "나이든, ~살", "ex": "How old are you?", "exKo": "몇 살이야?" },
            { "en": "happy", "ko": "기쁜, 행복한", "ex": "I'm happy.", "exKo": "나는 기뻐." },
            { "en": "sad", "ko": "슬픈", "ex": "I'm sad.", "exKo": "나는 슬퍼." },
            { "en": "tired", "ko": "지친, 피곤한", "ex": "I'm tired.", "exKo": "나는 피곤해." },
            { "en": "angry", "ko": "화난", "ex": "I'm angry.", "exKo": "나는 화났어." },
            { "en": "hungry", "ko": "배고픈", "ex": "I'm hungry.", "exKo": "나는 배고파." }
          ],
          "grammar": {
            "title": "How old are you? · I'm + 숫자",
            "explain": [
              "나이를 물을 때는 How old are you? 라고 해요.",
              "대답은 I'm nine. 또는 I'm nine years old. 예요.",
              "기분은 I'm happy / sad / tired / hungry 처럼 I'm 다음에 기분 낱말을 붙여요."
            ],
            "pattern": [
              { "en": "How old are you?", "ko": "몇 살이야?" },
              { "en": "I'm nine.", "ko": "나는 아홉 살이야." },
              { "en": "I'm nine years old.", "ko": "나는 아홉 살이야." },
              { "en": "How are you?", "ko": "기분이 어때?" },
              { "en": "I'm happy.", "ko": "나는 기뻐." }
            ],
            "tips": [
              "How old are you? 는 통째로 외워요. ‘몇 살이니?’라는 약속된 표현이에요.",
              "기분을 말할 때는 I'm을 쓰면 돼요. I'm happy! I'm hungry!"
            ],
            "mistakes": [
              "I'm nine old. 라고 하면 years가 빠졌어요. I'm nine. 또는 I'm nine years old. 로 말해요.",
              "‘나는 기뻐’를 I happy. 라고 하면 I'm이 빠져요. I'm happy."
            ]
          },
          "dialog": [
            { "who": "A", "en": "How old are you, Mina?", "ko": "미나야, 너 몇 살이니?" },
            { "who": "B", "en": "I'm nine. How about you?", "ko": "나는 아홉 살이야. 너는?" },
            { "who": "A", "en": "I'm ten. How are you today?", "ko": "나는 열 살이야. 오늘 기분이 어때?" },
            { "who": "B", "en": "I'm happy!", "ko": "나는 기뻐!" },
            { "who": "A", "en": "Me too.", "ko": "나도 그래." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"How old are you?\"", "options": ["I'm nine.", "I'm happy.", "It's a cat.", "I'm Mina."], "answer": 0, "why": "How old are you? 는 나이를 묻는 말이에요. I'm + 숫자로 답해요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: How are you?  →  B: ______", "options": ["I'm hungry.", "I'm ten years old.", "Nice to meet you.", "Goodbye."], "answer": 0, "why": "How are you? 는 기분을 묻는 말이에요. I'm + 기분 낱말로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 수를 영어로 써요.", "q": "I'm ____ years old.", "qKo": "나는 아홉 살이야.", "hint": "n…", "accept": ["nine", "9"], "answer": "nine", "why": "숫자 9는 영어로 nine 이에요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "몇 살이야?", "words": ["How", "old", "are", "you?"], "answer": "How old are you?", "why": "How old + are you? 순서로 나이를 물어요." }
          ]
        },
        {
          "id": "g3u3", "no": 3, "area": "물건·학교",
          "title": "이게 뭐야? 물건 이름 묻기",
          "sub": "What's this? · It's a pencil. · Is this your book?",
          "goal": "가까이 있는 물건이 무엇인지 묻고, 내 물건인지 확인할 수 있어요.",
          "expressions": [
            { "en": "What's this?", "ko": "이게 뭐야?", "tip": "가까이 있는 물건을 가리키며 물어요." },
            { "en": "It's a pencil.", "ko": "연필이야.", "tip": "대답은 It's + a(또는 an) + 물건 이름." },
            { "en": "Is this your book?", "ko": "이거 네 책이야?", "tip": "대답은 Yes, it is. / No, it isn't." }
          ],
          "videos": [
            { "id": "0lnL-v88RBs", "title": "3학년 영어 / 2. What's This?", "ch": "온학교", "ep": "2023.04.21 · EBS 온학교", "embed": true },
            { "id": "C59Jm30BvHM", "title": "이게 뭐야? 교실 물건 이름 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 16", "embed": false }
          ],
          "words": [
            { "en": "pencil", "ko": "연필", "ex": "What's this? It's a pencil.", "exKo": "이게 뭐야? 연필이야." },
            { "en": "pen", "ko": "펜", "ex": "It's a red pen.", "exKo": "빨간 펜이야." },
            { "en": "book", "ko": "책", "ex": "Is this your book?", "exKo": "이거 네 책이야?" },
            { "en": "bag", "ko": "가방", "ex": "It's my bag.", "exKo": "내 가방이야." },
            { "en": "ruler", "ko": "자", "ex": "It's a ruler.", "exKo": "자야." },
            { "en": "eraser", "ko": "지우개", "ex": "It's an eraser.", "exKo": "지우개야." },
            { "en": "desk", "ko": "책상", "ex": "This is my desk.", "exKo": "이것은 내 책상이야." },
            { "en": "chair", "ko": "의자", "ex": "It's a blue chair.", "exKo": "파란 의자야." },
            { "en": "crayon", "ko": "크레용", "ex": "I have a crayon.", "exKo": "나는 크레용이 있어." }
          ],
          "grammar": {
            "title": "What's this? · It's a ~ · Is this your ~?",
            "explain": [
              "가까이 있는 물건을 물을 때 What's this? 라고 해요.",
              "대답은 It's a pencil. 처럼 It's + a/an + 물건 이름이에요.",
              "모음(a, e, i, o, u) 소리로 시작하는 물건 앞에는 a 대신 an을 써요. an eraser, an apple."
            ],
            "pattern": [
              { "en": "What's this?", "ko": "이게 뭐야?" },
              { "en": "It's a pencil.", "ko": "연필이야." },
              { "en": "It's an eraser.", "ko": "지우개야." },
              { "en": "Is this your book?", "ko": "이거 네 책이야?" },
              { "en": "Yes, it is. / No, it isn't.", "ko": "응, 맞아. / 아니야." }
            ],
            "tips": [
              "an은 ‘어, 에, 이, 오, 우’ 소리로 시작하는 낱말 앞에 써요. an eraser, an apple, an orange",
              "It's = It is 예요."
            ],
            "mistakes": [
              "It's a eraser. 라고 쓰면 소리가 어색해요. a 대신 an을 써서 It's an eraser.",
              "대답할 때 It's is a pencil. 처럼 is를 두 번 쓰지 않아요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What's this?", "ko": "이게 뭐야?" },
            { "who": "B", "en": "It's a pencil.", "ko": "연필이야." },
            { "who": "A", "en": "Is this your pencil?", "ko": "이거 네 연필이야?" },
            { "who": "B", "en": "Yes, it is.", "ko": "응, 맞아." },
            { "who": "A", "en": "What's this?", "ko": "이건 뭐야?" },
            { "who": "B", "en": "It's an eraser.", "ko": "지우개야." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What's this?\"", "options": ["It's a book.", "Yes, it is.", "I'm nine.", "Nice to meet you."], "answer": 0, "why": "‘이게 뭐야?’라고 물었으니 It's + 물건으로 답해요." },
            { "type": "fill", "prompt": "빈칸에 a 또는 an을 써요.", "q": "It's ____ eraser.", "qKo": "지우개야.", "hint": "a…", "accept": ["an"], "answer": "an", "why": "eraser는 ‘에’ 소리로 시작하니까 an을 써요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Is this your bag? (내 가방이 맞아요)  →  B: ______", "options": ["Yes, it is.", "No, it isn't.", "It's a pen.", "I'm happy."], "answer": 0, "why": "내 가방이 맞으면 Yes, it is. 라고 답해요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "이거 네 책이야?", "words": ["Is", "this", "your", "book?"], "answer": "Is this your book?", "why": "Is + this + your + book? 순서로 물어요." }
          ]
        },
        {
          "id": "g3u4", "no": 4, "area": "좋아하는 것",
          "title": "좋아하는 것 말하기",
          "sub": "I like apples. · I don't like milk. · Do you like tigers?",
          "goal": "좋아하는 것과 싫어하는 것을 말하고, 친구가 좋아하는지 물을 수 있어요.",
          "expressions": [
            { "en": "I like apples.", "ko": "나는 사과를 좋아해.", "tip": "I like + 좋아하는 것. 여러 개면 -s를 붙여요." },
            { "en": "I don't like milk.", "ko": "나는 우유를 안 좋아해.", "tip": "싫어할 때는 I don't like ~. (don't = do not)" },
            { "en": "Do you like tigers?", "ko": "호랑이 좋아해?", "tip": "대답은 Yes, I do. / No, I don't." }
          ],
          "videos": [
            { "id": "S4LintNn5So", "title": "초3 영어수업 EP2 | I Like Apples! 좋아하는 것과 싫어하는 것 말하기", "ch": "영어수다", "ep": "초3 영어수업", "embed": true },
            { "id": "04Hhgdf6pX4", "title": "3학년 영어(5월 27일) — 4. Do You Like Pizza?", "ch": "온학교", "ep": "EBS 온학교", "embed": true },
            { "id": "qSStAjqOjZ8", "title": "무엇을 좋아하니? 내가 좋아하는 과일과 음식 표현하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 38", "embed": false },
            { "id": "XoTL2mCDRCE", "title": "난 수영을 좋아해 — 내가 좋아하는 운동 소개하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 39", "embed": false }
          ],
          "words": [
            { "en": "like", "ko": "좋아하다", "ex": "I like apples.", "exKo": "나는 사과를 좋아해." },
            { "en": "apple", "ko": "사과", "ex": "I like apples.", "exKo": "나는 사과를 좋아해." },
            { "en": "banana", "ko": "바나나", "ex": "Do you like bananas?", "exKo": "바나나 좋아하니?" },
            { "en": "milk", "ko": "우유", "ex": "I don't like milk.", "exKo": "나는 우유를 안 좋아해." },
            { "en": "bread", "ko": "빵", "ex": "I like bread.", "exKo": "나는 빵을 좋아해." },
            { "en": "cat", "ko": "고양이", "ex": "I like cats.", "exKo": "나는 고양이를 좋아해." },
            { "en": "dog", "ko": "개, 강아지", "ex": "Do you like dogs?", "exKo": "개 좋아하니?" },
            { "en": "tiger", "ko": "호랑이", "ex": "I like tigers.", "exKo": "나는 호랑이를 좋아해." },
            { "en": "color", "ko": "색깔", "ex": "I like this color.", "exKo": "나는 이 색깔이 좋아." },
            { "en": "soccer", "ko": "축구", "ex": "I like soccer.", "exKo": "나는 축구를 좋아해." }
          ],
          "grammar": {
            "title": "I like ~ · I don't like ~ · Do you like ~?",
            "explain": [
              "좋아하는 것은 I like 다음에 바로 붙여요. I like apples.",
              "‘~을 안 좋아해’는 I don't like 다음에 붙여요. I don't like milk.",
              "상대가 좋아하는지 물을 때는 Do you like ~? 예요. 대답은 Yes, I do. / No, I don't."
            ],
            "pattern": [
              { "en": "I like apples.", "ko": "나는 사과를 좋아해." },
              { "en": "I don't like milk.", "ko": "나는 우유를 안 좋아해." },
              { "en": "Do you like dogs?", "ko": "개 좋아하니?" },
              { "en": "Yes, I do. / No, I don't.", "ko": "응, 좋아해. / 아니, 안 좋아해." }
            ],
            "tips": [
              "셀 수 있는 물건은 여러 개를 말할 때 뒤에 -s를 붙여요. apple → apples, cat → cats",
              "don't 는 do not 을 줄인 말이에요."
            ],
            "mistakes": [
              "‘안 좋아해’는 I don't like milk. 예요. don't를 빼면 I not like milk. 처럼 틀려요.",
              "Do you like ~? 에는 Yes, I do. / No, I don't. 로 답해요. Yes, I like. 는 어색해요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Do you like apples?", "ko": "사과 좋아해?" },
            { "who": "B", "en": "Yes, I do. I like apples.", "ko": "응, 좋아해. 나는 사과를 좋아해." },
            { "who": "A", "en": "Do you like milk?", "ko": "우유는 좋아하니?" },
            { "who": "B", "en": "No, I don't. I don't like milk.", "ko": "아니, 안 좋아해. 나는 우유를 안 좋아해." },
            { "who": "A", "en": "I like milk!", "ko": "나는 우유를 좋아해!" },
            { "who": "B", "en": "Haha, we are different!", "ko": "하하, 우리는 다르네!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘나는 사과를 좋아해.’를 영어로", "options": ["I like apples.", "I don't like apples.", "Do you like apples?", "I like apple is."], "answer": 0, "why": "I + like + 좋아하는 것. 사과 여러 개는 apples 로 -s를 붙여요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "I ____ like milk.", "qKo": "나는 우유를 안 좋아해.", "hint": "d…", "accept": ["don't", "do not"], "answer": "don't", "why": "‘안 ~해’는 don't(do not)를 like 앞에 넣어요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Do you like tigers? (아니, 안 좋아해)  →  B: ______", "options": ["No, I don't.", "Yes, I do.", "I'm nine.", "It's a tiger."], "answer": 0, "why": "아니라고 답할 때는 No, I don't. 라고 해요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "나는 고양이를 좋아해.", "words": ["I", "like", "cats."], "answer": "I like cats.", "why": "I + like + 좋아하는 것 순서예요." }
          ]
        },
        {
          "id": "g3u5", "no": 5, "area": "위치·집",
          "title": "어디에 있어? 위치 말하기",
          "sub": "Where is the cat? · It's on the desk. · in / on / under",
          "goal": "물건이나 동물이 어디에 있는지 묻고, in / on / under로 위치를 말할 수 있어요.",
          "expressions": [
            { "en": "Where is the cat?", "ko": "고양이가 어디 있니?", "tip": "Where is ~? 는 ‘~가 어디 있어?’라는 뜻이에요." },
            { "en": "It's on the desk.", "ko": "책상 위에 있어.", "tip": "위는 on, 안은 in, 아래는 under예요." },
            { "en": "It's under the bed.", "ko": "침대 밑에 있어.", "tip": "under는 ‘~ 아래’예요." }
          ],
          "videos": [
            { "id": "gYE21appCmw", "title": "4학년 영어 / It's Under the Table — 위치 표현 in · on · under", "ch": "온학교", "ep": "2023.07.14 · EBS 온학교", "embed": true },
            { "id": "IAN4mPXL9iY", "title": "우리 집 거실에는 무엇이 있을까? 거실 물건 이름 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 17", "embed": false },
            { "id": "rRZj3VdLgus", "title": "너 어디 사니? 친구와 사는 곳 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 3학년 영어 Day 12", "embed": false }
          ],
          "words": [
            { "en": "where", "ko": "어디에", "ex": "Where is my bag?", "exKo": "내 가방 어디 있어?" },
            { "en": "in", "ko": "~ 안에", "ex": "It's in the box.", "exKo": "상자 안에 있어." },
            { "en": "on", "ko": "~ 위에", "ex": "It's on the desk.", "exKo": "책상 위에 있어." },
            { "en": "under", "ko": "~ 아래에", "ex": "It's under the chair.", "exKo": "의자 아래에 있어." },
            { "en": "box", "ko": "상자", "ex": "It's in the box.", "exKo": "상자 안에 있어." },
            { "en": "bed", "ko": "침대", "ex": "The cat is under the bed.", "exKo": "고양이는 침대 밑에 있어." },
            { "en": "room", "ko": "방", "ex": "This is my room.", "exKo": "이건 내 방이야." },
            { "en": "kitchen", "ko": "부엌", "ex": "She is in the kitchen.", "exKo": "그녀는 부엌에 있어." },
            { "en": "living room", "ko": "거실", "ex": "We are in the living room.", "exKo": "우리는 거실에 있어." },
            { "en": "table", "ko": "탁자", "ex": "It's on the table.", "exKo": "탁자 위에 있어." }
          ],
          "grammar": {
            "title": "Where is ~? · in / on / under",
            "explain": [
              "어디에 있는지 물을 때는 Where is + 물건? 이라고 해요.",
              "대답은 It's in the box.(상자 안) / It's on the desk.(책상 위) / It's under the bed.(침대 밑) 처럼 말해요.",
              "Where is 는 줄여서 Where's 라고도 해요. Where's my cat?"
            ],
            "pattern": [
              { "en": "Where is the cat?", "ko": "고양이가 어디 있니?" },
              { "en": "It's in the box.", "ko": "상자 안에 있어." },
              { "en": "It's on the desk.", "ko": "책상 위에 있어." },
              { "en": "It's under the bed.", "ko": "침대 밑에 있어." }
            ],
            "tips": [
              "‘위’는 on, ‘안’은 in, ‘아래·밑’은 under. 손으로 직접 가리키며 말해 보세요.",
              "It's = It is. ‘그것은 ~에 있어’라고 대답해요."
            ],
            "mistakes": [
              "‘책상 위’를 in the desk 라고 하면 ‘책상 안’이 돼요. 위는 꼭 on!",
              "Where is 다음에는 ‘the cat’ 처럼 말하고, 대답은 It's 로 시작해요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Where is my bag?", "ko": "내 가방 어디 있어?" },
            { "who": "B", "en": "It's on the chair.", "ko": "의자 위에 있어." },
            { "who": "A", "en": "Where is the cat?", "ko": "고양이는 어디 있니?" },
            { "who": "B", "en": "It's under the bed.", "ko": "침대 밑에 있어." },
            { "who": "A", "en": "Oh! I see it. Thank you!", "ko": "아! 봤다. 고마워!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘고양이는 침대 밑에 있어.’를 영어로", "options": ["It's under the bed.", "It's on the bed.", "It's in the bed.", "It's the bed."], "answer": 0, "why": "‘~ 밑에’는 under 예요. It's under the bed." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "It's ____ the box.", "qKo": "상자 안에 있어.", "hint": "i…", "accept": ["in"], "answer": "in", "why": "‘~ 안에’는 in 이에요." },
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"Where is the cat?\"", "options": ["It's on the desk.", "Yes, it is.", "I'm nine.", "It's a cat."], "answer": 0, "why": "어디 있는지 물었으니 ‘~에 있어’라고 위치로 답해요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "내 가방 어디 있어?", "words": ["Where", "is", "my", "bag?"], "answer": "Where is my bag?", "why": "Where + is + my bag? 순서로 물어요." }
          ]
        },
        {
          "id": "g3u6", "no": 6, "area": "일상·능력",
          "title": "할 수 있는 것 말하기 (can)",
          "sub": "I can swim. · Can you swim? · Yes, I can.",
          "goal": "내가 할 수 있는 일을 can으로 말하고, 친구에게 할 수 있는지 물을 수 있어요.",
          "expressions": [
            { "en": "I can swim.", "ko": "나는 수영할 수 있어.", "tip": "can은 ‘~할 수 있다’. can 뒤에는 동사 원형을 써요." },
            { "en": "Can you swim?", "ko": "수영할 수 있어?", "tip": "대답은 Yes, I can. / No, I can't." },
            { "en": "I can't dance.", "ko": "나는 춤출 수 없어.", "tip": "can't = can not, ‘~할 수 없어’예요." }
          ],
          "videos": [
            { "id": "IHAPFGJ0LYA", "title": "3학년 영어 / 6. Can you swim?", "ch": "온학교", "ep": "2023.07.14 · EBS 온학교", "embed": true },
            { "id": "pI1DxxTOz8U", "title": "초3 영어수업 EP3 | Can You Swim? can으로 할 수 있는 일 묻고 답하기", "ch": "영어수다", "ep": "초3 영어수업", "embed": true },
            { "id": "DT-dlpfL-k4", "title": "수영할 수 있니? 능력을 묻고 답하기", "ch": "EBS ENGLISH", "ep": "펭톡 Talk Talk AI Day 20", "embed": false }
          ],
          "words": [
            { "en": "can", "ko": "~할 수 있다", "ex": "I can swim.", "exKo": "나는 수영할 수 있어." },
            { "en": "swim", "ko": "수영하다", "ex": "Can you swim?", "exKo": "수영할 수 있어?" },
            { "en": "sing", "ko": "노래하다", "ex": "I can sing well.", "exKo": "나는 노래를 잘해." },
            { "en": "dance", "ko": "춤추다", "ex": "I can't dance.", "exKo": "나는 춤출 수 없어." },
            { "en": "jump", "ko": "뛰다, 점프하다", "ex": "I can jump high.", "exKo": "나는 높이 뛸 수 있어." },
            { "en": "run", "ko": "달리다", "ex": "I can run fast.", "exKo": "나는 빨리 달릴 수 있어." },
            { "en": "cook", "ko": "요리하다", "ex": "Mom can cook well.", "exKo": "엄마는 요리를 잘해." },
            { "en": "draw", "ko": "그리다", "ex": "I can draw a cat.", "exKo": "나는 고양이를 그릴 수 있어." },
            { "en": "ride", "ko": "타다", "ex": "I can ride a bike.", "exKo": "나는 자전거를 탈 수 있어." },
            { "en": "well", "ko": "잘", "ex": "I can sing well.", "exKo": "나는 노래를 잘해." }
          ],
          "grammar": {
            "title": "can / can't — ~할 수 있어, 없어",
            "explain": [
              "‘~할 수 있어’는 I can + 동사. 예: I can swim.",
              "‘~할 수 없어’는 I can't + 동사. can't = can not.",
              "물을 때는 Can you + 동사? 대답은 Yes, I can. / No, I can't."
            ],
            "pattern": [
              { "en": "I can swim.", "ko": "나는 수영할 수 있어." },
              { "en": "I can't dance.", "ko": "나는 춤출 수 없어." },
              { "en": "Can you sing?", "ko": "노래할 수 있어?" },
              { "en": "Yes, I can. / No, I can't.", "ko": "응, 할 수 있어. / 아니, 못 해." }
            ],
            "tips": [
              "can 뒤에는 항상 동사 그대로! can swims, can swimming 은 틀려요.",
              "잘하는지는 동사 뒤에 well을 붙여요. I can sing well."
            ],
            "mistakes": [
              "can 뒤에 -s나 -ing를 붙이면 안 돼요. I can swim(O) / I can swims(X)",
              "대답할 때 Yes, I can. 이지 Yes, I do. 가 아니에요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Can you swim?", "ko": "수영할 수 있어?" },
            { "who": "B", "en": "Yes, I can.", "ko": "응, 할 수 있어." },
            { "who": "A", "en": "Can you dance?", "ko": "춤출 수 있어?" },
            { "who": "B", "en": "No, I can't.", "ko": "아니, 못 해." },
            { "who": "A", "en": "I can dance! Look!", "ko": "나는 춤출 수 있어! 봐!" },
            { "who": "B", "en": "Wow! Great!", "ko": "와! 대단해!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘나는 노래할 수 있어.’를 영어로", "options": ["I can sing.", "I can singing.", "I can sings.", "Can I sing?"], "answer": 0, "why": "can 뒤에는 동사 원형 sing만 써요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 동사를 써요.", "q": "I can't ____.", "qKo": "나는 춤출 수 없어.", "hint": "d…", "accept": ["dance"], "answer": "dance", "why": "can't 뒤에는 동사 원형 dance를 써요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Can you swim? (응, 할 수 있어)  →  B: ______", "options": ["Yes, I can.", "No, I can't.", "Yes, I do.", "I'm nine."], "answer": 0, "why": "Can으로 물었으니 Yes, I can. / No, I can't. 로 답해요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "나는 자전거를 탈 수 있어.", "words": ["I", "can", "ride", "a", "bike."], "answer": "I can ride a bike.", "why": "I + can + 동사(ride) + a bike 순서예요." }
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
      "tagline": "날씨·시간·현재진행 — 생활 속 문장으로",
      "areas": [
        { "name": "안부·출신", "color": "#16A36A" },
        { "name": "날씨·옷차림", "color": "#0EA5C6" },
        { "name": "시각·일과", "color": "#E08A00" },
        { "name": "현재진행", "color": "#2F6BFF" },
        { "name": "가격·쇼핑", "color": "#D6457A" },
        { "name": "위치·길 찾기", "color": "#7B3FD8" }
      ],
      "units": [
        {
          "id": "g4u1", "no": 1, "area": "안부·출신",
          "title": "안부 묻고 어디서 왔는지 말하기",
          "sub": "How are you? · Where are you from? · I'm from Korea.",
          "goal": "친구의 안부를 묻고, 내가 어느 나라에서 왔는지 말할 수 있어요.",
          "expressions": [
            { "en": "How are you?", "ko": "잘 지내? / 기분이 어때?", "tip": "가볍게 안부를 물을 때 써요." },
            { "en": "Where are you from?", "ko": "어디에서 왔니?", "tip": "출신을 물을 때 쓰는 말이에요." },
            { "en": "I'm from Korea.", "ko": "나는 한국에서 왔어.", "tip": "대답은 I'm from + 나라 이름." }
          ],
          "videos": [
            { "id": "QSsdcy7QtJA", "title": "4학년 영어 / 감정이나 상태를 나타내는 표현", "ch": "온학교", "ep": "2023.04.21 · EBS 온학교", "embed": true },
            { "id": "1UZC1ezwKXU", "title": "초4 영어수업 EP5 | How Do You Feel? 기분과 감정 말하기", "ch": "영어수다", "ep": "초4 영어수업", "embed": true },
            { "id": "Ig0t2M-A67g", "title": "오늘 기분 어때? 서로의 안부 다정하게 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 4학년 영어 Day 6", "embed": false },
            { "id": "2YaFkogL9d0", "title": "어느 나라에서 왔니? 출신 국가 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 4학년 영어 Day 3", "embed": false }
          ],
          "words": [
            { "en": "from", "ko": "~에서 (출신)", "ex": "I'm from Korea.", "exKo": "나는 한국에서 왔어." },
            { "en": "Korea", "ko": "한국", "ex": "I'm from Korea.", "exKo": "나는 한국에서 왔어." },
            { "en": "Canada", "ko": "캐나다", "ex": "She is from Canada.", "exKo": "그녀는 캐나다에서 왔어." },
            { "en": "Australia", "ko": "오스트레일리아(호주)", "ex": "He is from Australia.", "exKo": "그는 호주에서 왔어." },
            { "en": "China", "ko": "중국", "ex": "I'm from China.", "exKo": "나는 중국에서 왔어." },
            { "en": "Japan", "ko": "일본", "ex": "Are you from Japan?", "exKo": "일본에서 왔니?" },
            { "en": "UK", "ko": "영국", "ex": "I'm from the UK.", "exKo": "나는 영국에서 왔어." },
            { "en": "country", "ko": "나라", "ex": "What country are you from?", "exKo": "어느 나라에서 왔니?" },
            { "en": "great", "ko": "아주 좋은, 멋진", "ex": "I'm great!", "exKo": "나는 아주 잘 지내!" },
            { "en": "fine", "ko": "괜찮은", "ex": "I'm fine, thank you.", "exKo": "나는 괜찮아, 고마워." }
          ],
          "grammar": {
            "title": "Where are you from? · I'm from ~",
            "explain": [
              "안부를 물을 때 How are you? 대답은 I'm fine. / I'm great. / I'm happy. 처럼 말해요.",
              "어디에서 왔는지 물을 때는 Where are you from? 이에요.",
              "대답은 I'm from + 나라 이름. 예: I'm from Korea."
            ],
            "pattern": [
              { "en": "How are you?", "ko": "잘 지내? / 기분이 어때?" },
              { "en": "I'm fine, thank you.", "ko": "나는 괜찮아, 고마워." },
              { "en": "Where are you from?", "ko": "어디에서 왔니?" },
              { "en": "I'm from Korea.", "ko": "나는 한국에서 왔어." }
            ],
            "tips": [
              "국가 이름은 첫 글자를 대문자로 써요. Korea, Canada, Japan",
              "the UK 처럼 the를 붙이는 나라도 있어요."
            ],
            "mistakes": [
              "I'm from Korea. 에서 from을 빼고 I'm Korea. 라고 하면 ‘나는 한국이야’가 돼요. from을 꼭 넣어요.",
              "Where are you from? 대신 Where you from? 은 are가 빠져 틀려요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Hi, I'm Mina. Nice to meet you.", "ko": "안녕, 나는 미나야. 만나서 반가워." },
            { "who": "B", "en": "Hi, Mina. I'm Jun. How are you?", "ko": "안녕, 미나. 나는 준어야. 잘 지내?" },
            { "who": "A", "en": "I'm great, thank you. Where are you from?", "ko": "나는 아주 잘 지내, 고마워. 어디에서 왔니?" },
            { "who": "B", "en": "I'm from Canada. How about you?", "ko": "나는 캐나다에서 왔어. 너는?" },
            { "who": "A", "en": "I'm from Korea.", "ko": "나는 한국에서 왔어." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"Where are you from?\"", "options": ["I'm from Korea.", "I'm nine.", "It's a pen.", "I'm fine."], "answer": 0, "why": "출신을 물었으니 I'm from + 나라로 답해요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: How are you? (아주 잘 지내!)  →  B: ______", "options": ["I'm great!", "I'm from Korea.", "Nice to meet you.", "It's a cat."], "answer": 0, "why": "안부를 물었으니 I'm great! 처럼 기분을 말해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "I'm ____ Canada.", "qKo": "나는 캐나다에서 왔어.", "hint": "f…", "accept": ["from"], "answer": "from", "why": "출신은 I'm from + 나라 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "어디에서 왔니?", "words": ["Where", "are", "you", "from?"], "answer": "Where are you from?", "why": "Where + are + you + from? 순서로 물어요." }
          ]
        },
        {
          "id": "g4u2", "no": 2, "area": "날씨·옷차림",
          "title": "날씨 묻고 어울리는 옷 말하기",
          "sub": "How's the weather? · It's sunny. · Put on your coat.",
          "goal": "오늘 날씨를 묻고 답하고, 날씨에 맞는 옷을 말할 수 있어요.",
          "expressions": [
            { "en": "How's the weather?", "ko": "날씨가 어때?", "tip": "How's = How is. 날씨를 물을 때 써요." },
            { "en": "It's sunny.", "ko": "화창해.", "tip": "날씨 대답은 It's + 날씨 낱말." },
            { "en": "Put on your coat.", "ko": "코트를 입어.", "tip": "입으라고 할 때 Put on ~ 이라고 해요." }
          ],
          "videos": [
            { "id": "M_BFgALi_ac", "title": "초4 영어수업 EP2 | What Day Is It Today? 요일과 날씨 말하기", "ch": "영어수다", "ep": "초4 영어수업", "embed": true },
            { "id": "PbkG0yYWVkw", "title": "초4 영어수업 EP8 | What Are You Wearing? 오늘 옷차림 묻고 답하기", "ch": "영어수다", "ep": "초4 영어수업", "embed": true },
            { "id": "VEsXULEi2hQ", "title": "오늘 날씨 어때? 날씨 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 4학년 영어 Day 31", "embed": false },
            { "id": "Zpf6dC4I97E", "title": "나 오늘 뭐 입을까? 날씨에 어울리는 옷차림 추천하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 4학년 영어 Day 37", "embed": false }
          ],
          "words": [
            { "en": "weather", "ko": "날씨", "ex": "How's the weather?", "exKo": "날씨가 어때?" },
            { "en": "sunny", "ko": "화창한, 맑은", "ex": "It's sunny.", "exKo": "화창해." },
            { "en": "rainy", "ko": "비 오는", "ex": "It's rainy.", "exKo": "비가 와." },
            { "en": "cloudy", "ko": "흐린", "ex": "It's cloudy.", "exKo": "흐려." },
            { "en": "windy", "ko": "바람 부는", "ex": "It's windy.", "exKo": "바람이 불어." },
            { "en": "snowy", "ko": "눈 오는", "ex": "It's snowy.", "exKo": "눈이 와." },
            { "en": "coat", "ko": "코트, 외투", "ex": "Put on your coat.", "exKo": "코트를 입어." },
            { "en": "hat", "ko": "모자", "ex": "Put on your hat.", "exKo": "모자를 써." },
            { "en": "shoes", "ko": "신발", "ex": "Put on your shoes.", "exKo": "신발을 신어." },
            { "en": "umbrella", "ko": "우산", "ex": "Take your umbrella.", "exKo": "우산을 챙겨." }
          ],
          "grammar": {
            "title": "How's the weather? · It's + 날씨 · Put on ~",
            "explain": [
              "날씨를 물을 때 How's the weather? 라고 해요. How's = How is.",
              "대답은 It's sunny. / It's rainy. / It's windy. 처럼 It's + 날씨 낱말이에요.",
              "‘~을 입어·신어·써’는 Put on + 물건. 예: Put on your coat. Put on your shoes."
            ],
            "pattern": [
              { "en": "How's the weather?", "ko": "날씨가 어때?" },
              { "en": "It's sunny.", "ko": "화창해." },
              { "en": "It's rainy.", "ko": "비가 와." },
              { "en": "Put on your coat.", "ko": "코트를 입어." }
            ],
            "tips": [
              "날씨 낱말 끝에는 대부분 -y가 붙어요. sun → sunny, rain → rainy, wind → windy",
              "It's 는 It is 를 줄인 말이에요."
            ],
            "mistakes": [
              "It's sunny. 를 Sunny is. 로 바꾸면 틀려요. 날씨는 It's 로 말해요.",
              "신발 두 짝도 your shoes 로 -s를 붙여요. your shoe (X)"
            ]
          },
          "dialog": [
            { "who": "A", "en": "How's the weather today?", "ko": "오늘 날씨가 어때?" },
            { "who": "B", "en": "It's rainy.", "ko": "비가 와." },
            { "who": "A", "en": "Oh, no. Put on your coat.", "ko": "이런. 코트를 입어." },
            { "who": "B", "en": "Yes. And take your umbrella.", "ko": "응. 그리고 우산도 챙겨." },
            { "who": "A", "en": "Good idea!", "ko": "좋은 생각이야!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘비가 와.’를 영어로", "options": ["It's rainy.", "It's sunny.", "It's windy.", "It's snowy."], "answer": 0, "why": "비 오는 날씨는 rainy 예요. rain → rainy" },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "How's the ____?", "qKo": "날씨가 어때?", "hint": "w…", "accept": ["weather"], "answer": "weather", "why": "‘날씨’는 weather 예요." },
            { "type": "mc", "prompt": "알맞은 말을 골라요.", "q": "날씨가 ‘바람이 불어’일 때", "options": ["It's windy.", "It's cloudy.", "It's snowy.", "It's sunny."], "answer": 0, "why": "바람 부는 날씨는 windy 예요. wind → windy" },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "코트를 입어.", "words": ["Put", "on", "your", "coat."], "answer": "Put on your coat.", "why": "Put on + your coat 순서로 ‘~을 입어’라고 말해요." }
          ]
        },
        {
          "id": "g4u3", "no": 3, "area": "시각·일과",
          "title": "몇 시야? 하루 일과 말하기",
          "sub": "What time is it? · It's seven thirty. · I go to school at eight.",
          "goal": "시각을 묻고 답하고, 몇 시에 무엇을 하는지 말할 수 있어요.",
          "expressions": [
            { "en": "What time is it?", "ko": "몇 시야?", "tip": "시각을 물을 때 What time is it? 이에요." },
            { "en": "It's seven thirty.", "ko": "7시 30분이야.", "tip": "It's + 시 + thirty(30분). 7:30 → seven thirty" },
            { "en": "I go to school at eight.", "ko": "나는 8시에 학교에 가.", "tip": "‘~시에’는 시간 앞에 at을 써요." }
          ],
          "videos": [
            { "id": "tl339oprMiU", "title": "4학년 영어 / 6. What time is it?", "ch": "온학교", "ep": "2023.06.23 · EBS 온학교", "embed": true },
            { "id": "8xcacp9Vgss", "title": "4학년 영어(5월 13일) — 3. What Time Is It?", "ch": "온학교", "ep": "EBS 온학교", "embed": true },
            { "id": "_triE0Z5HzE", "title": "학교는 몇 시에 시작하니? 하루 일과와 학교 시간표 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 4학년 영어 Day 13", "embed": false },
            { "id": "dwuJ2rNUVqk", "title": "What time is it? (#001)", "ch": "EBS ENGLISH", "ep": "Here we go 초등 4학년 영어", "embed": false }
          ],
          "words": [
            { "en": "time", "ko": "시간, 시각", "ex": "What time is it?", "exKo": "몇 시야?" },
            { "en": "o'clock", "ko": "정각", "ex": "It's seven o'clock.", "exKo": "7시 정각이야." },
            { "en": "seven", "ko": "일곱, 7", "ex": "It's seven thirty.", "exKo": "7시 30분이야." },
            { "en": "eight", "ko": "여덟, 8", "ex": "I go to school at eight.", "exKo": "나는 8시에 학교에 가." },
            { "en": "breakfast", "ko": "아침 식사", "ex": "I eat breakfast at seven.", "exKo": "나는 7시에 아침을 먹어." },
            { "en": "lunch", "ko": "점심 식사", "ex": "We have lunch at twelve.", "exKo": "우리는 12시에 점심을 먹어." },
            { "en": "dinner", "ko": "저녁 식사", "ex": "I have dinner at six.", "exKo": "나는 6시에 저녁을 먹어." },
            { "en": "get up", "ko": "일어나다", "ex": "I get up at seven.", "exKo": "나는 7시에 일어나." },
            { "en": "go to school", "ko": "학교에 가다", "ex": "I go to school at eight.", "exKo": "나는 8시에 학교에 가." },
            { "en": "sleep", "ko": "자다", "ex": "I sleep at nine.", "exKo": "나는 9시에 자." }
          ],
          "grammar": {
            "title": "What time is it? · It's ~ · at + 시각",
            "explain": [
              "시각을 물을 때 What time is it? 이라고 해요.",
              "대답은 It's seven.(7시) / It's seven o'clock.(7시 정각) / It's seven thirty.(7시 30분) 처럼 말해요.",
              "몇 시에 하는 일은 시간 앞에 at을 붙여요. I go to school at eight."
            ],
            "pattern": [
              { "en": "What time is it?", "ko": "몇 시야?" },
              { "en": "It's seven o'clock.", "ko": "7시야." },
              { "en": "It's seven thirty.", "ko": "7시 30분이야." },
              { "en": "I get up at seven.", "ko": "나는 7시에 일어나." }
            ],
            "tips": [
              "30분은 thirty, 15분은 fifteen 이에요. 7:15 → seven fifteen",
              "정각에는 o'clock을 붙이고, 분이 있으면 o'clock을 쓰지 않아요."
            ],
            "mistakes": [
              "‘7시에’를 in seven 이나 on seven 이라고 하면 틀려요. 시간 앞에는 꼭 at!",
              "It's seven o'clock thirty. 처럼 o'clock과 분을 같이 쓰지 않아요. It's seven thirty."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What time is it?", "ko": "몇 시야?" },
            { "who": "B", "en": "It's seven thirty.", "ko": "7시 30분이야." },
            { "who": "A", "en": "I get up at seven. What about you?", "ko": "나는 7시에 일어나. 너는?" },
            { "who": "B", "en": "I get up at six thirty.", "ko": "나는 6시 30분에 일어나." },
            { "who": "A", "en": "What time do you go to school?", "ko": "학교에는 몇 시에 가?" },
            { "who": "B", "en": "I go to school at eight.", "ko": "나는 8시에 학교에 가." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What time is it?\" (지금 몇 시냐고 물어요)", "options": ["It's seven thirty.", "I'm seven.", "It's sunny.", "At seven."], "answer": 0, "why": "What time is it? 은 ‘지금 몇 시야?’라는 뜻이라 It's + 시각으로 답해요. At seven. 은 ‘7시에’라는 뜻이에요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "I go to school ____ eight.", "qKo": "나는 8시에 학교에 가.", "hint": "a…", "accept": ["at"], "answer": "at", "why": "시각 앞에는 at을 써요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "7시 30분을 영어로", "options": ["It's seven thirty.", "It's thirty seven.", "It's seven o'clock thirty.", "It's seven thirteen."], "answer": 0, "why": "시를 먼저, 분을 나중에! 7시 30분은 seven thirty 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "몇 시야?", "words": ["What", "time", "is", "it?"], "answer": "What time is it?", "why": "What time + is it? 순서로 물어요." }
          ]
        },
        {
          "id": "g4u4", "no": 4, "area": "현재진행",
          "title": "지금 뭐 하고 있어? (현재진행)",
          "sub": "What are you doing? · I'm reading a book.",
          "goal": "지금 하고 있는 일을 묻고 -ing를 붙여 대답할 수 있어요.",
          "expressions": [
            { "en": "What are you doing?", "ko": "지금 뭐 하고 있어?", "tip": "지금 하고 있는 일을 물을 때 써요." },
            { "en": "I'm reading a book.", "ko": "나는 책을 읽고 있어.", "tip": "I'm + 동사-ing: 지금 하고 있는 중이에요." },
            { "en": "She is running.", "ko": "그녀는 달리고 있어.", "tip": "He/She는 is + 동사-ing 를 써요." }
          ],
          "videos": [
            { "id": "AW5B_hbEAzo", "title": "4학년 영어 / 지금 하고 있는 일 묻고 답하기", "ch": "온학교", "ep": "2023.10.20 · EBS 온학교", "embed": true },
            { "id": "YxQjjvzslJY", "title": "4학년 영어(12월 9일) — 11. What are you doing?", "ch": "온학교", "ep": "EBS 온학교", "embed": true },
            { "id": "tT3kU5DzOsE", "title": "지금 뭐 하고 있니? 현재 하고 있는 행동 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 4학년 영어 Day 22", "embed": false }
          ],
          "words": [
            { "en": "read", "ko": "읽다", "ex": "I'm reading a book.", "exKo": "나는 책을 읽고 있어." },
            { "en": "write", "ko": "쓰다", "ex": "She is writing a letter.", "exKo": "그녀는 편지를 쓰고 있어." },
            { "en": "draw", "ko": "그리다", "ex": "He is drawing a picture.", "exKo": "그는 그림을 그리고 있어." },
            { "en": "run", "ko": "달리다", "ex": "She is running.", "exKo": "그녀는 달리고 있어." },
            { "en": "eat", "ko": "먹다", "ex": "I'm eating an apple.", "exKo": "나는 사과를 먹고 있어." },
            { "en": "play", "ko": "놀다, 하다", "ex": "We are playing soccer.", "exKo": "우리는 축구를 하고 있어." },
            { "en": "sleep", "ko": "자다", "ex": "The cat is sleeping.", "exKo": "고양이가 자고 있어." },
            { "en": "watch", "ko": "보다", "ex": "I'm watching TV.", "exKo": "나는 TV를 보고 있어." },
            { "en": "cook", "ko": "요리하다", "ex": "Mom is cooking.", "exKo": "엄마는 요리하고 있어." },
            { "en": "now", "ko": "지금", "ex": "What are you doing now?", "exKo": "지금 뭐 하고 있어?" }
          ],
          "grammar": {
            "title": "I'm + 동사-ing — 지금 하고 있어",
            "explain": [
              "‘지금 ~하고 있어’는 I'm + 동사-ing 로 말해요. I'm reading a book.",
              "‘너 지금 뭐 해?’는 What are you doing? 이에요. are you 로 물어요.",
              "그/그녀는 He/She is + 동사-ing. 예: She is running."
            ],
            "pattern": [
              { "en": "What are you doing?", "ko": "지금 뭐 하고 있어?" },
              { "en": "I'm reading a book.", "ko": "나는 책을 읽고 있어." },
              { "en": "She is running.", "ko": "그녀는 달리고 있어." },
              { "en": "They are playing soccer.", "ko": "그들은 축구를 하고 있어." }
            ],
            "tips": [
              "-ing 붙이기: read → reading (그냥 -ing), write → writing (e를 빼고 -ing), run → running (자음을 한 번 더)"
            ],
            "mistakes": [
              "What are you doing? 에서 are를 빼고 What you doing? 이라고 하면 틀려요.",
              "I'm read a book. 처럼 -ing를 빼면 ‘지금 하고 있어’라는 느낌이 사라져요. I'm reading a book."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What are you doing?", "ko": "지금 뭐 하고 있어?" },
            { "who": "B", "en": "I'm reading a book.", "ko": "나는 책을 읽고 있어." },
            { "who": "A", "en": "What is Mom doing?", "ko": "엄마는 뭐 하고 계셔?" },
            { "who": "B", "en": "She is cooking in the kitchen.", "ko": "엄마는 부엌에서 요리하고 계셔." },
            { "who": "A", "en": "What about Dad?", "ko": "아빠는?" },
            { "who": "B", "en": "He is watching TV.", "ko": "아빠는 TV를 보고 계셔." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What are you doing?\"", "options": ["I'm reading a book.", "I read a book every day.", "It's a book.", "Yes, I am."], "answer": 0, "why": "지금 하고 있는 일은 I'm + 동사-ing 로 답해요." },
            { "type": "fill", "prompt": "빈칸에 run의 -ing 모양을 써요.", "q": "She is ____.", "qKo": "그녀는 달리고 있어.", "hint": "r…", "accept": ["running"], "answer": "running", "why": "run은 마지막 자음 n을 한 번 더 쓰고 -ing → running" },
            { "type": "mc", "prompt": "write의 -ing 모양을 골라요.", "q": "write + ing = ?", "options": ["writing", "writeing", "writting", "writes"], "answer": 0, "why": "e로 끝나면 e를 빼고 -ing를 붙여요. write → writing" },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "나는 사과를 먹고 있어.", "words": ["I'm", "eating", "an", "apple."], "answer": "I'm eating an apple.", "why": "I'm + 동사-ing + an apple 순서예요." }
          ]
        },
        {
          "id": "g4u5", "no": 5, "area": "가격·쇼핑",
          "title": "얼마야? 물건 사기",
          "sub": "How much is it? · It's 3,000 won. · I want this one.",
          "goal": "물건 가격을 묻고 답하고, 사고 싶은 물건을 말할 수 있어요.",
          "expressions": [
            { "en": "How much is it?", "ko": "얼마야?", "tip": "값을 물을 때 How much is it? 이에요." },
            { "en": "It's 3,000 won.", "ko": "3,000원이야.", "tip": "가격은 It's + 숫자 + won." },
            { "en": "I want this one.", "ko": "이게 갖고 싶어(이걸 살래).", "tip": "여러 개 중 하나를 고를 때 this one 이라고 해요." }
          ],
          "videos": [
            { "id": "fDv0n6kPj9o", "title": "4학년 영어 / 12. How Much Is It?", "ch": "온학교", "ep": "2023.11.24 · EBS 온학교", "embed": true },
            { "id": "WxAe_YxqEqM", "title": "4학년 영어(11월 18일) — 10. How much is it? 물건의 가격 묻고 답하는 말하기", "ch": "온학교", "ep": "EBS 온학교", "embed": true },
            { "id": "0RijC1uEQ1w", "title": "How much is it? (#001)", "ch": "EBS ENGLISH", "ep": "Here we go 초등 4학년 영어", "embed": false },
            { "id": "OviJ8AiC1n4", "title": "Let's go shopping. (#001)", "ch": "EBS ENGLISH", "ep": "Here we go 초등 4학년 영어", "embed": false }
          ],
          "words": [
            { "en": "much", "ko": "(얼마나) 많이", "ex": "How much is it?", "exKo": "얼마야?" },
            { "en": "How much", "ko": "얼마", "ex": "How much is this?", "exKo": "이거 얼마야?" },
            { "en": "won", "ko": "원", "ex": "It's 3,000 won.", "exKo": "3,000원이야." },
            { "en": "buy", "ko": "사다", "ex": "Let's buy this.", "exKo": "이걸 사자." },
            { "en": "money", "ko": "돈", "ex": "I have money.", "exKo": "나는 돈이 있어." },
            { "en": "cheap", "ko": "값싼", "ex": "It's very cheap.", "exKo": "그것은 아주 싸." },
            { "en": "expensive", "ko": "비싼", "ex": "It's too expensive.", "exKo": "그것은 너무 비싸." },
            { "en": "this", "ko": "이 (가까운)", "ex": "How much is this?", "exKo": "이거 얼마야?" },
            { "en": "that", "ko": "저 (먼)", "ex": "How much is that?", "exKo": "저거 얼마야?" },
            { "en": "please", "ko": "부디, 제발 (정중하게)", "ex": "This one, please.", "exKo": "이걸로 주세요." }
          ],
          "grammar": {
            "title": "How much is it? · It's ~ won · I want ~",
            "explain": [
              "값을 물을 때는 How much is it? 이라고 해요. 가까운 물건은 How much is this? 라고도 해요.",
              "대답은 It's 3,000 won. 처럼 It's + 숫자 + won. 3,000은 three thousand 라고 읽어요.",
              "사고 싶은 것은 I want this one. 또는 I want that one. 이라고 해요."
            ],
            "pattern": [
              { "en": "How much is it?", "ko": "얼마야?" },
              { "en": "It's 3,000 won.", "ko": "3,000원이야." },
              { "en": "It's too expensive.", "ko": "너무 비싸." },
              { "en": "I want this one.", "ko": "이걸 살래." }
            ],
            "tips": [
              "1,000 = one thousand, 100 = one hundred, 10 = ten",
              "물건이 하나면 this one, 여러 개면 these ones 라고 해요."
            ],
            "mistakes": [
              "How much is it? 대신 How many is it? 라고 하면 ‘몇 개야?’가 돼요. 값은 How much!",
              "It's 3,000 won. 에서 won을 빼먹지 않도록 해요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "How much is this cap?", "ko": "이 모자 얼마야?" },
            { "who": "B", "en": "It's 5,000 won.", "ko": "5,000원이야." },
            { "who": "A", "en": "Oh, it's cheap. I want this one.", "ko": "오, 싸다. 이게 갖고 싶어." },
            { "who": "B", "en": "Here you are.", "ko": "여기 있어." },
            { "who": "A", "en": "Thank you!", "ko": "고마워!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"How much is it?\"", "options": ["It's 3,000 won.", "It's sunny.", "I'm nine.", "Yes, it is."], "answer": 0, "why": "값을 물었으니 It's + 숫자 + won 으로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "How ____ is this?", "qKo": "이거 얼마야?", "hint": "m…", "accept": ["much"], "answer": "much", "why": "값은 How much 로 물어요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘너무 비싸.’를 영어로", "options": ["It's too expensive.", "It's very cheap.", "It's 3,000 won.", "I want it."], "answer": 0, "why": "‘비싼’은 expensive, ‘너무’는 too 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "이게 갖고 싶어.", "words": ["I", "want", "this", "one."], "answer": "I want this one.", "why": "I + want + this one 순서예요." }
          ]
        },
        {
          "id": "g4u6", "no": 6, "area": "위치·길 찾기",
          "title": "어디 있니? 길 찾기",
          "sub": "Where is the bank? · It's next to the school. · Turn left.",
          "goal": "장소의 위치를 말하고, 길을 안내할 수 있어요.",
          "expressions": [
            { "en": "Where is the bank?", "ko": "은행이 어디 있니?", "tip": "장소를 물을 때 Where is the + 장소? 예요." },
            { "en": "It's next to the school.", "ko": "학교 옆에 있어.", "tip": "next to = ~ 옆에, between = ~ 사이에, behind = ~ 뒤에" },
            { "en": "Go straight and turn left.", "ko": "똑바로 가서 왼쪽으로 돌아.", "tip": "길 안내: Go straight. / Turn left. / Turn right." }
          ],
          "videos": [
            { "id": "cVydU8-J3Sk", "title": "초4 영어수업 EP4 | Where Is My Bag? 위치 묻고 답하기", "ch": "영어수다", "ep": "초4 영어수업", "embed": true },
            { "id": "sbo7zmCKgts", "title": "4학년 영어(10월 14일) — 8. It's on a Desk.", "ch": "온학교", "ep": "EBS 온학교", "embed": true },
            { "id": "VtxXN86It5Q", "title": "너희 학교는 어디 있니? 장소와 위치 묻고 답하기", "ch": "EBS ENGLISH", "ep": "EBSe 초등 4학년 영어 Day 12", "embed": false },
            { "id": "cxRnPXOuRGM", "title": "Turn right. Turn left. (#001)", "ch": "EBS ENGLISH", "ep": "Here we go 초등 4학년 영어", "embed": false }
          ],
          "words": [
            { "en": "bank", "ko": "은행", "ex": "Where is the bank?", "exKo": "은행이 어디 있니?" },
            { "en": "school", "ko": "학교", "ex": "It's next to the school.", "exKo": "학교 옆에 있어." },
            { "en": "library", "ko": "도서관", "ex": "Go straight to the library.", "exKo": "도서관까지 똑바로 가." },
            { "en": "park", "ko": "공원", "ex": "The park is behind the school.", "exKo": "공원은 학교 뒤에 있어." },
            { "en": "next to", "ko": "~ 옆에", "ex": "It's next to the bank.", "exKo": "은행 옆에 있어." },
            { "en": "between", "ko": "~ 사이에", "ex": "It's between the bank and the park.", "exKo": "은행과 공원 사이에 있어." },
            { "en": "behind", "ko": "~ 뒤에", "ex": "It's behind the tree.", "exKo": "나무 뒤에 있어." },
            { "en": "straight", "ko": "곧장, 똑바로", "ex": "Go straight.", "exKo": "똑바로 가." },
            { "en": "left", "ko": "왼쪽", "ex": "Turn left.", "exKo": "왼쪽으로 돌아." },
            { "en": "right", "ko": "오른쪽", "ex": "Turn right.", "exKo": "오른쪽으로 돌아." }
          ],
          "grammar": {
            "title": "Where is ~? · next to / between / behind · Turn left/right",
            "explain": [
              "장소가 어디 있는지 물을 때 Where is the + 장소? 예: Where is the bank?",
              "위치 말하기: next to(~ 옆에), between A and B(A와 B 사이에), behind(~ 뒤에)",
              "길 안내: Go straight.(똑바로 가) Turn left.(왼쪽으로 돌아) Turn right.(오른쪽으로 돌아)"
            ],
            "pattern": [
              { "en": "Where is the bank?", "ko": "은행이 어디 있니?" },
              { "en": "It's next to the school.", "ko": "학교 옆에 있어." },
              { "en": "It's between the bank and the park.", "ko": "은행과 공원 사이에 있어." },
              { "en": "Go straight and turn left.", "ko": "똑바로 가서 왼쪽으로 돌아." }
            ],
            "tips": [
              "between 뒤에는 A and B 를 써요. between the bank and the park",
              "Turn left / Turn right 앞에는 go를 붙이지 않아도 돼요."
            ],
            "mistakes": [
              "‘학교 옆에 있어’를 It's between the school. 처럼 between만 쓰면 틀려요. 옆은 next to!",
              "Turn left. 에서 Turn을 빼고 Left. 만 말하면 어색해요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Excuse me. Where is the library?", "ko": "실례해요. 도서관이 어디 있나요?" },
            { "who": "B", "en": "Go straight and turn left.", "ko": "똑바로 가서 왼쪽으로 돌아요." },
            { "who": "A", "en": "Is it next to the park?", "ko": "공원 옆에 있나요?" },
            { "who": "B", "en": "Yes. It's behind the school.", "ko": "네. 학교 뒤에 있어요." },
            { "who": "A", "en": "Thank you!", "ko": "고마워요!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘학교 옆에 있어.’를 영어로", "options": ["It's next to the school.", "It's between the school.", "It's behind the school.", "It's on the school."], "answer": 0, "why": "‘~ 옆에’는 next to 예요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "Go ____ and turn left.", "qKo": "똑바로 가서 왼쪽으로 돌아.", "hint": "s…", "accept": ["straight"], "answer": "straight", "why": "‘똑바로’는 straight 예요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Where is the park? (도서관 뒤에 있어)  →  B: ______", "options": ["It's behind the library.", "It's a park.", "Yes, it is.", "Turn right."], "answer": 0, "why": "‘~ 뒤에’는 behind 예요. It's behind the library." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "똑바로 가서 왼쪽으로 돌아.", "words": ["Go", "straight", "and", "turn", "left."], "answer": "Go straight and turn left.", "why": "Go straight + and + turn left 순서예요." }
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
      "tagline": "학교·일상 표현이 쑥 — 문장으로 말하기",
      "areas": [
        { "name": "소개·좋아함", "color": "#16A36A" },
        { "name": "요청·소유", "color": "#2F6BFF" },
        { "name": "비교·묘사", "color": "#7B3FD8" },
        { "name": "시간·계획", "color": "#0EA5C6" },
        { "name": "과거·길 안내", "color": "#C2410C" },
        { "name": "일상·빈도", "color": "#E08A00" }
      ],
      "units": [
        {
          "id": "g5u1", "no": 1, "area": "소개·좋아함",
          "title": "Where are you from? 출신과 학년",
          "sub": "Where are you from? · I'm from Gwangju, Korea. · I'm in the fifth grade.",
          "goal": "출신, 학교, 학년을 말하며 자기소개를 완성할 수 있어요.",
          "expressions": [
            { "en": "Where are you from?", "ko": "어디에서 왔니?", "tip": "출신을 물을 때 써요. I'm from + 나라/도시 로 답해요." },
            { "en": "I'm from Gwangju, Korea.", "ko": "나는 한국 광주에서 왔어.", "tip": "도시와 나라를 함께 말할 때는 작은 곳부터 써요." },
            { "en": "I'm in the fifth grade.", "ko": "나는 5학년이야.", "tip": "학년은 in the + 서수 + grade 로 말해요." }
          ],
          "videos": [
            { "id": "rEUvOVHSwzQ", "title": "5학년 영어 / 1. Where are you from? (1)", "ch": "온학교", "ep": "2023.04.07 (EBS 온학교)", "embed": true },
            { "id": "LuQEQw-YHmA", "title": "[영어에 반하다] Where are you from?", "ch": "EBS ENGLISH", "ep": "영어에 반하다 @초등5", "embed": false }
          ],
          "words": [
            { "en": "from", "ko": "~에서", "ex": "I'm from Busan.", "exKo": "나는 부산에서 왔어." },
            { "en": "grade", "ko": "학년", "ex": "I'm in the fifth grade.", "exKo": "나는 5학년이야." },
            { "en": "fifth", "ko": "다섯 번째의", "ex": "I'm in the fifth grade.", "exKo": "나는 5학년이야." },
            { "en": "sixth", "ko": "여섯 번째의", "ex": "She is in the sixth grade.", "exKo": "그녀는 6학년이야." },
            { "en": "elementary school", "ko": "초등학교", "ex": "I go to an elementary school.", "exKo": "나는 초등학교에 다녀." },
            { "en": "live", "ko": "살다", "ex": "I live in Gwangju.", "exKo": "나는 광주에 살아." },
            { "en": "city", "ko": "도시", "ex": "Gwangju is a big city.", "exKo": "광주는 큰 도시야." },
            { "en": "Korea", "ko": "한국", "ex": "I'm from Korea.", "exKo": "나는 한국에서 왔어." },
            { "en": "classmate", "ko": "반 친구", "ex": "She is my classmate.", "exKo": "그녀는 내 반 친구야." },
            { "en": "age", "ko": "나이", "ex": "We are the same age.", "exKo": "우리는 동갑이야." }
          ],
          "grammar": {
            "title": "Where are you from? · I'm in the ~ grade",
            "explain": [
              "출신을 물을 때는 Where are you from?, 대답은 I'm from + 장소예요. I'm from Korea.",
              "도시와 나라를 함께 말할 때는 작은 곳 → 넓은 곳 순서로 I'm from Gwangju, Korea.",
              "학년은 I'm in the + 서수 + grade. first(1) second(2) third(3) fourth(4) fifth(5) sixth(6)"
            ],
            "pattern": [
              { "en": "Where are you from?", "ko": "어디에서 왔니?" },
              { "en": "I'm from Gwangju, Korea.", "ko": "나는 한국 광주에서 왔어." },
              { "en": "I'm in the fifth grade.", "ko": "나는 5학년이야." },
              { "en": "I live in Gwangju.", "ko": "나는 광주에 살아." }
            ],
            "tips": [
              "fifth(5번째), sixth(6번째)는 꼭 외워 두세요. fifth에는 f가 두 개예요!",
              "학년 앞에는 the와 in을 꼭 넣어요. in the fifth grade"
            ],
            "mistakes": [
              "I'm fifth grade. 라고 하면 in과 the가 빠져 어색해요. I'm in the fifth grade.",
              "Where are you from? 대신 Where do you from? 은 틀려요. are를 넣어요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Hi, I'm Mina. Where are you from?", "ko": "안녕, 나는 미나야. 어디에서 왔니?" },
            { "who": "B", "en": "I'm from Busan, Korea. How about you?", "ko": "나는 한국 부산에서 왔어. 너는?" },
            { "who": "A", "en": "I'm from Gwangju. I'm in the fifth grade.", "ko": "나는 광주에서 왔어. 나는 5학년이야." },
            { "who": "B", "en": "Me too! We are the same grade.", "ko": "나도! 우리 같은 학년이네." },
            { "who": "A", "en": "Nice to meet you!", "ko": "만나서 반가워!" },
            { "who": "B", "en": "Nice to meet you, too!", "ko": "나도 반가워!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"Where are you from?\"", "options": ["I'm from Korea.", "I'm in the fifth grade.", "I'm thirteen.", "I'm happy."], "answer": 0, "why": "출신을 물었으니 I'm from + 장소로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 서수를 써요.", "q": "I'm in the ____ grade.", "qKo": "나는 5학년이야.", "hint": "f…", "accept": ["fifth", "5th"], "answer": "fifth", "why": "다섯 번째는 fifth 예요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Where are you from? (나는 광주에서 왔어)  →  B: ______", "options": ["I'm from Gwangju.", "I live Gwangju.", "I'm Gwangju.", "I'm in Gwangju grade."], "answer": 0, "why": "I'm from + 장소 로 답해요. I live in Gwangju. 처럼 live를 쓰면 in이 꼭 필요해요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "나는 5학년이야.", "words": ["I'm", "in", "the", "fifth", "grade."], "answer": "I'm in the fifth grade.", "why": "I'm + in the + 서수 + grade 순서예요." },
            { "type": "mc", "prompt": "문법에 맞는 문장을 골라요.", "q": "도시와 나라를 함께 말할 때", "options": ["I'm from Busan, Korea.", "I'm from Korea, Busan.", "I'm in Busan, Korea.", "I'm Busan from Korea."], "answer": 0, "why": "작은 곳(도시)을 먼저, 큰 곳(나라)을 나중에 써요. I'm from Busan, Korea." }
          ]
        },
        {
          "id": "g5u2", "no": 2, "area": "소개·좋아함",
          "title": "What's your favorite ~? 좋아하는 것과 이유",
          "sub": "What's your favorite subject? · My favorite subject is music. · Because it's fun.",
          "goal": "가장 좋아하는 것을 묻고 답하고, because로 이유를 말할 수 있어요.",
          "expressions": [
            { "en": "What's your favorite subject?", "ko": "가장 좋아하는 과목이 뭐야?", "tip": "favorite은 ‘가장 좋아하는’ 뜻이에요." },
            { "en": "My favorite subject is music.", "ko": "내가 가장 좋아하는 과목은 음악이야.", "tip": "대답: My favorite + 낱말 + is + 좋아하는 것." },
            { "en": "Because it's fun.", "ko": "재미있으니까.", "tip": "이유를 말할 때 because 다음에 문장을 붙여요." }
          ],
          "videos": [
            { "id": "NMI_VNbYuqU", "title": "5학년 영어(11월 11일) — 좋아하는 것을 묻고 답하는 문장과 친해지기", "ch": "온학교", "ep": "EBS 온학교", "embed": true },
            { "id": "bEnDkacDlGM", "title": "[영어에 반하다] What's your favorite color?", "ch": "EBS ENGLISH", "ep": "영어에 반하다 @초등5", "embed": false }
          ],
          "words": [
            { "en": "favorite", "ko": "가장 좋아하는", "ex": "What's your favorite subject?", "exKo": "가장 좋아하는 과목이 뭐야?" },
            { "en": "subject", "ko": "과목", "ex": "My favorite subject is English.", "exKo": "내가 가장 좋아하는 과목은 영어야." },
            { "en": "because", "ko": "~니까, 왜냐하면", "ex": "Because it's fun.", "exKo": "재미있으니까." },
            { "en": "fun", "ko": "재미있는, 즐거운", "ex": "It's fun.", "exKo": "재미있어." },
            { "en": "interesting", "ko": "재미있는, 흥미로운", "ex": "English is interesting.", "exKo": "영어는 흥미로워." },
            { "en": "easy", "ko": "쉬운", "ex": "Math is easy.", "exKo": "수학은 쉬워." },
            { "en": "difficult", "ko": "어려운", "ex": "It's difficult.", "exKo": "어려워." },
            { "en": "music", "ko": "음악", "ex": "I like music.", "exKo": "나는 음악을 좋아해." },
            { "en": "sport", "ko": "운동", "ex": "My favorite sport is soccer.", "exKo": "내가 가장 좋아하는 운동은 축구야." },
            { "en": "animal", "ko": "동물", "ex": "My favorite animal is the panda.", "exKo": "내가 가장 좋아하는 동물은 판다야." }
          ],
          "grammar": {
            "title": "What's your favorite ~? · My favorite ~ is · because",
            "explain": [
              "가장 좋아하는 것이 뭔지 물을 때 What's your favorite + 낱말? 이라고 해요. 예: What's your favorite color?",
              "대답은 My favorite + 낱말 + is + 좋아하는 것. My favorite subject is music.",
              "이유를 말할 때는 because + 문장. I like music because it's fun. 처럼 뒤에 붙여요."
            ],
            "pattern": [
              { "en": "What's your favorite subject?", "ko": "가장 좋아하는 과목이 뭐야?" },
              { "en": "My favorite subject is music.", "ko": "내가 가장 좋아하는 과목은 음악이야." },
              { "en": "Why do you like music?", "ko": "왜 음악을 좋아해?" },
              { "en": "Because it's fun.", "ko": "재미있으니까." }
            ],
            "tips": [
              "favorite는 ‘페이버릿’처럼 읽어요. 가장 좋아하는 것 하나를 고를 때 써요.",
              "because 뒤에는 문장이 와요. because fun(X) / because it's fun(O)"
            ],
            "mistakes": [
              "because is fun. 이라고 하면 주어가 없어요. because it's fun. 처럼 it을 넣어요.",
              "What's your favorite subject? 에서 's를 빼면 What your favorite subject? 가 되어 질문이 아니게 돼요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What's your favorite subject?", "ko": "가장 좋아하는 과목이 뭐야?" },
            { "who": "B", "en": "My favorite subject is English.", "ko": "내가 가장 좋아하는 과목은 영어야." },
            { "who": "A", "en": "Why do you like English?", "ko": "왜 영어를 좋아해?" },
            { "who": "B", "en": "Because it's fun!", "ko": "재미있으니까!" },
            { "who": "A", "en": "I like music because I can sing.", "ko": "나는 노래할 수 있어서 음악을 좋아해." },
            { "who": "B", "en": "Cool! I like music, too.", "ko": "멋지다! 나도 음악을 좋아해." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What's your favorite subject?\"", "options": ["My favorite subject is science.", "It's Monday.", "Because it's fun.", "I'm in the fifth grade."], "answer": 0, "why": "가장 좋아하는 것을 물었으니 My favorite subject is + 과목으로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "I like music ____ I can sing.", "qKo": "노래할 수 있으니까 음악을 좋아해.", "hint": "b…", "accept": ["because"], "answer": "because", "why": "이유를 말할 때 because를 써요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Why do you like math? (재미있으니까)  →  B: ______", "options": ["Because it's fun.", "Because it's a math.", "It's fun because.", "Yes, it's fun."], "answer": 0, "why": "이유는 Because + 문장 으로 답해요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "내가 가장 좋아하는 과목은 음악이야.", "words": ["My", "favorite", "subject", "is", "music."], "answer": "My favorite subject is music.", "why": "My + favorite + subject + is + music 순서예요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘가장 좋아하는 동물이 뭐야?’를 영어로", "options": ["What's your favorite animal?", "What's your favorite animals?", "What are your favorite animal?", "What's your animal favorite?"], "answer": 0, "why": "What's + your favorite + 동물(단수) 순서예요." }
          ]
        },
        {
          "id": "g5u3", "no": 3, "area": "요청·소유",
          "title": "Can you ~? · May I ~? 부탁하고 허락 받기",
          "sub": "Can you help me? · May I come in? · Sure.",
          "goal": "친구에게 부탁하고, 허락을 구할 수 있어요.",
          "expressions": [
            { "en": "Can you help me?", "ko": "나를 도와줄 수 있어?", "tip": "Can you + 동사? : 상대에게 부탁할 때 써요." },
            { "en": "May I come in?", "ko": "들어와도 돼요?", "tip": "May I + 동사? : 허락을 구할 때 써요." },
            { "en": "Sure. / Sorry, you can't.", "ko": "물론이야. / 미안, 안 돼.", "tip": "허락할 때와 거절할 때의 대답이에요." }
          ],
          "videos": [
            { "id": "vQo6Yzw05ac", "title": "5학년 영어 / 허락을 요청하고 답하기", "ch": "온학교", "ep": "2023.06.02 (EBS 온학교)", "embed": true },
            { "id": "hg_I99HatcE", "title": "[영어에 반하다] Can I have your email?", "ch": "EBS ENGLISH", "ep": "영어에 반하다 @초등5", "embed": false }
          ],
          "words": [
            { "en": "help", "ko": "도와주다", "ex": "Can you help me?", "exKo": "나를 도와줄 수 있어?" },
            { "en": "ask", "ko": "묻다, 부탁하다", "ex": "Can I ask you a question?", "exKo": "질문 하나 해도 돼요?" },
            { "en": "please", "ko": "부디, 제발", "ex": "Please open the door.", "exKo": "부디 문을 열어 줘." },
            { "en": "sure", "ko": "물론이야", "ex": "Sure, I can.", "exKo": "물론이지." },
            { "en": "sorry", "ko": "미안한", "ex": "Sorry, I can't.", "exKo": "미안, 나는 못 해." },
            { "en": "open", "ko": "열다", "ex": "Please open the window.", "exKo": "창문을 열어 줘." },
            { "en": "close", "ko": "닫다", "ex": "Can you close the door?", "exKo": "문을 닫아 줄 수 있어?" },
            { "en": "borrow", "ko": "빌리다", "ex": "May I borrow your pen?", "exKo": "네 펜 좀 빌려도 돼?" },
            { "en": "come in", "ko": "들어오다", "ex": "May I come in?", "exKo": "들어와도 돼요?" },
            { "en": "wait", "ko": "기다리다", "ex": "Can you wait a minute?", "exKo": "잠깐만 기다려 줄 수 있어?" }
          ],
          "grammar": {
            "title": "Can you ~? · May I ~? 차이점",
            "explain": [
              "‘~해 줄 수 있어?’라고 부탁할 때는 Can you + 동사? 예: Can you help me?",
              "‘~해도 돼요?’라고 허락을 구할 때는 May I + 동사? 예: May I come in?",
              "허락할 때는 Sure. / Of course. / Yes, you can. 안 될 때는 Sorry, you can't."
            ],
            "pattern": [
              { "en": "Can you help me?", "ko": "도와줄 수 있어?" },
              { "en": "Sure, I can.", "ko": "물론이지." },
              { "en": "May I come in?", "ko": "들어와도 돼요?" },
              { "en": "Sure. / Sorry, you can't.", "ko": "물론이야. / 미안, 안 돼." }
            ],
            "tips": [
              "부탁을 할 때는 please를 붙이면 더 다정해요. Can you help me, please?",
              "May I 는 조금 더 공손하게 허락을 구하는 말이에요. May I sit here?"
            ],
            "mistakes": [
              "May I 다음에는 동사 원형을 써요. May I coming in? (X) / May I come in? (O)",
              "친구가 부탁했을 때 ‘내가 할 수 있어’라는 뜻의 Yes, I can. 대신 Sure, I can. / Sure. 라고 답해요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Can you help me, please?", "ko": "나 좀 도와줄 수 있어?" },
            { "who": "B", "en": "Sure, I can.", "ko": "물론이지." },
            { "who": "A", "en": "Thank you! May I borrow your pen?", "ko": "고마워! 네 펜 좀 빌려도 돼?" },
            { "who": "B", "en": "Sorry, I can't. I'm using it now.", "ko": "미안, 안 돼. 지금 쓰고 있어." },
            { "who": "A", "en": "That's okay.", "ko": "괜찮아." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 말을 골라요.", "q": "친구에게 ‘도와줄 수 있어?’라고 부탁할 때", "options": ["Can you help me?", "May I help you?", "Can I help me?", "You can help me?"], "answer": 0, "why": "내가 도움을 부탁할 때는 Can you help me? 예요. May I help you? 는 ‘제가 도와드릴까요?’라는 뜻이에요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: May I come in? (물론이야)  →  B: ______", "options": ["Sure.", "Sorry, you can't.", "Yes, I can.", "I'm coming."], "answer": 0, "why": "허락할 때는 Sure. 라고 해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "____ I borrow your pen?", "qKo": "네 펜 좀 빌려도 돼?", "hint": "M…", "accept": ["may", "can", "could"], "answer": "May", "why": "허락을 구할 때 May I + 동사? 를 써요. Can I도 좋아요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "도와줄 수 있어?", "words": ["Can", "you", "help", "me?"], "answer": "Can you help me?", "why": "Can + you + help + me? 순서로 부탁해요." },
            { "type": "mc", "prompt": "알맞은 말을 골라요.", "q": "‘미안, 안 돼.’라고 거절할 때", "options": ["Sorry, you can't.", "Sure, you can.", "Yes, I can.", "Of course."], "answer": 0, "why": "거절할 때는 Sorry, you can't. 라고 해요." }
          ]
        },
        {
          "id": "g5u4", "no": 4, "area": "요청·소유",
          "title": "Whose ~ is this? 누구 것이니?",
          "sub": "Whose bag is this? · It's Mina's. · It's mine.",
          "goal": "물건이 누구 것인지 묻고 답할 수 있어요.",
          "expressions": [
            { "en": "Whose bag is this?", "ko": "이 가방 누구 거야?", "tip": "Whose는 ‘누구의’라는 뜻이에요." },
            { "en": "It's Mina's.", "ko": "미나 거야.", "tip": "이름 뒤에 's를 붙이면 ‘~의 것’이 돼요." },
            { "en": "It's mine.", "ko": "내 거야.", "tip": "mine = 내 것, yours = 네 것, his = 그의 것, hers = 그녀의 것" }
          ],
          "videos": [
            { "id": "TudNZtH8h9o", "title": "5학년 영어 / 물건의 주인", "ch": "온학교", "ep": "2023.06.23 (EBS 온학교)", "embed": true },
            { "id": "StLWRMCneqk", "title": "초5 영어수업 EP3 | Whose Bag Is This? 물건의 주인 묻고 답하기", "ch": "영어수다", "ep": "초5 영어수업", "embed": true }
          ],
          "words": [
            { "en": "whose", "ko": "누구의", "ex": "Whose book is this?", "exKo": "이 책 누구 거야?" },
            { "en": "mine", "ko": "나의 것", "ex": "It's mine.", "exKo": "내 거야." },
            { "en": "yours", "ko": "너의 것", "ex": "Is this yours?", "exKo": "이거 네 거야?" },
            { "en": "his", "ko": "그의 것", "ex": "It's his.", "exKo": "그의 거야." },
            { "en": "hers", "ko": "그녀의 것", "ex": "It's hers.", "exKo": "그녀의 거야." },
            { "en": "ours", "ko": "우리의 것", "ex": "It's ours.", "exKo": "우리 거야." },
            { "en": "theirs", "ko": "그들의 것", "ex": "It's theirs.", "exKo": "그들 거야." },
            { "en": "cap", "ko": "모자(챙이 있는)", "ex": "Whose cap is this?", "exKo": "이 모자 누구 거야?" },
            { "en": "watch", "ko": "손목시계", "ex": "It's my dad's watch.", "exKo": "아빠 손목시계야." },
            { "en": "pencil case", "ko": "필통", "ex": "This is Mina's pencil case.", "exKo": "이건 미나의 필통이야." }
          ],
          "grammar": {
            "title": "Whose ~ is this? · It's + 이름's · mine/yours",
            "explain": [
              "누구 것인지 물을 때 Whose + 물건 + is this? 예: Whose bag is this?",
              "대답은 It's + 이름's. 이름 뒤에 's를 붙여요. It's Mina's.",
              "이미 누구 것인지 알 때는 소유대명사를 써요. mine(내 것), yours(네 것), his(그의 것), hers(그녀의 것)."
            ],
            "pattern": [
              { "en": "Whose bag is this?", "ko": "이 가방 누구 거야?" },
              { "en": "It's Mina's.", "ko": "미나 거야." },
              { "en": "Is this yours?", "ko": "이거 네 거야?" },
              { "en": "Yes, it's mine.", "ko": "응, 내 거야." }
            ],
            "tips": [
              "이름이 s로 끝나면 '만 붙여요. James' bag",
              "여러 물건은 Whose books are these? / They're Mina's. 로 물어요."
            ],
            "mistakes": [
              "It's Mina's. 에서 's를 빼면 It's Mina.(미나야)가 되어 ‘누구 거야?’에 대한 대답이 안 돼요.",
              "It's mine.(O) / It's my.(X) — my 뒤에는 꼭 물건이 와요. It's my bag."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Whose bag is this?", "ko": "이 가방 누구 거야?" },
            { "who": "B", "en": "It's Mina's.", "ko": "미나 거야." },
            { "who": "A", "en": "Is this yours, too?", "ko": "이거도 네 거야?" },
            { "who": "B", "en": "No, it's not mine. It's Jun's.", "ko": "아니, 내 거 아니야. 준 거야." },
            { "who": "A", "en": "Oh, I see. Let's give it to Jun.", "ko": "아, 그렇구나. 준에게 주자." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"Whose cap is this?\"", "options": ["It's Mina's.", "Yes, it is.", "It's a cap.", "I'm Mina."], "answer": 0, "why": "누구 것인지 물었으니 It's + 이름's 로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "This is ____ pencil case.", "qKo": "이건 미나의 필통이야.", "hint": "M…'s", "accept": ["mina's", "minas"], "answer": "Mina's", "why": "이름 뒤에 's를 붙여 ‘미나의’를 만들어요. Mina's" },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Is this yours? (응, 내 거야)  →  B: ______", "options": ["Yes, it's mine.", "Yes, it's yours.", "No, it's mine.", "It's a bag."], "answer": 0, "why": "내 것이라고 답할 때는 It's mine. 이에요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "이 가방 누구 거야?", "words": ["Whose", "bag", "is", "this?"], "answer": "Whose bag is this?", "why": "Whose + bag + is + this? 순서로 물어요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘그것은 그녀의 것이다.’를 영어로", "options": ["It's hers.", "It's her.", "It's she.", "It's her's."], "answer": 0, "why": "그녀의 것은 hers 예요. her's처럼 쓰지 않아요." }
          ]
        },
        {
          "id": "g5u5", "no": 5, "area": "비교·묘사",
          "title": "bigger / taller / looks like 비교하고 묘사하기",
          "sub": "It's bigger than my bag. · Which is smaller? · It looks like a bear.",
          "goal": "두 가지를 비교하고, 생김새를 묘사할 수 있어요.",
          "expressions": [
            { "en": "It's bigger than my bag.", "ko": "내 가방보다 커.", "tip": "비교급: 형용사 + -er + than (~보다 더 ~한)" },
            { "en": "Which is bigger, the cat or the dog?", "ko": "고양이와 개 중에 뭐가 더 커?", "tip": "둘 중에 고를 때 Which is + 비교급?" },
            { "en": "It looks like a bear.", "ko": "곰처럼 보여.", "tip": "look like + 명사: ~처럼 보여." }
          ],
          "videos": [
            { "id": "eaQXVS8wnAI", "title": "[English Time with Kaylee] 비교하는 표현배우기", "ch": "Kim영어쌤 Kaylee", "ep": "초등 5학년 영어", "embed": true },
            { "id": "0a5QgT4aqQE", "title": "비교급 설명 | 초등영어 | I'm taller than you", "ch": "Suessam수쌤", "ep": "초등영어 비교급", "embed": true }
          ],
          "words": [
            { "en": "bigger", "ko": "더 큰", "ex": "The blue one is bigger.", "exKo": "파란 게 더 커." },
            { "en": "taller", "ko": "더 키 큰", "ex": "I'm taller than you.", "exKo": "나는 너보다 키가 커." },
            { "en": "smaller", "ko": "더 작은", "ex": "This one is smaller.", "exKo": "이게 더 작아." },
            { "en": "longer", "ko": "더 긴", "ex": "It has a longer tail.", "exKo": "그것은 더 긴 꼬리가 있어." },
            { "en": "shorter", "ko": "더 짧은", "ex": "My hair is shorter.", "exKo": "내 머리가 더 짧아." },
            { "en": "than", "ko": "~보다", "ex": "He is taller than me.", "exKo": "그는 나보다 키가 커." },
            { "en": "look like", "ko": "~처럼 보이다", "ex": "It looks like a horse.", "exKo": "말처럼 보여." },
            { "en": "round", "ko": "둥근", "ex": "It has round eyes.", "exKo": "그것은 둥근 눈을 가지고 있어." },
            { "en": "heavy", "ko": "무거운", "ex": "This box is heavier.", "exKo": "이 상자는 더 무거워." },
            { "en": "cute", "ko": "귀여운", "ex": "The baby cat is cute.", "exKo": "아기 고양이는 귀여워." }
          ],
          "grammar": {
            "title": "비교급 (~er than) · looks like",
            "explain": [
              "두 가지를 비교할 때는 ‘~보다 더’ = 형용사 + -er + than 이에요. tall → taller: I'm taller than you.",
              "big → bigger 처럼 짧은 모음 + 자음 하나로 끝나면 자음을 한 번 더 쓰고 -er를 붙여요. It's bigger than my bag.",
              "‘~처럼 보여’는 looks like + 명사. It looks like a bear."
            ],
            "pattern": [
              { "en": "I'm taller than you.", "ko": "나는 너보다 키가 커." },
              { "en": "It's bigger than my bag.", "ko": "그것은 내 가방보다 커." },
              { "en": "Which is smaller?", "ko": "어느 쪽이 더 작아?" },
              { "en": "It looks like a bear.", "ko": "곰처럼 보여." }
            ],
            "tips": [
              "big → bigger, small → smaller, long → longer. 대부분 -er만 붙이면 돼요.",
              "than은 ‘~보다’라는 뜻이에요. 꼭 비교하는 대상 앞에 써요."
            ],
            "mistakes": [
              "bigger에서 g를 한 개만 쓰면 biger가 되어 틀려요. bigger!",
              "It looks like a bear. 에서 like를 빼면 ‘곰을 본다’가 돼요. ‘~처럼 보여’는 looks like."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Look at this bag. It's bigger than my bag.", "ko": "이 가방 봐. 내 가방보다 커." },
            { "who": "B", "en": "Wow! Which is heavier?", "ko": "와! 어느 게 더 무거워?" },
            { "who": "A", "en": "This one. It's heavy.", "ko": "이거. 무거워." },
            { "who": "B", "en": "It looks like a backpack for a trip.", "ko": "여행용 배낭처럼 보여." },
            { "who": "A", "en": "Yes! I like it.", "ko": "응! 마음에 들어." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘나는 너보다 키가 커.’를 영어로", "options": ["I'm taller than you.", "I'm taller you.", "I'm tall than you.", "I'm more tall you."], "answer": 0, "why": "tall + -er + than you 순서예요." },
            { "type": "fill", "prompt": "빈칸에 big의 비교급을 써요.", "q": "It's ____ than my bag.", "qKo": "내 가방보다 커.", "hint": "b…", "accept": ["bigger"], "answer": "bigger", "why": "big은 자음 g를 한 번 더 쓰고 -er → bigger" },
            { "type": "mc", "prompt": "big의 비교급을 골라요.", "q": "big + er = ?", "options": ["bigger", "biger", "more big", "biggest"], "answer": 0, "why": "big은 g를 한 번 더 쓰고 -er → bigger" },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "곰처럼 보여.", "words": ["It", "looks", "like", "a", "bear."], "answer": "It looks like a bear.", "why": "It + looks like + a bear 순서예요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Which is smaller, the cat or the dog? (고양이가 더 작아)  →  B: ______", "options": ["The cat is smaller.", "The cat is bigger.", "Yes, it is.", "It's a cat."], "answer": 0, "why": "고양이가 더 작다고 답하니 The cat is smaller. 예요." }
          ]
        },
        {
          "id": "g5u6", "no": 6, "area": "시간·계획",
          "title": "When is ~? · It's on ~. 언제야?",
          "sub": "When is the party? · It's on Friday. · It's at three o'clock.",
          "goal": "약속이나 행사가 언제인지 묻고, 요일·시각으로 답할 수 있어요.",
          "expressions": [
            { "en": "When is the party?", "ko": "파티가 언제야?", "tip": "When is + 행사? : 언제인지 물어요." },
            { "en": "It's on Friday.", "ko": "금요일에 있어.", "tip": "요일·날짜 앞에는 on을 써요." },
            { "en": "It's at three o'clock.", "ko": "3시에 있어.", "tip": "시각 앞에는 at을 써요." }
          ],
          "videos": [
            { "id": "URMo6UPKlOM", "title": "초5 영어수업 EP4 | What Time Is It? 시간과 일과 말하기", "ch": "영어수다", "ep": "초5 영어수업", "embed": true },
            { "id": "krQMSydNmPc", "title": "오늘 무슨 요일인데? 요일 묻고 답하기", "ch": "EBS ENGLISH", "ep": "펭톡 Talk Talk AI Day 39", "embed": false }
          ],
          "words": [
            { "en": "when", "ko": "언제", "ex": "When is your birthday?", "exKo": "네 생일은 언제니?" },
            { "en": "Monday", "ko": "월요일", "ex": "It's on Monday.", "exKo": "월요일에 있어." },
            { "en": "Tuesday", "ko": "화요일", "ex": "We have music on Tuesday.", "exKo": "우리는 화요일에 음악 수업이 있어." },
            { "en": "Wednesday", "ko": "수요일", "ex": "The test is on Wednesday.", "exKo": "시험은 수요일에 있어." },
            { "en": "Thursday", "ko": "목요일", "ex": "It's on Thursday.", "exKo": "목요일에 있어." },
            { "en": "Friday", "ko": "금요일", "ex": "The party is on Friday.", "exKo": "파티는 금요일에 있어." },
            { "en": "Saturday", "ko": "토요일", "ex": "I play soccer on Saturday.", "exKo": "나는 토요일에 축구를 해." },
            { "en": "Sunday", "ko": "일요일", "ex": "We go to the park on Sunday.", "exKo": "우리는 일요일에 공원에 가." },
            { "en": "party", "ko": "파티, 잔치", "ex": "When is the party?", "exKo": "파티가 언제야?" },
            { "en": "meet", "ko": "만나다", "ex": "Let's meet at two.", "exKo": "2시에 만나자." }
          ],
          "grammar": {
            "title": "When is ~? · It's on + 요일/날짜 · at + 시각",
            "explain": [
              "언제인지 물을 때 When is + 행사? 예: When is the party?",
              "요일·날짜 앞에는 on을 써요. It's on Friday. / It's on May 5th.",
              "시각 앞에는 at을 써요. It's at three o'clock. / Let's meet at four."
            ],
            "pattern": [
              { "en": "When is the party?", "ko": "파티가 언제야?" },
              { "en": "It's on Friday.", "ko": "금요일에 있어." },
              { "en": "It's on May 5th.", "ko": "5월 5일에 있어." },
              { "en": "It's at three o'clock.", "ko": "3시에 있어." }
            ],
            "tips": [
              "요일 이름은 첫 글자를 꼭 대문자로 써요. Monday, Friday, Sunday",
              "on은 ‘~에 (날)’, at은 ‘~에 (시각)’이라고 기억해요."
            ],
            "mistakes": [
              "It's in Friday. 라고 하면 틀려요. 요일 앞에는 on!",
              "When is the party? 에서 is를 빼고 When the party? 라고 하면 질문이 아니게 돼요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "When is the school party?", "ko": "학교 파티가 언제야?" },
            { "who": "B", "en": "It's on Friday.", "ko": "금요일에 있어." },
            { "who": "A", "en": "What time is it?", "ko": "몇 시야?" },
            { "who": "B", "en": "It's at three o'clock.", "ko": "3시에 있어." },
            { "who": "A", "en": "Let's meet at the school at two thirty.", "ko": "2시 30분에 학교에서 만나자." },
            { "who": "B", "en": "Okay! See you on Friday!", "ko": "좋아! 금요일에 만나!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "\"When is the party?\" — ‘금요일에 있어.’", "options": ["It's on Friday.", "It's in Friday.", "It's at Friday.", "It's Friday."], "answer": 0, "why": "요일 앞에는 on을 써서 It's on Friday. 라고 해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "It's ____ Monday.", "qKo": "월요일에 있어.", "hint": "o…", "accept": ["on"], "answer": "on", "why": "요일 앞에는 on을 써요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘3시에 있어.’를 영어로", "options": ["It's at three o'clock.", "It's on three o'clock.", "It's in three.", "It's three at."], "answer": 0, "why": "시각 앞에는 at을 써요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "파티가 언제야?", "words": ["When", "is", "the", "party?"], "answer": "When is the party?", "why": "When + is + the party? 순서로 물어요." },
            { "type": "mc", "prompt": "요일 이름을 골라요.", "q": "Wednesday는 무슨 요일일까요?", "options": ["수요일", "월요일", "화요일", "목요일"], "answer": 0, "why": "Monday(월) Tuesday(화) Wednesday(수) Thursday(목) Friday(금)" }
          ]
        },
        {
          "id": "g5u7", "no": 7, "area": "시간·계획",
          "title": "What will you do? 미래 계획 말하기",
          "sub": "What will you do this weekend? · I will visit my grandma. · I'm going to read books.",
          "goal": "앞으로 할 일을 will / be going to로 말할 수 있어요.",
          "expressions": [
            { "en": "What will you do this weekend?", "ko": "이번 주말에 뭐 할 거야?", "tip": "앞으로 할 일을 물을 때 will you do ~?" },
            { "en": "I will visit my grandma.", "ko": "할머니를 방문할 거야.", "tip": "will = ~할 거야. will + 동사 원형" },
            { "en": "I'm going to read books.", "ko": "책을 읽을 거야.", "tip": "be going to + 동사: 이미 정한 계획에 써요." }
          ],
          "videos": [
            { "id": "3XWoLdqp6tI", "title": "5학년 영어 / What Will You Do This Summer?", "ch": "온학교", "ep": "2023.07.21 (EBS 온학교)", "embed": true },
            { "id": "P8_woD-y6hM", "title": "[영어에 반하다] I will email you!", "ch": "EBS ENGLISH", "ep": "영어에 반하다 @초등5", "embed": false }
          ],
          "words": [
            { "en": "will", "ko": "~할 것이다", "ex": "I will help you.", "exKo": "내가 도와줄게." },
            { "en": "visit", "ko": "방문하다", "ex": "I will visit my uncle.", "exKo": "삼촌을 방문할 거야." },
            { "en": "tomorrow", "ko": "내일", "ex": "I'll go tomorrow.", "exKo": "내일 갈 거야." },
            { "en": "weekend", "ko": "주말", "ex": "What will you do this weekend?", "exKo": "이번 주말에 뭐 할 거야?" },
            { "en": "camp", "ko": "캠프, 야영", "ex": "I will go camping.", "exKo": "캠핑을 갈 거야." },
            { "en": "trip", "ko": "여행", "ex": "We will take a trip.", "exKo": "우리는 여행을 갈 거야." },
            { "en": "plan", "ko": "계획", "ex": "What's your plan?", "exKo": "계획이 뭐야?" },
            { "en": "going to", "ko": "~할 예정인", "ex": "I'm going to swim.", "exKo": "수영할 거야." },
            { "en": "grandma", "ko": "할머니", "ex": "I will visit my grandma.", "exKo": "할머니를 방문할 거야." },
            { "en": "homework", "ko": "숙제", "ex": "I will do my homework.", "exKo": "숙제를 할 거야." }
          ],
          "grammar": {
            "title": "will + 동사원형 · be going to + 동사원형",
            "explain": [
              "‘~할 거야’는 will + 동사 원형으로 말해요. I will visit my grandma. will은 I'll 처럼 줄여 써요.",
              "이미 정해 둔 계획은 be going to + 동사로 말해요. I'm going to read books.",
              "물을 때는 What will you do? 또는 What are you going to do? 예요."
            ],
            "pattern": [
              { "en": "What will you do this weekend?", "ko": "이번 주말에 뭐 할 거야?" },
              { "en": "I will visit my grandma.", "ko": "할머니를 방문할 거야." },
              { "en": "I'm going to read books.", "ko": "책을 읽을 거야." },
              { "en": "I'll help you.", "ko": "내가 도와줄게." }
            ],
            "tips": [
              "will 뒤에도 can처럼 동사 원형이 와요. will visits(X) / will visit(O)",
              "계획을 물을 때는 be going to 도 자주 써요. What are you going to do?"
            ],
            "mistakes": [
              "I will visits my grandma. 라고 하면 will 뒤에 -s가 붙어 틀려요. will visit.",
              "I'm going to read books. 에서 am(I'm)을 빼고 I going to read. 라고 하면 틀려요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What will you do this weekend?", "ko": "이번 주말에 뭐 할 거야?" },
            { "who": "B", "en": "I will visit my grandma. How about you?", "ko": "할머니를 방문할 거야. 너는?" },
            { "who": "A", "en": "I'm going to play soccer with my friends.", "ko": "친구들과 축구를 할 거야." },
            { "who": "B", "en": "Sounds fun!", "ko": "재미있겠다!" },
            { "who": "A", "en": "Yes! I'll tell you about it on Monday.", "ko": "응! 월요일에 이야기해 줄게." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What will you do this weekend?\"", "options": ["I will visit my grandma.", "I visited my grandma.", "Yes, I will.", "It's on Friday."], "answer": 0, "why": "앞으로 할 일을 물었으니 will + 동사로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 동사를 써요.", "q": "I will ____ my grandma.", "qKo": "할머니를 방문할 거야.", "hint": "v…", "accept": ["visit"], "answer": "visit", "why": "will 뒤에는 동사 원형 visit을 써요." },
            { "type": "mc", "prompt": "틀린 문장을 골라요.", "q": "어떤 문장이 틀렸을까요?", "options": ["I will visits my grandma.", "I will visit my grandma.", "I'm going to read books.", "I'll help you."], "answer": 0, "why": "will 뒤에는 동사 원형이 와야 해요. visits → visit" },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "책을 읽을 거야.", "words": ["I'm", "going", "to", "read", "books."], "answer": "I'm going to read books.", "why": "I'm + going to + 동사원형 + books 순서예요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: What are you going to do? (수영할 거야)  →  B: ______", "options": ["I'm going to swim.", "I swim every day.", "Yes, I am.", "I'm swim."], "answer": 0, "why": "be going to + 동사원형으로 답해요. I'm going to swim." }
          ]
        },
        {
          "id": "g5u8", "no": 8, "area": "과거·길 안내",
          "title": "What did you do? 지난 일 말하기",
          "sub": "What did you do last weekend? · I visited my uncle. · I went to Jeju-do.",
          "goal": "지난 주말에 한 일을 과거형으로 말할 수 있어요.",
          "expressions": [
            { "en": "What did you do last weekend?", "ko": "지난 주말에 뭐 했어?", "tip": "지난 일을 물을 때 What did you do ~? 예요." },
            { "en": "I visited my uncle.", "ko": "삼촌을 방문했어.", "tip": "과거형: 동사 뒤에 -ed. visit → visited" },
            { "en": "I went to Jeju-do.", "ko": "제주도에 갔어.", "tip": "go의 과거형은 went 처럼 모양이 바뀌는 동사도 있어요." }
          ],
          "videos": [
            { "id": "iZ0JtT1ffzE", "title": "5학년 영어 / L7. I Visited My Uncle in Jeju-do", "ch": "온학교", "ep": "2023.09.08 (EBS 온학교)", "embed": true },
            { "id": "H-qJ-XO7P7M", "title": "5학년 영어 / L7. I Visited My Uncle in Jeju-do", "ch": "온학교", "ep": "2023.09.22 (EBS 온학교)", "embed": true }
          ],
          "words": [
            { "en": "did", "ko": "do의 과거형", "ex": "What did you do?", "exKo": "뭐 했어?" },
            { "en": "last", "ko": "지난, 마지막의", "ex": "last weekend", "exKo": "지난 주말" },
            { "en": "visited", "ko": "visit의 과거형 (방문했다)", "ex": "I visited my uncle.", "exKo": "삼촌을 방문했어." },
            { "en": "went", "ko": "go의 과거형 (갔다)", "ex": "I went to Jeju-do.", "exKo": "제주도에 갔어." },
            { "en": "ate", "ko": "eat의 과거형 (먹었다)", "ex": "I ate noodles.", "exKo": "국수를 먹었어." },
            { "en": "played", "ko": "play의 과거형 (놀았다)", "ex": "I played soccer.", "exKo": "축구를 했어." },
            { "en": "watched", "ko": "watch의 과거형 (봤다)", "ex": "I watched a movie.", "exKo": "영화를 봤어." },
            { "en": "saw", "ko": "see의 과거형 (봤다)", "ex": "I saw a dolphin.", "exKo": "돌고래를 봤어." },
            { "en": "bought", "ko": "buy의 과거형 (샀다)", "ex": "I bought a gift.", "exKo": "선물을 샀어." },
            { "en": "was", "ko": "be의 과거형 (~이었다)", "ex": "It was fun.", "exKo": "재미있었어." }
          ],
          "grammar": {
            "title": "What did you do? · 규칙 과거형 -ed · 불규칙 과거형",
            "explain": [
              "지난 일을 물을 때 What did you do? 라고 해요. did는 do의 과거형이에요.",
              "대부분 동사는 뒤에 -ed를 붙여 과거형을 만들어요. visit → visited, play → played, watch → watched.",
              "모양이 바뀌는 동사도 있어요. go → went, eat → ate, see → saw, buy → bought, do → did."
            ],
            "pattern": [
              { "en": "What did you do last weekend?", "ko": "지난 주말에 뭐 했어?" },
              { "en": "I visited my uncle.", "ko": "삼촌을 방문했어." },
              { "en": "I went to Jeju-do.", "ko": "제주도에 갔어." },
              { "en": "It was fun.", "ko": "재미있었어." }
            ],
            "tips": [
              "-ed는 ‘t/d/id’ 소리가 나요. played는 ‘플레이드’, visited는 ‘비지티드’처럼 읽어요.",
              "과거를 물을 때 did를 넣었으면 동사는 원형! What did you eat? (O) What did you ate? (X)"
            ],
            "mistakes": [
              "What did you do? 에서 do를 did로 바꿔 What did you did? 라고 하면 틀려요.",
              "play는 y로 끝나지만 모음(a)+y라서 그냥 played 예요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What did you do last weekend?", "ko": "지난 주말에 뭐 했어?" },
            { "who": "B", "en": "I visited my uncle in Jeju-do.", "ko": "제주도에 계신 삼촌을 방문했어." },
            { "who": "A", "en": "Wow! What did you do there?", "ko": "와! 거기서 뭐 했어?" },
            { "who": "B", "en": "I went to the beach and saw dolphins.", "ko": "바다에 갔고 돌고래도 봤어." },
            { "who": "A", "en": "That sounds great!", "ko": "정말 재미있었겠다!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What did you do last weekend?\"", "options": ["I visited my uncle.", "I visit my uncle.", "I will visit my uncle.", "I'm visiting my uncle."], "answer": 0, "why": "지난 일을 물었으니 과거형 visited로 답해요." },
            { "type": "fill", "prompt": "빈칸에 go의 과거형을 써요.", "q": "I ____ to Jeju-do.", "qKo": "나는 제주도에 갔어.", "hint": "w…", "accept": ["went"], "answer": "went", "why": "go의 과거형은 went 예요." },
            { "type": "mc", "prompt": "visit의 과거형을 골라요.", "q": "visit + ed = ?", "options": ["visited", "visits", "visiting", "visit"], "answer": 0, "why": "visit + ed = visited 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "나는 지난 일요일에 축구를 했어.", "words": ["I", "played", "soccer", "last", "Sunday."], "answer": "I played soccer last Sunday.", "why": "I + played + soccer + last Sunday 순서예요." },
            { "type": "mc", "prompt": "과거형이 바르게 짝지어진 것을 골라요.", "q": "동사 - 과거형", "options": ["eat - ate", "go - goed", "see - seed", "buy - buyed"], "answer": 0, "why": "eat → ate, go → went, see → saw, buy → bought 예요." }
          ]
        },
        {
          "id": "g5u9", "no": 9, "area": "과거·길 안내",
          "title": "Go straight and turn left. 길 안내",
          "sub": "Where is the post office? · Go straight and turn left. · It's on your right.",
          "goal": "장소를 묻고, 위치와 가는 길을 안내할 수 있어요.",
          "expressions": [
            { "en": "Where is the post office?", "ko": "우체국이 어디 있니?", "tip": "장소를 물을 때 Where is + the + 장소?" },
            { "en": "Go straight and turn left.", "ko": "똑바로 가서 왼쪽으로 돌아.", "tip": "길 안내: Go straight. / Turn left. / Turn right." },
            { "en": "It's on your right.", "ko": "오른쪽에 있어.", "tip": "걸어가는 사람 기준 ‘오른쪽에’는 on your right." }
          ],
          "videos": [
            { "id": "DgDx5hMY6q0", "title": "5단원 Go straight and turn left (1,2차시) — 길 찾기 / Direction", "ch": "김켈리 Kellyfornia", "ep": "초등 5학년 영어", "embed": true },
            { "id": "WwLO46Nin5M", "title": "6학년 영어 / Where Is the Post Office?", "ch": "온학교", "ep": "2023.05.26 (EBS 온학교)", "embed": true }
          ],
          "words": [
            { "en": "post office", "ko": "우체국", "ex": "Where is the post office?", "exKo": "우체국이 어디 있니?" },
            { "en": "bank", "ko": "은행", "ex": "The bank is next to the post office.", "exKo": "은행은 우체국 옆에 있어." },
            { "en": "library", "ko": "도서관", "ex": "Go straight to the library.", "exKo": "도서관까지 똑바로 가." },
            { "en": "museum", "ko": "박물관", "ex": "The museum is behind the park.", "exKo": "박물관은 공원 뒤에 있어." },
            { "en": "supermarket", "ko": "슈퍼마켓", "ex": "It's on your left.", "exKo": "왼쪽에 있어." },
            { "en": "hospital", "ko": "병원", "ex": "Turn right at the hospital.", "exKo": "병원에서 오른쪽으로 돌아." },
            { "en": "corner", "ko": "모퉁이", "ex": "Turn left at the corner.", "exKo": "모퉁이에서 왼쪽으로 돌아." },
            { "en": "straight", "ko": "곧장, 똑바로", "ex": "Go straight.", "exKo": "똑바로 가." },
            { "en": "left", "ko": "왼쪽", "ex": "Turn left.", "exKo": "왼쪽으로 돌아." },
            { "en": "right", "ko": "오른쪽", "ex": "It's on your right.", "exKo": "오른쪽에 있어." }
          ],
          "grammar": {
            "title": "Where is ~? · Go straight · Turn left/right",
            "explain": [
              "장소를 물을 때 Where is the + 장소? 예: Where is the post office?",
              "길을 안내할 때는 Go straight.(똑바로 가) Turn left.(왼쪽으로 돌아) Turn right.(오른쪽으로 돌아) 를 써요.",
              "‘~ 옆에’는 next to, ‘~ 앞에’는 in front of, ‘~ 뒤에’는 behind 예요."
            ],
            "pattern": [
              { "en": "Where is the post office?", "ko": "우체국이 어디 있니?" },
              { "en": "Go straight and turn left.", "ko": "똑바로 가서 왼쪽으로 돌아." },
              { "en": "It's on your right.", "ko": "오른쪽에 있어." },
              { "en": "It's next to the bank.", "ko": "은행 옆에 있어." }
            ],
            "tips": [
              "교차로·모퉁이에서 방향을 바꿀 때는 at을 써요. Turn left at the corner.",
              "left(왼쪽)와 right(오른쪽)를 헷갈리지 않게 손으로 가리키며 익혀요."
            ],
            "mistakes": [
              "Go straight and turn left. 에서 and 대신 to를 쓰면 안 돼요. ‘가서 ~해’는 and로 이어요.",
              "It's on your right. 에서 on을 빼고 It's your right. 라고 하면 위치 설명이 안 돼요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Excuse me. Where is the post office?", "ko": "실례해요. 우체국이 어디 있어요?" },
            { "who": "B", "en": "Go straight and turn left at the bank.", "ko": "똑바로 가서 은행에서 왼쪽으로 도세요." },
            { "who": "A", "en": "Is it next to the museum?", "ko": "박물관 옆에 있어요?" },
            { "who": "B", "en": "Yes, it's on your right.", "ko": "네, 오른쪽에 있어요." },
            { "who": "A", "en": "Thank you very much!", "ko": "정말 고마워요!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘똑바로 가서 왼쪽으로 돌아.’를 영어로", "options": ["Go straight and turn left.", "Go straight and turn right.", "Turn left and go straight?", "Go left and turn straight."], "answer": 0, "why": "Go straight + and + turn left 순서예요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "Turn ____ at the corner.", "qKo": "모퉁이에서 오른쪽으로 돌아.", "hint": "r…", "accept": ["right"], "answer": "right", "why": "‘오른쪽’은 right 예요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: Where is the bank? (우체국 옆에 있어)  →  B: ______", "options": ["It's next to the post office.", "It's on the post office.", "It's a bank.", "Go straight."], "answer": 0, "why": "‘~ 옆에’는 next to 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "똑바로 가서 왼쪽으로 돌아.", "words": ["Go", "straight", "and", "turn", "left."], "answer": "Go straight and turn left.", "why": "Go straight + and + turn left 순서예요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘그것은 네 왼쪽에 있어.’를 영어로", "options": ["It's on your left.", "It's on you left.", "It's in your left.", "It's your left."], "answer": 0, "why": "‘네 왼쪽에’는 on your left 예요." }
          ]
        },
        {
          "id": "g5u10", "no": 10, "area": "일상·빈도",
          "title": "always / usually / sometimes 하루 일과와 빈도",
          "sub": "I always get up at seven. · I usually walk to school. · I sometimes play games.",
          "goal": "얼마나 자주 하는지 빈도부사로 말할 수 있어요.",
          "expressions": [
            { "en": "I always get up at seven.", "ko": "나는 항상 7시에 일어나.", "tip": "always(항상)는 100%예요." },
            { "en": "I usually walk to school.", "ko": "나는 보통 걸어서 학교에 가.", "tip": "usually는 ‘보통, 대개’라는 뜻이에요." },
            { "en": "I sometimes play games after school.", "ko": "나는 방과 후에 가끔 게임을 해.", "tip": "sometimes(가끔)는 50%, never(전혀)는 0%예요." }
          ],
          "videos": [
            { "id": "t4XrvUlI0Yk", "title": "5학년 영어 / 2. What Do You Do on Weekends?", "ch": "온학교", "ep": "2023.05.19 (EBS 온학교)", "embed": true },
            { "id": "8-oDikuv2Vw", "title": "초6 영어수업 EP2 | How Often Do You...? 빈도와 횟수 말하기", "ch": "영어수다", "ep": "초6 영어수업", "embed": true }
          ],
          "words": [
            { "en": "always", "ko": "항상", "ex": "I always brush my teeth.", "exKo": "나는 항상 양치를 해." },
            { "en": "usually", "ko": "보통, 대개", "ex": "I usually walk to school.", "exKo": "나는 보통 걸어서 학교에 가." },
            { "en": "often", "ko": "자주", "ex": "I often read books.", "exKo": "나는 자주 책을 읽어." },
            { "en": "sometimes", "ko": "가끔", "ex": "I sometimes play games.", "exKo": "나는 가끔 게임을 해." },
            { "en": "never", "ko": "전혀 ~않다", "ex": "I never eat candy.", "exKo": "나는 사탕을 전혀 안 먹어." },
            { "en": "after school", "ko": "방과 후에", "ex": "I play soccer after school.", "exKo": "나는 방과 후에 축구를 해." },
            { "en": "brush teeth", "ko": "이를 닦다", "ex": "I brush my teeth.", "exKo": "나는 이를 닦아." },
            { "en": "get up", "ko": "일어나다", "ex": "I get up at seven.", "exKo": "나는 7시에 일어나." },
            { "en": "walk", "ko": "걷다", "ex": "I walk to school.", "exKo": "나는 걸어서 학교에 가." },
            { "en": "every day", "ko": "매일", "ex": "I read every day.", "exKo": "나는 매일 읽어." }
          ],
          "grammar": {
            "title": "빈도부사 always / usually / often / sometimes / never",
            "explain": [
              "얼마나 자주 하는지 말할 때 빈도부사를 써요. always(항상) → usually(보통) → often(자주) → sometimes(가끔) → never(전혀 안).",
              "빈도부사는 보통 일반동사 앞에 와요. I always get up at seven.",
              "be동사와 함께 쓸 때는 be동사 뒤에 와요. I am always happy."
            ],
            "pattern": [
              { "en": "I always get up at seven.", "ko": "나는 항상 7시에 일어나." },
              { "en": "I usually walk to school.", "ko": "나는 보통 걸어서 학교에 가." },
              { "en": "I sometimes play games.", "ko": "나는 가끔 게임을 해." },
              { "en": "I never eat candy.", "ko": "나는 사탕을 전혀 안 먹어." }
            ],
            "tips": [
              "순서대로 외워요: always(100%) > usually(80%) > often(60%) > sometimes(50%) > never(0%)",
              "How often do you ~? 는 ‘얼마나 자주 ~해?’라는 질문이에요."
            ],
            "mistakes": [
              "I get always up at seven. (X) → 빈도부사는 동사 앞! I always get up at seven.",
              "never를 쓰면 not을 또 쓰지 않아요. I never don't eat candy. (X)"
            ]
          },
          "dialog": [
            { "who": "A", "en": "What do you do after school?", "ko": "방과 후에 뭐 해?" },
            { "who": "B", "en": "I usually do my homework.", "ko": "보통 숙제를 해." },
            { "who": "A", "en": "How often do you play soccer?", "ko": "축구는 얼마나 자주 해?" },
            { "who": "B", "en": "I sometimes play soccer with my friends.", "ko": "가끔 친구들과 축구를 해." },
            { "who": "A", "en": "I always play soccer on Saturday!", "ko": "나는 토요일마다 항상 축구를 해!" },
            { "who": "B", "en": "Cool! Let's play together!", "ko": "멋지다! 같이 하자!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 빈도부사를 골라요.", "q": "‘나는 보통 걸어서 학교에 간다.’ — ‘보통’", "options": ["usually", "always", "never", "sometimes"], "answer": 0, "why": "‘보통, 대개’는 usually 예요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 빈도부사를 써요.", "q": "I ____ eat breakfast.", "qKo": "나는 항상 아침을 먹어.", "hint": "a…", "accept": ["always"], "answer": "always", "why": "‘항상’은 always 예요." },
            { "type": "mc", "prompt": "알맞은 빈도부사를 골라요.", "q": "‘전혀 ~않다’라는 뜻은?", "options": ["never", "often", "usually", "always"], "answer": 0, "why": "never가 ‘전혀 ~않다’예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "나는 보통 걸어서 학교에 가.", "words": ["I", "usually", "walk", "to", "school."], "answer": "I usually walk to school.", "why": "I + usually + 동사 walk + to school 순서예요." },
            { "type": "mc", "prompt": "빈도부사가 바르게 들어간 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["I always get up at seven.", "I get always up at seven.", "I get up always at seven.", "Always I get up at seven."], "answer": 0, "why": "빈도부사는 일반동사 앞에 와요. I always get up at seven." }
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
      "tagline": "중학 영어로 이어지는 문장·문법 — 과거·비교·미래",
      "areas": [
        { "name": "학년·건강·조언", "color": "#16A36A" },
        { "name": "날짜·행사", "color": "#D6457A" },
        { "name": "길·교통", "color": "#0F8F8F" },
        { "name": "제안·외모·성격", "color": "#7B3FD8" },
        { "name": "비교·과거", "color": "#C2410C" },
        { "name": "환경·규칙·꿈", "color": "#0EA5C6" }
      ],
      "units": [
        {
          "id": "g6u1", "no": 1, "area": "학년·건강·조언",
          "title": "I'm in the sixth grade. 학년과 새해 목표",
          "sub": "What grade are you in? · I'm in the sixth grade. · I'm going to study hard.",
          "goal": "학년을 묻고 답하고, 앞으로의 목표를 말할 수 있어요.",
          "expressions": [
            { "en": "What grade are you in?", "ko": "몇 학년이야?", "tip": "학년을 물을 때 What grade are you in? 이에요." },
            { "en": "I'm in the sixth grade.", "ko": "나는 6학년이야.", "tip": "대답: I'm in the + 서수 + grade." },
            { "en": "I'm going to study hard.", "ko": "열심히 공부할 거야.", "tip": "목표·계획은 be going to + 동사로 말해요." }
          ],
          "videos": [
            { "id": "woYCbfrl7Gc", "title": "6학년 영어 / 1. I'm in the Sixth grade.", "ch": "온학교", "ep": "2023.04.07 (EBS 온학교)", "embed": true },
            { "id": "I0WVnoZVHok", "title": "[영어에 반하다] 너는 몇 학년이니?", "ch": "EBS ENGLISH", "ep": "영어에 반하다 @초등6", "embed": false }
          ],
          "words": [
            { "en": "grade", "ko": "학년", "ex": "What grade are you in?", "exKo": "몇 학년이야?" },
            { "en": "sixth", "ko": "여섯 번째의", "ex": "I'm in the sixth grade.", "exKo": "나는 6학년이야." },
            { "en": "elementary school", "ko": "초등학교", "ex": "I go to Hanguk Elementary School.", "exKo": "나는 한국초등학교에 다녀." },
            { "en": "goal", "ko": "목표", "ex": "What is your goal?", "exKo": "네 목표는 뭐야?" },
            { "en": "study", "ko": "공부하다", "ex": "I'm going to study hard.", "exKo": "열심히 공부할 거야." },
            { "en": "hard", "ko": "열심히", "ex": "I study hard every day.", "exKo": "나는 매일 열심히 공부해." },
            { "en": "practice", "ko": "연습하다", "ex": "I'm going to practice every day.", "exKo": "매일 연습할 거야." },
            { "en": "kind", "ko": "친절한", "ex": "I'm going to be kind to my friends.", "exKo": "친구들에게 친절할 거야." },
            { "en": "healthy", "ko": "건강한", "ex": "I want to be healthy.", "exKo": "나는 건강해지고 싶어." },
            { "en": "start", "ko": "시작하다", "ex": "The new school year starts in March.", "exKo": "새 학년은 3월에 시작해." }
          ],
          "grammar": {
            "title": "What grade are you in? · I'm in the ~ grade · be going to",
            "explain": [
              "‘몇 학년이야?’는 What grade are you in? 이에요. in을 빼먹지 않도록 해요.",
              "대답은 I'm in the sixth grade. 처럼 in the + 서수 + grade. 6학년 = sixth grade.",
              "앞으로의 목표나 계획은 I'm going to + 동사 로 말해요. I'm going to study hard."
            ],
            "pattern": [
              { "en": "What grade are you in?", "ko": "몇 학년이야?" },
              { "en": "I'm in the sixth grade.", "ko": "나는 6학년이야." },
              { "en": "I'm going to study hard.", "ko": "열심히 공부할 거야." },
              { "en": "I'm going to be kind.", "ko": "친절할 거야." }
            ],
            "tips": [
              "서수: first(1) second(2) third(3) fourth(4) fifth(5) sixth(6)",
              "be going to 뒤에는 꼭 동사 원형이 와요. I'm going to study."
            ],
            "mistakes": [
              "What grade are you in? 에서 in을 빼고 What grade are you? 라고 하면 어색해요.",
              "I'm going to study. 에서 am(I'm)을 빼면 틀려요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Hi, Mina! What grade are you in?", "ko": "안녕, 미나! 몇 학년이야?" },
            { "who": "B", "en": "I'm in the sixth grade. How about you?", "ko": "나는 6학년이야. 너는?" },
            { "who": "A", "en": "Me too. What's your goal this year?", "ko": "나도. 올해 목표가 뭐야?" },
            { "who": "B", "en": "I'm going to study English hard.", "ko": "영어를 열심히 공부할 거야." },
            { "who": "A", "en": "Great! Let's practice together.", "ko": "좋아! 같이 연습하자." },
            { "who": "B", "en": "Okay!", "ko": "좋아!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What grade are you in?\"", "options": ["I'm in the sixth grade.", "I'm six years old.", "I'm from Korea.", "It's Tuesday."], "answer": 0, "why": "학년을 물었으니 I'm in the + 서수 + grade 로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 서수를 써요.", "q": "I'm in the ____ grade.", "qKo": "나는 6학년이야.", "hint": "s…", "accept": ["sixth", "6th"], "answer": "sixth", "why": "여섯 번째는 sixth 예요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘나는 열심히 공부할 거야.’를 영어로", "options": ["I'm going to study hard.", "I'm going to studying hard.", "I study hard going.", "I'm going study hard."], "answer": 0, "why": "be going to + 동사원형 study + hard 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "몇 학년이야?", "words": ["What", "grade", "are", "you", "in?"], "answer": "What grade are you in?", "why": "What + grade + are + you + in? 순서로 물어요." },
            { "type": "mc", "prompt": "문법에 맞는 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["I'm going to be kind.", "I'm going to kind.", "I'm going be kind.", "I going to be kind."], "answer": 0, "why": "I'm + going to + 동사원형 be + kind 순서예요." }
          ]
        },
        {
          "id": "g6u2", "no": 2, "area": "학년·건강·조언",
          "title": "What's wrong? · You should ~ 아픈 곳과 조언",
          "sub": "What's wrong? · I have a cold. · You should see a doctor.",
          "goal": "아픈 증상을 말하고, 친구에게 조언할 수 있어요.",
          "expressions": [
            { "en": "What's wrong?", "ko": "왜 그래? / 어디 아파?", "tip": "아파 보이는 친구에게 묻는 말이에요." },
            { "en": "I have a cold.", "ko": "나 감기 걸렸어.", "tip": "증상: I have a headache / a fever / a toothache." },
            { "en": "You should see a doctor.", "ko": "병원에 가 보는 게 좋겠어.", "tip": "should + 동사원형: ‘~하는 게 좋겠어’ 조언할 때 써요." }
          ],
          "videos": [
            { "id": "sdkR_Wq_--w", "title": "6학년 영어 / 2. I have a headache.", "ch": "온학교", "ep": "2023.04.28 (EBS 온학교)", "embed": true },
            { "id": "MKhv_SaGvYA", "title": "[영어에 반하다] 저 감기 걸렸어요", "ch": "EBS ENGLISH", "ep": "영어에 반하다 @초등6", "embed": false }
          ],
          "words": [
            { "en": "cold", "ko": "감기", "ex": "I have a cold.", "exKo": "나 감기 걸렸어." },
            { "en": "headache", "ko": "머리 아픔", "ex": "I have a headache.", "exKo": "나는 머리가 아파." },
            { "en": "fever", "ko": "열", "ex": "She has a fever.", "exKo": "그녀는 열이 나." },
            { "en": "toothache", "ko": "이가 아픔", "ex": "I have a toothache.", "exKo": "나는 이가 아파." },
            { "en": "stomachache", "ko": "배가 아픔", "ex": "He has a stomachache.", "exKo": "그는 배가 아파." },
            { "en": "should", "ko": "~하는 게 좋겠다", "ex": "You should rest.", "exKo": "쉬는 게 좋겠어." },
            { "en": "doctor", "ko": "의사", "ex": "You should see a doctor.", "exKo": "의사에게 진찰받는 게 좋겠어." },
            { "en": "medicine", "ko": "약", "ex": "Take this medicine.", "exKo": "이 약을 먹어." },
            { "en": "rest", "ko": "쉬다", "ex": "You should rest at home.", "exKo": "집에서 쉬는 게 좋겠어." },
            { "en": "hurt", "ko": "아프다, 다치다", "ex": "My leg hurts.", "exKo": "내 다리가 아파." }
          ],
          "grammar": {
            "title": "What's wrong? · I have a ~ · You should + 동사원형",
            "explain": [
              "‘어디 아파?’는 What's wrong? 이에요. What's = What is.",
              "아픈 증상은 I have + 병명. I have a cold. / I have a headache. / I have a fever.",
              "조언할 때는 You should + 동사 원형. You should see a doctor. / You should rest."
            ],
            "pattern": [
              { "en": "What's wrong?", "ko": "왜 그래? / 어디 아파?" },
              { "en": "I have a cold.", "ko": "나 감기 걸렸어." },
              { "en": "I have a headache.", "ko": "나는 머리가 아파." },
              { "en": "You should see a doctor.", "ko": "의사에게 진찰받는 게 좋겠어." }
            ],
            "tips": [
              "증상은 I have a + 아픈 곳. headache, toothache, stomachache는 단어 끝에 ache(아픔)가 붙어요.",
              "should 뒤에는 동사 원형! should sees(X) / should see(O)"
            ],
            "mistakes": [
              "I have cold. 처럼 a를 빼면 어색해요. I have a cold.",
              "You should to see a doctor. 처럼 to를 넣지 않아요. should + 동사원형."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What's wrong?", "ko": "왜 그래? 어디 아파?" },
            { "who": "B", "en": "I have a headache and a fever.", "ko": "머리가 아프고 열이 나." },
            { "who": "A", "en": "You should see a doctor.", "ko": "의사에게 진찰받는 게 좋겠어." },
            { "who": "B", "en": "Yes, I will. Thank you.", "ko": "응, 그럴게. 고마워." },
            { "who": "A", "en": "You should rest at home, too.", "ko": "집에서 쉬는 것도 좋겠어." },
            { "who": "B", "en": "I will.", "ko": "그럴게." }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What's wrong?\"", "options": ["I have a cold.", "I'm in the sixth grade.", "It's on Friday.", "Yes, I do."], "answer": 0, "why": "아픈 곳을 물었으니 I have + 증상으로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 동사를 써요.", "q": "You should ____ a doctor.", "qKo": "의사에게 진찰받는 게 좋겠어.", "hint": "s…", "accept": ["see"], "answer": "see", "why": "should 뒤에는 동사 원형 see를 써요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘나는 머리가 아파.’를 영어로", "options": ["I have a headache.", "I have a toothache.", "I have a cold.", "I have a fever."], "answer": 0, "why": "머리가 아픈 것은 headache 예요. head(머리) + ache(아픔)" },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "집에서 쉬는 게 좋겠어.", "words": ["You", "should", "rest", "at", "home."], "answer": "You should rest at home.", "why": "You + should + 동사원형 rest + at home 순서예요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: I have a fever. (의사에게 가 보라고 조언해요)  →  B: ______", "options": ["You should see a doctor.", "I have a fever, too.", "Yes, it is.", "You shouldn't see a doctor."], "answer": 0, "why": "조언은 You should + 동사원형으로 말해요." }
          ]
        },
        {
          "id": "g6u3", "no": 3, "area": "날짜·행사",
          "title": "When is ~? · It's on May 5th. 날짜와 행사",
          "sub": "When is Children's Day? · It's on May 5th. · What's the date today?",
          "goal": "날짜를 말하고, 기념일이 언제인지 묻고 답할 수 있어요.",
          "expressions": [
            { "en": "When is Children's Day?", "ko": "어린이날이 언제야?", "tip": "행사·기념일이 언제인지 물어요." },
            { "en": "It's on May 5th.", "ko": "5월 5일이야.", "tip": "날짜 앞에는 on, 달 이름은 첫 글자 대문자!" },
            { "en": "What's the date today?", "ko": "오늘 며칠이야?", "tip": "오늘 날짜를 물을 때 써요. It's March 1st." }
          ],
          "videos": [
            { "id": "Lqrz6TteAcM", "title": "6학년 영어 / When Is the Club Festival?", "ch": "온학교", "ep": "2023.05.12 (EBS 온학교)", "embed": true },
            { "id": "ydO6j_zygII", "title": "초6 영어수업 EP8 | When Is Your Birthday? 생일과 날짜 말하기", "ch": "영어수다", "ep": "초6 영어수업", "embed": true }
          ],
          "words": [
            { "en": "date", "ko": "날짜", "ex": "What's the date today?", "exKo": "오늘 며칠이야?" },
            { "en": "birthday", "ko": "생일", "ex": "When is your birthday?", "exKo": "네 생일은 언제니?" },
            { "en": "February", "ko": "2월", "ex": "It's on February 14th.", "exKo": "2월 14일이야." },
            { "en": "March", "ko": "3월", "ex": "School starts on March 1st.", "exKo": "학교는 3월 1일에 시작해." },
            { "en": "May", "ko": "5월", "ex": "Children's Day is on May 5th.", "exKo": "어린이날은 5월 5일이야." },
            { "en": "June", "ko": "6월", "ex": "It's on June 6th.", "exKo": "6월 6일이야." },
            { "en": "August", "ko": "8월", "ex": "It's very hot in August.", "exKo": "8월에는 아주 더워." },
            { "en": "September", "ko": "9월", "ex": "It's on September 10th.", "exKo": "9월 10일이야." },
            { "en": "October", "ko": "10월", "ex": "It's on October 3rd.", "exKo": "10월 3일이야." },
            { "en": "December", "ko": "12월", "ex": "It's on December 25th.", "exKo": "12월 25일이야." }
          ],
          "grammar": {
            "title": "When is ~? · It's on + 월 + 일(서수)",
            "explain": [
              "행사가 언제인지 물을 때 When is + 행사? 예: When is Children's Day?",
              "대답은 It's on + 달 + 날짜. It's on May 5th. 날짜 앞에는 on을 써요.",
              "날짜는 서수로 읽어요. 1st(first), 2nd(second), 3rd(third), 4th(fourth)... 5th는 fifth!"
            ],
            "pattern": [
              { "en": "When is Children's Day?", "ko": "어린이날이 언제야?" },
              { "en": "It's on May 5th.", "ko": "5월 5일이야." },
              { "en": "When is your birthday?", "ko": "네 생일은 언제니?" },
              { "en": "It's on June 10th.", "ko": "6월 10일이야." }
            ],
            "tips": [
              "12달: January, February, March, April, May, June, July, August, September, October, November, December",
              "서수: 1st(first) 2nd(second) 3rd(third) 4th(fourth) 5th(fifth) 10th(tenth) 20th(twentieth)"
            ],
            "mistakes": [
              "It's in May 5th. (X) → 날짜에는 on! It's on May 5th.",
              "5th를 ‘fiveth’라고 읽지 않아요. 5번째는 fifth 예요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "When is Children's Day?", "ko": "어린이날이 언제야?" },
            { "who": "B", "en": "It's on May 5th.", "ko": "5월 5일이야." },
            { "who": "A", "en": "When is your birthday?", "ko": "네 생일은 언제니?" },
            { "who": "B", "en": "It's on September 10th. How about you?", "ko": "9월 10일이야. 너는?" },
            { "who": "A", "en": "It's on December 25th!", "ko": "12월 25일이야!" },
            { "who": "B", "en": "Wow, on Christmas Day!", "ko": "와, 크리스마스에!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "\"When is Children's Day?\"의 대답으로", "options": ["It's on May 5th.", "It's in May 5th.", "It's May 5th on.", "It's at May 5th."], "answer": 0, "why": "날짜 앞에는 on을 써요. It's on May 5th." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "It's ____ June 10th.", "qKo": "6월 10일이야.", "hint": "o…", "accept": ["on"], "answer": "on", "why": "날짜 앞에는 on을 써요." },
            { "type": "mc", "prompt": "바르게 읽은 것을 골라요.", "q": "5th (5번째)를 영어로", "options": ["fifth", "fiveth", "five", "fivth"], "answer": 0, "why": "5번째는 fifth 예요. five가 아니에요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "네 생일은 언제니?", "words": ["When", "is", "your", "birthday?"], "answer": "When is your birthday?", "why": "When + is + your birthday? 순서로 물어요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘12월 25일이야.’를 영어로", "options": ["It's on December 25th.", "It's on December 25st.", "It's in December 25th.", "It's at December 25th."], "answer": 0, "why": "25번째는 25th 예요. 날짜 앞에는 on!" }
          ]
        },
        {
          "id": "g6u4", "no": 4, "area": "길·교통",
          "title": "How can I get to ~? 길 찾기와 교통수단",
          "sub": "How can I get to the museum? · Take bus number 5. · Get off at the museum.",
          "goal": "목적지까지 가는 길과 교통수단을 묻고 답할 수 있어요.",
          "expressions": [
            { "en": "How can I get to the museum?", "ko": "박물관에 어떻게 가?", "tip": "목적지 가는 방법을 물을 때 How can I get to + 장소?" },
            { "en": "Take bus number 5.", "ko": "5번 버스를 타.", "tip": "교통수단: Take the subway / Take a taxi / Walk." },
            { "en": "Get off at the museum.", "ko": "박물관에서 내려.", "tip": "내릴 때는 get off at + 장소." }
          ],
          "videos": [
            { "id": "WwLO46Nin5M", "title": "6학년 영어 / Where Is the Post Office?", "ch": "온학교", "ep": "2023.05.26 (EBS 온학교)", "embed": true },
            { "id": "sfnEiphE7OM", "title": "초6 영어수업 EP5 | How Do You Go to School? 교통수단과 등하교 길 말하기", "ch": "영어수다", "ep": "초6 영어수업", "embed": true }
          ],
          "words": [
            { "en": "get to", "ko": "~에 도착하다, 가다", "ex": "How can I get to the museum?", "exKo": "박물관에 어떻게 가?" },
            { "en": "museum", "ko": "박물관", "ex": "The museum is near the station.", "exKo": "박물관은 역 근처에 있어." },
            { "en": "station", "ko": "역", "ex": "Get off at the station.", "exKo": "역에서 내려." },
            { "en": "bus", "ko": "버스", "ex": "Take bus number 5.", "exKo": "5번 버스를 타." },
            { "en": "subway", "ko": "지하철", "ex": "I go to school by subway.", "exKo": "나는 지하철로 학교에 가." },
            { "en": "taxi", "ko": "택시", "ex": "Let's take a taxi.", "exKo": "택시를 타자." },
            { "en": "take", "ko": "타다", "ex": "Take the bus.", "exKo": "버스를 타." },
            { "en": "get off", "ko": "~에서 내리다", "ex": "Get off at City Hall.", "exKo": "시청에서 내려." },
            { "en": "near", "ko": "~ 근처에", "ex": "It's near the bank.", "exKo": "은행 근처에 있어." },
            { "en": "walk", "ko": "걷다", "ex": "I walk to school.", "exKo": "나는 걸어서 학교에 가." }
          ],
          "grammar": {
            "title": "How can I get to ~? · Take the ~ · by + 교통수단",
            "explain": [
              "가는 방법을 물을 때 How can I get to + 장소? 예: How can I get to the museum?",
              "교통수단을 말할 때는 Take the bus / Take the subway / Take a taxi. 타고 내릴 때는 Get on / Get off.",
              "‘~를 타고 간다’는 by + 교통수단. I go to school by bus. (걸어가면 on foot)"
            ],
            "pattern": [
              { "en": "How can I get to the museum?", "ko": "박물관에 어떻게 가?" },
              { "en": "Take bus number 5.", "ko": "5번 버스를 타." },
              { "en": "Get off at the museum.", "ko": "박물관에서 내려." },
              { "en": "I go to school by subway.", "ko": "나는 지하철로 학교에 가." }
            ],
            "tips": [
              "by bus, by subway, by taxi, by car — by 뒤에는 a/the를 붙이지 않아요.",
              "‘~에서 내리다’는 get off at + 장소. Get off at the bank."
            ],
            "mistakes": [
              "I go to school by a bus. (X) → by bus. by 뒤에는 a를 붙이지 않아요.",
              "How can I get to the museum? 에서 to를 빼면 틀려요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Excuse me. How can I get to the museum?", "ko": "실례해요. 박물관에 어떻게 가요?" },
            { "who": "B", "en": "Take bus number 5 and get off at City Hall.", "ko": "5번 버스를 타고 시청에서 내리세요." },
            { "who": "A", "en": "Is it near the station?", "ko": "역 근처에 있나요?" },
            { "who": "B", "en": "Yes. It's next to the station.", "ko": "네. 역 옆에 있어요." },
            { "who": "A", "en": "Thank you!", "ko": "고마워요!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"How can I get to the museum?\"", "options": ["Take bus number 5.", "It's a museum.", "Yes, you can.", "I'm in the sixth grade."], "answer": 0, "why": "가는 방법을 물었으니 타는 버스·지하철로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "I go to school ____ subway.", "qKo": "나는 지하철로 학교에 가.", "hint": "b…", "accept": ["by"], "answer": "by", "why": "‘~를 타고’는 by + 교통수단이에요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘박물관에서 내려.’를 영어로", "options": ["Get off at the museum.", "Get on at the museum.", "Take off the museum.", "Get off to the museum."], "answer": 0, "why": "‘~에서 내리다’는 get off at + 장소 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "박물관에 어떻게 가?", "words": ["How", "can", "I", "get", "to", "the", "museum?"], "answer": "How can I get to the museum?", "why": "How + can + I + get to + 장소 순서예요." },
            { "type": "mc", "prompt": "바른 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["I go to school by bus.", "I go to school by a bus.", "I go to school by the bus.", "I go to school on bus."], "answer": 0, "why": "by 뒤에는 a/the 없이 교통수단만 써요. by bus" }
          ]
        },
        {
          "id": "g6u5", "no": 5, "area": "제안·외모·성격",
          "title": "Why don't we ~? · How about ~ing? 권유하고 제안하기",
          "sub": "Why don't we go swimming? · How about playing soccer? · Sounds good!",
          "goal": "친구에게 함께 하자고 제안하고, 받아들이거나 거절할 수 있어요.",
          "expressions": [
            { "en": "Why don't we go swimming?", "ko": "수영하러 가는 게 어때?", "tip": "Why don't we + 동사원형? : 같이 하자고 제안할 때 써요." },
            { "en": "How about playing soccer?", "ko": "축구하는 게 어때?", "tip": "How about + 동사-ing? : ~하는 건 어때?" },
            { "en": "Sounds good! / Sorry, I can't.", "ko": "좋아! / 미안, 안 돼.", "tip": "제안을 받아들이거나 거절할 때 써요." }
          ],
          "videos": [
            { "id": "OYuGhY4djes", "title": "6학년 영어(11월 11일) — 제안하고 답하는 표현 익히기", "ch": "온학교", "ep": "EBS 온학교", "embed": true },
            { "id": "quFzb4xL8Lg", "title": "6학년 영어 / 3. Let's go swimming", "ch": "온학교", "ep": "2023.11.03 (EBS 온학교)", "embed": true }
          ],
          "words": [
            { "en": "why", "ko": "왜", "ex": "Why don't we rest?", "exKo": "우리 쉬는 게 어때?" },
            { "en": "idea", "ko": "생각, 아이디어", "ex": "Good idea!", "exKo": "좋은 생각이야!" },
            { "en": "sounds", "ko": "좋게 들리다", "ex": "That sounds good.", "exKo": "좋게 들리네." },
            { "en": "together", "ko": "함께", "ex": "Let's play together.", "exKo": "함께 놀자." },
            { "en": "join", "ko": "함께하다, 참여하다", "ex": "Join us!", "exKo": "우리랑 같이 해!" },
            { "en": "invite", "ko": "초대하다", "ex": "I want to invite you.", "exKo": "너를 초대하고 싶어." },
            { "en": "free", "ko": "시간이 있는, 한가한", "ex": "Are you free this afternoon?", "exKo": "오늘 오후에 시간 있어?" },
            { "en": "afternoon", "ko": "오후", "ex": "See you this afternoon!", "exKo": "오늘 오후에 보자!" },
            { "en": "swimming", "ko": "수영", "ex": "Let's go swimming.", "exKo": "수영하러 가자." },
            { "en": "movie", "ko": "영화", "ex": "How about watching a movie?", "exKo": "영화 보는 게 어때?" }
          ],
          "grammar": {
            "title": "Why don't we ~? · How about ~ing? · Let's ~",
            "explain": [
              "함께 하자고 제안할 때 Why don't we + 동사 원형? 을 써요. Why don't we go swimming?",
              "How about 다음에는 동사-ing를 써요. How about playing soccer? / How about watching a movie?",
              "Let's + 동사 원형 도 제안할 때 많이 써요. Let's go!"
            ],
            "pattern": [
              { "en": "Why don't we go swimming?", "ko": "수영하러 가는 게 어때?" },
              { "en": "How about playing soccer?", "ko": "축구하는 게 어때?" },
              { "en": "Let's play together.", "ko": "함께 놀자." },
              { "en": "Sounds good! / Sorry, I can't.", "ko": "좋아! / 미안, 안 돼." }
            ],
            "tips": [
              "How about 뒤에는 꼭 -ing! How about play soccer?(X) → How about playing soccer?(O)",
              "제안을 받을 때는 Good idea! / Sure! / Sounds good! 라고 해요."
            ],
            "mistakes": [
              "How about play soccer? 라고 하면 틀려요. about은 전치사라서 뒤에 -ing! playing",
              "Why don't we go? 에서 we를 빼고 Why don't go? 라고 하면 어색해요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Why don't we go swimming this afternoon?", "ko": "오늘 오후에 수영하러 가는 게 어때?" },
            { "who": "B", "en": "Sounds good! How about inviting Mina, too?", "ko": "좋아! 미나도 초대하는 건 어때?" },
            { "who": "A", "en": "Good idea. Is she free this afternoon?", "ko": "좋은 생각이야. 미나는 오늘 오후에 시간 있어?" },
            { "who": "B", "en": "I don't know. Let's call her.", "ko": "모르겠어. 전화해 보자." },
            { "who": "A", "en": "Okay!", "ko": "좋아!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "빈칸에 알맞은 말을 골라요.", "q": "How about ____ soccer? (축구하는 게 어때?)", "options": ["playing", "play", "to play", "plays"], "answer": 0, "why": "How about 뒤에는 동사-ing! playing" },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "Why ____ we go swimming?", "qKo": "수영하러 가는 게 어때?", "hint": "d…", "accept": ["don't", "do not"], "answer": "don't", "why": "제안은 Why don't we + 동사원형 이에요." },
            { "type": "resp", "prompt": "알맞은 대답을 골라요.", "q": "A: How about watching a movie? (좋아!)  →  B: ______", "options": ["Sounds good!", "Yes, it does.", "I'm sorry.", "It's a movie."], "answer": 0, "why": "제안을 받을 때는 Sounds good! 이라고 해요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "수영하러 가는 게 어때?", "words": ["Why", "don't", "we", "go", "swimming?"], "answer": "Why don't we go swimming?", "why": "Why + don't + we + 동사원형 swimming? 순서예요." },
            { "type": "mc", "prompt": "바른 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["Let's play together.", "Let's playing together.", "Let's to play together.", "Let's plays together."], "answer": 0, "why": "Let's 뒤에는 동사 원형 play가 와요." }
          ]
        },
        {
          "id": "g6u6", "no": 6, "area": "제안·외모·성격",
          "title": "What does he look like? 외모와 성격 묘사",
          "sub": "What does he look like? · He has short hair. · He is kind.",
          "goal": "친구의 생김새와 성격을 묘사할 수 있어요.",
          "expressions": [
            { "en": "What does he look like?", "ko": "그는 어떻게 생겼어?", "tip": "외모를 물을 때 What does + he/she + look like?" },
            { "en": "He has short straight hair.", "ko": "그는 짧은 곧은 머리를 가졌어.", "tip": "머리카락·눈처럼 ‘가진 것’은 has + 특징." },
            { "en": "He is tall and kind.", "ko": "그는 키가 크고 친절해.", "tip": "키·성격은 is + 형용사." }
          ],
          "videos": [
            { "id": "xM7Dmc0Uwmw", "title": "6학년 영어 / He has short straight hair", "ch": "온학교", "ep": "2023.06.16 (EBS 온학교)", "embed": true },
            { "id": "RakP8wfdiGI", "title": "초6 영어수업 EP3 | What Does He Look Like? 외모와 성격 묻고 답하기", "ch": "영어수다", "ep": "초6 영어수업", "embed": true }
          ],
          "words": [
            { "en": "look like", "ko": "~처럼 생기다, 보이다", "ex": "What does he look like?", "exKo": "그는 어떻게 생겼어?" },
            { "en": "tall", "ko": "키가 큰", "ex": "She is tall.", "exKo": "그녀는 키가 커." },
            { "en": "short", "ko": "짧은, 키가 작은", "ex": "He is short.", "exKo": "그는 키가 작아." },
            { "en": "long", "ko": "긴", "ex": "She has long hair.", "exKo": "그녀는 머리가 길어." },
            { "en": "curly", "ko": "곱슬의", "ex": "He has curly hair.", "exKo": "그는 곱슬머리를 가졌어." },
            { "en": "straight", "ko": "곧은", "ex": "She has straight hair.", "exKo": "그녀는 생머리를 가졌어." },
            { "en": "glasses", "ko": "안경", "ex": "He wears glasses.", "exKo": "그는 안경을 썼어." },
            { "en": "kind", "ko": "친절한", "ex": "He is kind.", "exKo": "그는 친절해." },
            { "en": "funny", "ko": "웃긴, 재미있는", "ex": "She is funny.", "exKo": "그녀는 재미있어." },
            { "en": "shy", "ko": "수줍은", "ex": "I'm a little shy.", "exKo": "나는 조금 수줍어." }
          ],
          "grammar": {
            "title": "What does he look like? · He has / He is",
            "explain": [
              "외모를 물을 때는 What does + he/she + look like? 예: What does he look like?",
              "머리카락·눈처럼 ‘가지고 있는 것’은 He has + 특징. He has short straight hair.",
              "키·성격처럼 ‘그런 사람이다’는 He is + 형용사. He is tall. / He is kind."
            ],
            "pattern": [
              { "en": "What does he look like?", "ko": "그는 어떻게 생겼어?" },
              { "en": "He has short straight hair.", "ko": "그는 짧은 곧은 머리를 가졌어." },
              { "en": "She has big eyes.", "ko": "그녀는 큰 눈을 가졌어." },
              { "en": "He is tall and kind.", "ko": "그는 키가 크고 친절해." }
            ],
            "tips": [
              "머리·눈은 has, 키·성격은 is! 이 두 가지를 구분해서 기억해요.",
              "형용사 순서: 길이 → 모양 → 색. long curly brown hair"
            ],
            "mistakes": [
              "He is short hair. (X) → 머리카락은 ‘가진 것’이라서 He has short hair. (O)",
              "What does he look like? 에서 does를 빼고 What he look like? 라고 하면 질문이 아니게 돼요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "Who is your best friend?", "ko": "네 가장 친한 친구는 누구야?" },
            { "who": "B", "en": "Mina. She has long curly hair and big eyes.", "ko": "미나야. 그녀는 긴 곱슬머리에 큰 눈을 가졌어." },
            { "who": "A", "en": "Is she kind?", "ko": "그녀는 친절해?" },
            { "who": "B", "en": "Yes, she is kind and funny.", "ko": "응, 친절하고 재미있어." },
            { "who": "A", "en": "I want to meet her!", "ko": "나도 만나 보고 싶다!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What does he look like?\"", "options": ["He has short hair.", "He is fine.", "Yes, he does.", "It's Monday."], "answer": 0, "why": "외모를 물었으니 He has + 특징으로 답해요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 동사를 써요.", "q": "He ____ short straight hair.", "qKo": "그는 짧은 곧은 머리를 가졌어.", "hint": "h…", "accept": ["has"], "answer": "has", "why": "머리카락은 ‘가진 것’이라서 has를 써요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘그녀는 키가 크고 친절해.’를 영어로", "options": ["She is tall and kind.", "She has tall and kind.", "She is tall and has kind.", "She has tall and she kind."], "answer": 0, "why": "키와 성격은 is 뒤에 형용사를 써요. She is tall and kind." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "그녀는 머리가 길어.", "words": ["She", "has", "long", "hair."], "answer": "She has long hair.", "why": "She + has + long hair 순서예요." },
            { "type": "mc", "prompt": "바른 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["He has big eyes.", "He is big eyes.", "He has big eye.", "He have big eyes."], "answer": 0, "why": "두 눈은 eyes 로 -s를 붙이고, He 다음에는 has를 써요." }
          ]
        },
        {
          "id": "g6u7", "no": 7, "area": "비교·과거",
          "title": "taller than / the tallest 비교급과 최상급",
          "sub": "She is taller than me. · She is the tallest in my class.",
          "goal": "두 가지를 비교하고, 가장 ~한 것을 말할 수 있어요.",
          "expressions": [
            { "en": "She is taller than me.", "ko": "그녀는 나보다 키가 커.", "tip": "비교급 + than: 둘을 비교해요." },
            { "en": "She is the tallest in my class.", "ko": "그녀는 우리 반에서 가장 키가 커.", "tip": "최상급: the + -est + in + 장소/집단." },
            { "en": "Math is more interesting than English.", "ko": "수학이 영어보다 더 흥미로워.", "tip": "긴 형용사는 more + 형용사 + than." }
          ],
          "videos": [
            { "id": "CwqmDRo1Ixc", "title": "6학년 영어 / 7. I'm taller than you", "ch": "온학교", "ep": "2023.06.30 (EBS 온학교)", "embed": true },
            { "id": "zT634oqiGh0", "title": "6학년 영어 / 7. I'm taller than you", "ch": "온학교", "ep": "2023.07.07 (EBS 온학교)", "embed": true }
          ],
          "words": [
            { "en": "taller", "ko": "더 키가 큰", "ex": "She is taller than me.", "exKo": "그녀는 나보다 키가 커." },
            { "en": "tallest", "ko": "가장 키가 큰", "ex": "He is the tallest.", "exKo": "그는 가장 키가 커." },
            { "en": "bigger", "ko": "더 큰", "ex": "My bag is bigger than yours.", "exKo": "내 가방이 네 것보다 커." },
            { "en": "biggest", "ko": "가장 큰", "ex": "It's the biggest animal.", "exKo": "그것은 가장 큰 동물이야." },
            { "en": "faster", "ko": "더 빠른", "ex": "A train is faster than a bus.", "exKo": "기차는 버스보다 빨라." },
            { "en": "fastest", "ko": "가장 빠른", "ex": "He is the fastest runner.", "exKo": "그는 가장 빠른 달리기 선수야." },
            { "en": "better", "ko": "더 나은", "ex": "This one is better.", "exKo": "이게 더 나아." },
            { "en": "best", "ko": "가장 좋은", "ex": "She is my best friend.", "exKo": "그녀는 내 가장 친한 친구야." },
            { "en": "more", "ko": "더 (긴 형용사 비교급)", "ex": "It's more interesting.", "exKo": "더 흥미로워." },
            { "en": "most", "ko": "가장 (긴 형용사 최상급)", "ex": "This is the most interesting book.", "exKo": "이것이 가장 흥미로운 책이야." }
          ],
          "grammar": {
            "title": "비교급 -er than · 최상급 the -est",
            "explain": [
              "둘을 비교할 때는 비교급 + than. tall → taller: She is taller than me.",
              "셋 이상 중 ‘가장 ~한’은 the + 최상급 + in + 범위. She is the tallest in my class.",
              "긴 형용사(interesting, beautiful)는 -er/-est 대신 more / the most 를 앞에 붙여요. more interesting than / the most interesting"
            ],
            "pattern": [
              { "en": "She is taller than me.", "ko": "그녀는 나보다 키가 커." },
              { "en": "She is the tallest in my class.", "ko": "그녀는 우리 반에서 가장 키가 커." },
              { "en": "This book is more interesting than that one.", "ko": "이 책이 저 책보다 더 흥미로워." },
              { "en": "It's the biggest animal.", "ko": "그것은 가장 큰 동물이야." }
            ],
            "tips": [
              "big → bigger → the biggest (자음 한 번 더), nice → nicer → the nicest (e 빼고)",
              "good → better → the best, bad → worse → the worst 는 모양이 완전히 달라요."
            ],
            "mistakes": [
              "최상급 앞에는 the를 꼭 붙여요. She is tallest.(X) → She is the tallest.",
              "than 대신 then을 쓰지 않아요. taller than (than=~보다), then=그때"
            ]
          },
          "dialog": [
            { "who": "A", "en": "Who is the tallest in your class?", "ko": "너희 반에서 가장 키가 큰 사람은 누구야?" },
            { "who": "B", "en": "Jun is the tallest. He is taller than me.", "ko": "준어가 가장 커. 그는 나보다 키가 커." },
            { "who": "A", "en": "What about Mina?", "ko": "미나는?" },
            { "who": "B", "en": "She is the fastest runner.", "ko": "그녀는 가장 빠른 달리기 선수야." },
            { "who": "A", "en": "Wow!", "ko": "와!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘그녀는 나보다 키가 커.’를 영어로", "options": ["She is taller than me.", "She is taller then me.", "She is the tallest than me.", "She is more tall than me."], "answer": 0, "why": "비교급 taller + than me 예요. then(그때)이 아니에요." },
            { "type": "fill", "prompt": "빈칸에 tall의 최상급을 써요.", "q": "She is the ____ in my class.", "qKo": "그녀는 우리 반에서 가장 키가 커.", "hint": "t…", "accept": ["tallest"], "answer": "tallest", "why": "최상급은 -est: tall → tallest" },
            { "type": "mc", "prompt": "good의 비교급과 최상급을 골라요.", "q": "good - ? - ?", "options": ["better - the best", "gooder - the goodest", "more good - the most good", "better - the goodest"], "answer": 0, "why": "good → better → the best 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "그녀는 나보다 키가 커.", "words": ["She", "is", "taller", "than", "me."], "answer": "She is taller than me.", "why": "She + is + taller + than + me 순서예요." },
            { "type": "mc", "prompt": "바른 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["She is the tallest in my class.", "She is tallest in my class.", "She is the taller in my class.", "She is more tall in my class."], "answer": 0, "why": "최상급 앞에는 the를 꼭 붙여요. She is the tallest in my class." }
          ]
        },
        {
          "id": "g6u8", "no": 8, "area": "비교·과거",
          "title": "Yesterday, I went to ~ 과거 이야기와 일기",
          "sub": "What did you do yesterday? · I went to the park. · It was fun.",
          "goal": "어제 한 일을 과거형으로 이야기하고, 짧은 일기를 쓸 수 있어요.",
          "expressions": [
            { "en": "What did you do yesterday?", "ko": "어제 뭐 했어?", "tip": "어제·지난 일을 과거형으로 물어요." },
            { "en": "I went to the park with my family.", "ko": "가족과 공원에 갔어.", "tip": "go → went, with + 함께한 사람." },
            { "en": "We played and took pictures. It was fun.", "ko": "우리는 놀고 사진을 찍었어. 재미있었어.", "tip": "과거형: play → played, take → took, be → was" }
          ],
          "videos": [
            { "id": "rbfKo7GRwD8", "title": "6학년 영어 / 10. Who Wrote This Book?", "ch": "온학교", "ep": "2023.09.22 (EBS 온학교)", "embed": true },
            { "id": "HcCkIcUkF-A", "title": "초등 6학년 영어 천재(함) 10단원 Who wrote the book? 동사의 과거형 설명", "ch": "Ann쌤의 영어교실", "ep": "초등 6학년 영어", "embed": true }
          ],
          "words": [
            { "en": "yesterday", "ko": "어제", "ex": "What did you do yesterday?", "exKo": "어제 뭐 했어?" },
            { "en": "went", "ko": "go의 과거형 (갔다)", "ex": "I went to the park.", "exKo": "공원에 갔어." },
            { "en": "took", "ko": "take의 과거형 (찍었다)", "ex": "I took pictures.", "exKo": "사진을 찍었어." },
            { "en": "made", "ko": "make의 과거형 (만들었다)", "ex": "We made cookies.", "exKo": "우리는 쿠키를 만들었어." },
            { "en": "had", "ko": "have의 과거형 (있었다, 먹었다)", "ex": "I had a great time.", "exKo": "정말 즐거웠어." },
            { "en": "saw", "ko": "see의 과거형 (봤다)", "ex": "I saw a movie.", "exKo": "영화를 봤어." },
            { "en": "was", "ko": "am/is의 과거형 (~이었다)", "ex": "It was fun.", "exKo": "재미있었어." },
            { "en": "were", "ko": "are의 과거형 (~이었다)", "ex": "We were happy.", "exKo": "우리는 행복했어." },
            { "en": "picture", "ko": "사진, 그림", "ex": "I took a picture.", "exKo": "사진을 찍었어." },
            { "en": "diary", "ko": "일기", "ex": "I write a diary every day.", "exKo": "나는 매일 일기를 써." }
          ],
          "grammar": {
            "title": "과거형: -ed 규칙 동사 · went/took/saw 같은 불규칙 동사 · was/were",
            "explain": [
              "어제 한 일을 말할 때는 동사를 과거형으로 바꿔요. play → played, watch → watched, visit → visited.",
              "모양이 바뀌는 동사(불규칙)도 꼭 외워요. go → went, take → took, make → made, see → saw, have → had, write → wrote.",
              "be동사는 주어에 따라 was / were. I, he, she, it → was / you, we, they → were"
            ],
            "pattern": [
              { "en": "What did you do yesterday?", "ko": "어제 뭐 했어?" },
              { "en": "I went to the park.", "ko": "공원에 갔어." },
              { "en": "We took pictures.", "ko": "우리는 사진을 찍었어." },
              { "en": "It was fun.", "ko": "재미있었어." }
            ],
            "tips": [
              "일기를 쓸 때는 ‘Yesterday, I went to ...’ 처럼 언제(어제) → 누구와 → 무엇을 → 느낌 순서로 써요.",
              "did로 물었으면 동사는 원형! What did you do? (O) What did you did? (X)"
            ],
            "mistakes": [
              "‘나는 즐거웠어’는 I had fun. 이에요. I was fun. 은 ‘나는 재미있는 사람이야’라는 뜻이 돼요.",
              "We was happy. (X) → We were happy. we, you, they 뒤에는 were!"
            ]
          },
          "dialog": [
            { "who": "A", "en": "What did you do yesterday?", "ko": "어제 뭐 했어?" },
            { "who": "B", "en": "I went to the park with my family.", "ko": "가족과 공원에 갔어." },
            { "who": "A", "en": "What did you do there?", "ko": "거기서 뭐 했어?" },
            { "who": "B", "en": "We took pictures and had a picnic.", "ko": "사진을 찍고 소풍을 했어." },
            { "who": "A", "en": "Was it fun?", "ko": "재미있었어?" },
            { "who": "B", "en": "Yes, it was fun!", "ko": "응, 재미있었어!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What did you do yesterday?\"", "options": ["I went to the park.", "I go to the park.", "I will go to the park.", "I'm in the park."], "answer": 0, "why": "어제 한 일을 물었으니 과거형 went로 답해요." },
            { "type": "fill", "prompt": "빈칸에 go의 과거형을 써요.", "q": "I ____ to the park yesterday.", "qKo": "나는 어제 공원에 갔어.", "hint": "w…", "accept": ["went"], "answer": "went", "why": "go의 과거형은 went 예요." },
            { "type": "mc", "prompt": "take의 과거형을 골라요.", "q": "take - ?", "options": ["took", "taked", "taken", "takes"], "answer": 0, "why": "take의 과거형은 took 예요. taken은 과거분사예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "우리는 어제 사진을 찍었어.", "words": ["We", "took", "pictures", "yesterday."], "answer": "We took pictures yesterday.", "why": "We + took + pictures + yesterday 순서예요." },
            { "type": "mc", "prompt": "바른 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["We were happy.", "We was happy.", "We are happy yesterday.", "We were happily."], "answer": 0, "why": "we 뒤에는 were를 쓰고, happy는 형용사예요." }
          ]
        },
        {
          "id": "g6u9", "no": 9, "area": "환경·규칙·꿈",
          "title": "We should / We must ~ 환경과 규칙",
          "sub": "We should save water. · We must follow the rules. · Don't throw trash.",
          "goal": "지켜야 할 일과 환경을 위해 할 일을 말할 수 있어요.",
          "expressions": [
            { "en": "We should save water.", "ko": "우리는 물을 아껴 써야 해.", "tip": "should: ~하는 게 좋아 / 해야 해 (조언·당연히 할 일)" },
            { "en": "We must follow the rules.", "ko": "우리는 규칙을 지켜야 해.", "tip": "must: 꼭 해야 해 (강한 의무)" },
            { "en": "Don't throw trash on the street.", "ko": "길에 쓰레기를 버리지 마.", "tip": "~하지 마: Don't + 동사원형" }
          ],
          "videos": [
            { "id": "kKDdP3awm3o", "title": "6학년 영어 / 11. We should save the earth.", "ch": "온학교", "ep": "2023.10.27 (EBS 온학교)", "embed": true },
            { "id": "5ayk4j94FuI", "title": "초6 영어수업 EP7 | How Do You Stay Healthy? 건강한 습관과 조언 말하기", "ch": "영어수다", "ep": "초6 영어수업", "embed": true }
          ],
          "words": [
            { "en": "should", "ko": "~하는 게 좋겠다, ~해야 한다", "ex": "We should save water.", "exKo": "우리는 물을 아껴 써야 해." },
            { "en": "must", "ko": "꼭 ~해야 한다", "ex": "We must be quiet.", "exKo": "우리는 꼭 조용히 해야 해." },
            { "en": "save", "ko": "아끼다, 절약하다", "ex": "Save water.", "exKo": "물을 아껴 써." },
            { "en": "water", "ko": "물", "ex": "Don't waste water.", "exKo": "물을 낭비하지 마." },
            { "en": "earth", "ko": "지구", "ex": "We should save the earth.", "exKo": "우리는 지구를 지켜야 해." },
            { "en": "trash", "ko": "쓰레기", "ex": "Don't throw trash.", "exKo": "쓰레기를 버리지 마." },
            { "en": "recycle", "ko": "재활용하다", "ex": "We should recycle paper.", "exKo": "우리는 종이를 재활용해야 해." },
            { "en": "rule", "ko": "규칙", "ex": "Follow the rules.", "exKo": "규칙을 지켜." },
            { "en": "protect", "ko": "보호하다", "ex": "We must protect animals.", "exKo": "우리는 동물을 보호해야 해." },
            { "en": "clean", "ko": "깨끗한, 청소하다", "ex": "Keep our classroom clean.", "exKo": "우리 교실을 깨끗하게 해." }
          ],
          "grammar": {
            "title": "We should / We must · Don't + 동사원형",
            "explain": [
              "should + 동사원형: ‘~해야 해, ~하는 게 좋아’. We should save water.",
              "must + 동사원형: ‘꼭 ~해야 해’. should보다 더 강한 느낌이에요. We must follow the rules.",
              "‘~하지 마’는 Don't + 동사원형. Don't throw trash here."
            ],
            "pattern": [
              { "en": "We should save water.", "ko": "우리는 물을 아껴 써야 해." },
              { "en": "We must follow the rules.", "ko": "우리는 규칙을 지켜야 해." },
              { "en": "Don't throw trash on the street.", "ko": "길에 쓰레기를 버리지 마." },
              { "en": "We should protect the earth.", "ko": "우리는 지구를 보호해야 해." }
            ],
            "tips": [
              "should / must 뒤에는 동사 원형! should saves(X) → should save(O)",
              "Don't 뒤에도 동사 원형! Don't throws(X) → Don't throw(O)"
            ],
            "mistakes": [
              "We should to save water. (X) → should 뒤에 to를 넣지 않아요.",
              "must와 don't를 함께 쓰면 ‘꼭 하지 마’라는 반대 뜻이 돼요. Don't throw trash."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What should we do for the earth?", "ko": "지구를 위해 우리 뭐 해야 할까?" },
            { "who": "B", "en": "We should save water and recycle.", "ko": "물을 아끼고 재활용해야 해." },
            { "who": "A", "en": "What about trash?", "ko": "쓰레기는?" },
            { "who": "B", "en": "We must put trash in the bin. Don't throw it on the street.", "ko": "쓰레기는 꼭 통에 버려야 해. 길에 버리지 마." },
            { "who": "A", "en": "Right. Let's do it together!", "ko": "맞아. 같이 하자!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "빈칸에 알맞은 동사를 골라요.", "q": "We should ____ water. (우리는 물을 아껴 써야 해.)", "options": ["save", "saves", "saving", "to save"], "answer": 0, "why": "should 뒤에는 동사 원형 save를 써요." },
            { "type": "fill", "prompt": "빈칸에 알맞은 말을 써요.", "q": "We ____ follow the rules.", "qKo": "우리는 꼭 규칙을 지켜야 해.", "hint": "m…", "accept": ["must"], "answer": "must", "why": "‘꼭 ~해야 해’는 must 예요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘길에 쓰레기를 버리지 마.’를 영어로", "options": ["Don't throw trash on the street.", "Don't throws trash on the street.", "Not throw trash on the street.", "Throw trash on the street."], "answer": 0, "why": "‘~하지 마’는 Don't + 동사원형 throw 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "우리는 지구를 보호해야 해.", "words": ["We", "should", "protect", "the", "earth."], "answer": "We should protect the earth.", "why": "We + should + 동사원형 protect + the earth 순서예요." },
            { "type": "mc", "prompt": "바른 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["We must be quiet.", "We must to be quiet.", "We must are quiet.", "We must quiets."], "answer": 0, "why": "must 뒤에는 동사 원형 be가 와요. We must be quiet." }
          ]
        },
        {
          "id": "g6u10", "no": 10, "area": "환경·규칙·꿈",
          "title": "What do you want to be? 미래의 꿈 말하기",
          "sub": "What do you want to be? · I want to be a doctor. · I want to help sick people.",
          "goal": "장래 희망과 그 이유를 말할 수 있어요.",
          "expressions": [
            { "en": "What do you want to be?", "ko": "커서 뭐가 되고 싶어?", "tip": "장래 희망을 물을 때 What do you want to be?" },
            { "en": "I want to be a doctor.", "ko": "나는 의사가 되고 싶어.", "tip": "I want to be + a/an + 직업." },
            { "en": "I want to help sick people.", "ko": "아픈 사람들을 돕고 싶어.", "tip": "이유나 하고 싶은 일은 I want to + 동사원형." }
          ],
          "videos": [
            { "id": "sujCg3ACJQQ", "title": "6학년 영어 / 2. I want to be a Pilot.", "ch": "온학교", "ep": "2023.10.06 (EBS 온학교)", "embed": true },
            { "id": "GF9dlRwldm4", "title": "초6 영어수업 EP6 | What Do You Want to Be? 장래 희망과 꿈 말하기", "ch": "영어수다", "ep": "초6 영어수업", "embed": true }
          ],
          "words": [
            { "en": "want", "ko": "원하다", "ex": "I want to be a doctor.", "exKo": "나는 의사가 되고 싶어." },
            { "en": "dream", "ko": "꿈", "ex": "My dream is to be a pilot.", "exKo": "내 꿈은 조종사가 되는 거야." },
            { "en": "doctor", "ko": "의사", "ex": "She is a doctor.", "exKo": "그녀는 의사야." },
            { "en": "pilot", "ko": "조종사", "ex": "I want to be a pilot.", "exKo": "나는 조종사가 되고 싶어." },
            { "en": "scientist", "ko": "과학자", "ex": "He wants to be a scientist.", "exKo": "그는 과학자가 되고 싶어." },
            { "en": "teacher", "ko": "선생님", "ex": "I want to be an English teacher.", "exKo": "나는 영어 선생님이 되고 싶어." },
            { "en": "artist", "ko": "예술가, 화가", "ex": "She wants to be an artist.", "exKo": "그녀는 화가가 되고 싶어." },
            { "en": "singer", "ko": "가수", "ex": "I want to be a singer.", "exKo": "나는 가수가 되고 싶어." },
            { "en": "help", "ko": "돕다", "ex": "I want to help sick people.", "exKo": "아픈 사람들을 돕고 싶어." },
            { "en": "future", "ko": "미래", "ex": "What will you do in the future?", "exKo": "미래에 뭘 할 거야?" }
          ],
          "grammar": {
            "title": "What do you want to be? · I want to be a ~ · I want to + 동사",
            "explain": [
              "장래 희망을 물을 때 What do you want to be? 라고 해요.",
              "대답은 I want to be + a/an + 직업. I want to be a doctor. / I want to be an artist.",
              "‘~하고 싶어’는 I want to + 동사원형. I want to help people."
            ],
            "pattern": [
              { "en": "What do you want to be?", "ko": "커서 뭐가 되고 싶어?" },
              { "en": "I want to be a doctor.", "ko": "나는 의사가 되고 싶어." },
              { "en": "I want to be an artist.", "ko": "나는 화가가 되고 싶어." },
              { "en": "I want to help sick people.", "ko": "아픈 사람들을 돕고 싶어." }
            ],
            "tips": [
              "a/an은 직업 앞에 붙여요. a doctor, a pilot, an artist, an engineer",
              "want to 뒤에는 동사 원형! I want to be(I), He wants to be(he/she)"
            ],
            "mistakes": [
              "I want to be doctor. 처럼 a를 빼면 어색해요. I want to be a doctor.",
              "I want to be a pilot. 에서 to를 빼고 I want be a pilot. 이라고 하면 틀려요."
            ]
          },
          "dialog": [
            { "who": "A", "en": "What do you want to be?", "ko": "커서 뭐가 되고 싶어?" },
            { "who": "B", "en": "I want to be a doctor.", "ko": "나는 의사가 되고 싶어." },
            { "who": "A", "en": "Why?", "ko": "왜?" },
            { "who": "B", "en": "I want to help sick people. How about you?", "ko": "아픈 사람들을 돕고 싶어. 너는?" },
            { "who": "A", "en": "I want to be a scientist. I like science!", "ko": "나는 과학자가 되고 싶어. 과학을 좋아하거든!" },
            { "who": "B", "en": "That's great!", "ko": "멋지다!" }
          ],
          "quiz": [
            { "type": "mc", "prompt": "알맞은 대답을 골라요.", "q": "\"What do you want to be?\"", "options": ["I want to be a pilot.", "I'm in the sixth grade.", "I want some water.", "Yes, I do."], "answer": 0, "why": "장래 희망을 물었으니 I want to be + 직업으로 답해요." },
            { "type": "fill", "prompt": "빈칸에 a 또는 an을 써요.", "q": "I want to be ____ artist.", "qKo": "나는 화가가 되고 싶어.", "hint": "a…", "accept": ["an"], "answer": "an", "why": "artist는 ‘아’ 소리로 시작하니까 an을 써요." },
            { "type": "mc", "prompt": "바르게 말한 것을 골라요.", "q": "‘나는 아픈 사람들을 돕고 싶어.’를 영어로", "options": ["I want to help sick people.", "I want help sick people.", "I want to helping sick people.", "I want to helps sick people."], "answer": 0, "why": "want to + 동사원형 help 예요." },
            { "type": "order", "prompt": "단어를 알맞은 순서로 놓아요.", "q": "나는 의사가 되고 싶어.", "words": ["I", "want", "to", "be", "a", "doctor."], "answer": "I want to be a doctor.", "why": "I + want to be + a + 직업 순서예요." },
            { "type": "mc", "prompt": "바른 문장을 골라요.", "q": "어떤 문장이 맞을까요?", "options": ["She wants to be a singer.", "She want to be a singer.", "She wants to be singer.", "She wants be a singer."], "answer": 0, "why": "She 뒤에는 wants, 직업 앞에는 a를 붙여요. She wants to be a singer." }
          ]
        }
      ]
    }
  ]
};
