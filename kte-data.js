/* ============================================================
   kte-data.js — 🗣️ 한→영 즉시 말하기 훈련 문장 은행
   ------------------------------------------------------------
   5단계 · 패턴별 묶음 · 문장마다 💡 tip
   · 🌱 형원  : be동사·현재시제·기초 어휘 (3~5단어)
   · 🦊 L1   : 현재/과거/미래·진행형·조동사·부정·의문문
   · 🚀 L2   : 현재완료·수동태·관계대명사·to부정사/동명사·비교
   · 🎓 L3   : 분사구문·가정법·도치·긴 문장·관용 표현
   · ✨ 연결어: 고급 연결어 12개 (말하기·글쓰기) — 연결어마다 2문장
   ============================================================ */
window.KTE_DATA = {
  levels: [
    {
      id: 'hw', emoji: '🌱', name: '형원', sub: '아주 쉬움', kid: 'hyungwon',
      desc: '3~5단어 짧은 문장 · be동사 · 기초 어휘',
      groups: [
        { name: 'be동사 (am/is/are)', items: [
          { ko: '나는 학생이야.', en: 'I am a student.', tip: "'나는'은 I, '~이야'는 am. I 뒤에는 am!" },
          { ko: '너는 내 친구야.', en: 'You are my friend.', tip: 'you 뒤에는 are를 써요.' },
          { ko: '그녀는 내 언니야.', en: 'She is my sister.', tip: '언니도 여동생도 영어로는 sister예요.' },
          { ko: '그는 나의 오빠야.', en: 'He is my brother.', tip: '오빠도 형도 남자 형제는 brother 하나로 충분해요.' },
          { ko: '우리는 가족이야.', en: 'We are a family.', tip: "family 앞에 a를 붙여 '하나의 가족'." },
          { ko: '이것은 내 책이야.', en: 'This is my book.', tip: "'이것'은 this, 가까이 있는 것." },
          { ko: '저것은 우리 집이야.', en: 'That is our house.', tip: '멀리 있는 것은 that, 우리 집은 our house.' },
          { ko: '오늘은 월요일이야.', en: 'Today is Monday.', tip: '요일은 첫 글자를 대문자로 써요.' },
          { ko: '고양이는 귀여워.', en: 'The cat is cute.', tip: "'그 고양이'처럼 정해진 것은 the cat." },
          { ko: '나는 배고파.', en: 'I am hungry.', tip: "배고프다는 'I am hungry', have가 아니에요." }
        ]},
        { name: '현재시제 (~해, ~좋아해)', items: [
          { ko: '나는 사과를 좋아해.', en: 'I like apples.', tip: '좋아하는 사과는 여러 개니까 apples 복수!' },
          { ko: '나는 학교에 가.', en: 'I go to school.', tip: "'~에 가다'는 go to. 학교는 school." },
          { ko: '엄마는 요리를 해.', en: 'My mom cooks.', tip: '주어가 한 사람이면 동사에 s를 붙여요.' },
          { ko: '아빠는 커피를 마셔.', en: 'My dad drinks coffee.', tip: 'drink에 s를 붙여 drinks.' },
          { ko: '나는 매일 책을 읽어.', en: 'I read a book every day.', tip: "'매일'은 every day, 두 단어로 써요." },
          { ko: '우리는 저녁을 먹어.', en: 'We eat dinner.', tip: '저녁 식사는 dinner.' },
          { ko: '나는 피아노를 쳐.', en: 'I play the piano.', tip: '악기 이름 앞에는 the를 붙여요.' },
          { ko: '그녀는 노래를 불러.', en: 'She sings a song.', tip: 'sing → sings, s를 붙여요.' },
          { ko: '나는 영어를 공부해.', en: 'I study English.', tip: '과목 이름 English는 대문자로!' },
          { ko: '여동생은 TV를 봐.', en: 'My sister watches TV.', tip: "watch는 ch로 끝나서 es를 붙여 watches." }
        ]},
        { name: '내 물건 · 가족', items: [
          { ko: '이건 내 가방이야.', en: 'This is my bag.', tip: "'내 것'은 my." },
          { ko: '저건 네 우산이야.', en: 'That is your umbrella.', tip: "'네 것'은 your." },
          { ko: '나는 강아지가 있어.', en: 'I have a dog.', tip: "'~이 있어'는 have." },
          { ko: '우리는 차가 있어.', en: 'We have a car.', tip: '가진 것은 have, 우리가 가지면 We have.' },
          { ko: '내 방은 작아.', en: 'My room is small.', tip: '작다는 small, 크다는 big.' },
          { ko: '우리 집은 커.', en: 'Our house is big.', tip: "'우리'는 our." },
          { ko: '이건 엄마 거야.', en: "This is my mom's.", tip: "사람 뒤에 's를 붙이면 '~의 것'." },
          { ko: '그건 아빠 차야.', en: "That is my dad's car.", tip: "dad's car = 아빠의 차." }
        ]},
        { name: '숫자 · 색 · 날씨', items: [
          { ko: '나는 일곱 살이야.', en: 'I am seven years old.', tip: '나이는 years old까지 붙여요.' },
          { ko: '사과는 빨개.', en: 'Apples are red.', tip: '사과가 여러 개면 are.' },
          { ko: '하늘이 파래.', en: 'The sky is blue.', tip: '하늘은 하나뿐이라 the sky.' },
          { ko: '오늘은 더워.', en: 'It is hot today.', tip: "날씨는 'It is'로 시작해요." },
          { ko: '오늘은 추워.', en: 'It is cold today.', tip: "'오늘'은 today, 맨 뒤에." },
          { ko: '비가 와.', en: 'It is raining.', tip: "비가 온다는 'It is raining'." },
          { ko: '눈이 와.', en: 'It is snowing.', tip: 'snowing은 눈이 오는 중.' },
          { ko: '해가 밝아.', en: 'The sun is bright.', tip: '해와 달은 하나뿐이라 the sun, the moon.' }
        ]},
        { name: '짧은 인사 · 부탁', items: [
          { ko: '안녕, 나는 형원이야.', en: 'Hi, I am Hyungwon.', tip: '이름은 대문자 Hyungwon으로 써요.' },
          { ko: '만나서 반가워.', en: 'Nice to meet you.', tip: '처음 만났을 때 쓰는 인사예요.' },
          { ko: '잘 자.', en: 'Good night.', tip: "잘 자리는 'Good night'." },
          { ko: '고마워.', en: 'Thank you.', tip: "고맙다는 'Thank you'." },
          { ko: '미안해.', en: 'I am sorry.', tip: "미안해는 'I am sorry'." },
          { ko: '물 좀 주세요.', en: 'Water, please.', tip: '부탁할 때 please를 붙여요.' },
          { ko: '이거 뭐야?', en: 'What is this?', tip: '물어볼 때는 what을 앞에!' },
          { ko: '어디에 있어?', en: 'Where is it?', tip: '장소를 물을 땐 where.' },
          { ko: '같이 놀자.', en: "Let's play together.", tip: "'~하자'는 Let's." }
        ]},
        { name: '느낌 · 상태', items: [
          { ko: '나는 행복해.', en: 'I am happy.', tip: '기분은 I am + 형용사.' },
          { ko: '나는 슬퍼.', en: 'I am sad.', tip: '슬프다는 sad.' },
          { ko: '나는 피곤해.', en: 'I am tired.', tip: '피곤하다는 tired.' },
          { ko: '나는 목말라.', en: 'I am thirsty.', tip: '목마르다는 thirsty, 배고픔과 달라요.' },
          { ko: '이것은 맛있어.', en: 'This is delicious.', tip: '맛있다는 delicious, 회화에서는 yummy도 좋아요.' },
          { ko: '나는 신나.', en: 'I am excited.', tip: "신난다는 excited. '신나는 영화'는 exciting!" },
          { ko: '무서워.', en: 'I am scared.', tip: '무섭다는 scared.' },
          { ko: '나는 바빠.', en: 'I am busy.', tip: '바쁘다는 busy.' },
          { ko: '그건 쉬워.', en: 'That is easy.', tip: '쉬운 건 easy, 어려운 건 hard.' },
          { ko: '나는 준비됐어.', en: 'I am ready.', tip: '준비된 건 ready.' }
        ]}
      ]
    },
    {
      id: 'l1', emoji: '🦊', name: '윤진 L1', sub: '기초', kid: 'yunjin',
      desc: '현재·과거·미래 · 진행형 · 조동사 · 부정문 · 의문문',
      groups: [
        { name: '현재시제 · 습관', items: [
          { ko: '나는 매일 아침 우유를 마셔.', en: 'I drink milk every morning.', tip: 'every morning은 매일 아침, 동사는 현재형.' },
          { ko: '윤진이는 방과 후에 학원에 가.', en: 'Yunjin goes to the academy after school.', tip: '주어가 3인칭 단수면 go → goes.' },
          { ko: '우리 엄마는 병원에서 일해.', en: 'My mom works at a hospital.', tip: "'병원에서'는 at a hospital." },
          { ko: '나는 주말에 보통 집에 있어.', en: 'I usually stay home on weekends.', tip: "빈도 부사 usually는 일반동사 앞에." },
          { ko: '아빠는 저녁마다 뉴스를 봐.', en: 'My dad watches the news every evening.', tip: 'news는 -s로 끝나지만 단수로 다뤄요. The news is ~.' },
          { ko: '우리는 일주일에 세 번 영어를 공부해.', en: 'We study English three times a week.', tip: "'일주일에 세 번'은 three times a week." },
          { ko: '그녀는 피아노를 아주 잘 쳐.', en: 'She plays the piano very well.', tip: "'잘하다'는 well, good이 아니에요." },
          { ko: '나는 형제가 없어.', en: "I don't have any brothers.", tip: '부정문에서는 some 대신 any를 써요.' }
        ]},
        { name: '과거시제', items: [
          { ko: '나는 어제 수영을 했어.', en: 'I swam yesterday.', tip: 'swim의 과거형은 swam.' },
          { ko: '우리는 지난 주말에 영화를 봤어.', en: 'We watched a movie last weekend.', tip: 'watch → watched, 규칙 변화.' },
          { ko: '윤진이는 아침을 먹지 않았어.', en: "Yunjin didn't eat breakfast.", tip: "didn't 뒤에는 동사원형 eat." },
          { ko: '나는 그 책을 다 읽었어.', en: 'I finished the book.', tip: "'다 읽다'는 finish." },
          { ko: '어제 비가 많이 왔어.', en: 'It rained a lot yesterday.', tip: '비가 오다는 동사 rain 하나로!' },
          { ko: '우리는 공원에서 축구를 했어.', en: 'We played soccer in the park.', tip: '운동 경기 이름 앞에는 the를 붙이지 않아요.' },
          { ko: '나는 그 영화를 재미있게 봤어.', en: 'I enjoyed the movie.', tip: "'재미있게 보다'는 enjoy." },
          { ko: '그녀는 어릴 때 부산에 살았어.', en: 'She lived in Busan when she was little.', tip: "'살다'는 live, 과거는 lived." },
          { ko: '나는 숙제를 깜빡했어.', en: 'I forgot my homework.', tip: 'forget의 과거형은 forgot.' },
          { ko: '우리는 버스를 놓쳤어.', en: 'We missed the bus.', tip: "버스·기차를 '놓치다'는 miss." }
        ]},
        { name: '미래 (will / be going to)', items: [
          { ko: '나는 내일 할머니를 방문할 거야.', en: 'I will visit my grandmother tomorrow.', tip: 'will 뒤에는 동사원형.' },
          { ko: '우리는 이번 주말에 캠핑을 갈 거야.', en: 'We are going to go camping this weekend.', tip: '이미 정한 계획은 be going to.' },
          { ko: '비가 올 거야.', en: 'It is going to rain.', tip: '날씨 예측에는 be going to가 자연스러워요.' },
          { ko: '나는 장래에 선생님이 될 거야.', en: 'I will be a teacher in the future.', tip: "'~이 될 거야'는 will be." },
          { ko: '그녀는 다음 주에 시험을 볼 거야.', en: 'She will take a test next week.', tip: "시험을 '보다'는 take a test." },
          { ko: '우리는 곧 저녁을 먹을 거야.', en: 'We will eat dinner soon.', tip: 'soon은 곧.' },
          { ko: '나는 너를 기다릴게.', en: 'I will wait for you.', tip: "'~를 기다리다'는 wait for." }
        ]},
        { name: '진행형 (~하고 있어)', items: [
          { ko: '나는 지금 숙제를 하고 있어.', en: 'I am doing my homework now.', tip: '지금 하는 일은 be + -ing.' },
          { ko: '그녀는 지금 피아노를 치고 있어.', en: 'She is playing the piano now.', tip: "'치는 중'일 때 playing." },
          { ko: '우리는 지금 저녁을 먹고 있어.', en: 'We are having dinner now.', tip: 'eat dinner도 되지만 having이 더 자연스러워요.' },
          { ko: '아빠는 지금 운전하고 있어.', en: 'My dad is driving now.', tip: 'drive → driving, e를 뺍니다.' },
          { ko: '아이들은 밖에서 놀고 있어.', en: 'The kids are playing outside.', tip: '주어가 복수면 are + -ing.' },
          { ko: '나는 빗소리를 듣고 있어.', en: 'I am listening to the rain.', tip: "'듣고 있다'는 listen to." },
          { ko: '그녀는 지금 전화를 하고 있어.', en: 'She is talking on the phone now.', tip: "'전화를 하다'는 talk on the phone." }
        ]},
        { name: '조동사 (can / must / should)', items: [
          { ko: '나는 수영할 수 있어.', en: 'I can swim.', tip: 'can 뒤에는 동사원형.' },
          { ko: '너는 내일 일찍 일어나야 해.', en: 'You must get up early tomorrow.', tip: "must는 '꼭 ~해야 해'." },
          { ko: '우리는 규칙을 지켜야 해.', en: 'We have to follow the rules.', tip: 'have to는 must와 비슷하지만 규칙·의무에 자주 써요.' },
          { ko: '나는 피아노를 칠 수 있어.', en: 'I can play the piano.', tip: "can은 '할 수 있다'." },
          { ko: '너는 지금 가야 해.', en: 'You should go now.', tip: "should는 '~하는 게 좋겠어' 충고." },
          { ko: '내가 도와줄까?', en: 'Can I help you?', tip: '도움을 제안할 때 Can I ~?' },
          { ko: '우리는 조용히 해야 해.', en: 'We must be quiet.', tip: "'조용히 하다'는 be quiet." },
          { ko: '너는 우산을 가져가야 해.', en: 'You should take an umbrella.', tip: "'가져가다'는 take, '가져오다'는 bring." },
          { ko: '나는 일찍 잘 수 없어.', en: "I can't go to bed early.", tip: "can't는 can not의 줄임. '자러 가다'는 go to bed." },
          { ko: '우리는 내일 학교에 갈 필요가 없어.', en: "We don't have to go to school tomorrow.", tip: "don't have to는 '~할 필요 없다'. 금지가 아니에요!" }
        ]},
        { name: '부정문', items: [
          { ko: '나는 커피를 마시지 않아.', en: "I don't drink coffee.", tip: "일반동사 부정은 don't + 동사원형." },
          { ko: '그녀는 TV를 보지 않아.', en: "She doesn't watch TV.", tip: "3인칭 단수 부정은 doesn't." },
          { ko: '나는 그것을 좋아하지 않아.', en: "I don't like it.", tip: 'it은 앞에 나온 것을 가리켜요.' },
          { ko: '우리는 오늘 외식하지 않을 거야.', en: "We won't eat out today.", tip: "will not은 won't로 줄여요." },
          { ko: '나는 그를 잘 몰라.', en: "I don't know him well.", tip: "'그를'은 him, 목적격." },
          { ko: '형원이는 매운 음식을 못 먹어.', en: "Hyungwon can't eat spicy food.", tip: "'못 ~하다'는 can't." }
        ]},
        { name: '의문문', items: [
          { ko: '너는 몇 시에 일어나?', en: 'What time do you get up?', tip: '의문문에서는 do가 주어 앞으로!' },
          { ko: '그녀는 어디에 살아?', en: 'Where does she live?', tip: 'does를 쓰면 동사는 live 원형.' },
          { ko: '너는 피자 좋아해?', en: 'Do you like pizza?', tip: 'yes/no 질문은 Do you ~?' },
          { ko: '왜 웃고 있어?', en: 'Why are you laughing?', tip: '진행형 의문문은 be동사를 앞으로.' },
          { ko: '너는 무엇을 먹고 싶어?', en: 'What do you want to eat?', tip: 'want to + 동사원형.' },
          { ko: '우리 몇 시에 만날까?', en: 'What time shall we meet?', tip: '제안할 때는 Shall we ~?' },
          { ko: '이거 얼마야?', en: 'How much is this?', tip: '가격은 How much.' }
        ]}
      ]
    },
    {
      id: 'l2', emoji: '🚀', name: '윤진 L2', sub: '중등', kid: 'yunjin',
      desc: '현재완료 · 수동태 · 관계대명사 · to부정사/동명사 · 비교',
      groups: [
        { name: '현재완료', items: [
          { ko: '나는 숙제를 벌써 끝냈어.', en: 'I have already finished my homework.', tip: 'already는 have와 과거분사 사이에 넣어요.' },
          { ko: '너는 우산을 잃어버린 적 있니?', en: 'Have you ever lost an umbrella?', tip: '경험은 Have you ever + 과거분사.' },
          { ko: '그녀는 세 시간 동안 공부하고 있어.', en: 'She has been studying for three hours.', tip: '계속되는 동작은 have been -ing.' },
          { ko: '나는 아직 저녁을 먹지 않았어.', en: "I haven't eaten dinner yet.", tip: 'yet은 부정문 끝에 붙여요.' },
          { ko: '우리는 그 영화를 두 번 봤어.', en: 'We have seen the movie twice.', tip: 'see의 과거분사는 seen.' },
          { ko: '그는 방금 전화를 걸었어.', en: 'He has just called.', tip: "just는 '방금'." },
          { ko: '나는 그 책을 읽어 본 적이 없어.', en: 'I have never read the book.', tip: "never는 '한 번도 ~없다'." },
          { ko: '윤진이는 3년째 피아노를 배우고 있어.', en: 'Yunjin has been learning the piano for three years.', tip: '지금도 계속 배우는 중이면 have been -ing. 기간은 for, 시작점은 since.' },
          { ko: '나는 오늘 아침부터 아무것도 먹지 않았어.', en: "I haven't eaten anything since this morning.", tip: 'since 뒤에는 시작 시점이 와요.' },
          { ko: '우리는 오랫동안 서로 못 봤어.', en: "We haven't seen each other for a long time.", tip: "'서로'는 each other." }
        ]},
        { name: '수동태', items: [
          { ko: '이 책은 많은 사람들에게 사랑받아.', en: 'This book is loved by many people.', tip: '수동태는 be + 과거분사 + by.' },
          { ko: '그 건물은 1990년에 지어졌어.', en: 'The building was built in 1990.', tip: 'build의 과거분사는 built.' },
          { ko: '영어는 세계에서 널리 쓰여.', en: 'English is widely used around the world.', tip: "'널리'는 widely." },
          { ko: '이 케이크는 엄마가 만들었어.', en: 'This cake was made by my mom.', tip: 'make의 과거분사는 made.' },
          { ko: '숙제는 내일까지 내야 해.', en: 'The homework must be handed in by tomorrow.', tip: '조동사 수동은 must be + 과거분사.' },
          { ko: '그 문은 잠겨 있어.', en: 'The door is locked.', tip: "'잠긴 상태'도 be + 과거분사." },
          { ko: '이 문제는 쉽게 풀 수 있어.', en: 'This problem can be solved easily.', tip: "'풀리다'는 be solved." },
          { ko: '그 소식은 어제 전해졌어.', en: 'The news was delivered yesterday.', tip: "deliver는 '전하다'." }
        ]},
        { name: '관계대명사 · 관계부사', items: [
          { ko: '나는 안경을 쓴 소녀를 알아.', en: 'I know the girl who wears glasses.', tip: '사람 뒤 관계대명사는 who.' },
          { ko: '이것은 내가 어제 산 책이야.', en: 'This is the book that I bought yesterday.', tip: '사물 뒤에는 that 또는 which.' },
          { ko: '그는 나를 도와준 친구야.', en: 'He is the friend who helped me.', tip: 'who는 사람을 받는 주격.' },
          { ko: '나는 부모님이 의사인 친구가 있어.', en: 'I have a friend whose parents are doctors.', tip: "'~의'를 나타내는 소유격은 whose." },
          { ko: '여기가 우리가 만난 카페야.', en: 'This is the cafe where we met.', tip: '장소 뒤에는 where.' },
          { ko: '나는 네가 말한 그 영화를 봤어.', en: 'I saw the movie that you mentioned.', tip: "mention은 '언급하다'." },
          { ko: '그건 내가 가장 좋아하는 노래야.', en: 'That is the song that I like the most.', tip: '최상급 뒤 관계대명사는 that을 자주 써요.' },
          { ko: '나는 영어를 잘하는 사람이 부러워.', en: 'I envy people who speak English well.', tip: "'부럽다'는 envy." }
        ]},
        { name: 'to부정사 · 동명사', items: [
          { ko: '나는 수영을 배우고 싶어.', en: 'I want to learn to swim.', tip: "'~하는 것을 배우다'는 learn to + 동사원형." },
          { ko: '그녀는 여행을 가기로 결정했어.', en: 'She decided to go on a trip.', tip: 'decide는 to부정사를 써요.' },
          { ko: '나는 책 읽는 것을 좋아해.', en: 'I like reading books.', tip: 'like는 동명사와 잘 어울려요.' },
          { ko: '우리는 내일 일찍 출발해야 해.', en: 'We need to leave early tomorrow.', tip: 'need to + 동사원형.' },
          { ko: '그는 나에게 기다리라고 말했어.', en: 'He told me to wait.', tip: 'tell + 사람 + to부정사.' },
          { ko: '나는 그에게 도와달라고 부탁했어.', en: 'I asked him to help me.', tip: 'ask + 사람 + to부정사.' },
          { ko: '이 책은 읽을 가치가 있어.', en: 'This book is worth reading.', tip: 'worth 뒤에는 동명사.' },
          { ko: '나는 컴퓨터를 고치는 법을 배웠어.', en: 'I learned how to fix a computer.', tip: 'how to + 동사원형.' },
          { ko: '그 영화를 보는 데 두 시간이 걸려.', en: 'It takes two hours to watch the movie.', tip: 'It takes + 시간 + to부정사.' },
          { ko: '나는 너를 만나서 기뻐.', en: 'I am happy to see you.', tip: '감정을 나타내는 형용사 뒤에는 to부정사.' },
          { ko: '그는 피아노 치는 것을 그만뒀어.', en: 'He stopped playing the piano.', tip: "stop -ing는 '그만두다', stop to는 '멈추고 ~하러'." },
          { ko: '우리는 그 문제를 푸는 방법을 찾았어.', en: 'We found a way to solve the problem.', tip: "'방법'은 a way to + 동사원형." }
        ]},
        { name: '비교급 · 최상급', items: [
          { ko: '이 책은 저 책보다 더 재미있어.', en: 'This book is more interesting than that one.', tip: '긴 형용사는 more를 붙여요.' },
          { ko: '그는 우리 반에서 가장 키가 커.', en: 'He is the tallest in our class.', tip: "'우리 반에서'는 in our class." },
          { ko: '오늘은 어제보다 더 추워.', en: 'Today is colder than yesterday.', tip: '짧은 형용사는 -er.' },
          { ko: '이것은 내가 본 가장 좋은 영화야.', en: 'This is the best movie I have ever seen.', tip: '최상급 뒤에는 ever seen을 붙여 경험을 강조.' },
          { ko: '나는 고양이보다 강아지를 더 좋아해.', en: 'I like dogs better than cats.', tip: "'더 좋아하다'는 like better." },
          { ko: '그는 나만큼 키가 커.', en: 'He is as tall as me.', tip: "as + 형용사 + as는 '~만큼'." },
          { ko: '이 문제는 생각보다 쉬워.', en: 'This problem is easier than I thought.', tip: "'생각보다'는 than I thought." },
          { ko: '날씨가 점점 더워지고 있어.', en: 'The weather is getting hotter.', tip: "'점점 ~해지다'는 get + 비교급." }
        ]},
        { name: '접속사 · 간접의문문', items: [
          { ko: '나는 피곤하지만 행복해.', en: 'I am tired, but I am happy.', tip: '대조를 나타내는 접속사는 but.' },
          { ko: '비가 와서 우리는 집에 있었어.', en: 'Because it rained, we stayed home.', tip: 'because는 이유를 나타내요.' },
          { ko: '나는 그가 왜 늦었는지 몰라.', en: "I don't know why he was late.", tip: '간접의문문은 의문사 + 주어 + 동사 순서.' },
          { ko: '네가 원하는 것을 말해 줘.', en: 'Tell me what you want.', tip: 'what you want = 네가 원하는 것.' },
          { ko: '나는 언제 시작할지 알아.', en: 'I know when to start.', tip: 'when to + 동사원형.' },
          { ko: '그녀는 무슨 일이 있었는지 나에게 물었어.', en: 'She asked me what had happened.', tip: '간접의문문에서는 do를 쓰지 않아요.' }
        ]},
        { name: '중등 필수 표현', items: [
          { ko: '나는 내 방을 청소해야 해.', en: 'I have to clean my room.', tip: "have to는 '~해야 해'." },
          { ko: '그는 늦게 자는 습관이 있어.', en: 'He has a habit of staying up late.', tip: "'~하는 습관'은 a habit of + 동명사." },
          { ko: '나는 그 소식을 듣고 놀랐어.', en: 'I was surprised to hear the news.', tip: "surprised는 '놀란', surprising은 '놀라운'." }
        ]}
      ]
    },
    {
      id: 'l3', emoji: '🎓', name: 'L3', sub: '수능 · 고난도', kid: 'yunjin',
      desc: '분사구문 · 가정법 · 도치 · 긴 문장 · 관용 표현',
      groups: [
        { name: '분사구문', items: [
          { ko: '길을 걷다가 나는 오래된 친구를 만났어.', en: 'Walking down the street, I met an old friend.', tip: "분사구문은 '~하면서'로 시작해요." },
          { ko: '그 소식을 듣고 그녀는 울기 시작했어.', en: 'Hearing the news, she began to cry.', tip: 'Hearing은 주어가 직접 들은 것.' },
          { ko: '날씨가 너무 추워서 우리는 밖에 나가지 않았어.', en: "It being too cold, we didn't go out.", tip: 'being은 이유를 나타내는 분사구문.' },
          { ko: '그 문제를 풀고 나서 그는 안도의 한숨을 쉬었어.', en: 'Having solved the problem, he sighed with relief.', tip: "Having + 과거분사는 '~한 후에'." },
          { ko: '그녀는 창밖을 보면서 조용히 생각에 잠겼어.', en: 'Looking out the window, she fell into deep thought.', tip: "'~하면서'는 동시 동작." },
          { ko: '컴퓨터가 고장 나서 우리는 일을 끝낼 수 없었어.', en: "The computer being broken, we couldn't finish the work.", tip: 'being + 형용사/과거분사로 이유를 나타내요.' },
          { ko: '그는 눈을 감은 채로 음악을 들었어.', en: 'He listened to music with his eyes closed.', tip: 'with + 목적어 + 과거분사 구문.' },
          { ko: '날씨가 좋아서 우리는 소풍을 갔어.', en: 'The weather being nice, we went on a picnic.', tip: '분사구문의 주어가 다르면 주어를 남겨요.' }
        ]},
        { name: '가정법', items: [
          { ko: '내가 새라면 너에게 날아갈 텐데.', en: 'If I were a bird, I would fly to you.', tip: '가정법 과거는 were + would.' },
          { ko: '내일 비가 오면 우리는 집에 있을 거야.', en: 'If it rains tomorrow, we will stay home.', tip: '미래 조건은 if + 현재, will.' },
          { ko: '내가 너라면 그렇게 하지 않을 거야.', en: "If I were you, I wouldn't do that.", tip: "'내가 너라면'은 If I were you." },
          { ko: '더 일찍 출발했더라면 기차를 놓치지 않았을 텐데.', en: "If we had left earlier, we wouldn't have missed the train.", tip: '가정법 과거완료는 had p.p. + would have p.p.' },
          { ko: '그때 공부를 열심히 했더라면 지금 의사가 되었을 텐데.', en: 'If I had studied harder then, I would be a doctor now.', tip: '과거의 일이 현재에 영향을 주면 would + 동사원형.' },
          { ko: '내가 의사라면 너를 치료해 줄 텐데.', en: 'If I were a doctor, I would treat you.', tip: '가정법에서는 was 대신 were를 써요.' },
          { ko: '만약 그가 진실을 알았다면 화났을 거야.', en: 'If he knew the truth, he would be angry.', tip: '현재 사실의 반대는 과거형으로.' },
          { ko: '네가 없었다면 나는 포기했을 거야.', en: "If it hadn't been for you, I would have given up.", tip: "'네가 없었다면'은 If it hadn't been for you." }
        ]},
        { name: '도치 · 강조', items: [
          { ko: '나는 그 영화를 본 적이 없어.', en: 'Never have I seen that movie.', tip: '부정어가 앞에 오면 조동사가 도치돼요.' },
          { ko: '그녀는 말을 마치자마자 울었어.', en: 'Hardly had she finished speaking when she cried.', tip: 'Hardly ... when 구문은 과거완료 도치.' },
          { ko: '우리는 그 문제를 풀고 나서야 쉬었어.', en: 'Only after we solved the problem did we rest.', tip: 'Only + 부사구가 앞에 오면 도치.' },
          { ko: '그렇게 아름다운 노을은 본 적이 없어.', en: 'Never have I seen such a beautiful sunset.', tip: 'such + a + 형용사 + 명사.' },
          { ko: '나는 그가 정말 정직하다고 믿어.', en: 'I do believe he is honest.', tip: 'do를 넣어 동사를 강조할 수 있어요.' },
          { ko: '그것은 바로 내가 원했던 것이었어.', en: 'It was exactly what I had wanted.', tip: "'바로'를 강조할 때 exactly를 넣어요." },
          { ko: '그는 지금껏 그런 실수를 한 적이 없어.', en: 'Never before has he made such a mistake.', tip: 'Never before가 앞에 오면 has + 주어.' }
        ]},
        { name: '복합관계사', items: [
          { ko: '이것이 내가 태어난 도시야.', en: 'This is the city where I was born.', tip: 'where = in which.' },
          { ko: '내가 그를 마지막으로 만났던 날을 기억해.', en: 'I remember the day when I last met him.', tip: '때를 나타내면 when.' },
          { ko: '내가 그녀를 신뢰하는 이유는 그녀가 항상 정직하기 때문이야.', en: 'The reason why I trust her is that she is always honest.', tip: 'The reason why ... is that 구문.' },
          { ko: '누구든지 규칙을 어기는 사람은 벌을 받아.', en: 'Whoever breaks the rule will be punished.', tip: 'whoever = anyone who.' },
          { ko: '어디를 가든지 나는 너를 기억할 거야.', en: 'Wherever you go, I will remember you.', tip: 'wherever = no matter where.' },
          { ko: '무엇을 하든지 최선을 다해.', en: 'Whatever you do, do your best.', tip: 'whatever = no matter what.' },
          { ko: '그가 언제 도착하든지 우리는 기다릴 거야.', en: 'Whenever he arrives, we will wait for him.', tip: 'whenever = no matter when.' }
        ]},
        { name: '긴 문장 · 구문', items: [
          { ko: '내가 어제 산 책은 내가 지금까지 읽은 것 중 가장 흥미로웠어.', en: 'The book I bought yesterday was the most interesting one I have ever read.', tip: 'I bought yesterday는 목적격 관계대명사 that이 생략된 것.' },
          { ko: '네가 그 일을 혼자 해내리라고는 생각도 못 했어.', en: 'I never thought you would carry out the task alone.', tip: "carry out은 '수행하다'." },
          { ko: '그 문제가 그렇게 어려울 줄 알았다면 나는 미리 준비했을 텐데.', en: 'Had I known the problem would be so difficult, I would have prepared in advance.', tip: 'if를 생략하면 Had I로 시작해요.' },
          { ko: '그녀가 그렇게 말한 데에는 이유가 있었을 거야.', en: 'There must have been a reason why she said so.', tip: "must have p.p.는 '~였음에 틀림없다'." },
          { ko: '우리가 그를 만났을 때 그는 이미 그 소식을 알고 있었어.', en: 'When we met him, he had already heard the news.', tip: '과거보다 더 이전 일은 had + p.p.' },
          { ko: '그가 무엇을 하든 나와는 상관없어.', en: 'Whatever he does is none of my business.', tip: "none of my business는 '내 알 바 아니다'." },
          { ko: '그 영화는 너무 지루해서 나는 중간에 잤어.', en: 'The movie was so boring that I fell asleep in the middle.', tip: 'so + 형용사 + that 구문.' },
          { ko: '그것은 내가 예상했던 것보다 훨씬 비쌌어.', en: 'It was much more expensive than I had expected.', tip: 'much는 비교급을 강조해요.' },
          { ko: '그는 자신이 틀렸다는 것을 인정하기 싫어했어.', en: "He didn't want to admit that he was wrong.", tip: 'admit은 that절을 받아요.' },
          { ko: '그녀는 무슨 일이 있었는지 아무에게도 말하지 않았어.', en: "She didn't tell anyone what had happened.", tip: '간접의문문은 의문사 + 주어 + 동사 순서.' }
        ]},
        { name: '관용 표현 · 어휘', items: [
          { ko: '나는 시험에 합격하려고 밤을 새웠어.', en: 'I stayed up all night to pass the exam.', tip: "'밤을 새우다'는 stay up all night." },
          { ko: '그녀는 그 소식을 듣고 기뻐 어쩔 줄 몰랐어.', en: 'She was beside herself with joy at the news.', tip: "beside oneself는 '어쩔 줄 모르다'." },
          { ko: '나는 그와 의견이 맞지 않아.', en: "I don't see eye to eye with him.", tip: "see eye to eye는 '의견이 일치하다'." },
          { ko: '그는 어려움에도 불구하고 계속 도전했어.', en: 'He kept trying in spite of the difficulties.', tip: 'in spite of + 명사.' },
          { ko: '나는 그 일을 잊고 싶어도 잊을 수가 없어.', en: "I can't help thinking about it.", tip: "can't help -ing는 '~하지 않을 수 없다'." },
          { ko: '그녀는 마침내 그 일을 해냈어.', en: 'She finally managed to get it done.', tip: "manage to는 '간신히 해내다'." },
          { ko: '그가 늦을지도 몰라.', en: 'He may be late.', tip: "may는 '~일지도 모른다'." },
          { ko: '그녀는 평소보다 일찍 일어났어.', en: 'She got up earlier than usual.', tip: "'평소보다'는 than usual." },
          { ko: '그 일은 내 능력 밖이야.', en: 'That is beyond my ability.', tip: "beyond는 '~의 범위를 넘어'." },
          { ko: '나는 그에게 진심으로 감사해.', en: 'I am truly grateful to him.', tip: 'grateful to 사람, grateful for 일.' },
          { ko: '그 소식은 나에게 큰 충격이었어.', en: 'The news came as a great shock to me.', tip: "come as a shock은 '충격으로 다가오다'." },
          { ko: '그가 성공한 것은 노력 덕분이야.', en: 'It is thanks to his effort that he succeeded.', tip: "thanks to는 '~덕분에'." }
        ]}
      ]
    },
    {
      id: 'cx', emoji: '✨', name: '고급 연결어 12', sub: '말하기·글쓰기', kid: 'yunjin',
      desc: '부인할 수 없이·게다가·그럼에도 … 12개 연결어로 문장 잇기',
      groups: [
        { name: 'Undeniably · 부인할 수 없이', items: [
          { ko: '부인할 수 없이, 윤진이의 영어 발음은 아주 좋아.', en: "Undeniably, Yunjin's English pronunciation is very good.", tip: "문장 맨 앞에 쓰면 'Undeniably,' 하고 콤마(,)를 꼭! '부인할 수 없이'라는 말이 문장 전체를 꾸며요." },
          { ko: '그 아기 고양이는 부인할 수 없이 귀여워.', en: 'That kitten is undeniably cute.', tip: "형용사(cute) 바로 앞에 넣어요. 'undeniably cute' = 부인할 수 없이 귀여운. kitten은 아기 고양이!" }
        ]},
        { name: 'Crucially · 결정적으로', items: [
          { ko: '결정적으로, 시험 전날은 푹 자야 해.', en: 'Crucially, you must sleep well the night before a test.', tip: "정말 중요한 걸 말할 때 문장 맨 앞에 'Crucially,' + 콤마. 회화에서는 'Most importantly,'도 같은 뜻이에요." },
          { ko: '이 퍼즐에서는 순서가 결정적으로 중요해.', en: 'The order is crucially important in this puzzle.', tip: "형용사 important 앞에 붙여 'crucially important' = 결정적으로 중요한. 부사는 꾸밀 말 바로 앞에!" }
        ]},
        { name: 'Significantly · 상당히', items: [
          { ko: '윤진이는 전보다 상당히 빨리 뛰어.', en: 'Yunjin runs significantly faster than before.', tip: "비교급(faster) 앞에 붙여 '눈에 띄게 더 빨리'. much·even과 같은 자리예요." },
          { ko: '새 학원은 우리 집에서 상당히 가까워.', en: 'The new academy is significantly closer to my house.', tip: "closer 같은 비교급 앞에 significantly. '상당히 더 가까운'이라는 뜻이에요." }
        ]},
        { name: 'Moreover · 게다가', items: [
          { ko: '이 책은 정말 재미있어. 게다가 그림도 아주 예뻐.', en: 'This book is really fun. Moreover, the pictures are beautiful.', tip: "게다가 = Moreover. 문장 맨 앞 + 콤마. 말할 땐 두 문장, 글로 쓸 땐 세미콜론(;)으로 이어 써요." },
          { ko: '그는 친절해. 게다가 아주 똑똑해.', en: 'He is kind. Moreover, he is very smart.', tip: "moreover 뒤에는 꼭 콤마! 'and moreover'처럼 and를 붙여 쓰지는 않아요." }
        ]},
        { name: 'Conversely · 반대로', items: [
          { ko: '나는 매운 음식을 잘 먹어. 반대로, 내 친구는 매운 걸 하나도 못 먹어.', en: "I can eat spicy food; conversely, my friend can't eat it at all.", tip: "정확히 반대되는 경우에만 Conversely. 문장 맨 앞 + 콤마. 단순히 '그런데'는 But이나 However!" },
          { ko: '더운 날에는 사람들이 아이스크림을 먹어. 반대로, 추운 날에는 따뜻한 차를 마셔.', en: 'On hot days, people eat ice cream; conversely, on cold days, they drink warm tea.', tip: "앞 문장과 짝이 되는 반대 상황을 보여 줄 때 써요. 글로 쓸 땐 세미콜론(;) + conversely + 콤마." }
        ]},
        { name: 'Nevertheless · 그럼에도 불구하고', items: [
          { ko: '비가 많이 왔어. 그럼에도 불구하고 우리는 소풍을 갔어.', en: 'It rained a lot. Nevertheless, we went on the picnic.', tip: "그럼에도 불구하고 = Nevertheless. 문장 맨 앞 + 콤마(,)를 꼭 넣어요. 'Nevertheless we'처럼 콤마를 빼면 틀린 느낌!" },
          { ko: '그 책은 아주 두꺼워. 그럼에도 불구하고 나는 하루 만에 다 읽었어.', en: 'The book is very thick. Nevertheless, I finished it in one day.', tip: "'그래도 여전히'라는 뜻이라 뒤에 놀라운 결과가 와요. Nevertheless = Nonetheless, 둘 다 같은 말이에요." }
        ]},
        { name: 'Admittedly · 인정하건대', items: [
          { ko: '인정하건대, 나는 어제 숙제를 다 못 했어.', en: "Admittedly, I didn't finish all my homework yesterday.", tip: "인정하건대 = Admittedly. 문장 맨 앞 + 콤마. 내가 인정하기 싫은 사실을 먼저 꺼낼 때 써요." },
          { ko: '그 시험은, 인정하건대, 생각보다 쉬웠어.', en: 'The test was, admittedly, easier than I thought.', tip: "문장 중간에 넣을 땐 앞뒤로 콤마 두 개! 'was, admittedly, easier' — 콤마를 빼면 어색해져요." }
        ]},
        { name: 'Alternatively · 그게 아니면', items: [
          { ko: '우리는 버스를 탈 수 있어. 그게 아니면, 걸어가도 돼.', en: 'We can take the bus. Alternatively, we can walk.', tip: "그게 아니면 = Alternatively. 문장 맨 앞 + 콤마. 다른 방법을 하나 더 보여 줄 때 써요." },
          { ko: '숙제를 지금 해도 돼. 그게 아니면, 저녁을 먹고 해도 돼.', en: 'You can do your homework now; alternatively, you can do it after dinner.', tip: "or 대신 쓰면 글이 근사해져요. 세미콜론(;) + alternatively + 콤마로 두 문장을 이어요." }
        ]},
        { name: 'Consequently · 그 결과로', items: [
          { ko: '나는 밤을 새웠어. 그 결과로, 아침에 너무 피곤했어.', en: 'I stayed up all night. Consequently, I was very tired in the morning.', tip: "그 결과로 = Consequently. 앞일 때문에 뒤일이 생겼을 때, 문장 맨 앞 + 콤마." },
          { ko: '비가 계속 내렸어. 그 결과로, 운동회가 다음 주로 미뤄졌어.', en: 'It kept raining. Consequently, the school sports day was put off until next week.', tip: "'그래서(so)'를 consequently로 바꾸면 글이 훨씬 고급스러워져요. 콤마 잊지 마세요!" }
        ]},
        { name: 'Hence · 그러므로', items: [
          { ko: '오늘은 일요일이야. 그러므로 학교에 안 가도 돼.', en: "Today is Sunday. Hence, we don't have to go to school.", tip: "그러므로 = Hence. 문장 맨 앞 + 콤마. so와 뜻은 같지만 훨씬 짧고 격식 있는 말이에요." },
          { ko: '그는 매일 연습했어. 그러므로 그는 지금 피아노를 아주 잘 쳐.', en: 'He practiced every day. Hence, he plays the piano very well now.', tip: "hence 뒤에도 콤마! 'hence the name'처럼 명사만 붙여 '그래서 그 이름'이라고도 해요." }
        ]},
        { name: 'Accordingly · 따라서', items: [
          { ko: '규칙이 바뀌었어. 따라서 우리는 새 규칙을 따라야 해.', en: 'The rules have changed. Accordingly, we must follow the new rules.', tip: "따라서 = Accordingly. 문장 맨 앞 + 콤마. 앞의 내용에 '맞춰서' 행동한다는 뜻이에요." },
          { ko: '우리는 규칙에 따라서 행동했어.', en: 'We acted accordingly.', tip: "문장 끝에 붙이면 '그에 맞게'라는 뜻: act accordingly = 그에 맞게 행동하다. 주어 + 동사 + accordingly!" }
        ]},
        { name: 'Thereby · 그렇게 함으로써', items: [
          { ko: '그는 매일 연습했어. 그렇게 함으로써 그는 피아노 대회에서 우승했어.', en: 'He practiced every day, thereby winning the piano contest.', tip: "thereby는 두 문장을 하나로! thereby + 동사-ing: thereby winning = 그렇게 함으로써 우승한." },
          { ko: '우리는 전기를 아꼈어. 그렇게 함으로써 지구를 조금 도왔어.', en: 'We saved electricity, thereby helping the Earth a little.', tip: "thereby 뒤에는 주로 -ing가 와요. 'thereby we helped'처럼 주어 + 동사를 그대로 붙이면 틀려요." }
        ]}
      ]
    }
  ]
};
