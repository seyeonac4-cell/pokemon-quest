/* ============================================================
   chunk-data.js — 직독직해 문장 은행 (2026-12-05)
   ------------------------------------------------------------
   구조: patterns[].sentences[]
     en  : 완성된 영어 문장 (문장부호 포함)
     u[] : meaning unit(덩어리). en·ko·role(S/V/O/C/M/VC/VO)·tag·hl
     br  : u 인덱스(1부터) 뒤에서 끊는다는 표시 = 끊어읽기 정답
     note: 진짜 주어·동사를 찾는 한 줄 해설
   u의 en을 순서대로 공백으로 이으면 en과 100% 같아야 한다.
   ============================================================ */
window.CHUNK_BANK = {
 "version": "2026-12-05",
 "levels": [
  {
   "n": 1,
   "name": "중등 기초",
   "emoji": "🌱",
   "desc": "전치사구·to부정사·동명사 — 끊어 읽기의 기본기"
  },
  {
   "n": 2,
   "name": "고1~2 핵심",
   "emoji": "🌿",
   "desc": "관계사·수동태·현재완료·접속사절 — 긴 문장의 뼈대"
  },
  {
   "n": 3,
   "name": "수능 고난도",
   "emoji": "🌳",
   "desc": "분사구문·It강조·what절·도치 — 수능형 복문"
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
     "note": "진짜 주어는 The girl, 진짜 동사는 is! in the blue dress를 빼도 \"The girl is my sister.\"로 완벽한 문장이 돼요."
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
     "note": "주어 The books가 복수라서 동사도 are. on the desk는 books를 꾸며요."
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
     "note": "with glasses는 '안경과 함께'가 아니라 '안경을 쓴'이라는 뜻으로 The man을 꾸며요."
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
     "note": "a cup of coffee는 통째로 '커피 한 잔'이라는 목적어 한 덩어리예요. of 하나하나 떼어 읽지 않아요."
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
       "role": "V",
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
     "note": "to the front door가 The keys를 꾸며 '현관문 열쇠'가 돼요. 진짜 동사는 are missing."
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
     "note": "여기서 in the vase는 꽃을 꾸미지 않고 put을 꾸며 '어디에 놓았는지'를 알려 줘요. 같은 전치사구도 위치에 따라 하는 일이 달라요!"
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
     "note": "looks는 '보다'가 아니라 '~해 보이다'라는 동사. very old는 형용사 보어예요."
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
     "note": "near는 '가까운'이라는 뜻의 전치사. 역시 식당을 꾸며요."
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
     "note": "lives 뒤의 전치사구는 '어디에 사는지'를 알려 주는 부사구. 명사를 꾸미는 게 아니에요."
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
     "note": "fell asleep는 통째로 '잠들다'라는 동사 덩어리. next to me는 The boy를, in class는 fell asleep를 꾸며요."
    }
   ]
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
     "note": "영어는 '어디서 → 언제' 순서로 늘어놓아요. 한국말과 순서가 같아서 앞에서부터 읽기 편해요."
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
     "note": "목적어 English와 시간 덩어리 every evening을 따로 끊어 읽어요."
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
     "note": "in front of는 '~앞에'라는 한 덩어리 전치사. of에서 끊지 않아요."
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
     "note": "woke up은 '일어나다' 한 덩어리 동사. at six과 in the morning은 시간을 두 번 알려 줘요."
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
     "note": "장소(in the park) 다음에 시간(every morning) 순서로 이어 읽어요."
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
     "note": "had a picnic은 '소풍을 했다'라는 한 덩어리 표현이에요. 한 단어씩 '가졌다 / 소풍을'로 나누지 않아요."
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
     "note": "happily는 '어떻게'를 알려 주는 부사. 방법 → 장소 순서로 이어 읽어요."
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
     "note": "at a bakery의 at은 '~에서(일하다)'라는 좁은 장소를 알려 주는 전치사예요."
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
     "note": "along은 '~을 따라', for는 '~동안'. 두 전치사구를 각각 한 덩어리로 끊어요."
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
     "note": "all night는 전치사 없이도 시간을 알려 주는 부사구예요."
    }
   ]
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
     "note": "주어가 To learn a language 하나라서 동사는 takes(단수). 긴 주어에 끌려 take로 쓰면 틀려요."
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
     "note": "Swimming은 '수영하다'가 아니라 '수영하는 것'이라는 주어. be good for = '~에 좋다'."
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
     "note": "want의 목적어는 to visit 이하 전체. 'to'에서 끊지 말고 한 덩어리로 읽어요."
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
     "note": "보어 자리에 동명사 taking pictures가 왔어요. be동사 뒤의 ing는 '~하는 것'으로 읽어요."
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
     "note": "reading books가 목적어 한 덩어리. before bed는 시간을 알려 주는 덩어리예요."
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
     "note": "decide to ~ = '~하기로 결심하다'. to 이하가 통째로 목적어예요."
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
     "note": "동명사 주어는 단수로 봐서 is. enough는 명사 water 앞에서 '충분한'으로 꾸며요."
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
     "note": "forget to ~ = '~할 것을 잊다'. to 이하가 목적어예요."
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
     "note": "enjoy 뒤에는 to부정사가 아니라 동명사! listening to까지가 한 덩어리 목적어예요."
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
     "note": "보어 자리의 to부정사는 '~하는 것'. is와 to become 사이를 끊지 않고 이어 읽어요."
    }
   ]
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
     "note": "who won the race를 빼면 \"The boy practiced every day.\" — 진짜 주어 The boy, 진짜 동사 practiced. who는 '그 소년은'을 다시 받는 말이에요."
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
       "ko": "친구가",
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
     "note": "who는 a friend를 받아요. who 이하를 떼어 내도 \"I have a friend.\"로 문장이 완성돼요."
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
     "note": "which는 사물(The book)을 받아요. 관계절이 가운데 끼어도 진짜 동사는 맨 뒤의 is!"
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
     "note": "that은 the house를 받고, 관계절 안에서는 built의 목적어 역할을 겸해요. '내 할아버지가 지은(집)'으로 앞에서 이어 읽어요."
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
     "note": "주어 The girl과 동사 is 사이에 관계절이 끼어 있어도 주어는 단수라서 is."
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
     "note": "that my mom gave me = '엄마가 내게 준'. give는 'give + 사람 + 물건' 순서라서 me를 '나를'이 아니라 '내게'로 읽어요."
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
     "note": "which는 동물 a dog를 받아요. '다리가 세 개뿐인 개를 보았다'로 앞에서 이어 읽어요."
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
     "note": "is가 두 번 나와 헷갈려요. 앞의 is는 who절 안의 동사, 문장의 진짜 동사는 맨 뒤 is!"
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
     "note": "want to meet는 '만나고 싶다' 한 덩어리. 목적어 the singer 뒤에 who절이 붙어 '이 노래를 쓴 가수'가 돼요."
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
     "note": "that이 관계절 안에서 made의 목적어 역할을 해요. 문장의 진짜 동사는 was delicious."
    }
   ]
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
     "note": "where는 the park를 받아 '우리가 처음 만난(공원)'이 돼요. '어디서'를 묻는 의문사가 아니에요."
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
     "note": "when은 the day를 받아요. '우리가 이 집으로 이사 온 날을 기억한다'로 앞에서 이어 읽어요."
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
     "note": "why는 the reason을 받아 '그녀가 늦은 이유'가 돼요. the reason why는 짝꿍 표현이에요."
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
     "note": "where 뒤에는 '완전한 문장'(my mom works)이 와요. 관계대명사 which와 다른 점이에요."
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
     "note": "when the store opens가 the time을 꾸며 '가게가 문을 여는 시간'이 돼요."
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
     "note": "where I was born은 수동태(was born)가 들어 있어요. '내가 태어난 장소'로 통째로 읽어요."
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
     "note": "when이 the season을 받아 '우리가 해변에 가는 계절'이 돼요."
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
     "note": "where 이하는 '조부모님이 사시는'으로 앞의 the village를 이어 받아요."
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
     "note": "여기서 why는 꾸밀 명사가 없어서 '왜 ~인지'라는 명사절! know의 목적어가 돼요."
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
     "note": "the moment when = '~한 순간'. 모든 것이 바뀐 그 순간이었다로 앞에서 이어 읽어요."
    }
   ]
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
     "note": "수동태에서는 행동한 사람을 by로 뒤에 붙여요. '내 동생이 썼다'를 뒤집어 '내 동생에 의해 쓰였다'로 읽어요."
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
     "note": "was built는 build의 과거분사 built와 be동사가 합쳐진 수동태예요."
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
     "note": "have lived는 '살았다'가 아니라 '지금까지 살아 왔다'. for ten years가 그 기간을 알려 줘요."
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
     "note": "broken은 break의 과거분사. by 뒤에 사람이 아닌 '바람'이 와도 수동태는 똑같아요."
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
     "note": "already는 have와 p.p. 사이에 쏙 들어가요. 'has finished'를 떼어 놓지 말고 한 덩어리로!"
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
     "note": "speak-spoke-spoken. p.p.가 spoken이라서 is spoken이 돼요."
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
     "note": "never는 have와 seen 사이에. have never seen = '지금까지 한 번도 본 적이 없다'."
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
     "note": "steal-stole-stolen. '누가 훔쳤는지' 모를 때 수동태로 말해요."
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
     "note": "just는 '방금'. have/has + just + p.p.로 '방금 ~했다'를 말해요."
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
     "note": "is cleaned는 '청소된다'는 수동태. 습관을 말할 때도 수동태를 써요."
    }
   ]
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
     "note": "that절이 통째로 think의 목적어예요. that이 '저것'으로 해석되지 않는 게 포인트!"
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
     "note": "콤마 앞의 If절은 조건을 알려 주는 덩어리. 주절(we will stay home)보다 먼저 읽어요."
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
     "note": "was cooking은 '요리하고 있었다'는 과거진행형. be + ing를 한 덩어리로 읽어요."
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
     "note": "because절은 이유를 알려 줘요. 앞에서 읽은 내용의 '왜?'에 답하는 덩어리예요."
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
     "note": "that절 전체가 hope의 목적어. '네가 올 것'을 바란다는 뜻이에요."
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
     "note": "Although는 '비록 ~이지만'. 뒤에 but을 또 쓰면 안 돼요."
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
     "note": "said 뒤의 that절은 '~라고'. would는 will의 과거형으로 '~하겠다고'가 돼요."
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
     "note": "when절이 뒤에 오면 끊지 않고 이어 읽어요. 미래의 일이지만 when절 안에서는 현재형 arrive!"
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
     "note": "여기서 if는 '만약'이 아니라 '~인지 아닌지'. know의 목적어로 쓰였어요."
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
     "note": "raining hard의 hard는 '세차게'라는 부사. '어렵게'가 아니에요."
    }
   ]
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
     "note": "Walking home은 '내가 집으로 걸어가면서'의 줄임말. 주어 I는 뒤 문장과 같은 사람이에요."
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
     "note": "Tired는 과거분사로 시작하는 수동 분사구문 = '지쳐진 상태로'. be tired의 be가 사라진 모습이에요."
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
     "note": "Having + p.p.는 '~을 끝내고 나서'(완료) 분사구문. 숙제가 먼저, 놀이가 나중이라는 순서를 알려 줘요."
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
     "note": "주어 the town은 '보는' 쪽이 아니라 '보이는' 쪽이라서 Seen(수동). look like = '~처럼 보이다'."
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
     "note": "분사구문의 부정은 Not을 맨 앞에. what to say는 '무슨 말을 해야 할지'라는 덩어리예요."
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
     "note": "주어 뒤에 콤마로 끼어든 분사구문도 있어요. 주어(The baby)를 찾은 뒤 콤마 덩어리를 떼어 읽어요."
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
     "note": "Being sick = Because he was sick. be동사의 분사구문이라 being이 남아 있어요."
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
     "note": "엄마는 '놀람을 당한' 쪽이라 Surprised. by the news가 그 원인을 알려 줘요."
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
     "note": "turn off는 '끄다'라는 구동사. off를 떼지 말고 한 덩어리로 읽어요."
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
     "note": "Having lived는 '살아 온 지'가 먼저라는 뜻. he speaks의 주어와 같은 사람이라 주어를 지웠어요."
    }
   ]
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
     "note": "It은 '그것'이 아니라 진주어 to eat ~을 대신 서 있는 가주어. 해석은 '매일 아침 먹는 것이 중요하다'."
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
     "note": "for me는 to get up의 의미상 주어 = '내가 일어나는 것'. for me와 to get up을 붙여 한 덩어리로 읽어요."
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
     "note": "that절이 진짜 주어라서 '그녀가 열심히 일하는 것은 사실이다'로 읽어요."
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
     "note": "It was ~ that 강조. 한국말은 '창문을 깬 것은 바로 내 동생'으로 거꾸로 읽으면 자연스러워요."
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
     "note": "시간(yesterday)을 강조한 문장. '내가 그를 만난 것은 바로 어제였다'."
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
     "note": "It is not easy로 시작해도 똑같이 가주어. '매일 일기 쓰는 것은 쉽지 않다'."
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
     "note": "fun은 '재미있는'이라는 형용사 보어. It을 '그것은'으로 해석하면 어색해지는 순간, 가주어를 의심해요."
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
     "note": "장소를 강조한 It was ~ that. '우리가 처음 만난 곳은 바로 광주였다'."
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
     "note": "polite는 '예의 바른'. It is not polite to ~ = '~하는 것은 예의가 아니다'."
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
     "note": "강조 구문에서 사람이면 that 대신 who를 써도 돼요. how to cook은 '요리하는 법'이라는 한 덩어리."
    }
   ]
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
     "note": "What he said 전체가 주어라서 동사는 단수 was. '그가 말한 것'이 주어예요."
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
     "note": "what you mean은 understand의 목적어. '네가 의미하는 것'으로 통째로 읽어요."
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
     "note": "matter는 '중요하다'라는 동사. What matters most = '가장 중요한 것'."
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
     "note": "what절이 be동사 뒤 보어 자리에 왔어요. '이것은 내가 원했던 것이다'."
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
     "note": "what to do = '무엇을 해야 할지'. tell은 'tell 사람 물건' 순서라서 told me 다음에 무엇을 말했는지가 와요."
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
     "note": "surprise는 '놀라게 하다'라는 동사. What surprised me가 주어라서 단수 was."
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
     "note": "what은 '입고 있는 것'의 '것' 역할. 뒤에는 평서문 순서(you are)로 이어져요."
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
     "note": "What we need가 주어 하나라서 is. time은 셀 수 없어서 more time(복수 s 없음)."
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
     "note": "what to say = '무슨 말을 해야 할지'. 의문사 + to부정사는 한 덩어리 명사예요."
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
     "note": "about her는 like와 붙어 '그녀에 대해 좋아하는'이 돼요. what절 안에서 like의 목적어 자리가 비어 있는 모양이에요."
    }
   ]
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
     "note": "Never가 앞에 오면 have와 I가 자리를 바꿔요. 평소 문장은 \"I have never seen ~\"."
    },
    {
     "id": "L3-4-02",
     "en": "Hardly had I arrived when it started to rain.",
     "u": [
      {
       "en": "Hardly had I arrived",
       "ko": "내가 도착하자마자",
       "role": "M",
       "tag": "부정어 도치"
      },
      {
       "en": "when it started to rain.",
       "ko": "비가 내리기 시작했다",
       "role": "V",
       "tag": "주절"
      }
     ],
     "br": [
      1
     ],
     "note": "Hardly ~ when ... = '~하자마자 ...했다'. had와 I가 도치된 모양을 먼저 알아보세요."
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
     "note": "Not only가 앞에 오면 did가 주어 앞으로. 뒤에는 but(also)로 짝을 맞춰요."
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
     "note": "진짜 주어는 The number(단수)! 바로 앞 students에 끌려 are를 쓰면 틀려요. A number of ~라면 복수!"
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
     "note": "주어 The books(복수)라서 belong. belong to는 '~의 것이다'라는 한 덩어리 표현이에요."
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
     "note": "Not until ~ = '~이 되어서야'. Not이 앞에 왔으니 did he로 도치!"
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
     "note": "who절을 걷어 내면 \"The students always get good grades.\" 주어가 복수라서 get."
    },
    {
     "id": "L3-4-08",
     "en": "Rarely does he complain about his work.",
     "u": [
      {
       "en": "Rarely",
       "ko": "좀처럼 ~하지 않는다",
       "role": "M",
       "tag": "부정어 도치"
      },
      {
       "en": "does he complain",
       "ko": "그는 불평한다",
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
     "note": "Rarely가 앞에 오면 does가 주어 앞으로. 뜻은 '그는 좀처럼 불평하지 않는다'로 부정!"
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
     "note": "진짜 주어는 One(단수)이라서 lives. 바로 앞 friends(복수)에 끌리면 live로 틀려요."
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
     "note": "Only + 부사구가 문장 앞에 오면 그 뒤 주절은 도치. did I understand 순서를 눈에 익혀 두세요."
    }
   ]
  }
 ]
};
