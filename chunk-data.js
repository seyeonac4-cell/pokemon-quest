/* ============================================================
   chunk-data.js — 직독직해 문장 은행 (2026-12-05 심화판)
   ------------------------------------------------------------
   구조: levels[] + patterns[].sentences[]
     sr  : SR(Star Reading) 지수 — 문장 길이·어휘·구문 복잡도 기준
     en  : 완성된 영어 문장 (문장부호 포함)
     u[] : meaning unit(덩어리). en·ko·role(S/V/O/C/M/VC/VO)·tag·hl
     br  : u 인덱스(1부터) 뒤에서 끊는다는 표시 = 끊어읽기 정답
     note: 진짜 주어·동사를 찾는 한 줄 해설
     gp  : 문법 포인트 (왜 이 형태인지)
     trap: 직독직해 함정 팁
     mvq : 본동사 퀴즈 {a: 정답, o: 보기 4개}
   u의 en을 순서대로 공백으로 이으면 en과 100% 같아야 한다.
   ============================================================ */
window.CHUNK_BANK = {
 "version": "2026-12-05-deep",
 "levels": [
  {
   "n": 1,
   "name": "중등 기초",
   "emoji": "🌱",
   "desc": "전치사구·to부정사·동명사 — 끊어 읽기의 기본기",
   "srLo": 4.0,
   "srHi": 5.5,
   "srDesc": "미국 4~5학년 수준",
   "books": [
    {
     "t": "Charlotte's Web",
     "a": "E.B. White",
     "ar": 4.4,
     "k": "거미 샬롯과 돼지 윌버의 우정 이야기"
    },
    {
     "t": "Number the Stars",
     "a": "Lois Lowry",
     "ar": 4.5,
     "k": "전쟁 중 유대인 친구를 지킨 덴마크 소녀의 이야기"
    },
    {
     "t": "Holes",
     "a": "Louis Sachar",
     "ar": 4.6,
     "k": "사막 교화소에서 구멍을 파며 비밀을 풀어 가는 소년"
    },
    {
     "t": "Bridge to Terabithia",
     "a": "Katherine Paterson",
     "ar": 4.6,
     "k": "상상의 나라를 함께 만든 두 친구의 이야기"
    },
    {
     "t": "Percy Jackson: The Lightning Thief",
     "a": "Rick Riordan",
     "ar": 4.7,
     "k": "제우스의 번개를 훔쳤다는 누명을 쓴 소년의 모험"
    },
    {
     "t": "A Wrinkle in Time",
     "a": "Madeleine L'Engle",
     "ar": 4.7,
     "k": "시간과 공간을 넘어 아버지를 찾아 나서는 아이들"
    },
    {
     "t": "Wonder",
     "a": "R.J. Palacio",
     "ar": 4.8,
     "k": "얼굴이 다른 어거스가 처음 학교에 다니며 겪는 일"
    },
    {
     "t": "The BFG",
     "a": "Roald Dahl",
     "ar": 4.8,
     "k": "거인 나라에 끌려간 소피와 착한 거인의 이야기"
    },
    {
     "t": "Matilda",
     "a": "Roald Dahl",
     "ar": 5.0,
     "k": "책을 사랑하는 천재 소녀 마틸다의 통쾌한 반격"
    },
    {
     "t": "The Wild Robot",
     "a": "Peter Brown",
     "ar": 5.1,
     "k": "무인도에 표류한 로봇 로즈가 동물들과 사는 이야기"
    },
    {
     "t": "Harry Potter and the Sorcerer's Stone",
     "a": "J.K. Rowling",
     "ar": 5.5,
     "k": "마법 학교에 입학한 해리의 첫 모험"
    }
   ]
  },
  {
   "n": 2,
   "name": "고1~2 핵심",
   "emoji": "🌿",
   "desc": "관계사·수동태·현재완료·접속사절 — 긴 문장의 뼈대",
   "srLo": 6.0,
   "srHi": 7.9,
   "srDesc": "미국 6~7학년 수준",
   "books": [
    {
     "t": "The Secret Garden",
     "a": "Frances Hodgson Burnett",
     "ar": 6.3,
     "k": "비밀의 정원을 발견한 메리와 콜린이 되살아나는 이야기"
    },
    {
     "t": "The Hobbit",
     "a": "J.R.R. Tolkien",
     "ar": 6.6,
     "k": "빌보 배긴스가 용의 보물을 찾아 떠나는 모험"
    },
    {
     "t": "A Christmas Carol",
     "a": "Charles Dickens",
     "ar": 6.7,
     "k": "구두쇠 스크루지가 세 유령을 만나 변하는 이야기"
    },
    {
     "t": "Anne of Green Gables",
     "a": "L.M. Montgomery",
     "ar": 7.3,
     "k": "초록 지붕 집에 온 앤의 밝고 씩씩한 성장기"
    },
    {
     "t": "Animal Farm",
     "a": "George Orwell",
     "ar": 7.3,
     "k": "동물들이 스스로 농장을 꾸리지만 권력 앞에 무너지는 우화"
    },
    {
     "t": "The Great Gatsby",
     "a": "F. Scott Fitzgerald",
     "ar": 7.3,
     "k": "화려한 파티 뒤에 감춰진 개츠비의 사랑과 꿈"
    },
    {
     "t": "The Fellowship of the Ring",
     "a": "J.R.R. Tolkien",
     "ar": 7.5,
     "k": "반지 원정대가 반지를 없애러 떠나는 대서사시의 시작"
    },
    {
     "t": "Little Women",
     "a": "Louisa May Alcott",
     "ar": 7.9,
     "k": "네 자매가 각자의 꿈을 키우며 자라는 이야기"
    },
    {
     "t": "Jane Eyre",
     "a": "Charlotte Brontë",
     "ar": 7.9,
     "k": "어려운 환경을 이겨 내고 자기 삶을 택한 제인의 이야기"
    }
   ]
  },
  {
   "n": 3,
   "name": "수능 고난도",
   "emoji": "🌳",
   "desc": "분사구문·It강조·what절·도치 — 수능형 복문",
   "srLo": 8.0,
   "srHi": 9.9,
   "srDesc": "미국 8~9학년 수준",
   "books": [
    {
     "t": "The Adventures of Tom Sawyer",
     "a": "Mark Twain",
     "ar": 8.1,
     "k": "장난꾸러기 톰과 친구들의 미시시피 강변 모험"
    },
    {
     "t": "Treasure Island",
     "a": "Robert Louis Stevenson",
     "ar": 8.3,
     "k": "보물 지도를 따라 보물섬으로 떠나는 짐의 모험"
    },
    {
     "t": "The Count of Monte Cristo",
     "a": "Alexandre Dumas",
     "ar": 8.8,
     "k": "누명을 쓰고 갇힌 단테스가 보물을 얻고 복수하는 이야기"
    },
    {
     "t": "1984",
     "a": "George Orwell",
     "ar": 8.9,
     "k": "거대한 감시 아래에서 진실을 지키려는 윈스턴의 이야기"
    },
    {
     "t": "Great Expectations",
     "a": "Charles Dickens",
     "ar": 9.2,
     "k": "가난한 소년 핍이 신사가 되며 겪는 성장과 깨달음"
    },
    {
     "t": "A Tale of Two Cities",
     "a": "Charles Dickens",
     "ar": 9.7,
     "k": "혁명의 소용돌이 속 두 도시와 희생의 이야기"
    }
   ]
  },
  {
   "n": 4,
   "name": "수능 킬러 장문",
   "emoji": "🚀",
   "desc": "관계절 중첩·동격 that·혼합가정법·도치 — 25~32단어 장문",
   "srLo": 10.0,
   "srHi": 12.9,
   "srDesc": "미국 10~12학년 이상",
   "books": [
    {
     "t": "Twenty Thousand Leagues Under the Sea",
     "a": "Jules Verne",
     "ar": 10.0,
     "k": "잠수함 노틸러스호를 타고 바다 밑을 탐험하는 이야기"
    },
    {
     "t": "Moby-Dick",
     "a": "Herman Melville",
     "ar": 10.3,
     "k": "거대한 흰 고래를 쫓는 에이해브 선장의 집념"
    },
    {
     "t": "The Last of the Mohicans",
     "a": "James Fenimore Cooper",
     "ar": 10.3,
     "k": "북미 원주민과 백인 정찰병의 우정과 전쟁"
    },
    {
     "t": "Hamlet",
     "a": "William Shakespeare",
     "ar": 10.5,
     "k": "아버지의 죽음에 얽힌 진실을 파헤치는 덴마크 왕자의 비극"
    },
    {
     "t": "The Mysterious Island",
     "a": "Jules Verne",
     "ar": 10.8,
     "k": "무인도에 떨어진 다섯 사람이 문명을 다시 세우는 이야기"
    },
    {
     "t": "Wuthering Heights",
     "a": "Emily Brontë",
     "ar": 11.3,
     "k": "황야의 저택에서 이어지는 히스클리프와 캐서린의 사랑과 집념"
    },
    {
     "t": "Oliver Twist",
     "a": "Charles Dickens",
     "ar": 11.3,
     "k": "런던 거리의 고아 올리버가 진짜 가족을 찾아가는 이야기"
    },
    {
     "t": "The Scarlet Letter",
     "a": "Nathaniel Hawthorne",
     "ar": 11.7,
     "k": "죄와 벌, 숨겨진 진실을 다룬 청교도 시대의 이야기"
    },
    {
     "t": "Pride and Prejudice",
     "a": "Jane Austen",
     "ar": 12.0,
     "k": "엘리자베스와 다아시가 서로를 알아 가는 사랑 이야기"
    },
    {
     "t": "Robinson Crusoe",
     "a": "Daniel Defoe",
     "ar": 12.3,
     "k": "무인도에서 28년을 살아낸 크루소의 기록"
    },
    {
     "t": "Frankenstein",
     "a": "Mary Shelley",
     "ar": 12.4,
     "k": "생명을 만들어 낸 과학자와 그 창조물의 비극"
    }
   ]
  }
 ],
 "patterns": [
  {
   "id": "L1-1",
   "level": 1,
   "name": "명사 뒤 전치사구",
   "sub": "in / on / with 가 앞의 명사를 꾸밀 때",
   "tip": "명사 뒤에 in·on·with 같은 전치사구가 붙으면 '~을 입은 / ~위에 있는 / ~을 쓴'처럼 앞의 명사를 꾸며요. 이 덩어리를 빼도 문장 뼈대는 그대로 남아요.",
   "sentences": [
    {
     "id": "L1-1-01",
     "en": "The girl in the blue dress is my sister.",
     "u": [
      {
       "en": "The girl",
       "ko": "그 소녀는",
       "role": "S"
      },
      {
       "en": "in the blue dress",
       "ko": "파란 드레스를 입은",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "is my sister.",
       "ko": "내 여동생이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "진짜 주어는 The girl, 진짜 동사는 is! in the blue dress를 빼도 \"The girl is my sister.\"로 완벽한 문장이 돼요.",
     "sr": 4.9
    },
    {
     "id": "L1-1-02",
     "en": "The books on the desk are mine.",
     "u": [
      {
       "en": "The books",
       "ko": "그 책들은",
       "role": "S"
      },
      {
       "en": "on the desk",
       "ko": "책상 위에 놓인",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "are mine.",
       "ko": "내 것이다",
       "role": "VC",
       "hl": [
        [
         "are",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "주어 The books가 복수라서 동사도 are. on the desk는 books를 꾸며요.",
     "sr": 4.5
    },
    {
     "id": "L1-1-03",
     "en": "The man with glasses is our teacher.",
     "u": [
      {
       "en": "The man",
       "ko": "그 남자는",
       "role": "S"
      },
      {
       "en": "with glasses",
       "ko": "안경을 쓴",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "is our teacher.",
       "ko": "우리 선생님이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "with glasses는 '안경과 함께'가 아니라 '안경을 쓴'이라는 뜻으로 The man을 꾸며요.",
     "sr": 4.7
    },
    {
     "id": "L1-1-04",
     "en": "I bought a cup of coffee for my mom.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "bought",
       "ko": "샀다",
       "role": "V"
      },
      {
       "en": "a cup of coffee",
       "ko": "커피 한 잔을",
       "role": "O",
       "tag": "전치사구"
      },
      {
       "en": "for my mom.",
       "ko": "엄마를 위해",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "a cup of coffee는 통째로 '커피 한 잔'이라는 목적어 한 덩어리예요. of 하나하나 떼어 읽지 않아요.",
     "sr": 4.8
    },
    {
     "id": "L1-1-05",
     "en": "The keys to the front door are missing.",
     "u": [
      {
       "en": "The keys",
       "ko": "그 열쇠들은",
       "role": "S"
      },
      {
       "en": "to the front door",
       "ko": "현관문의",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "are missing.",
       "ko": "없어졌다",
       "role": "VC",
       "hl": [
        [
         "are",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "to the front door가 The keys를 꾸며 '현관문 열쇠'가 돼요. 진짜 동사는 are missing.",
     "sr": 4.8
    },
    {
     "id": "L1-1-06",
     "en": "She put the flowers in the vase.",
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "put",
       "ko": "놓았다",
       "role": "V"
      },
      {
       "en": "the flowers",
       "ko": "꽃들을",
       "role": "O"
      },
      {
       "en": "in the vase.",
       "ko": "꽃병 안에",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "여기서 in the vase는 꽃을 꾸미지 않고 put을 꾸며 '어디에 놓았는지'를 알려 줘요. 같은 전치사구도 위치에 따라 하는 일이 달라요!",
     "sr": 4.5
    },
    {
     "id": "L1-1-07",
     "en": "The house on the hill looks very old.",
     "u": [
      {
       "en": "The house",
       "ko": "그 집은",
       "role": "S"
      },
      {
       "en": "on the hill",
       "ko": "언덕 위에 있는",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "looks very old.",
       "ko": "아주 낡아 보인다",
       "role": "VC",
       "hl": [
        [
         "looks",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "looks는 '보다'가 아니라 '~해 보이다'라는 동사. very old는 형용사 보어예요.",
     "sr": 4.8
    },
    {
     "id": "L1-1-08",
     "en": "The restaurant near the station is always busy.",
     "u": [
      {
       "en": "The restaurant",
       "ko": "그 식당은",
       "role": "S"
      },
      {
       "en": "near the station",
       "ko": "역 근처에 있는",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "is always busy.",
       "ko": "항상 붐빈다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "near는 '가까운'이라는 뜻의 전치사. 역시 식당을 꾸며요.",
     "sr": 5.0
    },
    {
     "id": "L1-1-09",
     "en": "My grandmother lives in a small mountain village.",
     "u": [
      {
       "en": "My grandmother",
       "ko": "우리 할머니는",
       "role": "S"
      },
      {
       "en": "lives",
       "ko": "사신다",
       "role": "V"
      },
      {
       "en": "in a small mountain village.",
       "ko": "작은 산골 마을에",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "lives 뒤의 전치사구는 '어디에 사는지'를 알려 주는 부사구. 명사를 꾸미는 게 아니에요.",
     "sr": 5.1
    },
    {
     "id": "L1-1-10",
     "en": "The boy next to me fell asleep in class.",
     "u": [
      {
       "en": "The boy",
       "ko": "그 소년은",
       "role": "S"
      },
      {
       "en": "next to me",
       "ko": "내 옆에 있는",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "fell asleep",
       "ko": "잠들었다",
       "role": "V"
      },
      {
       "en": "in class.",
       "ko": "수업 시간에",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "fell asleep는 통째로 '잠들다'라는 동사 덩어리. next to me는 The boy를, in class는 fell asleep를 꾸며요.",
     "sr": 4.9
    }
   ],
   "srLo": 4.5,
   "srHi": 5.1
  },
  {
   "id": "L1-2",
   "level": 1,
   "name": "동사 뒤 부사구",
   "sub": "어디서·언제·어떻게를 알려 주는 덩어리",
   "tip": "동사 뒤에 오는 전치사구·부사는 '어디서 / 언제 / 어떻게'를 알려 줘요. 앞에서부터 '~에서 / ~에'로 이어 읽으면 끝까지 자연스러워요.",
   "sentences": [
    {
     "id": "L1-2-01",
     "en": "We met at the library yesterday.",
     "u": [
      {
       "en": "We",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "met",
       "ko": "만났다",
       "role": "V"
      },
      {
       "en": "at the library",
       "ko": "도서관에서",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "yesterday.",
       "ko": "어제",
       "role": "M",
       "tag": "부사"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "영어는 '어디서 → 언제' 순서로 늘어놓아요. 한국말과 순서가 같아서 앞에서부터 읽기 편해요.",
     "sr": 4.5
    },
    {
     "id": "L1-2-02",
     "en": "She studies English every evening.",
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "studies",
       "ko": "공부한다",
       "role": "V"
      },
      {
       "en": "English",
       "ko": "영어를",
       "role": "O"
      },
      {
       "en": "every evening.",
       "ko": "매일 저녁",
       "role": "M",
       "tag": "부사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "목적어 English와 시간 덩어리 every evening을 따로 끊어 읽어요.",
     "sr": 4.6
    },
    {
     "id": "L1-2-03",
     "en": "The bus stopped in front of the school.",
     "u": [
      {
       "en": "The bus",
       "ko": "버스는",
       "role": "S"
      },
      {
       "en": "stopped",
       "ko": "멈췄다",
       "role": "V"
      },
      {
       "en": "in front of the school.",
       "ko": "학교 앞에서",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "in front of는 '~앞에'라는 한 덩어리 전치사. of에서 끊지 않아요.",
     "sr": 4.8
    },
    {
     "id": "L1-2-04",
     "en": "I woke up at six in the morning.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "woke up",
       "ko": "일어났다",
       "role": "V"
      },
      {
       "en": "at six",
       "ko": "6시에",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "in the morning.",
       "ko": "아침에",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "woke up은 '일어나다' 한 덩어리 동사. at six과 in the morning은 시간을 두 번 알려 줘요.",
     "sr": 4.6
    },
    {
     "id": "L1-2-05",
     "en": "He runs in the park every morning.",
     "u": [
      {
       "en": "He",
       "ko": "그는",
       "role": "S"
      },
      {
       "en": "runs",
       "ko": "달린다",
       "role": "V"
      },
      {
       "en": "in the park",
       "ko": "공원에서",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "every morning.",
       "ko": "매일 아침",
       "role": "M",
       "tag": "부사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "장소(in the park) 다음에 시간(every morning) 순서로 이어 읽어요.",
     "sr": 4.6
    },
    {
     "id": "L1-2-06",
     "en": "We had a picnic by the river last Sunday.",
     "u": [
      {
       "en": "We",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "had a picnic",
       "ko": "소풍을 했다",
       "role": "VO",
       "hl": [
        [
         "had",
         "V"
        ]
       ]
      },
      {
       "en": "by the river",
       "ko": "강가에서",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "last Sunday.",
       "ko": "지난 일요일에",
       "role": "M",
       "tag": "부사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "had a picnic은 '소풍을 했다'라는 한 덩어리 표현이에요. 한 단어씩 '가졌다 / 소풍을'로 나누지 않아요.",
     "sr": 4.9
    },
    {
     "id": "L1-2-07",
     "en": "The children played happily in the snow.",
     "u": [
      {
       "en": "The children",
       "ko": "아이들은",
       "role": "S"
      },
      {
       "en": "played",
       "ko": "놀았다",
       "role": "V"
      },
      {
       "en": "happily",
       "ko": "즐겁게",
       "role": "M",
       "tag": "부사"
      },
      {
       "en": "in the snow.",
       "ko": "눈 속에서",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "happily는 '어떻게'를 알려 주는 부사. 방법 → 장소 순서로 이어 읽어요.",
     "sr": 4.8
    },
    {
     "id": "L1-2-08",
     "en": "My mom works at a bakery in the morning.",
     "u": [
      {
       "en": "My mom",
       "ko": "우리 엄마는",
       "role": "S"
      },
      {
       "en": "works",
       "ko": "일하신다",
       "role": "V"
      },
      {
       "en": "at a bakery",
       "ko": "제과점에서",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "in the morning.",
       "ko": "아침에",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "at a bakery의 at은 '~에서(일하다)'라는 좁은 장소를 알려 주는 전치사예요.",
     "sr": 4.9
    },
    {
     "id": "L1-2-09",
     "en": "We walked along the beach for an hour.",
     "u": [
      {
       "en": "We",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "walked",
       "ko": "걸었다",
       "role": "V"
      },
      {
       "en": "along the beach",
       "ko": "해변을 따라",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "for an hour.",
       "ko": "한 시간 동안",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "along은 '~을 따라', for는 '~동안'. 두 전치사구를 각각 한 덩어리로 끊어요.",
     "sr": 4.8
    },
    {
     "id": "L1-2-10",
     "en": "The baby slept in my arms all night.",
     "u": [
      {
       "en": "The baby",
       "ko": "아기는",
       "role": "S"
      },
      {
       "en": "slept",
       "ko": "잤다",
       "role": "V"
      },
      {
       "en": "in my arms",
       "ko": "내 품에서",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "all night.",
       "ko": "밤새",
       "role": "M",
       "tag": "부사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "all night는 전치사 없이도 시간을 알려 주는 부사구예요.",
     "sr": 4.7
    }
   ],
   "srLo": 4.5,
   "srHi": 4.9
  },
  {
   "id": "L1-3",
   "level": 1,
   "name": "to부정사 · 동명사",
   "sub": "~하는 것 = 명사 덩어리",
   "tip": "to + 동사원형, 그리고 동사에 ing를 붙인 동명사는 '~하는 것'이라는 명사 덩어리! 문장 맨 앞에 오면 주어, 동사 뒤에 오면 목적어예요. 통째로 묶어서 읽어요.",
   "sentences": [
    {
     "id": "L1-3-01",
     "en": "To learn a language takes time.",
     "u": [
      {
       "en": "To learn a language",
       "ko": "언어를 배우는 것은",
       "role": "S",
       "tag": "to부정사"
      },
      {
       "en": "takes",
       "ko": "걸린다",
       "role": "V"
      },
      {
       "en": "time.",
       "ko": "시간이",
       "role": "O"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "주어가 To learn a language 하나라서 동사는 takes(단수). 긴 주어에 끌려 take로 쓰면 틀려요.",
     "sr": 4.5
    },
    {
     "id": "L1-3-02",
     "en": "Swimming is good for your health.",
     "u": [
      {
       "en": "Swimming",
       "ko": "수영은",
       "role": "S",
       "tag": "동명사"
      },
      {
       "en": "is good",
       "ko": "좋다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      },
      {
       "en": "for your health.",
       "ko": "건강에",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "Swimming은 '수영하다'가 아니라 '수영하는 것'이라는 주어. be good for = '~에 좋다'.",
     "sr": 4.5
    },
    {
     "id": "L1-3-03",
     "en": "I want to visit Jeju Island someday.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "want",
       "ko": "원한다",
       "role": "V"
      },
      {
       "en": "to visit Jeju Island",
       "ko": "제주도를 방문하는 것을",
       "role": "O",
       "tag": "to부정사"
      },
      {
       "en": "someday.",
       "ko": "언젠가",
       "role": "M",
       "tag": "부사"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "want의 목적어는 to visit 이하 전체. 'to'에서 끊지 말고 한 덩어리로 읽어요.",
     "sr": 4.7
    },
    {
     "id": "L1-3-04",
     "en": "My hobby is taking pictures.",
     "u": [
      {
       "en": "My hobby",
       "ko": "내 취미는",
       "role": "S"
      },
      {
       "en": "is taking pictures.",
       "ko": "사진 찍는 것이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1
     ],
     "note": "보어 자리에 동명사 taking pictures가 왔어요. be동사 뒤의 ing는 '~하는 것'으로 읽어요.",
     "sr": 4.4
    },
    {
     "id": "L1-3-05",
     "en": "She likes reading books before bed.",
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "likes",
       "ko": "좋아한다",
       "role": "V"
      },
      {
       "en": "reading books",
       "ko": "책 읽는 것을",
       "role": "O",
       "tag": "동명사"
      },
      {
       "en": "before bed.",
       "ko": "자기 전에",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "reading books가 목적어 한 덩어리. before bed는 시간을 알려 주는 덩어리예요.",
     "sr": 5.1
    },
    {
     "id": "L1-3-06",
     "en": "We decided to walk home.",
     "u": [
      {
       "en": "We",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "decided",
       "ko": "결심했다",
       "role": "V"
      },
      {
       "en": "to walk home.",
       "ko": "집까지 걷기로",
       "role": "O",
       "tag": "to부정사"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "decide to ~ = '~하기로 결심하다'. to 이하가 통째로 목적어예요.",
     "sr": 4.2
    },
    {
     "id": "L1-3-07",
     "en": "Drinking enough water is important.",
     "u": [
      {
       "en": "Drinking enough water",
       "ko": "충분한 물을 마시는 것은",
       "role": "S",
       "tag": "동명사"
      },
      {
       "en": "is important.",
       "ko": "중요하다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1
     ],
     "note": "동명사 주어는 단수로 봐서 is. enough는 명사 water 앞에서 '충분한'으로 꾸며요.",
     "sr": 4.7
    },
    {
     "id": "L1-3-08",
     "en": "I forgot to bring my umbrella.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "forgot",
       "ko": "잊었다",
       "role": "V"
      },
      {
       "en": "to bring my umbrella.",
       "ko": "우산을 가져오는 것을",
       "role": "O",
       "tag": "to부정사"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "forget to ~ = '~할 것을 잊다'. to 이하가 목적어예요.",
     "sr": 4.4
    },
    {
     "id": "L1-3-09",
     "en": "She enjoys listening to music.",
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "enjoys",
       "ko": "즐긴다",
       "role": "V"
      },
      {
       "en": "listening to music.",
       "ko": "음악 듣는 것을",
       "role": "O",
       "tag": "동명사"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "enjoy 뒤에는 to부정사가 아니라 동명사! listening to까지가 한 덩어리 목적어예요.",
     "sr": 4.4
    },
    {
     "id": "L1-3-10",
     "en": "My dream is to become a nurse.",
     "u": [
      {
       "en": "My dream",
       "ko": "내 꿈은",
       "role": "S"
      },
      {
       "en": "is to become a nurse.",
       "ko": "간호사가 되는 것이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1
     ],
     "note": "보어 자리의 to부정사는 '~하는 것'. is와 to become 사이를 끊지 않고 이어 읽어요.",
     "sr": 4.5
    }
   ],
   "srLo": 4.2,
   "srHi": 5.1
  },
  {
   "id": "L2-1",
   "level": 2,
   "name": "관계대명사 who · which · that",
   "sub": "명사 뒤에서 '~하는'으로 이어 받기",
   "tip": "명사 뒤에 who(사람)·which(사물)·that이 나오면 '~하는 / ~했던'으로 앞의 명사를 이어 받아요. who/which/that부터 절이 끝나는 곳까지를 한 덩어리로 묶어 앞에서 바로 읽어요.",
   "sentences": [
    {
     "id": "L2-1-01",
     "en": "The boy who won the race practiced every day.",
     "u": [
      {
       "en": "The boy",
       "ko": "그 소년은",
       "role": "S"
      },
      {
       "en": "who won the race",
       "ko": "그 경주에서 우승한",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "practiced",
       "ko": "연습했다",
       "role": "V"
      },
      {
       "en": "every day.",
       "ko": "매일",
       "role": "M",
       "tag": "부사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "who won the race를 빼면 \"The boy practiced every day.\" — 진짜 주어 The boy, 진짜 동사 practiced. who는 '그 소년은'을 다시 받는 말이에요.",
     "sr": 7.2
    },
    {
     "id": "L2-1-02",
     "en": "I have a friend who lives in Busan.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "have",
       "ko": "가지고 있다",
       "role": "V"
      },
      {
       "en": "a friend",
       "ko": "친구를",
       "role": "O"
      },
      {
       "en": "who lives in Busan.",
       "ko": "부산에 사는",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "who는 a friend를 받아요. who 이하를 떼어 내도 \"I have a friend.\"로 문장이 완성돼요.",
     "sr": 6.8
    },
    {
     "id": "L2-1-03",
     "en": "The book which is on the table is mine.",
     "u": [
      {
       "en": "The book",
       "ko": "그 책은",
       "role": "S"
      },
      {
       "en": "which is on the table",
       "ko": "탁자 위에 있는",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "is mine.",
       "ko": "내 것이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "which는 사물(The book)을 받아요. 관계절이 가운데 끼어도 진짜 동사는 맨 뒤의 is!",
     "sr": 6.9
    },
    {
     "id": "L2-1-04",
     "en": "This is the house that my grandfather built.",
     "u": [
      {
       "en": "This is the house",
       "ko": "이것은 그 집이다",
       "role": "VC",
       "hl": [
        [
         "This",
         "S"
        ],
        [
         "is",
         "V"
        ]
       ]
      },
      {
       "en": "that my grandfather built.",
       "ko": "내 할아버지가 지은",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1
     ],
     "note": "that은 the house를 받고, 관계절 안에서는 built의 목적어 역할을 겸해요. '내 할아버지가 지은(집)'으로 앞에서 이어 읽어요.",
     "sr": 7.2
    },
    {
     "id": "L2-1-05",
     "en": "The girl who sits next to me is very kind.",
     "u": [
      {
       "en": "The girl",
       "ko": "그 소녀는",
       "role": "S"
      },
      {
       "en": "who sits next to me",
       "ko": "내 옆에 앉는",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "is very kind.",
       "ko": "아주 친절하다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "주어 The girl과 동사 is 사이에 관계절이 끼어 있어도 주어는 단수라서 is.",
     "sr": 7.0
    },
    {
     "id": "L2-1-06",
     "en": "I lost the phone that my mom gave me.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "lost",
       "ko": "잃어버렸다",
       "role": "V"
      },
      {
       "en": "the phone",
       "ko": "핸드폰을",
       "role": "O"
      },
      {
       "en": "that my mom gave me.",
       "ko": "엄마가 준",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "that my mom gave me = '엄마가 내게 준'. give는 'give + 사람 + 물건' 순서라서 me를 '나를'이 아니라 '내게'로 읽어요.",
     "sr": 6.8
    },
    {
     "id": "L2-1-07",
     "en": "We saw a dog which had only three legs.",
     "u": [
      {
       "en": "We",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "saw",
       "ko": "보았다",
       "role": "V"
      },
      {
       "en": "a dog",
       "ko": "개를",
       "role": "O"
      },
      {
       "en": "which had only three legs.",
       "ko": "다리가 세 개뿐인",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "which는 동물 a dog를 받아요. '다리가 세 개뿐인 개를 보았다'로 앞에서 이어 읽어요.",
     "sr": 6.9
    },
    {
     "id": "L2-1-08",
     "en": "The man who is talking to my dad is a doctor.",
     "u": [
      {
       "en": "The man",
       "ko": "그 남자는",
       "role": "S"
      },
      {
       "en": "who is talking to my dad",
       "ko": "우리 아빠와 이야기하는",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "is a doctor.",
       "ko": "의사다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "is가 두 번 나와 헷갈려요. 앞의 is는 who절 안의 동사, 문장의 진짜 동사는 맨 뒤 is!",
     "sr": 7.1
    },
    {
     "id": "L2-1-09",
     "en": "I want to meet the singer who wrote this song.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "want to meet",
       "ko": "만나고 싶다",
       "role": "V",
       "tag": "to부정사"
      },
      {
       "en": "the singer",
       "ko": "그 가수를",
       "role": "O"
      },
      {
       "en": "who wrote this song.",
       "ko": "이 노래를 쓴",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "want to meet는 '만나고 싶다' 한 덩어리. 목적어 the singer 뒤에 who절이 붙어 '이 노래를 쓴 가수'가 돼요.",
     "sr": 7.1
    },
    {
     "id": "L2-1-10",
     "en": "The cake that she made was delicious.",
     "u": [
      {
       "en": "The cake",
       "ko": "그 케이크는",
       "role": "S"
      },
      {
       "en": "that she made",
       "ko": "그녀가 만든",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "was delicious.",
       "ko": "맛있었다",
       "role": "VC",
       "hl": [
        [
         "was",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "that이 관계절 안에서 made의 목적어 역할을 해요. 문장의 진짜 동사는 was delicious.",
     "sr": 7.0
    }
   ],
   "srLo": 6.8,
   "srHi": 7.2
  },
  {
   "id": "L2-2",
   "level": 2,
   "name": "관계부사 when · where · why",
   "sub": "장소·시간·이유 명사 뒤에서 '~한 곳/때'",
   "tip": "장소·시간·이유 명사 뒤의 where·when·why는 '~한 곳 / ~한 때 / ~한 이유'로 앞에서 바로 이어 읽어요. 뒤에 이어질 말이 없으면 '~할 때 / 왜 ~인지'로 통째로 부사절·명사절이 돼요.",
   "sentences": [
    {
     "id": "L2-2-01",
     "en": "This is the park where we first met.",
     "u": [
      {
       "en": "This is the park",
       "ko": "여기는 그 공원이다",
       "role": "VC",
       "hl": [
        [
         "This",
         "S"
        ],
        [
         "is",
         "V"
        ]
       ]
      },
      {
       "en": "where we first met.",
       "ko": "우리가 처음 만난",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1
     ],
     "note": "where는 the park를 받아 '우리가 처음 만난(공원)'이 돼요. '어디서'를 묻는 의문사가 아니에요.",
     "sr": 6.8
    },
    {
     "id": "L2-2-02",
     "en": "I remember the day when we moved to this house.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "remember",
       "ko": "기억한다",
       "role": "V"
      },
      {
       "en": "the day",
       "ko": "그날을",
       "role": "O"
      },
      {
       "en": "when we moved to this house.",
       "ko": "우리가 이 집으로 이사 온",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "when은 the day를 받아요. '우리가 이 집으로 이사 온 날을 기억한다'로 앞에서 이어 읽어요.",
     "sr": 7.2
    },
    {
     "id": "L2-2-03",
     "en": "Do you know the reason why she was late?",
     "u": [
      {
       "en": "Do you know",
       "ko": "너는 아니?",
       "role": "V",
       "tag": "의문문"
      },
      {
       "en": "the reason",
       "ko": "그 이유를",
       "role": "O"
      },
      {
       "en": "why she was late?",
       "ko": "그녀가 늦은",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "why는 the reason을 받아 '그녀가 늦은 이유'가 돼요. the reason why는 짝꿍 표현이에요.",
     "sr": 6.9
    },
    {
     "id": "L2-2-04",
     "en": "That is the school where my mom works.",
     "u": [
      {
       "en": "That is the school",
       "ko": "저기가 그 학교다",
       "role": "VC",
       "hl": [
        [
         "That",
         "S"
        ],
        [
         "is",
         "V"
        ]
       ]
      },
      {
       "en": "where my mom works.",
       "ko": "우리 엄마가 일하는",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1
     ],
     "note": "where 뒤에는 '완전한 문장'(my mom works)이 와요. 관계대명사 which와 다른 점이에요.",
     "sr": 7.2
    },
    {
     "id": "L2-2-05",
     "en": "Tell me the time when the store opens.",
     "u": [
      {
       "en": "Tell me",
       "ko": "내게 말해 줘",
       "role": "V"
      },
      {
       "en": "the time",
       "ko": "그 시간을",
       "role": "O"
      },
      {
       "en": "when the store opens.",
       "ko": "가게가 문을 여는",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "when the store opens가 the time을 꾸며 '가게가 문을 여는 시간'이 돼요.",
     "sr": 6.9
    },
    {
     "id": "L2-2-06",
     "en": "I still remember the place where I was born.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "still remember",
       "ko": "아직 기억한다",
       "role": "V"
      },
      {
       "en": "the place",
       "ko": "그 장소를",
       "role": "O"
      },
      {
       "en": "where I was born.",
       "ko": "내가 태어난",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "where I was born은 수동태(was born)가 들어 있어요. '내가 태어난 장소'로 통째로 읽어요.",
     "sr": 7.1
    },
    {
     "id": "L2-2-07",
     "en": "Summer is the season when we go to the beach.",
     "u": [
      {
       "en": "Summer",
       "ko": "여름은",
       "role": "S"
      },
      {
       "en": "is the season",
       "ko": "계절이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      },
      {
       "en": "when we go to the beach.",
       "ko": "우리가 해변에 가는",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "when이 the season을 받아 '우리가 해변에 가는 계절'이 돼요.",
     "sr": 7.1
    },
    {
     "id": "L2-2-08",
     "en": "This is the village where my grandparents live.",
     "u": [
      {
       "en": "This is the village",
       "ko": "여기는 그 마을이다",
       "role": "VC",
       "hl": [
        [
         "This",
         "S"
        ],
        [
         "is",
         "V"
        ]
       ]
      },
      {
       "en": "where my grandparents live.",
       "ko": "조부모님이 사시는",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1
     ],
     "note": "where 이하는 '조부모님이 사시는'으로 앞의 the village를 이어 받아요.",
     "sr": 7.3
    },
    {
     "id": "L2-2-09",
     "en": "I don't know why he is so angry.",
     "u": [
      {
       "en": "I don't know",
       "ko": "나는 모른다",
       "role": "V"
      },
      {
       "en": "why he is so angry.",
       "ko": "왜 그가 그렇게 화가 났는지",
       "role": "O",
       "tag": "why 명사절"
      }
     ],
     "br": [
      1
     ],
     "note": "여기서 why는 꾸밀 명사가 없어서 '왜 ~인지'라는 명사절! know의 목적어가 돼요.",
     "sr": 6.6
    },
    {
     "id": "L2-2-10",
     "en": "That was the moment when everything changed.",
     "u": [
      {
       "en": "That",
       "ko": "그때는",
       "role": "S"
      },
      {
       "en": "was the moment",
       "ko": "순간이었다",
       "role": "VC",
       "hl": [
        [
         "was",
         "V"
        ]
       ]
      },
      {
       "en": "when everything changed.",
       "ko": "모든 것이 바뀐",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "the moment when = '~한 순간'. 모든 것이 바뀐 그 순간이었다로 앞에서 이어 읽어요.",
     "sr": 7.6
    }
   ],
   "srLo": 6.6,
   "srHi": 7.6
  },
  {
   "id": "L2-3",
   "level": 2,
   "name": "수동태 · 현재완료",
   "sub": "be + p.p. / have + p.p.",
   "tip": "be동사 + p.p.(과거분사)는 '~되다 / ~당하다'(수동태), have/has + p.p.는 '~해 왔다 / ~해 버렸다'(현재완료). p.p.가 나오면 앞의 be나 have와 한 덩어리로 묶어 읽어요.",
   "sentences": [
    {
     "id": "L2-3-01",
     "en": "The letter was written by my sister.",
     "u": [
      {
       "en": "The letter",
       "ko": "그 편지는",
       "role": "S"
      },
      {
       "en": "was written",
       "ko": "쓰였다",
       "role": "V",
       "tag": "수동태"
      },
      {
       "en": "by my sister.",
       "ko": "내 여동생에 의해",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "수동태에서는 행동한 사람을 by로 뒤에 붙여요. '내 동생이 썼다'를 뒤집어 '내 동생에 의해 쓰였다'로 읽어요.",
     "sr": 6.5
    },
    {
     "id": "L2-3-02",
     "en": "This bridge was built in 1990.",
     "u": [
      {
       "en": "This bridge",
       "ko": "이 다리는",
       "role": "S"
      },
      {
       "en": "was built",
       "ko": "지어졌다",
       "role": "V",
       "tag": "수동태"
      },
      {
       "en": "in 1990.",
       "ko": "1990년에",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "was built는 build의 과거분사 built와 be동사가 합쳐진 수동태예요.",
     "sr": 6.1
    },
    {
     "id": "L2-3-03",
     "en": "I have lived in Gwangju for ten years.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "have lived",
       "ko": "살아 왔다",
       "role": "V",
       "tag": "현재완료"
      },
      {
       "en": "in Gwangju",
       "ko": "광주에서",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "for ten years.",
       "ko": "10년 동안",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "have lived는 '살았다'가 아니라 '지금까지 살아 왔다'. for ten years가 그 기간을 알려 줘요.",
     "sr": 6.6
    },
    {
     "id": "L2-3-04",
     "en": "The window was broken by the strong wind.",
     "u": [
      {
       "en": "The window",
       "ko": "그 창문은",
       "role": "S"
      },
      {
       "en": "was broken",
       "ko": "깨졌다",
       "role": "V",
       "tag": "수동태"
      },
      {
       "en": "by the strong wind.",
       "ko": "강한 바람에 의해",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "broken은 break의 과거분사. by 뒤에 사람이 아닌 '바람'이 와도 수동태는 똑같아요.",
     "sr": 6.7
    },
    {
     "id": "L2-3-05",
     "en": "She has already finished her homework.",
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "has already finished",
       "ko": "이미 끝냈다",
       "role": "V",
       "tag": "현재완료"
      },
      {
       "en": "her homework.",
       "ko": "숙제를",
       "role": "O"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "already는 have와 p.p. 사이에 쏙 들어가요. 'has finished'를 떼어 놓지 말고 한 덩어리로!",
     "sr": 6.9
    },
    {
     "id": "L2-3-06",
     "en": "English is spoken in many countries.",
     "u": [
      {
       "en": "English",
       "ko": "영어는",
       "role": "S"
      },
      {
       "en": "is spoken",
       "ko": "말해진다",
       "role": "V",
       "tag": "수동태"
      },
      {
       "en": "in many countries.",
       "ko": "많은 나라에서",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "speak-spoke-spoken. p.p.가 spoken이라서 is spoken이 돼요.",
     "sr": 6.7
    },
    {
     "id": "L2-3-07",
     "en": "We have never seen such a big tree.",
     "u": [
      {
       "en": "We",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "have never seen",
       "ko": "본 적이 없다",
       "role": "V",
       "tag": "현재완료"
      },
      {
       "en": "such a big tree.",
       "ko": "그렇게 큰 나무를",
       "role": "O"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "never는 have와 seen 사이에. have never seen = '지금까지 한 번도 본 적이 없다'.",
     "sr": 6.4
    },
    {
     "id": "L2-3-08",
     "en": "My bike was stolen last night.",
     "u": [
      {
       "en": "My bike",
       "ko": "내 자전거는",
       "role": "S"
      },
      {
       "en": "was stolen",
       "ko": "도난당했다",
       "role": "V",
       "tag": "수동태"
      },
      {
       "en": "last night.",
       "ko": "어젯밤에",
       "role": "M",
       "tag": "부사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "steal-stole-stolen. '누가 훔쳤는지' 모를 때 수동태로 말해요.",
     "sr": 6.4
    },
    {
     "id": "L2-3-09",
     "en": "He has just left the office.",
     "u": [
      {
       "en": "He",
       "ko": "그는",
       "role": "S"
      },
      {
       "en": "has just left",
       "ko": "방금 떠났다",
       "role": "V",
       "tag": "현재완료"
      },
      {
       "en": "the office.",
       "ko": "사무실을",
       "role": "O"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "just는 '방금'. have/has + just + p.p.로 '방금 ~했다'를 말해요.",
     "sr": 6.3
    },
    {
     "id": "L2-3-10",
     "en": "The room is cleaned every morning.",
     "u": [
      {
       "en": "The room",
       "ko": "그 방은",
       "role": "S"
      },
      {
       "en": "is cleaned",
       "ko": "청소된다",
       "role": "V",
       "tag": "수동태"
      },
      {
       "en": "every morning.",
       "ko": "매일 아침",
       "role": "M",
       "tag": "부사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "is cleaned는 '청소된다'는 수동태. 습관을 말할 때도 수동태를 써요.",
     "sr": 6.6
    }
   ],
   "srLo": 6.1,
   "srHi": 6.9
  },
  {
   "id": "L2-4",
   "level": 2,
   "name": "접속사절 that · if · when · because",
   "sub": "절 하나를 통째로 덩어리로",
   "tip": "접속사(that·if·when·because·although)가 나오면 그 앞에서 한 번 끊고, 접속사부터 절이 끝나는 곳까지를 '~라고 / ~면 / ~할 때 / ~때문에'로 통째로 읽어요.",
   "sentences": [
    {
     "id": "L2-4-01",
     "en": "I think that he is right.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "think",
       "ko": "생각한다",
       "role": "V"
      },
      {
       "en": "that he is right.",
       "ko": "그가 옳다고",
       "role": "O",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "that절이 통째로 think의 목적어예요. that이 '저것'으로 해석되지 않는 게 포인트!",
     "sr": 6.4
    },
    {
     "id": "L2-4-02",
     "en": "If it rains tomorrow, we will stay home.",
     "u": [
      {
       "en": "If it rains tomorrow,",
       "ko": "만약 내일 비가 오면",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "we",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "will stay home.",
       "ko": "집에 있을 것이다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "콤마 앞의 If절은 조건을 알려 주는 덩어리. 주절(we will stay home)보다 먼저 읽어요.",
     "sr": 7.0
    },
    {
     "id": "L2-4-03",
     "en": "When I got home, my mom was cooking dinner.",
     "u": [
      {
       "en": "When I got home,",
       "ko": "내가 집에 도착했을 때",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "my mom",
       "ko": "우리 엄마는",
       "role": "S"
      },
      {
       "en": "was cooking dinner.",
       "ko": "저녁을 요리하고 있었다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "was cooking은 '요리하고 있었다'는 과거진행형. be + ing를 한 덩어리로 읽어요.",
     "sr": 7.0
    },
    {
     "id": "L2-4-04",
     "en": "She was tired because she worked all night.",
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "was tired",
       "ko": "피곤했다",
       "role": "V"
      },
      {
       "en": "because she worked all night.",
       "ko": "밤새 일했기 때문에",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "because절은 이유를 알려 줘요. 앞에서 읽은 내용의 '왜?'에 답하는 덩어리예요.",
     "sr": 7.1
    },
    {
     "id": "L2-4-05",
     "en": "I hope that you will come to my party.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "hope",
       "ko": "바란다",
       "role": "V"
      },
      {
       "en": "that you will come to my party.",
       "ko": "네가 내 파티에 오기를",
       "role": "O",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "that절 전체가 hope의 목적어. '네가 올 것'을 바란다는 뜻이에요.",
     "sr": 6.9
    },
    {
     "id": "L2-4-06",
     "en": "Although it was cold, we went hiking.",
     "u": [
      {
       "en": "Although it was cold,",
       "ko": "추웠지만",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "we",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "went hiking.",
       "ko": "등산을 갔다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "Although는 '비록 ~이지만'. 뒤에 but을 또 쓰면 안 돼요.",
     "sr": 6.9
    },
    {
     "id": "L2-4-07",
     "en": "He said that he would help me.",
     "u": [
      {
       "en": "He",
       "ko": "그는",
       "role": "S"
      },
      {
       "en": "said",
       "ko": "말했다",
       "role": "V"
      },
      {
       "en": "that he would help me.",
       "ko": "그가 나를 도와주겠다고",
       "role": "O",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "said 뒤의 that절은 '~라고'. would는 will의 과거형으로 '~하겠다고'가 돼요.",
     "sr": 6.6
    },
    {
     "id": "L2-4-08",
     "en": "I will call you when I arrive at the airport.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "will call you",
       "ko": "너에게 전화할게",
       "role": "V"
      },
      {
       "en": "when I arrive at the airport.",
       "ko": "내가 공항에 도착할 때",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "when절이 뒤에 오면 끊지 않고 이어 읽어요. 미래의 일이지만 when절 안에서는 현재형 arrive!",
     "sr": 7.1
    },
    {
     "id": "L2-4-09",
     "en": "Do you know if the store is open today?",
     "u": [
      {
       "en": "Do you know",
       "ko": "너는 아니?",
       "role": "V",
       "tag": "의문문"
      },
      {
       "en": "if the store is open today?",
       "ko": "가게가 오늘 문을 여는지",
       "role": "O",
       "tag": "접속사절"
      }
     ],
     "br": [
      1
     ],
     "note": "여기서 if는 '만약'이 아니라 '~인지 아닌지'. know의 목적어로 쓰였어요.",
     "sr": 6.9
    },
    {
     "id": "L2-4-10",
     "en": "We stayed inside because it was raining hard.",
     "u": [
      {
       "en": "We",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "stayed inside",
       "ko": "안에 머물렀다",
       "role": "V"
      },
      {
       "en": "because it was raining hard.",
       "ko": "비가 세차게 왔기 때문에",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "raining hard의 hard는 '세차게'라는 부사. '어렵게'가 아니에요.",
     "sr": 7.2
    }
   ],
   "srLo": 6.4,
   "srHi": 7.2
  },
  {
   "id": "L3-1",
   "level": 3,
   "name": "분사구문",
   "sub": "~ing / p.p.로 시작하는 앞 덩어리",
   "tip": "접속사와 주어가 사라지고 ~ing(능동) 또는 p.p.(수동)로 시작하면 '~하면서 / ~해서 / ~되면서'로 앞에서 먼저 읽어요. 콤마 앞은 덩어리 하나로 떼어 두면 문장 뼈대가 환해져요.",
   "sentences": [
    {
     "id": "L3-1-01",
     "en": "Walking home, I met an old friend.",
     "u": [
      {
       "en": "Walking home,",
       "ko": "집으로 걸어가다가",
       "role": "M",
       "tag": "분사구문·능동"
      },
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "met",
       "ko": "만났다",
       "role": "V"
      },
      {
       "en": "an old friend.",
       "ko": "옛 친구를",
       "role": "O"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "Walking home은 '내가 집으로 걸어가면서'의 줄임말. 주어 I는 뒤 문장과 같은 사람이에요.",
     "sr": 8.4,
     "gp": "Walking home은 While I was walking home에서 접속사와 주어가 사라진 분사구문이에요. 주절 주어 I와 같은 사람이 걸었다는 뜻이에요.",
     "trap": "Walking을 동사로 보면 주어 I 앞에 동사가 두 개가 돼요. 콤마 앞은 \"~하면서\"라는 수식이에요.",
     "mvq": {
      "a": "met",
      "o": [
       "met",
       "Walking",
       "walked",
       "had met"
      ]
     }
    },
    {
     "id": "L3-1-02",
     "en": "Tired from work, she went to bed early.",
     "u": [
      {
       "en": "Tired from work,",
       "ko": "일 때문에 지쳐서",
       "role": "M",
       "tag": "분사구문·수동"
      },
      {
       "en": "she",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "went to bed",
       "ko": "잠자리에 들었다",
       "role": "V"
      },
      {
       "en": "early.",
       "ko": "일찍",
       "role": "M",
       "tag": "부사"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "Tired는 과거분사로 시작하는 수동 분사구문 = '지쳐진 상태로'. be tired의 be가 사라진 모습이에요.",
     "sr": 8.5,
     "gp": "Tired는 be tired의 be가 사라진 수동 분사구문으로 \"지쳐 있는 상태로\"라는 원인을 나타내요.",
     "trap": "Tired를 과거 동사로 읽으면 주어가 없어 보여요. 콤마 앞은 \"지쳐서\"라는 배경이에요.",
     "mvq": {
      "a": "went",
      "o": [
       "went",
       "Tired",
       "was tiring",
       "had gone"
      ]
     }
    },
    {
     "id": "L3-1-03",
     "en": "Having finished his homework, he played outside.",
     "u": [
      {
       "en": "Having finished his homework,",
       "ko": "숙제를 끝낸 뒤에",
       "role": "M",
       "tag": "분사구문·완료"
      },
      {
       "en": "he",
       "ko": "그는",
       "role": "S"
      },
      {
       "en": "played outside.",
       "ko": "밖에서 놀았다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "Having + p.p.는 '~을 끝내고 나서'(완료) 분사구문. 숙제가 먼저, 놀이가 나중이라는 순서를 알려 줘요.",
     "sr": 9.4,
     "gp": "Having finished는 완료분사구문으로 \"숙제를 끝낸 뒤\"라는 뜻이에요. 주절 일보다 먼저 일어난 일이에요.",
     "trap": "finished를 본동사로 보면 he played와 동사가 두 개예요. Having p.p.는 \"~한 뒤\"라는 배경이에요.",
     "mvq": {
      "a": "played",
      "o": [
       "played",
       "Having finished",
       "finished",
       "had played"
      ]
     }
    },
    {
     "id": "L3-1-04",
     "en": "Seen from the hill, the town looks like a picture.",
     "u": [
      {
       "en": "Seen from the hill,",
       "ko": "언덕에서 보면",
       "role": "M",
       "tag": "분사구문·수동"
      },
      {
       "en": "the town",
       "ko": "그 마을은",
       "role": "S"
      },
      {
       "en": "looks like a picture.",
       "ko": "그림처럼 보인다",
       "role": "VC",
       "hl": [
        [
         "looks",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "주어 the town은 '보는' 쪽이 아니라 '보이는' 쪽이라서 Seen(수동). look like = '~처럼 보이다'.",
     "sr": 9.1,
     "gp": "Seen from the hill은 \"언덕에서 보여질 때\"라는 수동 분사구문이에요. the town이 보이는 대상이에요.",
     "trap": "Seen·looks 중 본동사는 looks예요. Seen은 \"보이면\"이라는 수식이에요.",
     "mvq": {
      "a": "looks",
      "o": [
       "looks",
       "Seen",
       "saw",
       "is seen"
      ]
     }
    },
    {
     "id": "L3-1-05",
     "en": "Not knowing what to say, she kept silent.",
     "u": [
      {
       "en": "Not knowing what to say,",
       "ko": "무슨 말을 해야 할지 몰라서",
       "role": "M",
       "tag": "분사구문·부정"
      },
      {
       "en": "she",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "kept silent.",
       "ko": "조용히 있었다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "분사구문의 부정은 Not을 맨 앞에. what to say는 '무슨 말을 해야 할지'라는 덩어리예요.",
     "sr": 8.6,
     "gp": "Not knowing은 \"모르는 채로\"라는 부정 분사구문이에요. what to say는 \"무슨 말을 해야 할지\"라는 의문사+to부정사예요.",
     "trap": "knowing을 동사로 보지 마세요. 부정어 Not이 분사 앞에 붙어 \"모르면서\"가 돼요.",
     "mvq": {
      "a": "kept",
      "o": [
       "kept",
       "knowing",
       "Not knowing",
       "said"
      ]
     }
    },
    {
     "id": "L3-1-06",
     "en": "The baby, hearing the music, started to dance.",
     "u": [
      {
       "en": "The baby,",
       "ko": "아기는",
       "role": "S"
      },
      {
       "en": "hearing the music,",
       "ko": "음악을 듣고",
       "role": "M",
       "tag": "분사구문·능동"
      },
      {
       "en": "started to dance.",
       "ko": "춤추기 시작했다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "주어 뒤에 콤마로 끼어든 분사구문도 있어요. 주어(The baby)를 찾은 뒤 콤마 덩어리를 떼어 읽어요.",
     "sr": 8.7,
     "gp": "hearing the music은 주어 The baby와 주어 사이에 끼어든 분사구로 \"음악을 듣고\"라는 뜻이에요.",
     "trap": "hearing은 동사가 아니에요. 주어 The baby와 본동사 started 사이의 삽입 수식이에요.",
     "mvq": {
      "a": "started",
      "o": [
       "started",
       "hearing",
       "danced",
       "was hearing"
      ]
     }
    },
    {
     "id": "L3-1-07",
     "en": "Being sick, he could not attend the meeting.",
     "u": [
      {
       "en": "Being sick,",
       "ko": "아파서",
       "role": "M",
       "tag": "분사구문·능동"
      },
      {
       "en": "he",
       "ko": "그는",
       "role": "S"
      },
      {
       "en": "could not attend",
       "ko": "참석할 수 없었다",
       "role": "V"
      },
      {
       "en": "the meeting.",
       "ko": "회의에",
       "role": "O"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "Being sick = Because he was sick. be동사의 분사구문이라 being이 남아 있어요.",
     "sr": 9.1,
     "gp": "Being sick은 \"아파서\"라는 뜻으로, Being + 형용사가 된 분사구문이에요.",
     "trap": "Being을 진행형 동사로 보면 주어 he와 동사가 겹쳐요. \"아픈 상태라서\"라는 배경이에요.",
     "mvq": {
      "a": "could not attend",
      "o": [
       "could not attend",
       "Being",
       "was sick",
       "attended"
      ]
     }
    },
    {
     "id": "L3-1-08",
     "en": "Surprised by the news, my mother called me right away.",
     "u": [
      {
       "en": "Surprised by the news,",
       "ko": "그 소식에 놀라서",
       "role": "M",
       "tag": "분사구문·수동"
      },
      {
       "en": "my mother",
       "ko": "우리 엄마는",
       "role": "S"
      },
      {
       "en": "called me",
       "ko": "나에게 전화했다",
       "role": "V"
      },
      {
       "en": "right away.",
       "ko": "곧바로",
       "role": "M",
       "tag": "부사구"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "엄마는 '놀람을 당한' 쪽이라 Surprised. by the news가 그 원인을 알려 줘요.",
     "sr": 8.9,
     "gp": "Surprised by the news는 \"그 소식에 놀라서\"라는 수동 분사구문이에요. 감정을 나타내는 과거분사는 수동으로 써요.",
     "trap": "Surprised를 과거 동사로 보면 주어 my mother 앞에 동사가 와요. 콤마 앞은 원인 설명이에요.",
     "mvq": {
      "a": "called",
      "o": [
       "called",
       "Surprised",
       "was surprised",
       "surprising"
      ]
     }
    },
    {
     "id": "L3-1-09",
     "en": "Turning off the light, she left the room.",
     "u": [
      {
       "en": "Turning off the light,",
       "ko": "불을 끄고",
       "role": "M",
       "tag": "분사구문·능동"
      },
      {
       "en": "she",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "left the room.",
       "ko": "방을 나갔다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "turn off는 '끄다'라는 구동사. off를 떼지 말고 한 덩어리로 읽어요.",
     "sr": 8.6,
     "gp": "Turning off the light는 \"불을 끄면서\"라는 능동 분사구문이에요. 주어 she와 같은 사람이 불을 껐어요.",
     "trap": "Turning을 동사로 보면 she left와 동사가 두 개가 돼요.",
     "mvq": {
      "a": "left",
      "o": [
       "left",
       "Turning",
       "turned",
       "had left"
      ]
     }
    },
    {
     "id": "L3-1-10",
     "en": "Having lived in Canada for years, he speaks English well.",
     "u": [
      {
       "en": "Having lived in Canada for years,",
       "ko": "캐나다에서 몇 년 살아서",
       "role": "M",
       "tag": "분사구문·완료"
      },
      {
       "en": "he",
       "ko": "그는",
       "role": "S"
      },
      {
       "en": "speaks English well.",
       "ko": "영어를 잘한다",
       "role": "VO",
       "hl": [
        [
         "speaks",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "Having lived는 '살아 온 지'가 먼저라는 뜻. he speaks의 주어와 같은 사람이라 주어를 지웠어요.",
     "sr": 9.3,
     "gp": "Having lived는 \"살아 온 뒤\"라는 완료분사구문으로, 그 경험이 지금까지 이어져요. 그래서 주절은 현재 speaks예요.",
     "trap": "lived를 본동사로 보면 주어 he 앞에 동사가 와요. Having lived는 \"살아 본 결과\"라는 배경이에요.",
     "mvq": {
      "a": "speaks",
      "o": [
       "speaks",
       "Having lived",
       "lived",
       "spoke"
      ]
     }
    }
   ],
   "srLo": 8.4,
   "srHi": 9.4
  },
  {
   "id": "L3-2",
   "level": 3,
   "name": "It ~ that (가주어 · 강조)",
   "sub": "문장 앞 It은 '그것'이 아니다",
   "tip": "It이 '그것'으로 해석되지 않고 문장 앞에 나오면 가주어! 진짜 주어는 뒤의 to부정사·that절이에요. It is/was ~ that ...는 '~한 것은 바로 …이다'라는 강조 구문이에요.",
   "sentences": [
    {
     "id": "L3-2-01",
     "en": "It is important to eat breakfast every day.",
     "u": [
      {
       "en": "It is important",
       "ko": "중요하다",
       "role": "VC",
       "tag": "가주어 It",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "to eat breakfast every day.",
       "ko": "매일 아침을 먹는 것이",
       "role": "S",
       "tag": "진주어"
      }
     ],
     "br": [
      1
     ],
     "note": "It은 '그것'이 아니라 진주어 to eat ~을 대신 서 있는 가주어. 해석은 '매일 아침 먹는 것이 중요하다'.",
     "sr": 9.1,
     "gp": "It은 \"그것\"이 아니라 to eat 이하를 받는 가주어예요. 진주어는 to eat breakfast every day예요.",
     "trap": "eat을 본동사로 보면 문장에 동사가 두 개가 돼요. It is의 is가 본동사예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "eat",
       "does",
       "was"
      ]
     }
    },
    {
     "id": "L3-2-02",
     "en": "It is hard for me to get up early.",
     "u": [
      {
       "en": "It is hard",
       "ko": "어렵다",
       "role": "VC",
       "tag": "가주어 It",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "for me to get up early.",
       "ko": "내가 일찍 일어나는 것이",
       "role": "S",
       "tag": "진주어"
      }
     ],
     "br": [
      1
     ],
     "note": "for me는 to get up의 의미상 주어 = '내가 일어나는 것'. for me와 to get up을 붙여 한 덩어리로 읽어요.",
     "sr": 8.8,
     "gp": "It은 가주어, for me는 \"내가\"라는 의미상 주어, to get up이 진주어예요.",
     "trap": "get up을 V로 보지 마세요. \"내가 일찍 일어나는 것은 어렵다\"에서 본동사는 is예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "get up",
       "does",
       "hard"
      ]
     }
    },
    {
     "id": "L3-2-03",
     "en": "It is true that she works very hard.",
     "u": [
      {
       "en": "It is true",
       "ko": "사실이다",
       "role": "VC",
       "tag": "가주어 It",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "that she works very hard.",
       "ko": "그녀가 아주 열심히 일하는 것이",
       "role": "S",
       "tag": "진주어"
      }
     ],
     "br": [
      1
     ],
     "note": "that절이 진짜 주어라서 '그녀가 열심히 일하는 것은 사실이다'로 읽어요.",
     "sr": 9.1,
     "gp": "It은 가주어, that she works very hard가 진주어인 명사절이에요.",
     "trap": "works는 that절 안의 동사예요. It is true that ~은 \"~라는 것은 사실이다\"예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "works",
       "was",
       "does"
      ]
     }
    },
    {
     "id": "L3-2-04",
     "en": "It was my brother that broke the window.",
     "u": [
      {
       "en": "It was my brother",
       "ko": "바로 내 남동생이었다",
       "role": "VC",
       "tag": "강조",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "that broke the window.",
       "ko": "창문을 깬 사람은",
       "role": "M",
       "tag": "강조절"
      }
     ],
     "br": [
      1
     ],
     "note": "It was ~ that 강조. 한국말은 '창문을 깬 것은 바로 내 동생'으로 거꾸로 읽으면 자연스러워요.",
     "sr": 9.2,
     "gp": "It was ~ that은 \"바로 ~이 ...했다\"라는 강조구문이에요. 강조된 것은 my brother예요.",
     "trap": "broke를 본동사로 보면 It was와 동사가 두 개예요. that 이하는 강조된 말을 풀어 주는 부분이에요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "broke",
       "is",
       "had broken"
      ]
     }
    },
    {
     "id": "L3-2-05",
     "en": "It was yesterday that I met him.",
     "u": [
      {
       "en": "It was yesterday",
       "ko": "바로 어제였다",
       "role": "VC",
       "tag": "강조",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "that I met him.",
       "ko": "내가 그를 만난 것은",
       "role": "M",
       "tag": "강조절"
      }
     ],
     "br": [
      1
     ],
     "note": "시간(yesterday)을 강조한 문장. '내가 그를 만난 것은 바로 어제였다'.",
     "sr": 9.0,
     "gp": "It was ~ that 강조구문으로 yesterday를 강조했어요. \"내가 그를 만난 것은 바로 어제였다\"는 뜻이에요.",
     "trap": "met은 that절 안의 동사예요. 강조구문의 본동사는 was예요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "met",
       "is",
       "did"
      ]
     }
    },
    {
     "id": "L3-2-06",
     "en": "It is not easy to keep a diary every day.",
     "u": [
      {
       "en": "It is not easy",
       "ko": "쉽지 않다",
       "role": "VC",
       "tag": "가주어 It",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "to keep a diary every day.",
       "ko": "매일 일기를 쓰는 것이",
       "role": "S",
       "tag": "진주어"
      }
     ],
     "br": [
      1
     ],
     "note": "It is not easy로 시작해도 똑같이 가주어. '매일 일기 쓰는 것은 쉽지 않다'.",
     "sr": 8.9,
     "gp": "It은 가주어, to keep a diary every day가 진주어예요. keep a diary는 \"일기를 쓰다\"예요.",
     "trap": "keep을 본동사로 보지 마세요. 문장 본동사는 is이고 not easy가 보어예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "keep",
       "does",
       "easy"
      ]
     }
    },
    {
     "id": "L3-2-07",
     "en": "It is fun to play with my dog.",
     "u": [
      {
       "en": "It is fun",
       "ko": "재미있다",
       "role": "VC",
       "tag": "가주어 It",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "to play with my dog.",
       "ko": "내 강아지와 노는 것이",
       "role": "S",
       "tag": "진주어"
      }
     ],
     "br": [
      1
     ],
     "note": "fun은 '재미있는'이라는 형용사 보어. It을 '그것은'으로 해석하면 어색해지는 순간, 가주어를 의심해요.",
     "sr": 8.7,
     "gp": "It is fun to play ~은 \"~하는 것은 재미있다\"로, it은 가주어·to play가 진주어예요.",
     "trap": "play를 V로 보면 동사가 두 개예요. 본동사는 is예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "play",
       "does",
       "fun"
      ]
     }
    },
    {
     "id": "L3-2-08",
     "en": "It was in Gwangju that we first met.",
     "u": [
      {
       "en": "It was in Gwangju",
       "ko": "바로 광주에서였다",
       "role": "VC",
       "tag": "강조",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "that we first met.",
       "ko": "우리가 처음 만난 것은",
       "role": "M",
       "tag": "강조절"
      }
     ],
     "br": [
      1
     ],
     "note": "장소를 강조한 It was ~ that. '우리가 처음 만난 곳은 바로 광주였다'.",
     "sr": 9.1,
     "gp": "It was in Gwangju that ~은 \"우리가 처음 만난 곳은 바로 광주였다\"라는 강조구문이에요.",
     "trap": "met은 that절 동사예요. 강조된 장소 in Gwangju 뒤에서 문장이 다시 시작돼요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "met",
       "is",
       "did"
      ]
     }
    },
    {
     "id": "L3-2-09",
     "en": "It is not polite to talk in the library.",
     "u": [
      {
       "en": "It is not polite",
       "ko": "예의가 아니다",
       "role": "VC",
       "tag": "가주어 It",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "to talk in the library.",
       "ko": "도서관에서 떠드는 것은",
       "role": "S",
       "tag": "진주어"
      }
     ],
     "br": [
      1
     ],
     "note": "polite는 '예의 바른'. It is not polite to ~ = '~하는 것은 예의가 아니다'.",
     "sr": 8.9,
     "gp": "It은 가주어, to talk in the library가 진주어예요. not polite가 보어예요.",
     "trap": "talk을 본동사로 보지 마세요. \"도서관에서 떠드는 것은 예의가 아니다\"의 V는 is예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "talk",
       "does",
       "polite"
      ]
     }
    },
    {
     "id": "L3-2-10",
     "en": "It was my mom who taught me how to cook.",
     "u": [
      {
       "en": "It was my mom",
       "ko": "바로 우리 엄마였다",
       "role": "VC",
       "tag": "강조",
       "hl": [
        [
         "It",
         "S"
        ]
       ]
      },
      {
       "en": "who taught me how to cook.",
       "ko": "내게 요리하는 법을 가르쳐 준 사람은",
       "role": "M",
       "tag": "강조절"
      }
     ],
     "br": [
      1
     ],
     "note": "강조 구문에서 사람이면 that 대신 who를 써도 돼요. how to cook은 '요리하는 법'이라는 한 덩어리.",
     "sr": 9.1,
     "gp": "It was my mom who ~은 사람을 강조한 강조구문이에요. who는 강조된 my mom을 받아요.",
     "trap": "taught를 본동사로 보면 It was와 겹쳐요. how to cook은 \"요리하는 법\"이에요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "taught",
       "is",
       "did"
      ]
     }
    }
   ],
   "srLo": 8.7,
   "srHi": 9.2
  },
  {
   "id": "L3-3",
   "level": 3,
   "name": "what 명사절",
   "sub": "what = '~하는 것'",
   "tip": "what은 '무엇'이 아니라 '~하는 것'! what + 주어 + 동사 = '주어가 동사하는 것'이라는 명사 덩어리예요. 문장 앞에 오면 주어, 동사 뒤에 오면 목적어·보어가 돼요.",
   "sentences": [
    {
     "id": "L3-3-01",
     "en": "What he said was true.",
     "u": [
      {
       "en": "What he said",
       "ko": "그가 말한 것은",
       "role": "S",
       "tag": "what 명사절"
      },
      {
       "en": "was true.",
       "ko": "사실이었다",
       "role": "VC",
       "hl": [
        [
         "was",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1
     ],
     "note": "What he said 전체가 주어라서 동사는 단수 was. '그가 말한 것'이 주어예요.",
     "sr": 8.2,
     "gp": "What he said는 \"그가 말한 것\"이라는 주어절이에요. what = the thing that.",
     "trap": "said는 What절 안의 동사예요. 문장 본동사는 was예요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "said",
       "is",
       "did"
      ]
     }
    },
    {
     "id": "L3-3-02",
     "en": "I don't understand what you mean.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "don't understand",
       "ko": "이해하지 못한다",
       "role": "V"
      },
      {
       "en": "what you mean.",
       "ko": "네가 의미하는 것을",
       "role": "O",
       "tag": "what 명사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "what you mean은 understand의 목적어. '네가 의미하는 것'으로 통째로 읽어요.",
     "sr": 8.5,
     "gp": "what you mean은 understand의 목적어인 명사절이에요. \"네가 무슨 뜻인지\"라는 뜻이에요.",
     "trap": "mean은 what절 안의 동사예요. 부정문이라 don't understand가 본동사예요.",
     "mvq": {
      "a": "don't understand",
      "o": [
       "don't understand",
       "mean",
       "do",
       "understood"
      ]
     }
    },
    {
     "id": "L3-3-03",
     "en": "What matters most is your health.",
     "u": [
      {
       "en": "What matters most",
       "ko": "가장 중요한 것은",
       "role": "S",
       "tag": "what 명사절"
      },
      {
       "en": "is your health.",
       "ko": "너의 건강이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1
     ],
     "note": "matter는 '중요하다'라는 동사. What matters most = '가장 중요한 것'.",
     "sr": 8.6,
     "gp": "What matters most는 \"가장 중요한 것\"이라는 주어절이에요. matters는 \"중요하다\"라는 동사예요.",
     "trap": "matters를 주어로 착각하지 마세요. What matters most가 주어, is가 본동사예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "matters",
       "does",
       "was"
      ]
     }
    },
    {
     "id": "L3-3-04",
     "en": "This is what I wanted.",
     "u": [
      {
       "en": "This is",
       "ko": "이것이다",
       "role": "VC",
       "hl": [
        [
         "This",
         "S"
        ],
        [
         "is",
         "V"
        ]
       ]
      },
      {
       "en": "what I wanted.",
       "ko": "내가 원했던 것",
       "role": "C",
       "tag": "what 명사절"
      }
     ],
     "br": [
      1
     ],
     "note": "what절이 be동사 뒤 보어 자리에 왔어요. '이것은 내가 원했던 것이다'.",
     "sr": 8.2,
     "gp": "This is what I wanted는 \"이것이 내가 원했던 것이다\"로, what절이 보어예요.",
     "trap": "wanted는 what절 안의 동사예요. 본동사는 is예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "wanted",
       "did",
       "was"
      ]
     }
    },
    {
     "id": "L3-3-05",
     "en": "She told me what to do.",
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "told me",
       "ko": "내게 말했다",
       "role": "V"
      },
      {
       "en": "what to do.",
       "ko": "무엇을 해야 할지",
       "role": "O",
       "tag": "what 명사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "what to do = '무엇을 해야 할지'. tell은 'tell 사람 물건' 순서라서 told me 다음에 무엇을 말했는지가 와요.",
     "sr": 8.1,
     "gp": "told + 사람 + what to do는 \"~에게 무엇을 해야 할지 말하다\"예요. what to do는 목적어예요.",
     "trap": "do를 본동사로 보지 마세요. told가 본동사, what to do는 \"무엇을 할지\"예요.",
     "mvq": {
      "a": "told",
      "o": [
       "told",
       "do",
       "was",
       "did"
      ]
     }
    },
    {
     "id": "L3-3-06",
     "en": "What surprised me was his calm voice.",
     "u": [
      {
       "en": "What surprised me",
       "ko": "나를 놀라게 한 것은",
       "role": "S",
       "tag": "what 명사절"
      },
      {
       "en": "was his calm voice.",
       "ko": "그의 차분한 목소리였다",
       "role": "VC",
       "hl": [
        [
         "was",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1
     ],
     "note": "surprise는 '놀라게 하다'라는 동사. What surprised me가 주어라서 단수 was.",
     "sr": 8.6,
     "gp": "What surprised me가 주어절이고 was가 본동사예요. \"나를 놀라게 한 것은 ~였다\"는 뜻이에요.",
     "trap": "surprised를 본동사로 보면 was와 겹쳐요. What절 전체가 주어예요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "surprised",
       "is",
       "did"
      ]
     }
    },
    {
     "id": "L3-3-07",
     "en": "I like what you are wearing.",
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "like",
       "ko": "좋아한다",
       "role": "V"
      },
      {
       "en": "what you are wearing.",
       "ko": "네가 입고 있는 것을",
       "role": "O",
       "tag": "what 명사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "what은 '입고 있는 것'의 '것' 역할. 뒤에는 평서문 순서(you are)로 이어져요.",
     "sr": 8.3,
     "gp": "what you are wearing은 like의 목적어인 명사절이에요. \"네가 입고 있는 것\"이에요.",
     "trap": "are wearing은 what절 안의 동사예요. 본동사는 like예요.",
     "mvq": {
      "a": "like",
      "o": [
       "like",
       "are wearing",
       "do",
       "liked"
      ]
     }
    },
    {
     "id": "L3-3-08",
     "en": "What we need is more time.",
     "u": [
      {
       "en": "What we need",
       "ko": "우리에게 필요한 것은",
       "role": "S",
       "tag": "what 명사절"
      },
      {
       "en": "is more time.",
       "ko": "더 많은 시간이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1
     ],
     "note": "What we need가 주어 하나라서 is. time은 셀 수 없어서 more time(복수 s 없음).",
     "sr": 8.3,
     "gp": "What we need가 주어절, is가 본동사예요. \"우리에게 필요한 것은 더 많은 시간이다\"예요.",
     "trap": "need는 What절 안의 동사예요. 문장 뼈대는 What we need / is / more time이에요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "need",
       "does",
       "was"
      ]
     }
    },
    {
     "id": "L3-3-09",
     "en": "He didn't know what to say.",
     "u": [
      {
       "en": "He",
       "ko": "그는",
       "role": "S"
      },
      {
       "en": "didn't know",
       "ko": "몰랐다",
       "role": "V"
      },
      {
       "en": "what to say.",
       "ko": "무슨 말을 해야 할지",
       "role": "O",
       "tag": "what 명사절"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "what to say = '무슨 말을 해야 할지'. 의문사 + to부정사는 한 덩어리 명사예요.",
     "sr": 8.2,
     "gp": "what to say는 \"무슨 말을 해야 할지\"로 know의 목적어예요.",
     "trap": "say를 본동사로 보지 마세요. didn't know가 본동사예요.",
     "mvq": {
      "a": "didn't know",
      "o": [
       "didn't know",
       "say",
       "did",
       "knew"
      ]
     }
    },
    {
     "id": "L3-3-10",
     "en": "What I like about her is her kindness.",
     "u": [
      {
       "en": "What I like about her",
       "ko": "내가 그녀에게서 좋아하는 것은",
       "role": "S",
       "tag": "what 명사절"
      },
      {
       "en": "is her kindness.",
       "ko": "그녀의 친절함이다",
       "role": "VC",
       "hl": [
        [
         "is",
         "V"
        ]
       ]
      }
     ],
     "br": [
      1
     ],
     "note": "about her는 like와 붙어 '그녀에 대해 좋아하는'이 돼요. what절 안에서 like의 목적어 자리가 비어 있는 모양이에요.",
     "sr": 8.6,
     "gp": "What I like about her가 주어절, is가 본동사예요. \"그녀에 대해 내가 좋아하는 것은 친절함이다\"예요.",
     "trap": "like를 본동사로 보면 is와 겹쳐요. What절이 주어 하나로 묶여요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "like",
       "does",
       "was"
      ]
     }
    }
   ],
   "srLo": 8.1,
   "srHi": 8.6
  },
  {
   "id": "L3-4",
   "level": 3,
   "name": "부정어 도치 · 긴 주어 수일치",
   "sub": "Never·Hardly가 앞에 오면 주어와 동사가 자리를 바꿔요",
   "tip": "Never·Hardly·Not only·Rarely가 문장 앞에 오면 주어와 동사가 자리를 바꿔요(도치)! 또 주어가 길어지면 수식어를 걷어 내고 '진짜 주어'를 찾아 동사와 수일치를 확인해요.",
   "sentences": [
    {
     "id": "L3-4-01",
     "en": "Never have I seen such a beautiful sunset.",
     "u": [
      {
       "en": "Never",
       "ko": "결코",
       "role": "M",
       "tag": "부정어 도치"
      },
      {
       "en": "have I seen",
       "ko": "나는 본 적이 없다",
       "role": "V"
      },
      {
       "en": "such a beautiful sunset.",
       "ko": "그렇게 아름다운 노을을",
       "role": "O"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "Never가 앞에 오면 have와 I가 자리를 바꿔요. 평소 문장은 \"I have never seen ~\".",
     "sr": 9.1,
     "gp": "Never가 문장 앞에 와서 have I seen으로 도치됐어요. 원래는 I have never seen ~.",
     "trap": "seen은 have와 함께 현재완료를 만드는 p.p.예요. 도치된 have I seen이 V예요.",
     "mvq": {
      "a": "have I seen",
      "o": [
       "have I seen",
       "seen",
       "Never",
       "saw"
      ]
     }
    },
    {
     "id": "L3-4-02",
     "en": "Hardly had I arrived when it started to rain.",
     "u": [
      {
       "en": "Hardly had I arrived",
       "ko": "내가 도착하자마자",
       "role": "V",
       "tag": "부정어 도치"
      },
      {
       "en": "when it started to rain.",
       "ko": "비가 내리기 시작했다",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1
     ],
     "note": "Hardly ~ when ... = '~하자마자 ...했다'. had와 I가 도치된 모양을 먼저 알아보세요.",
     "sr": 9.3,
     "gp": "Hardly가 앞에 오면 had I arrived로 도치되고, when절이 \"그러자마자\"로 이어져요.",
     "trap": "started는 when절 동사예요. 본동사는 had I arrived예요.",
     "mvq": {
      "a": "had I arrived",
      "o": [
       "had I arrived",
       "arrived",
       "started",
       "Hardly"
      ]
     }
    },
    {
     "id": "L3-4-03",
     "en": "Not only did she finish the work, but she also helped others.",
     "u": [
      {
       "en": "Not only did she finish the work,",
       "ko": "그녀는 일을 끝냈을 뿐만 아니라",
       "role": "M",
       "tag": "부정어 도치"
      },
      {
       "en": "but she also helped others.",
       "ko": "다른 사람들도 도왔다",
       "role": "V",
       "tag": "주절"
      }
     ],
     "br": [
      1
     ],
     "note": "Not only가 앞에 오면 did가 주어 앞으로. 뒤에는 but(also)로 짝을 맞춰요.",
     "sr": 9.0,
     "gp": "Not only가 앞에 오면 did she finish로 도치되고, but she also helped로 이어지는 병렬 구조예요.",
     "trap": "finished·helped가 아니라 도치된 did she finish가 첫 주절의 V예요. but절 동사는 helped예요.",
     "mvq": {
      "a": "did she finish",
      "o": [
       "did she finish",
       "finished",
       "helped",
       "Not only"
      ]
     }
    },
    {
     "id": "L3-4-04",
     "en": "The number of students in our school is increasing.",
     "u": [
      {
       "en": "The number",
       "ko": "그 수는",
       "role": "S"
      },
      {
       "en": "of students in our school",
       "ko": "우리 학교 학생들의",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "is increasing.",
       "ko": "늘고 있다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "진짜 주어는 The number(단수)! 바로 앞 students에 끌려 are를 쓰면 틀려요. A number of ~라면 복수!",
     "sr": 8.9,
     "gp": "주어는 The number(수)이고 of students는 이를 꾸미는 말이라 단수 취급해 is increasing이에요.",
     "trap": "students(복수)에 끌려 are를 쓰면 틀려요. 진짜 주어 The number는 단수예요.",
     "mvq": {
      "a": "is increasing",
      "o": [
       "is increasing",
       "are increasing",
       "increasing",
       "students"
      ]
     }
    },
    {
     "id": "L3-4-05",
     "en": "The books on the shelf belong to my sister.",
     "u": [
      {
       "en": "The books",
       "ko": "그 책들은",
       "role": "S"
      },
      {
       "en": "on the shelf",
       "ko": "선반 위에 있는",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "belong to my sister.",
       "ko": "내 여동생의 것이다",
       "role": "V",
       "tag": "동사+전치사"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "주어 The books(복수)라서 belong. belong to는 '~의 것이다'라는 한 덩어리 표현이에요.",
     "sr": 8.6,
     "gp": "주어는 The books(복수)이고 on the shelf는 꾸미는 말이라 belong을 써요.",
     "trap": "shelf에 끌리지 마세요. 주어 The books가 복수라 belong이에요.",
     "mvq": {
      "a": "belong",
      "o": [
       "belong",
       "belongs",
       "is belonging",
       "shelf"
      ]
     }
    },
    {
     "id": "L3-4-06",
     "en": "Not until midnight did he finish his homework.",
     "u": [
      {
       "en": "Not until midnight",
       "ko": "자정이 되어서야",
       "role": "M",
       "tag": "부정어 도치"
      },
      {
       "en": "did he finish",
       "ko": "그는 끝냈다",
       "role": "V"
      },
      {
       "en": "his homework.",
       "ko": "숙제를",
       "role": "O"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "Not until ~ = '~이 되어서야'. Not이 앞에 왔으니 did he로 도치!",
     "sr": 9.5,
     "gp": "Not until이 앞에 오면 did he finish로 도치돼요. \"자정이 되어서야 숙제를 끝냈다\"는 뜻이에요.",
     "trap": "finish는 did 뒤의 동사원형이에요. 도치된 did he finish가 V예요.",
     "mvq": {
      "a": "did he finish",
      "o": [
       "did he finish",
       "finished",
       "Not",
       "midnight"
      ]
     }
    },
    {
     "id": "L3-4-07",
     "en": "The students who study hard always get good grades.",
     "u": [
      {
       "en": "The students",
       "ko": "그 학생들은",
       "role": "S"
      },
      {
       "en": "who study hard",
       "ko": "열심히 공부하는",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "always get",
       "ko": "항상 받는다",
       "role": "V"
      },
      {
       "en": "good grades.",
       "ko": "좋은 성적을",
       "role": "O"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "who절을 걷어 내면 \"The students always get good grades.\" 주어가 복수라서 get.",
     "sr": 9.1,
     "gp": "주어 The students 뒤 who study hard는 꾸미는 절이에요. 본동사는 get이고 주어가 복수라 get이에요.",
     "trap": "study는 who절 안의 동사예요. \"공부를 열심히 하는 학생들은\"이 주어 전체예요.",
     "mvq": {
      "a": "get",
      "o": [
       "get",
       "study",
       "gets",
       "does"
      ]
     }
    },
    {
     "id": "L3-4-08",
     "en": "Rarely does he complain about his work.",
     "u": [
      {
       "en": "Rarely",
       "ko": "좀처럼",
       "role": "M",
       "tag": "부정어 도치"
      },
      {
       "en": "does he complain",
       "ko": "그는 불평하지 않는다",
       "role": "V"
      },
      {
       "en": "about his work.",
       "ko": "자기 일에 대해",
       "role": "M",
       "tag": "전치사구"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "Rarely가 앞에 오면 does가 주어 앞으로. 뜻은 '그는 좀처럼 불평하지 않는다'로 부정!",
     "sr": 8.7,
     "gp": "Rarely가 앞에 와서 does he complain으로 도치됐어요. \"그는 좀처럼 불평하지 않는다\"는 뜻이에요.",
     "trap": "complain은 does 뒤 동사원형이에요. 본동사 덩어리는 does he complain이에요.",
     "mvq": {
      "a": "does he complain",
      "o": [
       "does he complain",
       "complain",
       "Rarely",
       "complained"
      ]
     }
    },
    {
     "id": "L3-4-09",
     "en": "One of my friends lives in Seoul.",
     "u": [
      {
       "en": "One",
       "ko": "한 명은",
       "role": "S"
      },
      {
       "en": "of my friends",
       "ko": "내 친구들 중",
       "role": "M",
       "tag": "전치사구"
      },
      {
       "en": "lives in Seoul.",
       "ko": "서울에 산다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "진짜 주어는 One(단수)이라서 lives. 바로 앞 friends(복수)에 끌리면 live로 틀려요.",
     "sr": 8.4,
     "gp": "주어는 One(하나)이고 of my friends는 꾸미는 말이라 단수 동사 lives를 써요.",
     "trap": "friends(복수)에 끌려 live를 쓰면 틀려요. 진짜 주어는 One이에요.",
     "mvq": {
      "a": "lives",
      "o": [
       "lives",
       "live",
       "is living",
       "friends"
      ]
     }
    },
    {
     "id": "L3-4-10",
     "en": "Only after the meeting did I understand the plan.",
     "u": [
      {
       "en": "Only after the meeting",
       "ko": "회의가 끝난 뒤에야",
       "role": "M",
       "tag": "부정어 도치"
      },
      {
       "en": "did I understand",
       "ko": "나는 이해했다",
       "role": "V"
      },
      {
       "en": "the plan.",
       "ko": "그 계획을",
       "role": "O"
      }
     ],
     "br": [
      1,
      2
     ],
     "note": "Only + 부사구가 문장 앞에 오면 그 뒤 주절은 도치. did I understand 순서를 눈에 익혀 두세요.",
     "sr": 9.4,
     "gp": "Only + 부사구가 앞에 오면 did I understand로 도치돼요. \"회의가 끝난 뒤에야 이해했다\"는 뜻이에요.",
     "trap": "understand는 did 뒤 동사원형이에요. had left는 after절 동사예요.",
     "mvq": {
      "a": "did I understand",
      "o": [
       "did I understand",
       "understand",
       "had left",
       "Only"
      ]
     }
    }
   ],
   "srLo": 8.4,
   "srHi": 9.5
  },
  {
   "id": "L4-1",
   "level": 4,
   "name": "멀리 떨어진 S–V · 삽입절",
   "sub": "주어와 동사 사이에 관계절·삽입구가 끼어들 때",
   "tip": "주어 뒤에 콤마(,)나 관계사(who·which)·대시(—)가 나오면 \"아, 수식이 시작됐구나\" 하고 괄호를 쳐요. 그 수식이 닫히는 곳 바로 뒤에 남는 동사가 진짜 본동사예요.",
   "sentences": [
    {
     "id": "L4-1-01",
     "en": "The students who had spent the entire summer preparing for the national exam, which many of them had failed the year before, finally received the results they had been waiting for.",
     "sr": 12.3,
     "u": [
      {
       "en": "The students",
       "ko": "학생들은",
       "role": "S"
      },
      {
       "en": "who had spent the entire summer preparing for the national exam,",
       "ko": "국가 시험을 준비하며 여름 내내 보낸",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "which many of them had failed the year before,",
       "ko": "그 시험에서 많은 학생이 작년에 떨어졌던",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "finally received",
       "ko": "마침내 받았다",
       "role": "V"
      },
      {
       "en": "the results",
       "ko": "결과를",
       "role": "O"
      },
      {
       "en": "they had been waiting for.",
       "ko": "그들이 기다려 온",
       "role": "M",
       "tag": "목적격 관계대명사 생략"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "주어 The students와 동사 received 사이에 관계절이 두 개나 끼어 있어요. which절이 끝나는 곳에서 숨을 고르면 뼈대가 보여요.",
     "gp": "which ... the year before는 앞의 the national exam을 받는 계속적 관계절이에요. 콤마 없이 이어진 they had been waiting for는 목적격 관계대명사 that/which가 생략된 절이에요.",
     "trap": "received를 찾지 못하면 had spent나 had failed를 본동사로 착각해요. 콤마로 닫히는 절 뒤에 주어 없이 남는 동사가 진짜 V예요.",
     "mvq": {
      "a": "received",
      "o": [
       "received",
       "had spent",
       "had failed",
       "had been waiting"
      ]
     }
    },
    {
     "id": "L4-1-02",
     "en": "The old bridge, which the villagers had crossed every day for more than fifty years, was closed last month when engineers found deep cracks in its stone pillars.",
     "sr": 11.5,
     "u": [
      {
       "en": "The old bridge,",
       "ko": "그 오래된 다리는",
       "role": "S"
      },
      {
       "en": "which the villagers had crossed every day for more than fifty years,",
       "ko": "마을 사람들이 50년 넘게 날마다 건넌",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "was closed",
       "ko": "폐쇄되었다",
       "role": "V"
      },
      {
       "en": "last month",
       "ko": "지난달에",
       "role": "M"
      },
      {
       "en": "when engineers found deep cracks in its stone pillars.",
       "ko": "기술자들이 돌기둥에서 깊은 균열을 발견했을 때",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "주어 The old bridge와 동사 was closed 사이에 which절이 통째로 들어가 있어요.",
     "gp": "was closed는 \"닫혔다\"는 수동태 본동사예요. when절은 last month를 설명하는 부사절이라 본동사가 아니에요.",
     "trap": "had crossed는 which절 안, found는 when절 안의 동사예요. 둘 다 V로 착각하기 쉬워요.",
     "mvq": {
      "a": "was closed",
      "o": [
       "was closed",
       "had crossed",
       "found",
       "had been closed"
      ]
     }
    },
    {
     "id": "L4-1-03",
     "en": "My grandmother, who has lived alone in the countryside since my grandfather passed away, refuses to move to the city even though her children keep asking her to.",
     "sr": 11.6,
     "u": [
      {
       "en": "My grandmother,",
       "ko": "우리 할머니는",
       "role": "S"
      },
      {
       "en": "who has lived alone in the countryside since my grandfather passed away,",
       "ko": "할아버지가 돌아가신 뒤로 시골에서 혼자 살아 오신",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "refuses",
       "ko": "거부하신다",
       "role": "V"
      },
      {
       "en": "to move to the city",
       "ko": "도시로 이사하는 것을",
       "role": "O"
      },
      {
       "en": "even though her children keep asking her to.",
       "ko": "자녀들이 계속 권하는데도",
       "role": "M",
       "tag": "양보절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "주어 grandmother와 동사 refuses 사이에 who절이, 동사 뒤에는 to부정사 목적어가 와요.",
     "gp": "refuse to V는 \"~하기를 거부하다\". even though절의 keep asking은 양보절 동사라 본동사가 아니에요.",
     "trap": "has lived·passed away·keep asking에 눈이 팔리면 refuses를 놓쳐요. 콤마 절이 닫히는 곳 다음 동사가 V예요.",
     "mvq": {
      "a": "refuses",
      "o": [
       "refuses",
       "has lived",
       "passed",
       "keep"
      ]
     }
    },
    {
     "id": "L4-1-04",
     "en": "The scientist whose research changed the way we think about memory — she won a major prize for it last year — still teaches a small class at the university every Friday.",
     "sr": 11.5,
     "u": [
      {
       "en": "The scientist",
       "ko": "그 과학자는",
       "role": "S"
      },
      {
       "en": "whose research changed the way we think about memory",
       "ko": "연구가 기억에 대한 우리의 생각을 바꾼",
       "role": "M",
       "tag": "소유격 관계대명사"
      },
      {
       "en": "— she won a major prize for it last year —",
       "ko": "작년에 그 공로로 큰 상을 받았던",
       "role": "M",
       "tag": "삽입절"
      },
      {
       "en": "still teaches",
       "ko": "여전히 가르친다",
       "role": "V"
      },
      {
       "en": "a small class",
       "ko": "작은 수업을",
       "role": "O"
      },
      {
       "en": "at the university every Friday.",
       "ko": "매주 금요일 대학에서",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "대시 두 개 사이의 삽입절을 걷어 내면 The scientist ... still teaches ...가 남아요.",
     "gp": "whose는 소유격 관계대명사로 whose research = her research. 대시(—)로 묶인 부분은 뼈대와 상관없는 삽입절이에요.",
     "trap": "삽입절의 won을 본동사로 잡으면 teaches를 놓쳐요. 대시가 닫힌 뒤에 오는 동사가 V예요(주어는 문장 맨 앞 The scientist).",
     "mvq": {
      "a": "teaches",
      "o": [
       "teaches",
       "changed",
       "think",
       "won"
      ]
     }
    },
    {
     "id": "L4-1-05",
     "en": "Anyone who has ever tried to learn a foreign language as an adult knows how frustrating it can be to express a simple idea that sounds natural in your own language.",
     "sr": 11.7,
     "u": [
      {
       "en": "Anyone",
       "ko": "누구든",
       "role": "S"
      },
      {
       "en": "who has ever tried to learn a foreign language as an adult",
       "ko": "어른이 되어 외국어를 배우려 해 본",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "knows",
       "ko": "안다",
       "role": "V"
      },
      {
       "en": "how frustrating it can be",
       "ko": "얼마나 답답한지",
       "role": "O",
       "tag": "간접의문문"
      },
      {
       "en": "to express a simple idea",
       "ko": "단순한 생각을 표현하는 것이",
       "role": "O",
       "tag": "가주어 it의 진주어"
      },
      {
       "en": "that sounds natural in your own language.",
       "ko": "모국어에서는 자연스럽게 들리는",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "주어 Anyone + who절, 동사 knows. how절 안의 it은 to 이하를 받는 가주어예요.",
     "gp": "knows의 목적어는 how frustrating it can be to express ...예요. it은 to 이하를 받는 가주어. that sounds는 idea를 꾸미는 관계절이에요.",
     "trap": "tried·learn·can be·sounds가 모두 동사처럼 보여요. Anyone 뒤 who절이 끝나면 곧바로 knows가 나와요.",
     "mvq": {
      "a": "knows",
      "o": [
       "knows",
       "has tried",
       "can be",
       "sounds"
      ]
     }
    },
    {
     "id": "L4-1-06",
     "en": "The company, after losing almost half of its customers to a rival that offered cheaper prices, announced that it would close three of its factories.",
     "sr": 11.5,
     "u": [
      {
       "en": "The company,",
       "ko": "그 회사는",
       "role": "S"
      },
      {
       "en": "after losing almost half of its customers to a rival that offered cheaper prices,",
       "ko": "더 싼 가격을 내건 경쟁사에 고객의 절반을 빼앗긴 뒤",
       "role": "M",
       "tag": "전치사구+관계절"
      },
      {
       "en": "announced",
       "ko": "발표했다",
       "role": "V"
      },
      {
       "en": "that it would close three of its factories.",
       "ko": "공장 세 곳을 닫겠다고",
       "role": "O",
       "tag": "명사절"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "주어 The company와 동사 announced 사이에 after구가 길게 끼어 있어요.",
     "gp": "after는 전치사라 뒤에 동명사 losing이 와요. that절은 announced의 목적어인 명사절이고 would close는 그 안의 동사예요.",
     "trap": "losing·offered·would close 중 본동사는 announced 하나예요. 주어 뒤 콤마 전치사구가 닫히는 곳을 찾으세요.",
     "mvq": {
      "a": "announced",
      "o": [
       "announced",
       "losing",
       "offered",
       "would close"
      ]
     }
    },
    {
     "id": "L4-1-07",
     "en": "A recent study of teenagers who spend more than four hours a day on social media suggests that the problem is not the screens themselves but the sleep they lose.",
     "sr": 11.6,
     "u": [
      {
       "en": "A recent study",
       "ko": "최근 연구는",
       "role": "S"
      },
      {
       "en": "of teenagers who spend more than four hours a day on social media",
       "ko": "하루 네 시간 넘게 SNS를 쓰는 십 대들에 대한",
       "role": "M",
       "tag": "전치사구+관계절"
      },
      {
       "en": "suggests",
       "ko": "시사한다",
       "role": "V"
      },
      {
       "en": "that the problem is not the screens themselves",
       "ko": "문제는 화면 자체가 아니라",
       "role": "O",
       "tag": "명사절"
      },
      {
       "en": "but the sleep they lose.",
       "ko": "그들이 잃는 잠이라는 것을",
       "role": "O",
       "tag": "not A but B"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "주어 A recent study, 동사 suggests. of 뒤 who절이 길어도 주어는 study 하나예요.",
     "gp": "A recent study of ...는 \"~에 대한 최근 연구\". 단수 주어라 suggests. not A but B는 \"A가 아니라 B\"예요. they lose는 the sleep을 꾸미는 관계절(목적격 생략)이에요.",
     "trap": "spend·is·lose를 V로 착각하기 쉬워요. 주어 study 바로 뒤 of구+who절을 통째로 괄호 치면 suggests가 보여요.",
     "mvq": {
      "a": "suggests",
      "o": [
       "suggests",
       "spend",
       "is",
       "lose"
      ]
     }
    },
    {
     "id": "L4-1-08",
     "en": "The novel that my teacher recommended last semester, which I had avoided for months because of its length, turned out to be the best book I have ever read.",
     "sr": 11.7,
     "u": [
      {
       "en": "The novel",
       "ko": "그 소설은",
       "role": "S"
      },
      {
       "en": "that my teacher recommended last semester,",
       "ko": "선생님이 지난 학기에 추천한",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "which I had avoided for months because of its length,",
       "ko": "두께 때문에 몇 달이나 피해 왔던",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "turned out",
       "ko": "밝혀졌다",
       "role": "V"
      },
      {
       "en": "to be the best book",
       "ko": "최고의 책이라는 것이",
       "role": "C"
      },
      {
       "en": "I have ever read.",
       "ko": "내가 지금까지 읽은",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "주어 The novel과 동사 turned out 사이에 관계절이 두 개 붙어 있어요.",
     "gp": "turn out to be는 \"~인 것으로 밝혀지다\". that은 목적격 관계대명사, which는 계속적 관계대명사예요. I have ever read는 the best book을 꾸며요.",
     "trap": "recommended·had avoided·have read는 모두 절 안의 동사예요. 콤마 which절이 끝난 뒤 turned out이 V예요.",
     "mvq": {
      "a": "turned out",
      "o": [
       "turned out",
       "recommended",
       "had avoided",
       "have read"
      ]
     }
    },
    {
     "id": "L4-1-09",
     "en": "Many of the workers who built the city's first subway line, which opened in 1974, were never officially recognized for the dangerous work they did.",
     "sr": 11.1,
     "u": [
      {
       "en": "Many of the workers",
       "ko": "노동자들 중 많은 이들은",
       "role": "S"
      },
      {
       "en": "who built the city's first subway line,",
       "ko": "도시 최초의 지하철 노선을 지은",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "which opened in 1974,",
       "ko": "1974년에 개통한",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "were never officially recognized",
       "ko": "결코 공식적으로 인정받지 못했다",
       "role": "V"
      },
      {
       "en": "for the dangerous work",
       "ko": "위험한 작업에 대해",
       "role": "M"
      },
      {
       "en": "they did.",
       "ko": "그들이 한",
       "role": "M",
       "tag": "목적격 관계대명사 생략"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "주어 Many of the workers, 동사 were recognized. who절과 which절은 주어를 꾸미는 수식이에요.",
     "gp": "were recognized는 \"인정받았다\"는 수동태예요. for는 이유의 \"~에 대해\". they did는 the dangerous work를 받는 목적격 관계대명사 생략이에요.",
     "trap": "built·opened·did는 전부 수식절 안의 동사예요. 주어 덩어리가 길어도 본동사는 were recognized 하나예요.",
     "mvq": {
      "a": "were never officially recognized",
      "o": [
       "were never officially recognized",
       "built",
       "opened",
       "did"
      ]
     }
    },
    {
     "id": "L4-1-10",
     "en": "The village, which sits at the foot of a mountain that is covered with snow for most of the year, depends almost entirely on tourists who come in summer.",
     "sr": 11.7,
     "u": [
      {
       "en": "The village,",
       "ko": "그 마을은",
       "role": "S"
      },
      {
       "en": "which sits at the foot of a mountain",
       "ko": "산기슭에 자리 잡고 있는데",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "that is covered with snow for most of the year,",
       "ko": "일 년 내내 눈에 덮여 있는",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "depends",
       "ko": "의존한다",
       "role": "V"
      },
      {
       "en": "almost entirely",
       "ko": "거의 전적으로",
       "role": "M"
      },
      {
       "en": "on tourists who come in summer.",
       "ko": "여름에 오는 관광객에게",
       "role": "M",
       "tag": "전치사구+관계절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "주어 The village와 동사 depends 사이에 which + that 관계절이 겹겹이 들어 있어요.",
     "gp": "which sits ... that is covered ...는 이중 관계절이에요. be covered with는 \"~로 덮여 있다\", depend on은 \"~에 의존하다\"예요.",
     "trap": "sits·is covered·come이 모두 동사 모양이에요. 두 관계절이 콤마 뒤에서 닫히면 depends가 나와요.",
     "mvq": {
      "a": "depends",
      "o": [
       "depends",
       "sits",
       "is covered",
       "come"
      ]
     }
    }
   ],
   "srLo": 11.1,
   "srHi": 12.3
  },
  {
   "id": "L4-2",
   "level": 4,
   "name": "동격 that vs 관계사 that",
   "sub": "전치사 + 관계대명사(in which · by which · whose)까지",
   "tip": "that 앞 명사의 내용이 that절 안에서 완전한 문장이면 동격(내용 설명), 절 안에 주어나 목적어가 빠져 있으면 관계대명사예요. 전치사가 관계사 앞에 오면(in which·by which) 그 전치사의 목적어가 빠진 관계절이에요.",
   "sentences": [
    {
     "id": "L4-2-01",
     "en": "The idea that a machine could one day think like a human being, which seemed ridiculous to most people in the 1950s, is now being tested in laboratories around the world.",
     "sr": 11.7,
     "u": [
      {
       "en": "The idea",
       "ko": "그 생각은",
       "role": "S"
      },
      {
       "en": "that a machine could one day think like a human being,",
       "ko": "언젠가 기계가 사람처럼 생각할 수 있다는",
       "role": "M",
       "tag": "동격절"
      },
      {
       "en": "which seemed ridiculous to most people in the 1950s,",
       "ko": "1950년대 대부분 사람에게 우스꽝스러워 보였던",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "is now being tested",
       "ko": "지금 시험되고 있다",
       "role": "V"
      },
      {
       "en": "in laboratories around the world.",
       "ko": "전 세계 실험실에서",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "주어 The idea, 동사 is being tested. that은 idea의 내용을 풀어 주는 동격절이에요.",
     "gp": "동격 that은 앞 명사의 내용을 그대로 설명해요(idea that ~ = \"~라는 생각\"). which는 그 idea 전체를 받는 계속적 관계대명사예요. is being tested는 현재진행 수동이에요.",
     "trap": "could think·seemed를 V로 잡으면 is being tested를 놓쳐요. 주어 The idea 뒤 that절과 which절이 모두 닫힌 뒤 V가 나와요.",
     "mvq": {
      "a": "is now being tested",
      "o": [
       "is now being tested",
       "could think",
       "seemed",
       "is tested"
      ]
     }
    },
    {
     "id": "L4-2-02",
     "en": "The belief that hard work always leads to success, which many parents pass on to their children, is not supported by much evidence in modern societies.",
     "sr": 11.3,
     "u": [
      {
       "en": "The belief",
       "ko": "그 믿음은",
       "role": "S"
      },
      {
       "en": "that hard work always leads to success,",
       "ko": "노력이 언제나 성공으로 이어진다는",
       "role": "M",
       "tag": "동격절"
      },
      {
       "en": "which many parents pass on to their children,",
       "ko": "많은 부모가 자녀에게 물려주는",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "is not supported",
       "ko": "뒷받침되지 않는다",
       "role": "V"
      },
      {
       "en": "by much evidence in modern societies.",
       "ko": "현대 사회의 많은 증거로",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "주어 belief, 동사 is not supported. that절은 belief의 내용이에요.",
     "gp": "belief that ~은 \"~라는 믿음\"(동격). pass on A to B는 \"A를 B에게 전하다\". is not supported by는 \"~로 뒷받침되지 않는다\"예요.",
     "trap": "leads·pass를 본동사로 착각해요. that절과 which절이 차례로 닫히고 나서 is not supported가 나와요.",
     "mvq": {
      "a": "is not supported",
      "o": [
       "is not supported",
       "leads",
       "pass",
       "is supporting"
      ]
     }
    },
    {
     "id": "L4-2-03",
     "en": "The book that my father gave me on my tenth birthday, which I still keep on my desk, taught me more about courage than any lesson at school.",
     "sr": 11.0,
     "u": [
      {
       "en": "The book",
       "ko": "그 책은",
       "role": "S"
      },
      {
       "en": "that my father gave me on my tenth birthday,",
       "ko": "아버지가 내 열 번째 생일에 주신",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "which I still keep on my desk,",
       "ko": "아직도 책상에 두고 있는",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "taught",
       "ko": "가르쳐 주었다",
       "role": "V"
      },
      {
       "en": "me",
       "ko": "나에게",
       "role": "O"
      },
      {
       "en": "more about courage",
       "ko": "용기에 대해 더 많이",
       "role": "O"
      },
      {
       "en": "than any lesson at school.",
       "ko": "학교의 어떤 수업보다도",
       "role": "M",
       "tag": "비교"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "주어 The book, 동사 taught. give + 사람 + 물건(me + the book) 순서를 기억해요.",
     "gp": "give는 4형식 동사라 me(간접목적어)와 the book(직접목적어) 순서예요. 여기서는 the book이 주어로 나와 that my father gave me가 됐어요. more A than B는 \"B보다 더 많은 A\"예요.",
     "trap": "gave·keep을 V로 보기 쉬워요. 첫 that은 목적격 관계대명사, which는 계속적 관계대명사예요.",
     "mvq": {
      "a": "taught",
      "o": [
       "taught",
       "gave",
       "keep",
       "is"
      ]
     }
    },
    {
     "id": "L4-2-04",
     "en": "The city in which she grew up has changed so much that she can hardly recognize the streets where she used to play as a child.",
     "sr": 11.1,
     "u": [
      {
       "en": "The city",
       "ko": "그 도시는",
       "role": "S"
      },
      {
       "en": "in which she grew up",
       "ko": "그녀가 자란",
       "role": "M",
       "tag": "전치사+관계대명사"
      },
      {
       "en": "has changed",
       "ko": "변했다",
       "role": "V"
      },
      {
       "en": "so much",
       "ko": "너무나 많이",
       "role": "M"
      },
      {
       "en": "that she can hardly recognize the streets",
       "ko": "그녀가 거리를 거의 알아보지 못할 정도로",
       "role": "M",
       "tag": "결과절"
      },
      {
       "en": "where she used to play as a child.",
       "ko": "어릴 적에 놀던",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "주어 The city, 동사 has changed. in which는 where와 같은 역할이에요.",
     "gp": "전치사 + 관계대명사 in which는 장소를 받아 \"~한 곳에서\"가 돼요. so ~ that ...은 \"너무 ~해서 ...하다\" 결과절이에요.",
     "trap": "grew up·can recognize·used to play가 모두 동사처럼 보이지만 본동사는 has changed예요. in which절이 주어를 꾸민다는 걸 기억하세요.",
     "mvq": {
      "a": "has changed",
      "o": [
       "has changed",
       "grew up",
       "can recognize",
       "used to play"
      ]
     }
    },
    {
     "id": "L4-2-05",
     "en": "The method by which scientists measure the age of rocks has improved greatly since the tools that were used in the past were replaced by modern equipment.",
     "sr": 12.3,
     "u": [
      {
       "en": "The method",
       "ko": "그 방법은",
       "role": "S"
      },
      {
       "en": "by which scientists measure the age of rocks",
       "ko": "과학자들이 암석의 나이를 측정하는",
       "role": "M",
       "tag": "전치사+관계대명사"
      },
      {
       "en": "has improved",
       "ko": "향상되었다",
       "role": "V"
      },
      {
       "en": "greatly",
       "ko": "크게",
       "role": "M"
      },
      {
       "en": "since the tools",
       "ko": "도구들이",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "that were used in the past",
       "ko": "과거에 쓰이던",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "were replaced by modern equipment.",
       "ko": "현대 장비로 대체된 이후로",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "주어 The method, 동사 has improved. since절 안에 that 관계절이 또 들어 있어요.",
     "gp": "by which는 \"그 방법으로\"라는 수단이에요. since는 \"~ 이후로\" 접속사. the tools that were used ... were replaced에서 절의 동사는 were replaced예요.",
     "trap": "measure·were used·were replaced 중 본동사는 has improved예요. by which절이 닫히는 곳을 찾으세요.",
     "mvq": {
      "a": "has improved",
      "o": [
       "has improved",
       "measure",
       "were used",
       "were replaced"
      ]
     }
    },
    {
     "id": "L4-2-06",
     "en": "The teacher whose class I took last year, whom I still visit whenever I am in town, told me that I should become a writer.",
     "sr": 10.9,
     "u": [
      {
       "en": "The teacher",
       "ko": "그 선생님은",
       "role": "S"
      },
      {
       "en": "whose class I took last year,",
       "ko": "내가 작년에 수업을 들은",
       "role": "M",
       "tag": "소유격 관계대명사"
      },
      {
       "en": "whom I still visit whenever I am in town,",
       "ko": "내가 동네에 갈 때마다 아직도 찾아뵙는",
       "role": "M",
       "tag": "계속적 관계대명사"
      },
      {
       "en": "told",
       "ko": "말씀하셨다",
       "role": "V"
      },
      {
       "en": "me",
       "ko": "나에게",
       "role": "O"
      },
      {
       "en": "that I should become a writer.",
       "ko": "내가 작가가 되어야 한다고",
       "role": "O",
       "tag": "명사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "주어 The teacher, 동사 told. whose와 whom 두 관계대명사가 주어를 꾸며요.",
     "gp": "whose class는 \"그 선생님의 수업\", whom은 visit의 목적어예요. tell + 사람 + that절은 \"~에게 ...라고 말하다\"예요.",
     "trap": "took·visit·am·should become 중 V는 told예요. 관계절이 두 개 겹쳐도 주어 다음 동사를 차분히 찾으세요.",
     "mvq": {
      "a": "told",
      "o": [
       "told",
       "took",
       "visit",
       "should become"
      ]
     }
    },
    {
     "id": "L4-2-07",
     "en": "The fact that the company hid the safety problems for years, which was revealed by a former employee, shocked the entire country for weeks last spring.",
     "sr": 11.3,
     "u": [
      {
       "en": "The fact",
       "ko": "그 사실은",
       "role": "S"
      },
      {
       "en": "that the company hid the safety problems for years,",
       "ko": "회사가 수년간 안전 문제를 숨겼다는",
       "role": "M",
       "tag": "동격절"
      },
      {
       "en": "which was revealed by a former employee,",
       "ko": "전 직원에 의해 밝혀졌는데",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "shocked",
       "ko": "충격을 주었다",
       "role": "V"
      },
      {
       "en": "the entire country for weeks",
       "ko": "온 나라를 몇 주 동안",
       "role": "O"
      },
      {
       "en": "last spring.",
       "ko": "지난봄",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "주어 The fact, 동사 shocked. that은 동격, which는 사실 전체를 받아요.",
     "gp": "동격 that절 안의 hid는 과거형(숨겼다)이에요. which was revealed는 \"그 사실이 밝혀졌다\"는 수동 계속적 관계절이에요.",
     "trap": "hid·was revealed가 V처럼 보여요. The fact that ... which ...가 닫힌 뒤 shocked가 본동사예요.",
     "mvq": {
      "a": "shocked",
      "o": [
       "shocked",
       "hid",
       "was revealed",
       "was shocking"
      ]
     }
    },
    {
     "id": "L4-2-08",
     "en": "The reason that he gave for leaving the team, which nobody at the time believed, turned out to be completely true in the end, just as he had said.",
     "sr": 11.2,
     "u": [
      {
       "en": "The reason",
       "ko": "그 이유는",
       "role": "S"
      },
      {
       "en": "that he gave for leaving the team,",
       "ko": "그가 팀을 떠난 이유로 댄",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "which nobody at the time believed,",
       "ko": "당시 아무도 믿지 않았던",
       "role": "M",
       "tag": "계속적 관계절"
      },
      {
       "en": "turned out",
       "ko": "밝혀졌다",
       "role": "V"
      },
      {
       "en": "to be completely true",
       "ko": "완전히 사실인 것으로",
       "role": "C"
      },
      {
       "en": "in the end,",
       "ko": "결국",
       "role": "M"
      },
      {
       "en": "just as he had said.",
       "ko": "그가 말한 그대로",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "The reason that he gave의 that은 관계대명사(목적격)예요. 동격 that이 아니에요.",
     "gp": "the reason that he gave는 \"그가 댄 이유\"로, that은 gave의 목적어 자리 관계대명사예요. 이유 자체를 설명할 때는 the reason why he left처럼 관계부사 why를 써요.",
     "trap": "\"이유 that = 동격\"이라고 외우면 틀려요. that 뒤에 gave처럼 목적어가 빠진 동사가 오면 관계대명사예요.",
     "mvq": {
      "a": "turned out",
      "o": [
       "turned out",
       "gave",
       "believed",
       "had said"
      ]
     }
    },
    {
     "id": "L4-2-09",
     "en": "The small island, on which only about two hundred people live all year round, has become famous because of a film that was shot there last summer.",
     "sr": 12.0,
     "u": [
      {
       "en": "The small island,",
       "ko": "그 작은 섬은",
       "role": "S"
      },
      {
       "en": "on which only about two hundred people live all year round,",
       "ko": "일 년 내내 약 이백 명만 사는",
       "role": "M",
       "tag": "전치사+관계대명사"
      },
      {
       "en": "has become famous",
       "ko": "유명해졌다",
       "role": "V"
      },
      {
       "en": "because of a film",
       "ko": "한 영화 덕분에",
       "role": "M"
      },
      {
       "en": "that was shot there last summer.",
       "ko": "작년 여름 그곳에서 촬영된",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "주어 island, 동사 has become. live는 on which절의 동사예요.",
     "gp": "live on the island → on which. 전치사를 관계대명사 앞으로 보내면 격식 있는 표현이 돼요. be shot은 \"촬영되다\"예요.",
     "trap": "live·was shot을 V로 착각해요. on which절이 닫히면 has become이 나와요.",
     "mvq": {
      "a": "has become",
      "o": [
       "has become",
       "live",
       "was shot",
       "is becoming"
      ]
     }
    },
    {
     "id": "L4-2-10",
     "en": "The promise that he would return before winter, which he made in front of the whole village, was broken when the first snow of the winter came.",
     "sr": 11.6,
     "u": [
      {
       "en": "The promise",
       "ko": "그 약속은",
       "role": "S"
      },
      {
       "en": "that he would return before winter,",
       "ko": "그가 겨울 전에 돌아오겠다는",
       "role": "M",
       "tag": "동격절"
      },
      {
       "en": "which he made in front of the whole village,",
       "ko": "마을 사람들 앞에서 한",
       "role": "M",
       "tag": "계속적 관계대명사"
      },
      {
       "en": "was broken",
       "ko": "깨졌다",
       "role": "V"
      },
      {
       "en": "when the first snow of the winter came.",
       "ko": "그해 겨울 첫눈이 왔을 때",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "주어 The promise, 동사 was broken. that = 동격, which = 계속적 관계대명사예요.",
     "gp": "promise that ~은 \"~라는 약속\"(동격). make a promise는 \"약속하다\". which의 선행사는 the promise이고 was broken은 \"깨졌다\"는 수동이에요.",
     "trap": "would return·made·came 중 V는 was broken이에요. 동격 that절과 which절이 차례로 닫히는 지점을 보세요.",
     "mvq": {
      "a": "was broken",
      "o": [
       "was broken",
       "would return",
       "made",
       "came"
      ]
     }
    }
   ],
   "srLo": 10.9,
   "srHi": 12.3
  },
  {
   "id": "L4-3",
   "level": 4,
   "name": "분사구문 심화",
   "sub": "Having p.p. · Being p.p. · with + O + 분사",
   "tip": "콤마 앞 덩어리가 Having p.p.면 \"~한 뒤에\", Being p.p.면 \"~을 받고서\", with + 목적어 + 분사면 \"~이 ...한 채로\"예요. 주어가 주절과 다르면 그 목적어가 분사의 주어예요.",
   "sentences": [
    {
     "id": "L4-3-01",
     "en": "Having spent three years working in a hospital in a small town, she decided to return to the city where she had studied medicine as a young woman.",
     "sr": 11.5,
     "u": [
      {
       "en": "Having spent three years working in a hospital in a small town,",
       "ko": "작은 마을 병원에서 3년을 보낸 뒤",
       "role": "M",
       "tag": "완료분사구문"
      },
      {
       "en": "she",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "decided",
       "ko": "결심했다",
       "role": "V"
      },
      {
       "en": "to return to the city",
       "ko": "도시로 돌아가기로",
       "role": "O"
      },
      {
       "en": "where she had studied medicine as a young woman.",
       "ko": "그녀가 젊은 시절 의학을 공부했던",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "Having p.p.는 주절보다 먼저 일어난 일이에요. 분사구문의 주어는 주절의 she와 같아요.",
     "gp": "완료분사구문 Having spent는 \"~을 보낸 뒤\"로 주절보다 앞선 시점이에요. spend time -ing는 \"~하며 시간을 보내다\". where는 the city를 받는 관계부사예요.",
     "trap": "spent·working·had studied가 동사처럼 보여요. 콤마 앞 덩어리는 수식, 진짜 V는 decided예요.",
     "mvq": {
      "a": "decided",
      "o": [
       "decided",
       "Having spent",
       "working",
       "had studied"
      ]
     }
    },
    {
     "id": "L4-3-02",
     "en": "Having been warned about the storm, the fishermen tied their boats tightly to the dock and went home before the sky turned dark and a strong wind began to blow.",
     "sr": 11.7,
     "u": [
      {
       "en": "Having been warned about the storm,",
       "ko": "폭풍에 대해 경고를 받은 뒤",
       "role": "M",
       "tag": "수동 완료분사구문"
      },
      {
       "en": "the fishermen",
       "ko": "어부들은",
       "role": "S"
      },
      {
       "en": "tied",
       "ko": "묶었다",
       "role": "V"
      },
      {
       "en": "their boats",
       "ko": "배를",
       "role": "O"
      },
      {
       "en": "tightly to the dock",
       "ko": "부두에 단단히",
       "role": "M"
      },
      {
       "en": "and went home",
       "ko": "그리고 집으로 갔다",
       "role": "V"
      },
      {
       "en": "before the sky turned dark",
       "ko": "하늘이 어두워지기 전에",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "and a strong wind began to blow.",
       "ko": "그리고 강한 바람이 불기 시작하기 전에",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "note": "본동사가 tied와 went 두 개(and로 연결)예요. 주어는 the fishermen 하나예요.",
     "gp": "Having been warned는 \"경고를 받은 뒤\"라는 수동 완료분사구문이에요. be warned about은 \"~에 대해 경고받다\". tie A to B는 \"A를 B에 묶다\"예요.",
     "trap": "warned를 V로 착각하면 뒤의 tied·went를 놓쳐요. 콤마 앞은 \"받은 뒤\"라는 배경 설명이에요.",
     "mvq": {
      "a": "tied",
      "o": [
       "tied",
       "Having been warned",
       "warned",
       "began"
      ]
     }
    },
    {
     "id": "L4-3-03",
     "en": "Being asked to speak in front of the whole school, the shy boy could not say a single word to anyone for a long time.",
     "sr": 10.4,
     "u": [
      {
       "en": "Being asked to speak in front of the whole school,",
       "ko": "전교생 앞에서 말해 달라는 부탁을 받고서",
       "role": "M",
       "tag": "수동 분사구문"
      },
      {
       "en": "the shy boy",
       "ko": "수줍은 소년은",
       "role": "S"
      },
      {
       "en": "could not say",
       "ko": "말할 수 없었다",
       "role": "V"
      },
      {
       "en": "a single word to anyone",
       "ko": "누구에게도 단 한 마디도",
       "role": "O"
      },
      {
       "en": "for a long time.",
       "ko": "오랫동안",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "Being asked는 \"부탁을 받고서\"라는 뜻이에요. Being은 수동 분사구문의 표시예요.",
     "gp": "Being p.p.는 수동 분사구문으로 \"~을 받으면서/받고서\"예요. ask + 사람 + to V(부탁하다)의 수동형이에요.",
     "trap": "asked·speak를 V로 보기 쉬워요. Being asked는 배경, 본동사는 could not say예요.",
     "mvq": {
      "a": "could not say",
      "o": [
       "could not say",
       "Being asked",
       "asked",
       "speak"
      ]
     }
    },
    {
     "id": "L4-3-04",
     "en": "With the rain falling harder than ever, the hikers decided to give up climbing and wait for rescue in a small cave near the top.",
     "sr": 10.7,
     "u": [
      {
       "en": "With the rain falling harder than ever,",
       "ko": "비가 그 어느 때보다 세차게 내리는 가운데",
       "role": "M",
       "tag": "with 부대상황"
      },
      {
       "en": "the hikers",
       "ko": "등산객들은",
       "role": "S"
      },
      {
       "en": "decided",
       "ko": "결정했다",
       "role": "V"
      },
      {
       "en": "to give up climbing",
       "ko": "등반을 포기하고",
       "role": "O"
      },
      {
       "en": "and wait for rescue",
       "ko": "구조를 기다리기로",
       "role": "O"
      },
      {
       "en": "in a small cave near the top.",
       "ko": "정상 근처 작은 동굴에서",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "with + 목적어(the rain) + 분사(falling)는 \"~이 ...하고 있는 상태로\"라는 뜻이에요.",
     "gp": "with + O + 현재분사는 \"~이 ...하고 있는 채로\" 부대상황이에요. give up -ing는 \"~을 포기하다\". decided to A and (to) B처럼 to부정사가 and로 이어져요.",
     "trap": "falling은 동사가 아니에요. with 덩어리가 콤마로 닫히면 the hikers decided가 뼈대예요.",
     "mvq": {
      "a": "decided",
      "o": [
       "decided",
       "falling",
       "give up",
       "wait"
      ]
     }
    },
    {
     "id": "L4-3-05",
     "en": "With his homework finished and his bag packed, the boy sat by the window waiting for his father to come home from work on a rainy evening.",
     "sr": 10.4,
     "u": [
      {
       "en": "With his homework finished and his bag packed,",
       "ko": "숙제를 끝내고 가방을 싼 채로",
       "role": "M",
       "tag": "with 부대상황"
      },
      {
       "en": "the boy",
       "ko": "소년은",
       "role": "S"
      },
      {
       "en": "sat",
       "ko": "앉았다",
       "role": "V"
      },
      {
       "en": "by the window",
       "ko": "창가에",
       "role": "M"
      },
      {
       "en": "waiting for his father",
       "ko": "아버지를 기다리며",
       "role": "M",
       "tag": "현재분사"
      },
      {
       "en": "to come home from work",
       "ko": "퇴근하고 집에 오실",
       "role": "M"
      },
      {
       "en": "on a rainy evening.",
       "ko": "비 오는 저녁에",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "with + 목적어 + p.p.(finished, packed)는 \"~이 ...된 상태로\"예요.",
     "gp": "with + 목적어 + 과거분사는 \"~이 ...되어 있는 채로\"예요. homework is finished처럼 수동 관계라 p.p.를 써요. waiting은 sat를 꾸미는 현재분사예요.",
     "trap": "finished·packed·waiting 모두 동사가 아니에요. 콤마 뒤 the boy sat이 뼈대예요.",
     "mvq": {
      "a": "sat",
      "o": [
       "sat",
       "finished",
       "packed",
       "waiting"
      ]
     }
    },
    {
     "id": "L4-3-06",
     "en": "Not having eaten anything since the previous morning, the three young travelers were far too weak to continue walking up the steep mountain path alone.",
     "sr": 11.1,
     "u": [
      {
       "en": "Not having eaten anything since the previous morning,",
       "ko": "전날 아침부터 아무것도 먹지 못한 채",
       "role": "M",
       "tag": "부정 완료분사구문"
      },
      {
       "en": "the three young travelers",
       "ko": "세 젊은 여행자는",
       "role": "S"
      },
      {
       "en": "were",
       "ko": "였다",
       "role": "V"
      },
      {
       "en": "far too weak",
       "ko": "너무나 약해서",
       "role": "C"
      },
      {
       "en": "to continue walking up the steep mountain path",
       "ko": "가파른 산길을 계속 걸어 올라갈 수 없을 만큼",
       "role": "M"
      },
      {
       "en": "alone.",
       "ko": "혼자서",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "Not having eaten은 \"먹지 못한 채\"예요. 부정어 Not이 분사 앞에 와요.",
     "gp": "완료분사구문의 부정은 Not having p.p.예요. too ~ to ...는 \"너무 ~해서 ...할 수 없다\", continue -ing는 \"계속 ~하다\"예요.",
     "trap": "eaten·continue walking을 V로 착각하지 마세요. 주어 the three young travelers 뒤 were가 본동사예요.",
     "mvq": {
      "a": "were",
      "o": [
       "were",
       "having eaten",
       "continue",
       "walking"
      ]
     }
    },
    {
     "id": "L4-3-07",
     "en": "Faced with a difficult choice between safety and honesty, the young doctor chose to tell the patient the whole truth about his condition as gently as he could.",
     "sr": 11.4,
     "u": [
      {
       "en": "Faced with a difficult choice between safety and honesty,",
       "ko": "안전과 정직 사이에서 어려운 선택에 직면하여",
       "role": "M",
       "tag": "수동 분사구문"
      },
      {
       "en": "the young doctor",
       "ko": "젊은 의사는",
       "role": "S"
      },
      {
       "en": "chose",
       "ko": "선택했다",
       "role": "V"
      },
      {
       "en": "to tell the patient the whole truth",
       "ko": "환자에게 모든 진실을 말하기로",
       "role": "O"
      },
      {
       "en": "about his condition",
       "ko": "그의 상태에 대해",
       "role": "M"
      },
      {
       "en": "as gently as he could.",
       "ko": "가능한 한 부드럽게",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "Faced with는 \"~에 직면하여\"예요. be faced with의 be가 사라진 수동 분사구문이에요.",
     "gp": "be faced with는 \"~에 직면하다\"의 분사구문이에요. tell + 사람 + 것(4형식)은 \"~에게 ...을 말하다\". to tell 이하가 chose의 목적어예요.",
     "trap": "Faced를 과거 동사로 보면 주어가 없어 보여요. 콤마 앞은 \"직면하여\"라는 수식이에요.",
     "mvq": {
      "a": "chose",
      "o": [
       "chose",
       "Faced",
       "tell",
       "is"
      ]
     }
    },
    {
     "id": "L4-3-08",
     "en": "Seen from a distance, the abandoned factory looks like a castle whose windows have been broken by long years of strong wind and heavy rain.",
     "sr": 11.3,
     "u": [
      {
       "en": "Seen from a distance,",
       "ko": "멀리서 보면",
       "role": "M",
       "tag": "수동 분사구문"
      },
      {
       "en": "the abandoned factory",
       "ko": "버려진 공장은",
       "role": "S"
      },
      {
       "en": "looks like a castle",
       "ko": "성처럼 보인다",
       "role": "V"
      },
      {
       "en": "whose windows",
       "ko": "창문이",
       "role": "M",
       "tag": "소유격 관계대명사"
      },
      {
       "en": "have been broken",
       "ko": "깨져 있다",
       "role": "M"
      },
      {
       "en": "by long years of strong wind and heavy rain.",
       "ko": "오랜 세월의 강한 바람과 비에",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "Seen from은 \"보여질 때\"라는 수동 분사구문이에요. 주어는 the abandoned factory예요.",
     "gp": "Seen from a distance = When it is seen from a distance예요. whose windows는 the castle's windows. have been broken은 현재완료 수동이에요.",
     "trap": "Seen·have been broken 중 V는 looks like예요. whose절이 castle을 꾸며요.",
     "mvq": {
      "a": "looks",
      "o": [
       "looks",
       "Seen",
       "have been broken",
       "is seen"
      ]
     }
    },
    {
     "id": "L4-3-09",
     "en": "The children ran happily through the wide green field, their dogs following them and their laughter filling the warm evening air until the sun set behind the hills.",
     "sr": 11.3,
     "u": [
      {
       "en": "The children",
       "ko": "아이들은",
       "role": "S"
      },
      {
       "en": "ran",
       "ko": "달렸다",
       "role": "V"
      },
      {
       "en": "happily",
       "ko": "즐겁게",
       "role": "M"
      },
      {
       "en": "through the wide green field,",
       "ko": "넓은 푸른 들판을 가로질러",
       "role": "M"
      },
      {
       "en": "their dogs following them",
       "ko": "개들이 뒤따르고",
       "role": "M",
       "tag": "독립분사구문"
      },
      {
       "en": "and their laughter filling the warm evening air",
       "ko": "그들의 웃음소리가 따뜻한 저녁 공기를 채우는 가운데",
       "role": "M",
       "tag": "독립분사구문"
      },
      {
       "en": "until the sun set behind the hills.",
       "ko": "해가 언덕 뒤로 질 때까지",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "their dogs following은 주어가 다른 독립분사구문이에요. 본동사는 ran이에요.",
     "gp": "주어가 주절과 다른 분사구문을 독립분사구문이라고 해요. their dogs following them은 \"개들이 그들을 따라오면서\", filling의 주어는 their laughter예요.",
     "trap": "following·filling은 동사가 아니에요. 아이들이 \"달렸다\"가 뼈대예요.",
     "mvq": {
      "a": "ran",
      "o": [
       "ran",
       "following",
       "filling",
       "was running"
      ]
     }
    },
    {
     "id": "L4-3-10",
     "en": "Having lived in four different countries before she turned twenty, she found it surprisingly easy to make new friends wherever she went in the world.",
     "sr": 12.1,
     "u": [
      {
       "en": "Having lived in four different countries",
       "ko": "네 나라에서 살아 본 뒤",
       "role": "M",
       "tag": "완료분사구문"
      },
      {
       "en": "before she turned twenty,",
       "ko": "스무 살이 되기 전에",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "she",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "found",
       "ko": "알았다",
       "role": "V"
      },
      {
       "en": "it",
       "ko": "그것을",
       "role": "O",
       "tag": "가목적어"
      },
      {
       "en": "surprisingly easy",
       "ko": "놀랄 만큼 쉽다고",
       "role": "C"
      },
      {
       "en": "to make new friends",
       "ko": "새 친구를 사귀는 것이",
       "role": "O",
       "tag": "진목적어"
      },
      {
       "en": "wherever she went in the world.",
       "ko": "세상 어디를 가든",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "note": "found it easy to make ~는 \"~하는 것이 쉽다는 걸 알았다\"예요. it은 가목적어예요.",
     "gp": "find it + 형용사 + to V는 \"~하는 것이 ...하다고 여기다\". it은 to 이하를 받는 가목적어. wherever는 \"어디로 가든\"이에요.",
     "trap": "lived·turned·went를 V로 보기 쉬워요. Having lived와 before절은 배경, V는 found예요.",
     "mvq": {
      "a": "found",
      "o": [
       "found",
       "Having lived",
       "turned",
       "went"
      ]
     }
    }
   ],
   "srLo": 10.4,
   "srHi": 12.1
  },
  {
   "id": "L4-4",
   "level": 4,
   "name": "복합 가정법 · 도치",
   "sub": "혼합가정법 · Without/But for · Only after · Not until · So ~ that",
   "tip": "If절의 시제와 주절의 시제가 다르면 \"과거의 일이 지금 결과로\" 이어지는 혼합가정법이에요. Only·Not until·Never·So ~ that이 문장 앞에 오면 주절은 조동사 + 주어 + 동사 순서로 자리를 바꿔요.",
   "sentences": [
    {
     "id": "L4-4-01",
     "en": "If I had listened to my parents and studied harder when I was young, I would be teaching at a university now instead of working at this small office.",
     "sr": 11.4,
     "u": [
      {
       "en": "If I had listened to my parents",
       "ko": "내가 부모님 말을 들었더라면",
       "role": "M",
       "tag": "가정법 과거완료"
      },
      {
       "en": "and studied harder",
       "ko": "더 열심히 공부했더라면",
       "role": "M"
      },
      {
       "en": "when I was young,",
       "ko": "어렸을 때",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "would be teaching",
       "ko": "가르치고 있을 텐데",
       "role": "V"
      },
      {
       "en": "at a university now",
       "ko": "지금 대학에서",
       "role": "M"
      },
      {
       "en": "instead of working at this small office.",
       "ko": "이 작은 사무실에서 일하는 대신에",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "과거(had listened)와 현재(now, would be teaching)가 섞인 혼합 가정법이에요.",
     "gp": "혼합 가정법: If + had p.p.(과거 사실) ~, 주어 + would + 동사원형/be -ing(현재 결과). now가 있으니 현재 결과로 받아요.",
     "trap": "studied·was를 V로 잡으면 안 돼요. 콤마 뒤 I would be teaching이 주절 뼈대예요.",
     "mvq": {
      "a": "would be teaching",
      "o": [
       "would be teaching",
       "had listened",
       "studied",
       "was"
      ]
     }
    },
    {
     "id": "L4-4-02",
     "en": "Without the help of the two strangers who stopped their car on that dark road, we would never have reached the hospital in time to save his life.",
     "sr": 11.2,
     "u": [
      {
       "en": "Without the help of the two strangers",
       "ko": "두 낯선 사람의 도움이 없었다면",
       "role": "M",
       "tag": "가정법 Without"
      },
      {
       "en": "who stopped their car on that dark road,",
       "ko": "어두운 길에서 차를 세워 준",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "we",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "would never have reached",
       "ko": "결코 도착하지 못했을 것이다",
       "role": "V"
      },
      {
       "en": "the hospital",
       "ko": "병원에",
       "role": "O"
      },
      {
       "en": "in time to save his life.",
       "ko": "그의 목숨을 구할 제때에",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "Without은 If it had not been for와 같은 뜻이에요. 과거 사실의 반대라 would have p.p.를 써요.",
     "gp": "Without + 명사는 \"~이 없었다면\"으로 과거 사실을 반대로 가정해요. who stopped는 strangers를 꾸미는 관계절이에요.",
     "trap": "stopped를 V로 보면 주어가 사라져요. 콤마 뒤 we would never have reached가 주절이에요.",
     "mvq": {
      "a": "would never have reached",
      "o": [
       "would never have reached",
       "stopped",
       "reached",
       "would never reach"
      ]
     }
    },
    {
     "id": "L4-4-03",
     "en": "But for the warning that the old sailor gave us before we left the harbor, the whole crew would have sailed straight into the storm.",
     "sr": 11.4,
     "u": [
      {
       "en": "But for the warning",
       "ko": "경고가 없었다면",
       "role": "M",
       "tag": "가정법 But for"
      },
      {
       "en": "that the old sailor gave us",
       "ko": "늙은 선원이 우리에게 해 준",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "before we left the harbor,",
       "ko": "항구를 떠나기 전에",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "the whole crew",
       "ko": "선원 전체가",
       "role": "S"
      },
      {
       "en": "would have sailed",
       "ko": "항해했을 것이다",
       "role": "V"
      },
      {
       "en": "straight into the storm.",
       "ko": "폭풍 속으로 곧장",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "But for는 \"~이 없었다면\"이에요. 관계절과 접속사절이 주어 앞에 몰려 있어요.",
     "gp": "But for + 명사 = Without + 명사예요. that the old sailor gave us에서 that은 gave의 목적어인 관계대명사(warning)예요. before절의 left는 본동사가 아니에요.",
     "trap": "gave·left를 V로 착각해요. 주절 주어 the whole crew 뒤 would have sailed가 뼈대예요.",
     "mvq": {
      "a": "would have sailed",
      "o": [
       "would have sailed",
       "gave",
       "left",
       "sailed"
      ]
     }
    },
    {
     "id": "L4-4-04",
     "en": "Only after the last guest had left the house did my mother finally sit down in the quiet kitchen and allow herself to cry like a child.",
     "sr": 11.2,
     "u": [
      {
       "en": "Only after the last guest had left the house",
       "ko": "마지막 손님이 집을 떠난 뒤에야",
       "role": "M",
       "tag": "부사구"
      },
      {
       "en": "did my mother finally sit down",
       "ko": "어머니는 마침내 앉았다",
       "role": "V",
       "tag": "도치"
      },
      {
       "en": "in the quiet kitchen",
       "ko": "조용한 부엌에",
       "role": "M"
      },
      {
       "en": "and allow herself to cry like a child.",
       "ko": "그리고 아이처럼 마음껏 우셨다",
       "role": "V"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "Only + 부사구가 문장 앞에 오면 주절은 did + 주어 + 동사원형으로 도치돼요.",
     "gp": "Only after ~ did + 주어 + 동사원형: \"~한 뒤에야 비로소 ...했다\". allow oneself to V는 \"마음껏 ~하다\"예요.",
     "trap": "had left는 Only절 안의 동사예요. 도치된 did my mother finally sit에서 sit이 본동사예요.",
     "mvq": {
      "a": "did my mother finally sit",
      "o": [
       "did my mother finally sit",
       "had left",
       "allow",
       "did leave"
      ]
     }
    },
    {
     "id": "L4-4-05",
     "en": "Not until she had read the old letter twice did she understand why her father had kept the secret for so many years without saying a word.",
     "sr": 11.6,
     "u": [
      {
       "en": "Not until she had read the old letter twice",
       "ko": "그 오래된 편지를 두 번 읽고 나서야",
       "role": "M",
       "tag": "부사구"
      },
      {
       "en": "did she understand",
       "ko": "그녀는 이해했다",
       "role": "V",
       "tag": "도치"
      },
      {
       "en": "why her father had kept the secret",
       "ko": "아버지가 그 비밀을 지켜 온 이유를",
       "role": "O",
       "tag": "간접의문문"
      },
      {
       "en": "for so many years without saying a word.",
       "ko": "아무 말 없이 그토록 오랫동안",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3
     ],
     "note": "Not until ~ did she understand: \"~하고 나서야 비로소 이해했다\"예요.",
     "gp": "Not until이 문장 앞에 오면 뒤 주절은 조동사 도치예요. why절은 understand의 목적어인 간접의문문(의문사 + 주어 + 동사)이에요.",
     "trap": "had read·had kept 중 본동사는 did she understand예요. 도치 때문에 V가 did로 시작해요.",
     "mvq": {
      "a": "did she understand",
      "o": [
       "did she understand",
       "had read",
       "had kept",
       "understood"
      ]
     }
    },
    {
     "id": "L4-4-06",
     "en": "So suddenly did the lights go out in the whole building that nobody in the crowded room could move at all for several long seconds.",
     "sr": 11.1,
     "u": [
      {
       "en": "So suddenly",
       "ko": "너무나 갑자기",
       "role": "M"
      },
      {
       "en": "did the lights go out",
       "ko": "불이 꺼졌다",
       "role": "V",
       "tag": "도치"
      },
      {
       "en": "in the whole building",
       "ko": "건물 전체에",
       "role": "M"
      },
      {
       "en": "that nobody in the crowded room",
       "ko": "붐비는 방의 아무도",
       "role": "M",
       "tag": "결과절"
      },
      {
       "en": "could move",
       "ko": "움직일 수 없었다",
       "role": "M"
      },
      {
       "en": "at all for several long seconds.",
       "ko": "몇 초나 전혀",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "So + 부사 + did + 주어 + 동사 도치 뒤에 that 결과절이 이어져요.",
     "gp": "So + 형용사/부사 + be/조동사 + 주어 ~ that ...: \"너무 ~해서 ...하다\". 원래는 The lights went out so suddenly that ...예요.",
     "trap": "go out은 \"꺼지다\" 구동사예요. 도치된 did the lights go out이 본동사 덩어리예요.",
     "mvq": {
      "a": "did the lights go out",
      "o": [
       "did the lights go out",
       "could move",
       "did move",
       "were going out"
      ]
     }
    },
    {
     "id": "L4-4-07",
     "en": "Had it not been for your advice, I would probably have made a decision that I would deeply regret for the rest of my life.",
     "sr": 10.9,
     "u": [
      {
       "en": "Had it not been for your advice,",
       "ko": "당신의 조언이 없었다면",
       "role": "M",
       "tag": "가정법 도치"
      },
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "would probably have made",
       "ko": "아마 내렸을 것이다",
       "role": "V"
      },
      {
       "en": "a decision",
       "ko": "결정을",
       "role": "O"
      },
      {
       "en": "that I would deeply regret",
       "ko": "내가 깊이 후회할",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "for the rest of my life.",
       "ko": "평생",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "Had it not been for = If it had not been for예요.",
     "gp": "If가 생기면 Had가 앞으로 나와요. would have made는 과거 사실의 반대 결과예요. that I would regret은 a decision을 꾸며요.",
     "trap": "Had를 과거 동사로 보면 주어가 없어 보여요. \"없었다면\"이라는 가정 표시예요.",
     "mvq": {
      "a": "would probably have made",
      "o": [
       "would probably have made",
       "Had",
       "would deeply regret",
       "made"
      ]
     }
    },
    {
     "id": "L4-4-08",
     "en": "If she had taken the earlier train, she would be sitting with us at this table instead of waiting all alone at the cold station.",
     "sr": 10.4,
     "u": [
      {
       "en": "If she had taken the earlier train,",
       "ko": "그녀가 더 이른 기차를 탔더라면",
       "role": "M",
       "tag": "가정법 과거완료"
      },
      {
       "en": "she",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "would be sitting",
       "ko": "앉아 있을 텐데",
       "role": "V"
      },
      {
       "en": "with us at this table",
       "ko": "지금 우리와 이 식탁에",
       "role": "M"
      },
      {
       "en": "instead of waiting all alone at the cold station.",
       "ko": "추운 역에서 혼자 기다리는 대신",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "과거의 선택(had taken)이 현재 결과(would be sitting)로 이어지는 혼합 가정법이에요.",
     "gp": "혼합 가정법: If + had p.p. ~, 주어 + would + 동사원형(현재). instead of -ing는 \"~하는 대신\"이에요.",
     "trap": "taken·waiting은 V가 아니에요. 주절 she would be sitting이 뼈대예요.",
     "mvq": {
      "a": "would be sitting",
      "o": [
       "would be sitting",
       "had taken",
       "waiting",
       "would have sat"
      ]
     }
    },
    {
     "id": "L4-4-09",
     "en": "Only when you lose something that is truly important in your life do you realize how much it has quietly meant to you all along.",
     "sr": 11.4,
     "u": [
      {
       "en": "Only when you lose something",
       "ko": "무엇인가를 잃고 나서야",
       "role": "M",
       "tag": "부사절"
      },
      {
       "en": "that is truly important in your life",
       "ko": "당신 인생에서 정말 중요한",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "do you realize",
       "ko": "당신은 깨닫는다",
       "role": "V",
       "tag": "도치"
      },
      {
       "en": "how much it has quietly meant",
       "ko": "그것이 얼마나 큰 의미였는지",
       "role": "O",
       "tag": "간접의문문"
      },
      {
       "en": "to you all along.",
       "ko": "줄곧 당신에게",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "Only when절이 앞에 오면 주절은 do you realize로 도치돼요.",
     "gp": "Only + 부사절이 문장 앞에 오면 주절은 조동사 도치예요. how much it has meant는 realize의 목적어. all along은 \"줄곧\"이에요.",
     "trap": "lose·is를 V로 보기 쉬워요. 도치된 do you realize가 주절 본동사예요.",
     "mvq": {
      "a": "do you realize",
      "o": [
       "do you realize",
       "lose",
       "is",
       "realize"
      ]
     }
    },
    {
     "id": "L4-4-10",
     "en": "Never before in its long history had the small town seen so many visitors as it did during the week when the film festival opened.",
     "sr": 11.4,
     "u": [
      {
       "en": "Never before in its long history",
       "ko": "오랜 역사상 한 번도",
       "role": "M",
       "tag": "부사구"
      },
      {
       "en": "had the small town seen",
       "ko": "그 작은 마을은 본 적이 없었다",
       "role": "V",
       "tag": "도치"
      },
      {
       "en": "so many visitors",
       "ko": "그렇게 많은 방문객을",
       "role": "O"
      },
      {
       "en": "as it did",
       "ko": "그때 그랬던 것만큼",
       "role": "M",
       "tag": "대동사"
      },
      {
       "en": "during the week",
       "ko": "그 주에",
       "role": "M"
      },
      {
       "en": "when the film festival opened.",
       "ko": "영화제가 열렸던",
       "role": "M",
       "tag": "관계부사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "Never가 앞에 오면 had the small town seen으로 도치돼요. as it did = as it saw예요.",
     "gp": "부정어 Never가 문장 앞에 오면 주어·조동사 도치예요. as it did는 saw를 대신한 대동사 did. when은 the week를 받는 관계부사예요.",
     "trap": "did는 대동사일 뿐 본동사가 아니에요. had the small town seen이 V예요.",
     "mvq": {
      "a": "had the small town seen",
      "o": [
       "had the small town seen",
       "did",
       "opened",
       "has seen"
      ]
     }
    }
   ],
   "srLo": 10.4,
   "srHi": 11.6
  },
  {
   "id": "L4-5",
   "level": 4,
   "name": "준동사 · 의미상 주어 · 가목적어 it",
   "sub": "find it + 형용사 + to V · for/of + 의미상 주어 · seem to have p.p.",
   "tip": "it이 \"그것\"으로 해석되지 않고 뒤의 to부정사·that절을 가리키면 가목적어예요. to부정사 앞의 for/of + 명사는 \"누구의 행동인지\"를 알려 주는 의미상 주어예요.",
   "sentences": [
    {
     "id": "L4-5-01",
     "en": "Many students find it difficult to concentrate on their homework for more than a few minutes when their phones keep lighting up with messages from friends.",
     "sr": 11.8,
     "u": [
      {
       "en": "Many students",
       "ko": "많은 학생들은",
       "role": "S"
      },
      {
       "en": "find",
       "ko": "느낀다",
       "role": "V"
      },
      {
       "en": "it",
       "ko": "그것을",
       "role": "O",
       "tag": "가목적어"
      },
      {
       "en": "difficult",
       "ko": "어렵다고",
       "role": "C"
      },
      {
       "en": "to concentrate on their homework",
       "ko": "숙제에 집중하는 것이",
       "role": "O",
       "tag": "진목적어"
      },
      {
       "en": "for more than a few minutes",
       "ko": "몇 분 넘게",
       "role": "M"
      },
      {
       "en": "when their phones keep lighting up with messages from friends.",
       "ko": "친구 메시지로 휴대폰이 계속 울릴 때면",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "find it difficult to V는 \"~하는 것이 어렵다고 느끼다\"예요. it은 가목적어예요.",
     "gp": "it은 to 이하를 받는 가목적어, difficult가 목적격 보어예요. keep -ing는 \"계속 ~하다\", light up은 \"화면이 밝아지다\"예요.",
     "trap": "lighting up은 when절 안의 동사예요. 본동사는 find예요.",
     "mvq": {
      "a": "find",
      "o": [
       "find",
       "keep",
       "lighting",
       "is"
      ]
     }
    },
    {
     "id": "L4-5-02",
     "en": "It is quite unusual for a person of his age to run a full marathon in under three hours without any professional training or coaching.",
     "sr": 11.0,
     "u": [
      {
       "en": "It",
       "ko": "그것은",
       "role": "S",
       "tag": "가주어"
      },
      {
       "en": "is quite unusual",
       "ko": "꽤 이례적이다",
       "role": "VC"
      },
      {
       "en": "for a person of his age",
       "ko": "그의 나이의 사람이",
       "role": "M",
       "tag": "의미상 주어"
      },
      {
       "en": "to run a full marathon",
       "ko": "풀 마라톤을 완주하는 것은",
       "role": "O",
       "tag": "진주어"
      },
      {
       "en": "in under three hours",
       "ko": "3시간 안에",
       "role": "M"
      },
      {
       "en": "without any professional training or coaching.",
       "ko": "어떤 전문 훈련이나 코칭도 없이",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "It은 가주어, 진주어는 to run이에요. 의미상 주어는 for a person of his age예요.",
     "gp": "It is + 형용사 + for + 사람 + to V는 \"~가 ...하는 것은 ...하다\"예요. for는 의미상 주어 표시. in under three hours는 \"3시간 이내에\"예요.",
     "trap": "run을 V로 보지 마세요. 문장 본동사는 is이고 it은 \"그것\"이 아니라 가주어예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "run",
       "training",
       "does"
      ]
     }
    },
    {
     "id": "L4-5-03",
     "en": "It was careless of you to leave the front door wide open all night when the whole family was away on a long trip abroad.",
     "sr": 10.9,
     "u": [
      {
       "en": "It",
       "ko": "그것은",
       "role": "S",
       "tag": "가주어"
      },
      {
       "en": "was careless",
       "ko": "부주의했다",
       "role": "VC"
      },
      {
       "en": "of you",
       "ko": "네가",
       "role": "M",
       "tag": "의미상 주어"
      },
      {
       "en": "to leave the front door wide open",
       "ko": "현관문을 활짝 열어 둔 것은",
       "role": "O",
       "tag": "진주어"
      },
      {
       "en": "all night",
       "ko": "밤새도록",
       "role": "M"
      },
      {
       "en": "when the whole family was away on a long trip abroad.",
       "ko": "온 가족이 해외로 긴 여행을 떠났을 때",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "of you는 \"네가 ~한 것은\"이라는 의미상 주어예요. 사람의 성격을 평가할 때 of를 써요.",
     "gp": "It is + 성격 형용사(careless, kind, foolish...) + of + 사람 + to V예요. 형용사가 사람의 성격을 평가하니 for가 아니라 of를 써요.",
     "trap": "was away는 when절 동사예요. 본동사는 was, to leave는 진주어예요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "leave",
       "was away",
       "is"
      ]
     }
    },
    {
     "id": "L4-5-04",
     "en": "The manager seems to have completely forgotten the promise that he made to the workers during the long strike last winter about their working hours and pay.",
     "sr": 11.7,
     "u": [
      {
       "en": "The manager",
       "ko": "관리자는",
       "role": "S"
      },
      {
       "en": "seems",
       "ko": "보인다",
       "role": "V"
      },
      {
       "en": "to have completely forgotten",
       "ko": "완전히 잊은 것처럼",
       "role": "M",
       "tag": "완료부정사"
      },
      {
       "en": "the promise",
       "ko": "약속을",
       "role": "O"
      },
      {
       "en": "that he made to the workers",
       "ko": "그가 노동자들에게 한",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "during the long strike last winter",
       "ko": "지난겨울 긴 파업 동안",
       "role": "M"
      },
      {
       "en": "about their working hours and pay.",
       "ko": "근무 시간과 임금에 관한",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "seem to have p.p.는 \"~한 것처럼 보인다\"로 과거 일을 나타내요.",
     "gp": "seem to have p.p.는 \"~했던 것 같다\"로 주절보다 앞선 시제예요. make a promise to 사람은 \"~에게 약속하다\". that은 promise를 받는 목적격 관계대명사예요.",
     "trap": "made를 V로 보면 주어가 없어요. seems가 본동사, to have forgotten은 그 내용이에요.",
     "mvq": {
      "a": "seems",
      "o": [
       "seems",
       "made",
       "have forgotten",
       "was made"
      ]
     }
    },
    {
     "id": "L4-5-05",
     "en": "She is known to have written several of the songs that made the band famous all over the world in the early 1990s, before she turned thirty.",
     "sr": 11.5,
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "is known",
       "ko": "알려져 있다",
       "role": "V"
      },
      {
       "en": "to have written several of the songs",
       "ko": "여러 곡을 쓴 것으로",
       "role": "M",
       "tag": "완료부정사"
      },
      {
       "en": "that made the band famous",
       "ko": "그 밴드를 유명하게 만든",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "all over the world",
       "ko": "전 세계적으로",
       "role": "M"
      },
      {
       "en": "in the early 1990s,",
       "ko": "1990년대 초에",
       "role": "M"
      },
      {
       "en": "before she turned thirty.",
       "ko": "그녀가 서른이 되기 전에",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "be known to have p.p.는 \"~했다고 알려져 있다\"예요.",
     "gp": "be known to have p.p.는 \"~한 것으로 알려져 있다\"예요. make + 목적어 + 형용사(famous)는 \"~을 ...하게 만들다\". that은 the songs를 받아요.",
     "trap": "made를 V로 착각해요. is known이 본동사이고 to have written이 그 내용이에요.",
     "mvq": {
      "a": "is known",
      "o": [
       "is known",
       "made",
       "have written",
       "was known"
      ]
     }
    },
    {
     "id": "L4-5-06",
     "en": "I would like you to explain to the whole team why you decided to change the plan at the last minute without telling anyone else about it.",
     "sr": 11.2,
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "would like",
       "ko": "원한다",
       "role": "V"
      },
      {
       "en": "you",
       "ko": "네가",
       "role": "O",
       "tag": "의미상 주어"
      },
      {
       "en": "to explain to the whole team",
       "ko": "팀 전체에게 설명해 주기를",
       "role": "O"
      },
      {
       "en": "why you decided to change the plan",
       "ko": "왜 계획을 바꾸기로 했는지",
       "role": "O",
       "tag": "간접의문문"
      },
      {
       "en": "at the last minute",
       "ko": "마지막 순간에",
       "role": "M"
      },
      {
       "en": "without telling anyone else about it.",
       "ko": "다른 누구에게도 그것에 대해 말하지 않고",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "would like you to V는 \"네가 ~해 주길 바란다\"예요. you는 to explain의 의미상 주어예요.",
     "gp": "would like + 목적어 + to V예요. explain to 사람은 \"~에게 설명하다\"(explain은 4형식 불가). why절은 explain의 목적어인 간접의문문이에요.",
     "trap": "decided·change를 V로 보기 쉬워요. 본동사는 would like예요.",
     "mvq": {
      "a": "would like",
      "o": [
       "would like",
       "decided",
       "change",
       "tell"
      ]
     }
    },
    {
     "id": "L4-5-07",
     "en": "It took me almost an hour to find a parking space near the hospital this morning because of the construction work on the main road.",
     "sr": 10.6,
     "u": [
      {
       "en": "It",
       "ko": "그것은",
       "role": "S",
       "tag": "가주어"
      },
      {
       "en": "took",
       "ko": "걸렸다",
       "role": "V"
      },
      {
       "en": "me",
       "ko": "나에게",
       "role": "O"
      },
      {
       "en": "almost an hour",
       "ko": "거의 한 시간이",
       "role": "O"
      },
      {
       "en": "to find a parking space",
       "ko": "주차 공간을 찾는 데",
       "role": "O",
       "tag": "진주어"
      },
      {
       "en": "near the hospital this morning",
       "ko": "오늘 아침 병원 근처에서",
       "role": "M"
      },
      {
       "en": "because of the construction work on the main road.",
       "ko": "큰길 공사 때문에",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "It took me 시간 to V는 \"~하는 데 시간이 걸렸다\"예요. it은 가주어예요.",
     "gp": "take + 사람 + 시간 + to V 4형식이에요. because of + 명사는 \"~ 때문에\"(because + 절과 구별)예요.",
     "trap": "find는 진주어 안의 동사, 본동사는 took이에요.",
     "mvq": {
      "a": "took",
      "o": [
       "took",
       "find",
       "was",
       "is"
      ]
     }
    },
    {
     "id": "L4-5-08",
     "en": "We consider it important for every employee to understand the new safety rules completely before the factory reopens next month after the serious fire last month.",
     "sr": 12.2,
     "u": [
      {
       "en": "We",
       "ko": "우리는",
       "role": "S"
      },
      {
       "en": "consider",
       "ko": "여긴다",
       "role": "V"
      },
      {
       "en": "it",
       "ko": "그것을",
       "role": "O",
       "tag": "가목적어"
      },
      {
       "en": "important",
       "ko": "중요하다고",
       "role": "C"
      },
      {
       "en": "for every employee",
       "ko": "모든 직원이",
       "role": "M",
       "tag": "의미상 주어"
      },
      {
       "en": "to understand the new safety rules completely",
       "ko": "새 안전 규칙을 완전히 이해하는 것이",
       "role": "O",
       "tag": "진목적어"
      },
      {
       "en": "before the factory reopens next month",
       "ko": "공장이 다음 달 다시 문을 열기 전에",
       "role": "M",
       "tag": "접속사절"
      },
      {
       "en": "after the serious fire last month.",
       "ko": "지난달 심각한 화재 이후",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "note": "consider it important for A to V는 \"A가 ~하는 것이 중요하다고 여기다\"예요.",
     "gp": "가목적어 it + 목적격 보어 important + for 의미상 주어 + to V예요. consider는 목적격 보어로 형용사를 취해요.",
     "trap": "understand·reopens 중 V는 consider예요. reopens는 before절 동사예요.",
     "mvq": {
      "a": "consider",
      "o": [
       "consider",
       "understand",
       "reopens",
       "is"
      ]
     }
    },
    {
     "id": "L4-5-09",
     "en": "He is said to have been living alone in the mountains for years without any contact with his family or any of his old friends from school.",
     "sr": 11.5,
     "u": [
      {
       "en": "He",
       "ko": "그는",
       "role": "S"
      },
      {
       "en": "is said",
       "ko": "말해진다",
       "role": "V"
      },
      {
       "en": "to have been living alone",
       "ko": "혼자 살아 왔다고",
       "role": "M",
       "tag": "완료진행부정사"
      },
      {
       "en": "in the mountains for years",
       "ko": "산에서 수년째",
       "role": "M"
      },
      {
       "en": "without any contact",
       "ko": "아무 연락도 없이",
       "role": "M"
      },
      {
       "en": "with his family or any of his old friends from school.",
       "ko": "가족이나 학교 친구 누구와도",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "be said to have been -ing는 \"~해 왔다고 한다\"예요.",
     "gp": "be said to have p.p./have been -ing는 \"~했다고/~해 왔다고 한다\"예요. without any contact with는 \"~와 아무 연락 없이\"예요.",
     "trap": "living은 동사가 아니에요. is said가 본동사예요.",
     "mvq": {
      "a": "is said",
      "o": [
       "is said",
       "living",
       "have been",
       "was said"
      ]
     }
    },
    {
     "id": "L4-5-10",
     "en": "I found it surprising that she, of all people, refused to help her own younger brother when he desperately needed money for the hospital bills.",
     "sr": 11.7,
     "u": [
      {
       "en": "I",
       "ko": "나는",
       "role": "S"
      },
      {
       "en": "found",
       "ko": "여겼다",
       "role": "V"
      },
      {
       "en": "it",
       "ko": "그것을",
       "role": "O",
       "tag": "가목적어"
      },
      {
       "en": "surprising",
       "ko": "놀랍다고",
       "role": "C"
      },
      {
       "en": "that she, of all people, refused to help her own younger brother",
       "ko": "바로 그녀가 자기 친동생 돕기를 거부했다는 것이",
       "role": "O",
       "tag": "진목적어"
      },
      {
       "en": "when he desperately needed money for the hospital bills.",
       "ko": "그가 병원비가 급히 필요했을 때",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "found it surprising that ~은 \"~라는 게 놀라웠다\"예요. of all people은 \"바로 그 사람이\"라는 뜻이에요.",
     "gp": "find it + 형용사 + that절: that절이 진목적어예요. of all people은 \"여러 사람 중에서도 바로 그가\"라는 강조 표현이에요.",
     "trap": "refused·needed를 V로 보기 쉽지만 V는 found예요. that절이 it의 내용이에요.",
     "mvq": {
      "a": "found",
      "o": [
       "found",
       "refused",
       "needed",
       "was"
      ]
     }
    }
   ],
   "srLo": 10.6,
   "srHi": 12.2
  },
  {
   "id": "L4-6",
   "level": 4,
   "name": "비교 · 강조 · 이중부정 · 병렬",
   "sub": "the 비교급 · not so much A as B · neither A nor B · 3중 병렬",
   "tip": "the + 비교급이 두 번 나오면 \"~할수록 더 ...\"예요. not so much A as B는 \"A라기보다 B\", no one ... not은 이중부정으로 \"모두 ~하다\". A, B, and C는 and 앞에서 덩어리를 끊어요.",
   "sentences": [
    {
     "id": "L4-6-01",
     "en": "The more carefully you read each question, the less likely you are to make a careless mistake that could cost you points on the whole exam.",
     "sr": 11.3,
     "u": [
      {
       "en": "The more carefully you read each question,",
       "ko": "각 문제를 더 꼼꼼히 읽을수록",
       "role": "M",
       "tag": "the 비교급"
      },
      {
       "en": "the less likely you are",
       "ko": "가능성이 더 적다",
       "role": "V"
      },
      {
       "en": "to make a careless mistake",
       "ko": "부주의한 실수를 할",
       "role": "M"
      },
      {
       "en": "that could cost you points",
       "ko": "점수를 잃게 할 수 있는",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "on the whole exam.",
       "ko": "시험 전체에서",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "the 비교급, the 비교급은 \"~할수록 더 ...\"예요.",
     "gp": "the + 비교급 + 주어 + 동사, the + 비교급 + 주어 + 동사 구조예요. be likely to V는 \"~할 가능성이 있다\". cost + 사람 + 것은 \"~에게 ...을 잃게 하다\"예요.",
     "trap": "read·are·could cost 중 뼈대는 the less likely you are예요. 앞 the절은 조건이에요.",
     "mvq": {
      "a": "are",
      "o": [
       "are",
       "read",
       "could cost",
       "make"
      ]
     }
    },
    {
     "id": "L4-6-02",
     "en": "It is not so much the length of the speech as the honesty of the speaker that moves even the most impatient audience to tears.",
     "sr": 11.6,
     "u": [
      {
       "en": "It is",
       "ko": "그것이다",
       "role": "V",
       "tag": "강조구문"
      },
      {
       "en": "not so much the length of the speech",
       "ko": "연설의 길이가 아니라",
       "role": "M"
      },
      {
       "en": "as the honesty of the speaker",
       "ko": "연사의 정직함인 것이",
       "role": "M",
       "tag": "not so much A as B"
      },
      {
       "en": "that moves",
       "ko": "감동시키는",
       "role": "M",
       "tag": "강조구문 that"
      },
      {
       "en": "even the most impatient audience",
       "ko": "가장 조급한 청중까지도",
       "role": "O"
      },
      {
       "en": "to tears.",
       "ko": "눈물까지",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "It is ... that 강조구문에 not so much A as B(\"A라기보다는 B\")가 겹쳐 있어요.",
     "gp": "not so much A as B는 \"A보다는 B\"예요. It is B that moves ...에서 that은 강조구문의 that이지 관계대명사가 아니에요. move + 사람 + to tears는 \"~을 눈물짓게 하다\"예요.",
     "trap": "moves를 V로 보기 쉽지만 전체 문장의 동사는 is예요. that 이하는 강조된 B를 받아요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "moves",
       "is moving",
       "does"
      ]
     }
    },
    {
     "id": "L4-6-03",
     "en": "The new manager is not only more experienced but also far more patient than the person who held the same position before him for years.",
     "sr": 11.0,
     "u": [
      {
       "en": "The new manager",
       "ko": "새 관리자는",
       "role": "S"
      },
      {
       "en": "is",
       "ko": "이다",
       "role": "V"
      },
      {
       "en": "not only more experienced",
       "ko": "경험이 더 많을 뿐 아니라",
       "role": "C"
      },
      {
       "en": "but also far more patient",
       "ko": "훨씬 더 참을성 있다",
       "role": "C"
      },
      {
       "en": "than the person",
       "ko": "그 사람보다",
       "role": "M",
       "tag": "비교"
      },
      {
       "en": "who held the same position before him for years.",
       "ko": "전에 몇 년씩 그 자리에 있던",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "not only A but also B 병렬이에요. is의 보어가 두 개예요.",
     "gp": "not only A but also B는 \"A뿐 아니라 B도\"예요. more patient than ~은 비교급. who held는 the person을 꾸며요.",
     "trap": "held를 V로 보면 안 돼요. 본동사는 is 하나예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "held",
       "does",
       "was"
      ]
     }
    },
    {
     "id": "L4-6-04",
     "en": "Neither the students nor the teacher was properly prepared for the difficult questions that the inspector asked during his unexpected visit early last Friday morning.",
     "sr": 11.5,
     "u": [
      {
       "en": "Neither the students nor the teacher",
       "ko": "학생들도 선생님도",
       "role": "S"
      },
      {
       "en": "was properly prepared",
       "ko": "제대로 준비되어 있지 않았다",
       "role": "V"
      },
      {
       "en": "for the difficult questions",
       "ko": "어려운 질문에 대비가",
       "role": "M"
      },
      {
       "en": "that the inspector asked",
       "ko": "점검관이 물었던",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "during his unexpected visit",
       "ko": "예고 없이 찾아온 방문 때",
       "role": "M"
      },
      {
       "en": "early last Friday morning.",
       "ko": "지난 금요일 이른 아침",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "neither A nor B는 동사 일치를 B(the teacher, 단수)에 맞춰 was를 써요.",
     "gp": "neither A nor B는 B에 수를 맞춰요. be prepared for는 \"~에 대비하다\". that the inspector asked는 questions를 꾸미는 관계절이에요.",
     "trap": "students(복수)에 끌려 were를 고르면 틀려요. 진짜 주어는 nor 뒤 the teacher예요.",
     "mvq": {
      "a": "was properly prepared",
      "o": [
       "was properly prepared",
       "asked",
       "were prepared",
       "is prepared"
      ]
     }
    },
    {
     "id": "L4-6-05",
     "en": "The project required great patience, careful planning by every member, and the willingness to admit mistakes openly in front of the whole team from the start.",
     "sr": 10.9,
     "u": [
      {
       "en": "The project",
       "ko": "그 프로젝트는",
       "role": "S"
      },
      {
       "en": "required",
       "ko": "필요로 했다",
       "role": "V"
      },
      {
       "en": "great patience,",
       "ko": "큰 인내심을",
       "role": "O"
      },
      {
       "en": "careful planning by every member,",
       "ko": "모든 구성원의 세심한 계획을",
       "role": "O"
      },
      {
       "en": "and the willingness to admit mistakes",
       "ko": "그리고 실수를 인정하려는 의지를",
       "role": "O"
      },
      {
       "en": "openly in front of the whole team",
       "ko": "팀 전체 앞에서 솔직하게",
       "role": "M"
      },
      {
       "en": "from the start.",
       "ko": "처음부터",
       "role": "M"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "note": "required의 목적어가 A, B, and C 세 덩어리로 병렬이에요.",
     "gp": "3중 병렬: 명사 A, 명사 B, and 명사 C예요. the willingness to V는 \"~하려는 의지\". and 앞 콤마를 보고 덩어리를 끊어요.",
     "trap": "admit을 V로 착각해요. 본동사는 required 하나, admit은 to부정사 안의 동사예요.",
     "mvq": {
      "a": "required",
      "o": [
       "required",
       "admit",
       "was required",
       "planning"
      ]
     }
    },
    {
     "id": "L4-6-06",
     "en": "What matters in the end is not how fast you run at the beginning but how long you keep running after everyone else has stopped.",
     "sr": 10.5,
     "u": [
      {
       "en": "What matters",
       "ko": "중요한 것은",
       "role": "S",
       "tag": "명사절"
      },
      {
       "en": "in the end",
       "ko": "결국",
       "role": "M"
      },
      {
       "en": "is",
       "ko": "이다",
       "role": "V"
      },
      {
       "en": "not how fast you run at the beginning",
       "ko": "처음에 얼마나 빨리 뛰는가가 아니라",
       "role": "C"
      },
      {
       "en": "but how long you keep running",
       "ko": "얼마나 오래 계속 뛰는가이다",
       "role": "C"
      },
      {
       "en": "after everyone else has stopped.",
       "ko": "다른 모두가 멈춘 뒤에도",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "What matters는 \"중요한 것\"이라는 주어절이에요. is의 보어가 not A but B예요.",
     "gp": "What matters는 주어 역할을 하는 명사절(what = the thing that)이에요. not A but B는 \"A가 아니라 B\". how fast/long절은 간접의문문이에요.",
     "trap": "matters·run·keep·has stopped 중 V는 is예요. What절 안의 matters는 주어절 동사예요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "matters",
       "keep",
       "has stopped"
      ]
     }
    },
    {
     "id": "L4-6-07",
     "en": "She spoke so softly at the meeting that even the people sitting in the front row could hardly hear a single word that she said.",
     "sr": 10.7,
     "u": [
      {
       "en": "She",
       "ko": "그녀는",
       "role": "S"
      },
      {
       "en": "spoke",
       "ko": "말했다",
       "role": "V"
      },
      {
       "en": "so softly",
       "ko": "너무나 조용히",
       "role": "M"
      },
      {
       "en": "at the meeting",
       "ko": "회의에서",
       "role": "M"
      },
      {
       "en": "that even the people",
       "ko": "심지어 사람들조차",
       "role": "M",
       "tag": "결과절"
      },
      {
       "en": "sitting in the front row",
       "ko": "맨 앞줄에 앉은",
       "role": "M",
       "tag": "현재분사"
      },
      {
       "en": "could hardly hear a single word",
       "ko": "단 한 마디도 거의 들을 수 없었다",
       "role": "M"
      },
      {
       "en": "that she said.",
       "ko": "그녀가 한",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "note": "so ~ that ...은 \"너무 ~해서 ...하다\"예요. sitting은 people을 꾸미는 분사예요.",
     "gp": "so + 부사 + that ... 결과절이에요. hardly는 \"거의 ~않다\"라는 부정. a single word she said는 목적격 관계대명사 생략이에요.",
     "trap": "sitting·said를 V로 보지 마세요. 본동사는 spoke, that절 동사는 could hear예요.",
     "mvq": {
      "a": "spoke",
      "o": [
       "spoke",
       "sitting",
       "could hear",
       "said"
      ]
     }
    },
    {
     "id": "L4-6-08",
     "en": "The harder the problem became, the more determined the young scientist was to find the answer, even if it took her many long years to solve it.",
     "sr": 11.4,
     "u": [
      {
       "en": "The harder the problem became,",
       "ko": "문제가 어려워질수록",
       "role": "M",
       "tag": "the 비교급"
      },
      {
       "en": "the more determined",
       "ko": "더 단호해졌다",
       "role": "C"
      },
      {
       "en": "the young scientist was",
       "ko": "젊은 과학자는",
       "role": "V"
      },
      {
       "en": "to find the answer,",
       "ko": "답을 찾으려고",
       "role": "M"
      },
      {
       "en": "even if it took her many long years to solve it.",
       "ko": "그 문제를 푸는 데 오랜 세월이 걸린다 해도",
       "role": "M",
       "tag": "양보절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "the 비교급, the 비교급 구조예요. was의 보어가 more determined예요.",
     "gp": "the + 비교급 ..., the + 비교급 ... 구조예요. be determined to V는 \"~하기로 굳게 마음먹다\". even if는 \"설령 ~라도\"예요.",
     "trap": "became·took을 V로 보기 쉬워요. 주절 본동사는 was예요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "became",
       "took",
       "is"
      ]
     }
    },
    {
     "id": "L4-6-09",
     "en": "There is no one in this town who does not know the story of the old lighthouse and the woman who kept it burning through the darkest nights.",
     "sr": 11.1,
     "u": [
      {
       "en": "There is",
       "ko": "없다",
       "role": "V"
      },
      {
       "en": "no one in this town",
       "ko": "이 마을에 아무도",
       "role": "S"
      },
      {
       "en": "who does not know the story",
       "ko": "이야기를 모르는 사람이",
       "role": "M",
       "tag": "관계절"
      },
      {
       "en": "of the old lighthouse",
       "ko": "오래된 등대에 대한",
       "role": "M"
      },
      {
       "en": "and the woman who kept it burning through the darkest nights.",
       "ko": "그리고 가장 어두운 밤에도 그것을 계속 밝혀 온 여자에 대한",
       "role": "M",
       "tag": "관계절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4
     ],
     "note": "no one ... who does not은 이중부정으로 \"모두가 안다\"는 뜻이에요.",
     "gp": "no one who does not know는 이중부정으로 \"모르는 사람이 없다\" = \"모두 안다\"예요. keep + 목적어 + -ing는 \"~을 계속 ...하게 하다\"예요.",
     "trap": "does not know만 보고 부정으로 읽으면 뜻이 반대로 돼요. no one과 not을 함께 봐야 해요.",
     "mvq": {
      "a": "is",
      "o": [
       "is",
       "does not know",
       "kept",
       "knows"
      ]
     }
    },
    {
     "id": "L4-6-10",
     "en": "The film was neither as funny as the reviews had promised nor as serious as the director had intended, leaving most viewers confused as they walked out of the theater.",
     "sr": 11.7,
     "u": [
      {
       "en": "The film",
       "ko": "그 영화는",
       "role": "S"
      },
      {
       "en": "was",
       "ko": "이었다",
       "role": "V"
      },
      {
       "en": "neither as funny as the reviews had promised",
       "ko": "평론이 약속한 만큼 재미있지도",
       "role": "C"
      },
      {
       "en": "nor as serious as the director had intended,",
       "ko": "감독이 의도한 만큼 진지하지도 않았다",
       "role": "C"
      },
      {
       "en": "leaving most viewers confused",
       "ko": "대부분의 관객을 혼란스럽게 남긴 채",
       "role": "M",
       "tag": "분사구문"
      },
      {
       "en": "as they walked out of the theater.",
       "ko": "그들이 극장을 나설 때",
       "role": "M",
       "tag": "접속사절"
      }
     ],
     "br": [
      1,
      2,
      3,
      4,
      5
     ],
     "note": "neither A nor B 병렬이에요. 뒤의 leaving은 주절 전체를 받는 분사구문이에요.",
     "gp": "neither as ~ as ... nor as ~ as ...는 \"~만큼 ...하지도, ...하지도 않다\"예요. leave + 목적어 + 분사(confused)는 \"~을 ...한 상태로 남기다\".",
     "trap": "had promised·had intended·walked는 모두 절 안의 동사예요. 본동사는 was예요.",
     "mvq": {
      "a": "was",
      "o": [
       "was",
       "had promised",
       "had intended",
       "walked"
      ]
     }
    }
   ],
   "srLo": 10.5,
   "srHi": 11.7
  }
 ]
};
