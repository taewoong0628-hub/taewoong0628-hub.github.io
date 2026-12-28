// date는 보도일입니다. photo가 null이면 사진 없이 표시합니다.
const articles = [
  {
    "category": "정치",
    "date": "2025-06-04",
    "title": "이재명 대통령 취임, 개표 다음 날 시작된 임기",
    "body": "제21대 대통령 선거에서 승리한 이재명 더불어민주당 후보가 6월 4일 오전 6시 21분 대통령 임기를 시작했다. 조기 대선으로 당선이 확정되자 바로 군 통수권을 넘겨받았고, 국회에서 취임식을 여는 일정이 이어졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/politics/20250604/lee-jae-myung-officially-begins-south-koreas-presidency",
    "photo": {
      "path": "assets/images/0.webp",
      "alt": "이재명 대통령 취임식",
      "position": "50% 18%",
      "event": true,
      "author": "대한민국 정부(Republic of Korea) · 공동취재사진",
      "source": "https://commons.wikimedia.org/wiki/File:The_Inauguration_Ceremony_of_the_21st_President_of_Republic_of_Korea_(54566936880).jpg",
      "license": "CC BY-SA 2.0",
      "terms": "https://creativecommons.org/licenses/by-sa/2.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2025-11-27",
    "title": "코스피 장중 4천 선 회복, 종가는 3,986.91",
    "body": "국내 주식시장의 흐름을 나타내는 코스피가 사흘 연속 올랐다. 전날보다 0.72% 높은 3,989.45로 출발해 한때 4천 선을 넘어섰지만 거래를 마칠 때는 그 아래로 내려왔다. 장중 지수와 종가가 서로 다른 모습을 보인 하루였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/20251127/kospi-inches-toward-4000-point-recovery-won-gains-for-3-straight-days",
    "photo": {
      "path": "assets/images/1.webp",
      "alt": "한국거래소 건물",
      "position": "50% 45%",
      "event": false,
      "author": "hyolee2",
      "source": "https://commons.wikimedia.org/wiki/File:Korea_exchange.JPG",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2025-08-27",
    "title": "9년 만에 늘어난 출생아, 2024년 23만 8천 명",
    "body": "통계청이 집계한 2024년 출생아는 23만 8,317명으로 1년 전보다 8,289명 늘었다. 출생아 수가 전년보다 많아진 것은 9년 만이었다. 여성 한 명이 평생 낳을 것으로 예상되는 자녀 수를 뜻하는 합계출산율도 반등했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/economy/20250827/newborn-numbers-rise-in-2024-for-1st-time-in-9-years",
    "photo": {
      "path": "assets/images/2.webp",
      "alt": "신생아의 발",
      "position": "50% 45%",
      "event": false,
      "author": "Evan-Amos",
      "source": "https://commons.wikimedia.org/wiki/File:Newborn-Baby-Feet.jpg",
      "license": "Public domain",
      "terms": "https://creativecommons.org/publicdomain/mark/1.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "IT",
    "date": "2025-01-30",
    "title": "중국 딥시크의 등장, 세계 AI 시장을 흔들다",
    "body": "중국 스타트업 딥시크의 추론 모델 R1을 탑재한 챗봇이 미국과 중국 애플 앱스토어 무료 앱 순위에서 1위에 올랐다. 새로운 경쟁자의 등장에 엔비디아 등 AI 산업을 이끌던 기업들의 주가도 크게 흔들렸다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/world/20250130/how-tech-start-up-deepseek-emerged-as-unlikely-game-changer-in-us-china-ai-war",
    "photo": {
      "path": "assets/images/3.webp",
      "alt": "데이터센터의 서버 장비",
      "position": "50% 45%",
      "event": false,
      "author": "Iqdata.center",
      "source": "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B5%D1%80%D0%B2%D0%B5%D1%80%D0%BD%D1%8B%D0%B5_%D1%81%D1%82%D0%BE%D0%B9%D0%BA%D0%B8_%D0%B2_%D0%B4%D0%B0%D1%82%D0%B0-%D1%86%D0%B5%D0%BD%D1%82%D1%80%D0%B5.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-05-23",
    "title": "손흥민, 토트넘 주장으로 유로파리그 우승컵 들다",
    "body": "스페인 빌바오에서 열린 유럽축구연맹 유로파리그 결승에서 토트넘이 맨체스터 유나이티드를 1대 0으로 꺾었다. 주장 손흥민은 동료들과 시상대에 올라 우승컵을 들어 올렸다. 토트넘에서 오랜 시간 기다려 온 첫 우승이었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20250523/koreas-son-heung-min-officially-reaches-legend-status-at-spurs",
    "photo": {
      "path": "assets/images/4.webp",
      "alt": "토트넘 홋스퍼 유니폼",
      "position": "50% 45%",
      "event": false,
      "author": "Explicit",
      "source": "https://commons.wikimedia.org/wiki/File:%EC%86%90%ED%9D%A5%EB%AF%BC_%ED%86%A0%ED%8A%B8%EB%84%98_%ED%99%8B%EC%8A%A4%ED%8D%BC_%EC%A0%80%EC%A7%80_(%EC%95%9E).jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "정치",
    "date": "2025-04-04",
    "title": "헌법재판소, 윤석열 대통령 파면 결정",
    "body": "헌법재판소가 국회의 탄핵소추를 받아들여 윤석열 대통령을 파면했다. 2024년 12월 3일 비상계엄 선포로 촉발된 정치적 갈등은 국회 표결과 헌재 심판으로 이어졌다. 결정과 함께 대통령직이 비면서 조기 대선을 치르게 됐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/politics/20250404/chronology-from-martial-law-declaration-to-yoons-removal",
    "photo": {
      "path": "assets/images/5.webp",
      "alt": "헌법재판소 청사",
      "position": "50% 45%",
      "event": false,
      "author": "Pauloleong2002",
      "source": "https://commons.wikimedia.org/wiki/File:Court_building_of_Constitutional_Court_of_Korea.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2025-05-29",
    "title": "한국은행, 기준금리 연 2.5%로 인하",
    "body": "한국은행이 기준금리를 연 2.75%에서 2.5%로 내렸다. 가계의 소비 등 국내 수요가 부진해 경기 둔화가 깊어질 수 있다는 판단이 작용했다. 한국은행은 같은 날 2025년 경제성장률 전망치도 0.8%로 낮췄다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/economy/20250529/bank-of-korea-cuts-policy-rate-to-25-lowers-2025-gdp-forecast-to-08",
    "photo": {
      "path": "assets/images/6.webp",
      "alt": "한국은행 건물",
      "position": "50% 45%",
      "event": false,
      "author": "Kaflan",
      "source": "https://commons.wikimedia.org/wiki/File:Bank_of_Korea_20070103.jpg",
      "license": "Public domain",
      "terms": "https://creativecommons.org/publicdomain/mark/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2025-04-02",
    "title": "영남 산불로 훼손된 숲, 생태계 회복까지 약 100년",
    "body": "영남 지역 대형 산불이 4만 8천 헥타르가 넘는 산림을 휩쓸었다. 산림 전문가들은 피해 지역의 생태계가 온전히 회복되기까지 한 세기 가까이 걸릴 수 있다고 추정했다. 나무가 다시 자라더라도 숲속 생물과 토양이 함께 회복되려면 오랜 시간이 필요하다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/southkorea/environment-animals/20250402/koreas-wildfire-hit-forests-need-century-to-recover-study",
    "photo": {
      "path": "assets/images/7.webp",
      "alt": "산청 산불 현장통합지휘본부 회의",
      "position": "71% 12%",
      "event": true,
      "author": "경상남도 산림관리과",
      "source": "https://commons.wikimedia.org/wiki/File:Sancheong_Wildfire_20250321_(01).jpg",
      "license": "공공누리 제1유형",
      "terms": "https://www.kogl.or.kr/info/licenseType1.do",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2025-02-04",
    "title": "샘 올트먼과 최태원, 서울에서 AI 메모리 협력 논의",
    "body": "오픈AI의 샘 올트먼 최고경영자가 서울에서 최태원 SK그룹 회장과 만났다. 곽노정 SK하이닉스 사장도 참석했다. 업계에 따르면 인공지능 연산에 쓰이는 고대역폭 메모리와 AI 서비스 분야에서 협력할 방안이 논의됐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/companies/20250204/sk-chairman-chey-tae-won-meets-openai-ceo-sam-altman",
    "photo": {
      "path": "assets/images/8.webp",
      "alt": "샘 올트먼",
      "position": "50% 10%",
      "event": false,
      "author": "Phil Glockner from Round Rock, TX, USA",
      "source": "https://commons.wikimedia.org/wiki/File:Sam_Altman_in_2009.jpg",
      "license": "CC BY 2.0",
      "terms": "https://creativecommons.org/licenses/by/2.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "스포츠",
    "date": "2025-06-11",
    "title": "월드컵 본선행 확정한 한국, 쿠웨이트에 4대 0 승리",
    "body": "이라크를 2대 0으로 꺾고 월드컵 본선 진출을 확정한 한국이 서울에서 쿠웨이트를 상대로 네 골을 넣었다. 홍명보 감독은 여러 선수를 시험했고 젊은 선수들이 활약했다. 발 부상에서 회복 중이던 손흥민은 후반 30분에 교체 투입됐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/sports/20250611/south-korea-captain-son-heung-min-proud-of-young-teammates",
    "photo": {
      "path": "assets/images/9.webp",
      "alt": "서울월드컵경기장",
      "position": "50% 45%",
      "event": false,
      "author": "Yanikor",
      "source": "https://commons.wikimedia.org/wiki/File:Seoul-Worldcupstadium.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "정치",
    "date": "2025-01-21",
    "title": "백악관으로 돌아온 트럼프, 두 번째 임기 시작",
    "body": "도널드 트럼프가 미국 현지 시각 1월 20일 워싱턴 연방의회 의사당에서 취임 선서를 했다. 첫 임기를 마치고 4년 만에 대통령에 복귀한 것이다. 한국에서는 최상목 대통령 권한대행이 취임 축하 메시지를 보냈다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20250121/south-korean-acting-president-choi-congratulates-trumps-return-as-us-president",
    "photo": {
      "path": "assets/images/10.webp",
      "alt": "도널드 트럼프 대통령 취임식",
      "position": "34% 15%",
      "event": true,
      "author": "Rosa Pineda",
      "source": "https://commons.wikimedia.org/wiki/File:Donald_Trump_delivers_his_second_inaugural_address.jpg",
      "license": "Public domain",
      "terms": "https://creativecommons.org/publicdomain/mark/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2025-07-11",
    "title": "2026년 최저임금 시간당 1만 320원으로 합의",
    "body": "최저임금위원회가 2026년에 적용할 최저임금을 한 시간에 1만 320원으로 정하는 데 합의했다. 전년보다 2.9% 오른 금액이다. 근로자와 사용자, 공익을 각각 대표하는 위원 아홉 명씩이 참여하는 위원회에서 나온 결정이었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20250711/commission-raises-minimum-wage-by-29-for-2026",
    "photo": {
      "path": "assets/images/11.webp",
      "alt": "상점 계산대",
      "position": "50% 42%",
      "event": false,
      "author": "Vladyslav Hryhoriev",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/woman-working-at-a-counter-in-a-store-7H9BVqI739w",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "사회",
    "date": "2025-12-29",
    "title": "무안 제주항공 참사 1년, 남아 있던 원인 규명 과제",
    "body": "2024년 12월 29일 무안국제공항에서 제주항공 여객기가 콘크리트 구조물과 충돌해 179명이 숨졌다. 사고 1주년을 맞아 나온 보도에 따르면 당시까지 정확한 사고 원인은 밝혀지지 않았다. 조사 과정에서 확인된 사실과 사고 원인에 대한 판단은 구분할 필요가 있었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/companies/20251229/jeju-air-crash-cause-still-unclear-1-year-on",
    "photo": {
      "path": "assets/images/12.webp",
      "alt": "후쿠오카공항의 제주항공 여객기",
      "position": "50% 45%",
      "event": false,
      "author": "Anton Homma",
      "source": "https://commons.wikimedia.org/wiki/File:Boeing_737_Jeju_Air_at_Fukuoka_Airport.jpg",
      "license": "CC BY-SA 2.0",
      "terms": "https://creativecommons.org/licenses/by-sa/2.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2025-01-23",
    "title": "갤럭시 S25 공개, 음성 한마디로 여러 앱 연결",
    "body": "삼성전자가 갤럭시 S25 시리즈를 공개하며 여러 앱을 넘나드는 AI 비서 기능을 소개했다. 좋아하는 팀의 경기 일정을 찾아 달력에 넣는 일이 대표적인 사례였다. 검색 결과를 확인하고 다시 일정 앱에 입력하던 과정을 한 번의 음성 요청으로 연결했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/tech-science/20250123/samsung-electronics-unveils-galaxy-s25-highlighting-personalized-ai-assistant",
    "photo": {
      "path": "assets/images/13.webp",
      "alt": "삼성 갤럭시 S25 시리즈",
      "position": "50% 45%",
      "event": false,
      "author": "Jakub CA",
      "source": "https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S25_Ultra.jpg",
      "license": "CC BY 4.0",
      "terms": "https://creativecommons.org/licenses/by/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-08-07",
    "title": "손흥민, 미국 프로축구 LAFC 입단",
    "body": "미국 메이저리그사커의 로스앤젤레스 FC가 손흥민 영입을 공식 발표했다. 현지 시각 수요일 로스앤젤레스 BMO 스타디움에서 기자회견이 열리기 직전이었다. 잉글랜드 토트넘에서 뛰던 한국 대표팀 주장의 다음 무대가 미국으로 정해졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20250807/korean-superstar-son-heung-min-joins-lafc",
    "photo": {
      "path": "assets/images/14.webp",
      "alt": "축구 선수 손흥민",
      "position": "50% 0%",
      "event": false,
      "author": "Crofab",
      "source": "https://commons.wikimedia.org/wiki/File:Son_Heung-Min.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "정치",
    "date": "2025-05-09",
    "title": "첫 미국 출신 교황 레오 14세 선출",
    "body": "가톨릭교회의 새 지도자로 레오 14세가 선출됐다. 미국 출신 인물이 교황에 오른 것은 이번이 처음이었다. 한국에서도 천주교 밖으로 축하 인사가 이어져 조계종을 비롯한 종교계가 새 교황의 선출을 환영했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20250509/koreas-religious-groups-congratulate-pope-leo-xiv",
    "photo": {
      "path": "assets/images/115.webp",
      "alt": "바티칸 발코니에 등장한 교황 레오 14세",
      "position": "50% 20%",
      "event": true,
      "author": "Edgar Beltrán / The Pillar",
      "source": "https://commons.wikimedia.org/wiki/File:Pope_Leo_XIV_on_the_loggia.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2025-11-12",
    "title": "자동차 안으로 들어간 삼성의 반도체와 디스플레이",
    "body": "차량에 들어가는 전자 부품이 늘면서 삼성 계열사들이 완성차 회사에 공급하는 제품도 다양해졌다. 삼성전자는 아우디와 폭스바겐에 이어 현대차에도 차량용 칩을 공급했다. 배터리와 화면까지 자동차가 전자업계의 주요 시장으로 떠올랐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/business/companies/20251112/mobility-sector-emerges-as-new-cash-cow-for-samsung",
    "photo": {
      "path": "assets/images/16.webp",
      "alt": "자동차 전자 계기판",
      "position": "50% 45%",
      "event": false,
      "author": "Ruben de Rijcke",
      "source": "https://commons.wikimedia.org/wiki/File:Vfd_car.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2026-03-13",
    "title": "2027학년도 의대 입학 정원 3,548명 확정",
    "body": "교육부가 2027학년도 의과대학 입학 정원을 3,548명으로 확정했다고 발표했다. 의대 증원을 둘러싼 갈등 이전인 2024학년도와 비교하면 490명 늘어난 규모다. 학생들이 치르는 입시에서 적용할 모집 규모의 기준이 정해졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20260313/medical-school-admission-quota-rises-to-3548-for-2027-academic-year",
    "photo": {
      "path": "assets/images/17.webp",
      "alt": "서울대학교병원",
      "position": "50% 45%",
      "event": false,
      "author": "Kimhs5400",
      "source": "https://commons.wikimedia.org/wiki/File:Seoulunivhospital.jpg",
      "license": "CC BY 4.0",
      "terms": "https://creativecommons.org/licenses/by/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2026-01-19",
    "title": "SK텔레콤, 개인정보 유출 과징금 취소 소송",
    "body": "SK텔레콤이 개인정보보호위원회가 부과한 약 1,350억 원의 과징금을 취소해 달라는 소송을 냈다. 2025년 가입자 약 2,300만 명에 영향을 준 정보 유출 사고에 대한 처분이었다. 보도 시점에 확인된 내용은 회사가 법원에 판단을 요청했다는 사실이다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/20260119/sk-telecom-files-lawsuit-to-revoke-record-91-mil-fine-over-data-breach",
    "photo": {
      "path": "assets/images/18.webp",
      "alt": "휴대전화용 유심 카드",
      "position": "50% 42%",
      "event": false,
      "author": "Brett Jordan",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/sim-card-o0kPG3RirHs",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-10-31",
    "title": "LG 트윈스, 한화 꺾고 통산 네 번째 한국시리즈 우승",
    "body": "LG 트윈스가 대전에서 열린 한국시리즈 5차전에서 한화 이글스를 4대 1로 꺾었다. 시리즈를 다섯 경기 만에 끝낸 LG는 2023년 이후 2년 만에 다시 정상에 섰다. 1990년과 1994년을 포함해 구단 역사상 네 번째 우승이었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/sports/20251031/twins-defeat-eagles-to-win-2025-korean-series-title",
    "photo": {
      "path": "assets/images/19.webp",
      "alt": "잠실야구장 LG 트윈스 경기",
      "position": "50% 45%",
      "event": false,
      "author": "Drewsamyoo",
      "source": "https://commons.wikimedia.org/wiki/File:LG_Twins_Jamsil_Stadium_Game_Photo.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "정치",
    "date": "2026-04-14",
    "title": "캐나다 보궐선거로 바뀐 의회 과반",
    "body": "캐나다 하원에서 빈 의석 세 곳을 채우는 선거가 치러졌다. 마크 카니 총리가 이끄는 자유당은 보궐선거 승리로 과반을 확보했다. 하원에서 법안을 처리할 때마다 다른 정당의 지지를 구해야 했던 상황이 달라졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/world/20260414/canadian-prime-minister-carney-secures-majority-government-with-special-election-wins",
    "photo": {
      "path": "assets/images/20.webp",
      "alt": "캐나다 오타와 의회 건물",
      "position": "50% 42%",
      "event": false,
      "author": "Naveen Kumar",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/brown-and-black-concrete-building-during-daytime-TtYBCn9oWjA",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "경제",
    "date": "2025-01-23",
    "title": "AI 메모리 수요에 SK하이닉스 분기 영업이익 8조",
    "body": "SK하이닉스가 발표한 2024년 4분기 매출은 19조 7,700억 원으로 전년 동기보다 75% 늘었다. 영업이익은 8조 800억 원이었다. 인공지능 연산에 필요한 데이터를 빠르게 전달하는 고대역폭 메모리 판매가 실적을 끌어올렸다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/tech-science/20250123/sk-hynix-becomes-most-profitable-korean-company-in-q4-2024",
    "photo": {
      "path": "assets/images/21.webp",
      "alt": "하이닉스 DDR5 메모리 모듈 부품",
      "position": "50% 45%",
      "event": false,
      "author": "Bubba73",
      "source": "https://commons.wikimedia.org/wiki/File:PMIC_chip_from_Hynix_DDR5.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2025-08-04",
    "title": "AI 디지털교과서, 국회에서 교육자료로 지위 변경",
    "body": "국회가 인공지능 기반 디지털교과서를 교육자료로 분류하는 초·중등교육법 개정안을 통과시켰다. 전국 학교에 정식 교과서로 도입하려던 정책이 바뀐 것이다. 학교가 수업에서 어떤 자료를 선택해 활용할지에 영향을 주는 변화였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20250804/national-assembly-passes-bill-to-switch-ai-driven-textbooks-into-education-materials",
    "photo": {
      "path": "assets/images/22.webp",
      "alt": "태블릿 컴퓨터",
      "position": "50% 45%",
      "event": false,
      "author": "KK IN HK",
      "source": "https://commons.wikimedia.org/wiki/File:Tablet_computer.jpg",
      "license": "CC0 1.0",
      "terms": "https://creativecommons.org/publicdomain/zero/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2025-11-27",
    "title": "누리호 4차 발사 성공, 남극 세종기지와 교신",
    "body": "국산 발사체 누리호가 새벽 1시 13분 나로우주센터에서 이륙했다. 센서 문제로 예정 시각보다 18분 늦게 출발했다. 탑재한 위성은 모두 13기로, 주 탑재 위성이 남극 세종과학기지와 교신하는 데 성공했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/20251127/s-koreas-4th-nuri-rocket-launch-successful-main-satellite-establishes-contact",
    "photo": {
      "path": "assets/images/123.webp",
      "alt": "2021년 누리호 발사",
      "position": "50% 10%",
      "event": false,
      "author": "한국항공우주연구원",
      "source": "https://commons.wikimedia.org/wiki/File:KSLV-II_Nuri_Launch_2021-10-21.jpg",
      "license": "공공누리 제1유형",
      "terms": "https://www.kogl.or.kr/info/licenseType1.do",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "스포츠",
    "date": "2025-07-11",
    "title": "프로야구 전반기에만 750만 관중 돌파",
    "body": "2025년 한국 프로야구가 전반기 관중 최다 기록을 새로 썼다. 올스타 휴식기 전까지 750만 명이 넘는 팬이 야구장을 찾았다. 한화 이글스가 선두에 오르고 LG 트윈스와 롯데 자이언츠 등이 뒤를 쫓는 순위 경쟁이 이어졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20250711/beloved-club-on-top-as-kbo-sets-record-attendance-in-1st-half-of-season",
    "photo": {
      "path": "assets/images/24.webp",
      "alt": "야구 경기장의 관중석과 그라운드",
      "position": "50% 42%",
      "event": false,
      "author": "Seungyun Oh",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/baseball-game-at-stadium-rNGHa4xUGnU",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "정치",
    "date": "2025-05-07",
    "title": "독일 메르츠 총리, 첫 투표 부결 뒤 선출",
    "body": "프리드리히 메르츠가 독일 연방의회의 두 번째 투표에서 총리로 선출됐다. 집권 연합이 의회 과반을 확보하고도 첫 투표에서 필요한 표를 얻지 못해 이례적인 재투표가 치러졌다. 총리 선출로 새 내각이 출범할 길이 열렸다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/world/20250507/conservative-leader-merz-overcomes-historic-defeat-to-become-germanys-chancellor",
    "photo": {
      "path": "assets/images/25.webp",
      "alt": "2002년 인터뷰 중인 프리드리히 메르츠(가운데)",
      "position": "52% 20%",
      "event": false,
      "author": "Eilmeldung",
      "source": "https://commons.wikimedia.org/wiki/File:Friedrich-merz.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2025-01-01",
    "title": "반도체가 이끈 한국 수출, 2024년 역대 최대",
    "body": "산업통상자원부 집계에서 2024년 한국 수출액은 6,838억 달러였다. 전년보다 8.2% 늘어 2022년에 세운 최고 기록인 6,836억 달러를 넘어섰다. 해외로 나간 반도체 물량과 판매 실적이 전체 수출 증가를 이끌었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/economy/20250101/south-koreas-exports-rise-82-in-2024-to-new-annual-record",
    "photo": {
      "path": "assets/images/26.webp",
      "alt": "부산항 컨테이너 부두",
      "position": "50% 45%",
      "event": false,
      "author": "Niels Johannes",
      "source": "https://commons.wikimedia.org/wiki/File:Busan_Container_Terminal_2006.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2026-03-12",
    "title": "초중고 사교육비 27조 5천억 원, 전년보다 감소",
    "body": "2025년 초중고 학생의 사교육비 총액이 27조 5천억 원으로 집계됐다. 사상 최대였던 2024년 29조 2천억 원에서 줄어든 수치다. 초등학교부터 고등학교까지 모두 지출 총액이 줄었고, 이 기간 학령인구도 감소했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/20260312/private-education-spending-fell-after-hitting-record-high-in-2024",
    "photo": {
      "path": "assets/images/27.webp",
      "alt": "서울 대치동 거리",
      "position": "50% 45%",
      "event": false,
      "author": "grego1402",
      "source": "https://commons.wikimedia.org/wiki/File:Teheran-no%2C_Daechi-dong.jpg",
      "license": "CC BY 2.0",
      "terms": "https://creativecommons.org/licenses/by/2.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2024-12-26",
    "title": "애플의 기기 찾기 서비스, 한국 도입 예고",
    "body": "애플이 분실한 기기의 위치를 확인하는 ‘나의 찾기’를 2025년 봄 한국에 도입하겠다고 예고했다. 2010년 처음 선보인 기능이 국내에선 오랫동안 제공되지 않았다. 방송통신위원회는 국내 규제로 서비스가 제한됐다는 추측에 대해 그런 제약은 없다고 설명했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20241226/changes-2025-will-bring-improving-daily-lives-and-enhancing-convenience",
    "photo": {
      "path": "assets/images/28.webp",
      "alt": "손에 든 아이폰",
      "position": "50% 42%",
      "event": false,
      "author": "David Švihovec",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-person-holding-an-iphone-in-their-hand-jz9zEXfuyQ8",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "스포츠",
    "date": "2025-11-02",
    "title": "다저스 김혜성, 한국 선수 두 번째 월드시리즈 우승",
    "body": "LA 다저스가 토론토 블루제이스와의 월드시리즈 7차전을 5대 4로 이기며 2년 연속 정상에 올랐다. 신인 김혜성은 마지막 경기에서 2루수로 교체 출전했다. 한국 선수로는 두 번째로 메이저리그 월드시리즈 우승을 경험했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/sports/20251102/korean-rookie-kim-hye-seong-wins-world-series-title-with-dodgers",
    "photo": {
      "path": "assets/images/29.webp",
      "alt": "다저 스타디움 전경",
      "position": "50% 42%",
      "event": false,
      "author": "Rogelio Gonzalez",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-city-skyline-with-a-river-running-through-it-1YtmufxYk1s",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "정치",
    "date": "2025-09-22",
    "title": "이시바 뒤를 이을 일본 자민당 총재 경선에 5명",
    "body": "이시바 시게루 일본 총리의 후임을 정할 집권 자민당 총재 선거가 공식 선거운동에 들어갔다. 고이즈미 신지로 농림수산상 등 다섯 명이 출마했다. 선거에서 고전한 자민당이 유권자의 신뢰를 어떻게 회복할지가 주요 쟁점이었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/world/20250922/japans-ruling-party-opens-leadership-race-to-choose-ishibas-successor",
    "photo": {
      "path": "assets/images/30.webp",
      "alt": "일본 의회 내부",
      "position": "50% 42%",
      "event": false,
      "author": "Hongwei FAN",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/ornate-japanese-parliament-chamber-with-red-carpet-and-seating-ce-deTtnSjI",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "경제",
    "date": "2025-11-14",
    "title": "한미 통상 합의문에 담긴 자동차 관세 15%",
    "body": "한미 양국의 통상 합의를 정리한 공동 설명자료가 공개됐다. 미국은 한국산 자동차와 부품 등에 적용하는 품목별 관세를 15%로 낮추기로 했다. 한국은 미국 안전 기준을 충족한 차량의 국내 반입에 적용하던 5만 대 한도를 없애기로 했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20251114/full-text-joint-fact-sheet-on-korea-us-trade-deal",
    "photo": {
      "path": "assets/images/31.webp",
      "alt": "수송용 컨테이너 옆의 자동차",
      "position": "50% 42%",
      "event": false,
      "author": "Wei Shun",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/several-cars-parked-near-shipping-containers-kajyAu8qxFE",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "사회",
    "date": "2024-12-27",
    "title": "한국 인구 다섯 명 중 한 명이 65세 이상",
    "body": "정부 집계에서 65세 이상 인구가 약 1,024만 명으로 전체 인구의 20%에 이르렀다. 한국이 초고령사회에 진입하면서 대통령 직속 저출산고령사회위원회는 달라진 인구구조에 맞춰 정책의 큰 방향을 마련하겠다고 밝혔다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20241227/korea-to-develop-demographic-policy-for-super-aged-society",
    "photo": {
      "path": "assets/images/32.webp",
      "alt": "거리를 걷는 노년 부부",
      "position": "50% 28%",
      "event": false,
      "author": "Bruno BD",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/older-couple-walking-on-sunlit-street-ZXo_z0AQbmo",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "IT",
    "date": "2025-07-22",
    "title": "갤럭시 폴드7·플립7 국내 사전 판매 104만 대",
    "body": "삼성전자가 새 폴더블 스마트폰 두 모델의 국내 사전 판매량이 104만 대였다고 발표했다. 종전 갤럭시 Z 시리즈 최고 기록인 102만 대를 넘어섰다. 판매를 시작하기 전에 받은 두 기종의 예약을 합산한 수치다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/companies/20250722/new-galaxy-z-fold-7-flip-7-break-preorder-record-in-south-korea",
    "photo": {
      "path": "assets/images/133.webp",
      "alt": "갤럭시 Z 폴드7",
      "position": "50% 45%",
      "event": false,
      "author": "Megapro17",
      "source": "https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_Fold7_Main_Screen_(cropped).jpg",
      "license": "CC0 1.0",
      "terms": "https://creativecommons.org/publicdomain/zero/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-12-18",
    "title": "이강인의 PSG, 승부차기 끝에 한 해 여섯 번째 우승",
    "body": "파리 생제르맹이 카타르에서 열린 국제축구연맹 인터콘티넨털컵 결승에서 브라질 플라멩구와 맞붙었다. 승부차기에서 2대 1로 앞서며 2025년 여섯 번째 트로피를 차지했다. 이강인은 경기 도중 부상으로 교체됐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/sports/20251218/lee-kang-in-subbed-out-with-injury-as-psg-win-intercontinental-cup",
    "photo": {
      "path": "assets/images/34.webp",
      "alt": "발렌시아 시절의 이강인",
      "position": "50% 0%",
      "event": false,
      "author": "Valencia CF",
      "source": "https://commons.wikimedia.org/wiki/File:Lee_Kang_in_2021.jpg",
      "license": "CC BY 3.0",
      "terms": "https://creativecommons.org/licenses/by/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "정치",
    "date": "2025-08-28",
    "title": "한미 정상 첫 대면, 조선업과 대북 대화 논의",
    "body": "이재명 대통령과 도널드 트럼프 미국 대통령이 워싱턴에서 처음 대면했다. 두 정상은 미국 조선업을 다시 키우는 데 협력하기로 했다. 북한과 외교적 대화를 재개할 필요성에도 의견을 같이했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20250828/lee-returns-home-after-high-stakes-summits-with-trump-ishiba",
    "photo": {
      "path": "assets/images/135.webp",
      "alt": "백악관 한미 정상회담",
      "position": "40% 16%",
      "event": true,
      "author": "The White House",
      "source": "https://commons.wikimedia.org/wiki/File:President_Donald_Trump_greets_President_Lee_Jae-myung_of_the_Republic_of_Korea_(54747516792).jpg",
      "license": "Public domain",
      "terms": "https://creativecommons.org/publicdomain/mark/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2025-12-24",
    "title": "물가와 원화 약세에 12월 소비심리 하락",
    "body": "한국은행 조사에서 12월 소비자심리지수는 109.9로 한 달 전보다 2.5포인트 낮아졌다. 약 1년 만에 가장 큰 하락 폭이었다. 물가 상승 압력과 원화 가치 하락이 겹치면서 가계가 느끼는 경제 상황도 나빠졌다고 한국은행은 설명했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/20251224/consumer-sentiment-falls-by-most-in-1-year-amid-inflation-weaker-won",
    "photo": {
      "path": "assets/images/36.webp",
      "alt": "환전소 환율 안내판",
      "position": "50% 42%",
      "event": false,
      "author": "Quang Tran",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/money-exchange-booth-with-currency-rates-displayed-bWSf3RXfFSc",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "사회",
    "date": "2025-07-09",
    "title": "수업 중 스마트폰 사용 제한안, 국회 교육위 통과",
    "body": "국회 교육위원회가 초중고 수업 중 스마트폰 등 기기 사용을 제한할 근거를 담은 법안을 통과시켰다. 교실에서 학생들의 집중을 어떻게 지킬지가 논의의 출발점이었다. 보도 당시에는 상임위원회 심사를 마친 단계로, 법 시행까지 절차가 남아 있었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20250709/korea-moves-to-ban-mobile-phones-during-school-hours",
    "photo": {
      "path": "assets/images/37.webp",
      "alt": "책상 위 스마트폰",
      "position": "50% 42%",
      "event": false,
      "author": "Todd Jiang",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/white-smartphone-resting-on-a-wooden-desk-next-to-keyboard-C0Ax4dvnbB8",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "IT",
    "date": "2026-01-22",
    "title": "AI 기본법 시행, 생성 콘텐츠 표시 기준 마련",
    "body": "한국에서 인공지능 기술 발전과 안전한 이용을 다루는 AI 기본법이 시행됐다. 이용자에게 AI 활용 사실을 알리고 생성물에 표시를 남기는 규정이 포함됐다. 실제 촬영물처럼 보이는 딥페이크 등으로 이용자가 혼동하는 일을 줄이려는 취지다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/tech-science/20260122/korea-becomes-1st-nation-to-enact-comprehensive-law-on-safe-ai-usage",
    "photo": {
      "path": "assets/images/38.webp",
      "alt": "여의도 국회의사당",
      "position": "50% 45%",
      "event": false,
      "author": "Alain Seguin at Flickr, from Ottawa, Canada",
      "source": "https://commons.wikimedia.org/wiki/File:Korea-Seoul-Yeouido-National_Assembly_Building-01.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-06-22",
    "title": "울산 HD, 클럽월드컵 두 번째 패배로 16강 무산",
    "body": "울산 HD가 미국 뉴저지에서 열린 클럽월드컵 F조 두 번째 경기에서 브라질 플루미넨시에 2대 4로 졌다. K리그1에서 세 시즌 연속 우승한 울산은 세계 각 지역 클럽들이 만난 대회에서 2연패를 기록해 토너먼트 진출이 무산됐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20250622/ulsan-hd-eliminated-from-club-world-cup-knockout-contention-with-2nd-loss",
    "photo": {
      "path": "assets/images/39.webp",
      "alt": "메트라이프 스타디움",
      "position": "50% 42%",
      "event": false,
      "author": "Yucel M",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-large-stadium-filled-with-lots-of-people-858jVFBPO6s",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "정치",
    "date": "2025-07-30",
    "title": "한일 외교장관 회담에 이어 이시바 총리 면담",
    "body": "일본을 방문한 조현 외교부 장관이 이와야 다케시 외무상과 회담한 다음 날 이시바 시게루 총리를 만났다. 이시바 총리는 양국 관계를 계속 발전시키겠다는 뜻을 밝혔다. 조 장관도 미래를 내다본 협력이 필요하다고 설명했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20250730/ishiba-reaffirms-intent-to-keep-good-seoul-tokyo-ties-in-meeting-with-korean-fm",
    "photo": {
      "path": "assets/images/40.webp",
      "alt": "일본 국기",
      "position": "50% 42%",
      "event": false,
      "author": "Sara Aurora Cimminiello",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/japanese-flag-waving-in-front-of-a-modern-building-XEdjWILOppA",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "경제",
    "date": "2026-01-22",
    "title": "2025년 한국 경제 1% 성장, 전년의 절반",
    "body": "한국은행이 발표한 2025년 국내총생산 성장률은 1%였다. 2024년의 2%와 비교하면 성장 속도가 절반으로 줄었다. 해외 수출이 경제를 뒷받침했지만 건설 부문이 부진해 산업별로 온도 차가 컸다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/economy/20260122/koreas-economy-grows-1-in-2025-bok",
    "photo": {
      "path": "assets/images/41.webp",
      "alt": "서울 한강의 야경",
      "position": "50% 42%",
      "event": false,
      "author": "Hengfei Yang",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/city-skyline-at-night-with-lights-reflecting-on-water-ZjAaDghST0w",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "사회",
    "date": "2025-09-01",
    "title": "2025년 여름 평균 25.7도, 다시 쓴 폭염 기록",
    "body": "기상청이 6월부터 8월까지 전국 기온을 분석한 결과 평균은 25.7도였다. 전년 기록보다 0.1도 높아 전국 관측망을 갖춘 1973년 이후 가장 더운 여름으로 집계됐다. 북태평양고기압과 티베트고기압의 영향으로 폭염이 이어졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/environment-animals/20250901/nation-records-hottest-summer-on-record-in-2025",
    "photo": {
      "path": "assets/images/42.webp",
      "alt": "기온을 나타내는 온도계",
      "position": "57% 25%",
      "event": false,
      "author": "Immo Wegmann",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/the-thermometer-shows-a-very-hot-temperature-qs5HR1dG7h4",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "IT",
    "date": "2026-02-10",
    "title": "쿠팡 계정 약 3,367만 개 정보 유출 확인",
    "body": "과학기술정보통신부가 이끈 민관합동조사단은 쿠팡 이용자 약 3,367만 계정의 이름과 이메일 주소 등이 유출됐다고 밝혔다. 배송지 목록 페이지에는 약 1억 4,800만 차례 무단 접근이 있었다. 페이지 접근 횟수와 유출 계정 수는 별도로 집계됐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/companies/20260210/government-confirms-3367-mil-user-info-records-leaked-in-coupang-breach",
    "photo": {
      "path": "assets/images/43.webp",
      "alt": "배송용 상자",
      "position": "50% 42%",
      "event": false,
      "author": "Egor Komarov",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-closed-white-cardboard-box-on-a-white-surface-73rC6UnE4Ko",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "스포츠",
    "date": "2026-08-03",
    "title": "NBA 서머리그 마친 이현중, 아시안게임 준비에 집중",
    "body": "한국 남자농구 대표팀의 이현중이 샌안토니오 스퍼스 소속으로 미국 NBA 서머리그에 참가했다. 첫 경기에서는 득점하지 못했지만 세 번째 경기에서는 12점을 넣었다. 대표팀 훈련에 합류한 그는 당분간 아시안게임 준비에 집중하겠다고 밝혔다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20260803/after-nba-summer-league-stint-sharpshooter-shifts-focus-to-asian-games",
    "photo": {
      "path": "assets/images/44.webp",
      "alt": "농구 골대",
      "position": "50% 42%",
      "event": false,
      "author": "Pedro Forester Da Silva",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/basketball-hoop-sHjkW8ThDMg",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "정치",
    "date": "2025-11-02",
    "title": "11년 만에 방한한 시진핑, 경주에서 한중 회담",
    "body": "이재명 대통령과 시진핑 중국 국가주석이 국립경주박물관에서 정상회담을 열었다. 시 주석의 한국 방문은 11년 만이었다. 이 대통령은 회담 뒤 한국어와 중국어로 글을 올려 두 나라 관계를 정상 궤도에 올린 데 의미를 뒀다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20251102/lee-says-summit-with-chinas-xi-put-bilateral-ties-back-on-track",
    "photo": {
      "path": "assets/images/45.webp",
      "alt": "중국 베이징 톈안먼",
      "position": "50% 42%",
      "event": false,
      "author": "Macarena Ollarzú",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/tiananmen-gate-with-flags-and-vehicles-under-blue-sky-HsX0C1JGYtE",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "경제",
    "date": "2024-12-31",
    "title": "2024년 소비자물가 2.3% 상승, 4년 만에 최저 폭",
    "body": "통계청 집계에서 2024년 소비자물가는 전년보다 2.3% 올랐다. 코로나19 유행 이후 가팔랐던 물가 상승 속도가 둔화해 4년 만에 가장 낮은 상승률을 기록했다. 같은 상품과 서비스를 사는 데 드는 비용은 여전히 전년보다 높았다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/20241231/south-koreas-consumer-prices-rise-23-in-2024-amid-eased-inflationary-pressure",
    "photo": {
      "path": "assets/images/46.webp",
      "alt": "서울 경동시장",
      "position": "50% 45%",
      "event": false,
      "author": "Fred Ojardias",
      "source": "https://commons.wikimedia.org/wiki/File:Seoul-Jegidong-Kyungdong.Market.jpg",
      "license": "CC BY 2.0",
      "terms": "https://creativecommons.org/licenses/by/2.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2026-10-12",
    "title": "혼자 보내는 시간을 공유하는 사람들",
    "body": "여행과 모임 사진이 많던 소셜미디어에 혼자 생활하는 일상을 소개하는 콘텐츠가 등장했다. 1인 가구 비중이 세 가구 중 한 가구를 넘긴 한국에서 이용자들은 외로움을 다루는 경험도 나눴다. 혼자 사는 사람들이 온라인에서 서로를 지지하는 모습이다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/lifestyle/trends/20261012/loneliness-goes-viral-as-social-media-users-embrace-life-alone",
    "photo": {
      "path": "assets/images/47.webp",
      "alt": "혼자 스마트폰을 사용하는 모습",
      "position": "50% 42%",
      "event": false,
      "author": "charlesdeluvio",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/person-using-smartphone-c_QXa9Yxx58",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "IT",
    "date": "2025-10-31",
    "title": "젠슨 황, 한국에 GPU 26만 개 공급 계획 발표",
    "body": "엔비디아의 젠슨 황 최고경영자가 경주에서 한국 정부와 삼성·SK·현대차·네이버 등과의 협력 계획을 발표했다. AI 학습과 서비스에 쓰이는 블랙웰 그래픽처리장치 26만 개 공급이 포함됐다. GPU는 많은 계산을 동시에 처리하는 데 쓰인다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/business/tech-science/20251031/nvidia-ceo-expresses-tremendous-confidence-in-koreas-semiconductor-manufacturing-field",
    "photo": {
      "path": "assets/images/148.webp",
      "alt": "젠슨 황",
      "position": "50% 0%",
      "event": false,
      "author": "Photographer: Peter Dasilva",
      "source": "https://commons.wikimedia.org/wiki/File:Jensen_Huang_(cropped)_(2024).jpg",
      "license": "CC BY 4.0",
      "terms": "https://creativecommons.org/licenses/by/4.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "스포츠",
    "date": "2025-10-18",
    "title": "강등 위기에서 한 시즌 만에 정상 오른 전북 현대",
    "body": "전북 현대가 전주월드컵경기장에서 수원 FC를 2대 0으로 이기고 승점 71점을 쌓았다. 같은 날 2위 김천 상무가 FC 안양에 지면서 다섯 경기를 남겨 두고 우승이 확정됐다. 전 시즌 2부 리그 강등을 가까스로 피했던 팀의 반전이었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20251018/jeonbuk-hyundai-motors-clinch-k-league-1-title",
    "photo": {
      "path": "assets/images/49.webp",
      "alt": "축구장과 골대",
      "position": "50% 42%",
      "event": false,
      "author": "Richard Burlton",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-soccer-goal-and-a-soccer-ball-in-a-field-6SDYxef3kYw",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "정치",
    "date": "2025-11-01",
    "title": "APEC 21개 회원, 경주선언 채택",
    "body": "경주에 모인 아시아태평양경제협력체 회원 정상들이 공동선언을 채택했다. 여러 나라가 함께 규칙을 만들고 협력하는 무역 체제의 중요성을 재확인했다. 인공지능 활용과 인구구조 변화에 대한 대응도 공동 과제로 다뤘다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20251101/apec-leaders-adopt-gyeongju-declaration-for-renewed-regional-cooperation-in-trade-ai-demographic-changes",
    "photo": {
      "path": "assets/images/50.webp",
      "alt": "경주 APEC 기간 중 한일 정상의 만남",
      "position": "50% 12%",
      "event": false,
      "author": "Cabinet Secretariat",
      "source": "https://commons.wikimedia.org/wiki/File:20251030_Sanae_Takaichi_at_the_APEC_South_Korea_2025_(10).jpg",
      "license": "CC BY 4.0",
      "terms": "https://creativecommons.org/licenses/by/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2025-11-20",
    "title": "엔비디아 분기 매출 570억 달러, 시장 예상 웃돌아",
    "body": "인공지능용 연산 칩 수요에 힘입어 엔비디아의 분기 매출이 전년 동기보다 62% 증가했다. 순이익은 319억 달러로 65% 늘었다. 대규모 AI 투자가 실제 수요로 이어지는지를 두고 논쟁이 이어지던 때 시장 전망을 넘는 실적이 나왔다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/world/20251120/nvidia-earnings-clear-lofty-hurdle-set-by-analysts-amid-fears-of-ai-bubble",
    "photo": {
      "path": "assets/images/51.webp",
      "alt": "엔비디아 그래픽 처리 장치",
      "position": "50% 45%",
      "event": false,
      "author": "Hyins",
      "source": "https://commons.wikimedia.org/wiki/File:NVIDIA_G80_GPU_Core.jpg",
      "license": "Public domain",
      "terms": "https://creativecommons.org/publicdomain/mark/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2025-12-11",
    "title": "철도노조 파업 보류, 열차 정상 운행",
    "body": "전국철도노동조합이 무기한 파업 시작을 몇 시간 앞두고 계획을 보류했다. 코레일과 노조는 성과급 인상 문제를 중심으로 잠정 합의에 이르렀다고 전해졌다. 코레일은 이날 열차가 정상 운행했다고 밝혔다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/20251211/unionized-rail-workers-shelve-plan-on-strike-train-services-run-on-normal-timetable",
    "photo": {
      "path": "assets/images/52.webp",
      "alt": "서울역 KTX 열차",
      "position": "50% 45%",
      "event": false,
      "author": "Syced",
      "source": "https://commons.wikimedia.org/wiki/File:KTX_in_Seoul.jpg",
      "license": "CC0 1.0",
      "terms": "https://creativecommons.org/publicdomain/zero/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2026-01-26",
    "title": "구글 제미나이 앱스토어 누적 매출, 한국 2위",
    "body": "애플 앱스토어에서 구글의 생성형 AI 서비스 제미나이가 거둔 전 세계 누적 매출 중 한국의 비중이 11.4%로 집계됐다. 약 2,100만 달러로 미국에 이어 두 번째였다. 웹 결제나 다른 앱 장터를 포함한 전체 시장 순위와는 집계 범위가 다르다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/tech-science/20260126/korea-emerges-as-google-geminis-second-largest-revenue-market",
    "photo": {
      "path": "assets/images/53.webp",
      "alt": "스마트폰 앱 화면",
      "position": "50% 42%",
      "event": false,
      "author": "Adrien M",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/hand-holding-an-old-iphone-with-apps-on-screen-icons-oOtYuZeciKU",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "스포츠",
    "date": "2026-01-09",
    "title": "서울에서 만난 테니스 세계 1·2위 알카라스와 신네르",
    "body": "남자 테니스 세계 1위 카를로스 알카라스와 2위 얀니크 신네르가 서울에서 경기를 앞두고 서로의 성장을 이야기했다. 두 선수는 2021년 파리 마스터스에서 처음 투어 맞대결을 치렀다. 당시 18세와 20세였던 두 사람이 세계 정상의 경쟁자로 다시 만났다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20260109/alcaraz-sinner-enjoy-pushing-each-other-in-special-tennis-rivalry",
    "photo": {
      "path": "assets/images/54.webp",
      "alt": "테니스 라켓과 공",
      "position": "50% 42%",
      "event": false,
      "author": "Bare Kind",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-tennis-racket-and-ball-on-a-tennis-court-L0rcJ0FGZ-M",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "정치",
    "date": "2025-06-26",
    "title": "나토, 2035년까지 국방 관련 지출 목표 상향",
    "body": "북대서양조약기구 회원국들이 헤이그 정상회의에서 국방 관련 지출 목표를 국내총생산의 5%로 높이기로 합의했다. 회의에 다녀온 위성락 국가안보실장은 한국도 미국으로부터 방위비 지출을 늘려 달라는 요구를 받고 있다고 밝혔다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/others/20250626/top-security-aide-says-korea-faces-us-pressure-to-hike-defense-spending",
    "photo": {
      "path": "assets/images/155.webp",
      "alt": "헤이그 나토 정상회의",
      "position": "70% 20%",
      "event": true,
      "author": "Ministerie van Buitenlandse Zaken",
      "source": "https://commons.wikimedia.org/wiki/File:NATO_Summit_2025_(54612035099).jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2026-01-29",
    "title": "세 차례 연속 내린 미국 기준금리, 1월엔 동결",
    "body": "미국 연방준비제도가 기준금리를 연 3.5~3.75%로 유지했다. 전년 9월부터 세 차례 연속 금리를 인하한 뒤 내린 결정이었다. 한국은행은 발표 직후 시장이 대체로 안정적이었지만 향후 미국 금리 방향에는 불확실성이 남았다고 평가했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20260129/uncertainty-surrounding-us-monetary-policy-likely-to-persist-bok",
    "photo": {
      "path": "assets/images/56.webp",
      "alt": "미국 달러 지폐",
      "position": "50% 42%",
      "event": false,
      "author": "Giorgio Trovato",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/us-one-hundred-dollar-bills-are-scattered-sZD4wxiOlXQ",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "사회",
    "date": "2025-04-08",
    "title": "서울 세 자치구, 다문화 학생 맞춤 방과후 수업 추진",
    "body": "서울 남부교육지원청이 영등포·금천·구로구에서 5월부터 맞춤형 방과후 프로그램을 운영하겠다고 밝혔다. 다문화 배경 학생 등 추가 지원이 필요한 어린이가 대상이었다. 학교에서 수업 뒤 돌봄과 교육을 제공하는 늘봄학교를 확장한 사업이었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20250408/3-districts-in-seoul-to-offer-after-school-programs-for-multicultural-students",
    "photo": {
      "path": "assets/images/57.webp",
      "alt": "학교 교실",
      "position": "50% 45%",
      "event": false,
      "author": "Onderwijsgek",
      "source": "https://commons.wikimedia.org/wiki/File:Empty_classroom.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2025-10-28",
    "title": "카카오톡 안으로 들어온 챗GPT",
    "body": "카카오가 카카오톡에서 오픈AI의 챗GPT를 이용할 수 있는 서비스를 출시했다. 메신저에서 챗봇을 열고 질문한 뒤 생성한 글이나 이미지, 대화 내용을 친구에게 바로 공유할 수 있게 됐다. 별도 앱을 오가던 작업이 한곳에 모였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/companies/20251028/kakao-launches-chatgpt-service-on-kakaotalk",
    "photo": {
      "path": "assets/images/58.webp",
      "alt": "스마트폰으로 메시지를 주고받는 모습",
      "position": "50% 42%",
      "event": false,
      "author": "Brett Wharton",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/hand-holding-a-smartphone-displaying-a-text-message-conversation-vMuA-OoDReo",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-07-27",
    "title": "김우민, 세계수영선수권 자유형 400m 동메달",
    "body": "김우민이 싱가포르 세계수영선수권 남자 자유형 400m 결승에서 3분 42초 60을 기록했다. 금메달을 딴 독일 루카스 메르텐스와의 차이는 0.25초였다. 김우민은 이 종목에서 두 대회 연속 시상대에 올랐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20250727/kim-woo-min-wins-bronze-in-mens-400-meter-freestyle-at-worlds",
    "photo": {
      "path": "assets/images/59.webp",
      "alt": "자유형 수영 모습",
      "position": "40% 30%",
      "event": false,
      "author": "Lisa Alam",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-swimmer-is-performing-the-freestyle-stroke-nujGVi9Xg3s",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "정치",
    "date": "2025-06-17",
    "title": "한국과 호주, 청정에너지와 방산 협력 논의",
    "body": "이재명 대통령과 앤서니 앨버니지 호주 총리가 캐나다에서 양자 회담을 열었다. 두 정상은 에너지 전환에 필요한 청정에너지 분야와 방위산업에서 협력을 확대하기로 했다. 주요 7개국 정상회의를 계기로 마련된 자리였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20250617/lee-seeks-stronger-ties-with-australia-south-africa-in-summit-talks",
    "photo": {
      "path": "assets/images/60.webp",
      "alt": "태양광 발전 설비",
      "position": "50% 42%",
      "event": false,
      "author": "Cong Long Vu",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/modern-buildings-with-solar-panels-cEFZweWcxq0",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "경제",
    "date": "2025-06-27",
    "title": "수도권 주택 구입용 주택담보대출에 6억 원 한도",
    "body": "금융당국이 수도권에서 집을 살 때 받을 수 있는 주택담보대출에 6억 원의 상한을 두는 방안을 발표했다. 집을 담보로 돈을 빌리는 가계가 늘자 대출 증가 속도를 낮추기 위해서였다. 금융회사에도 가계대출 공급 규모를 줄이도록 했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/policy/20250627/regulator-to-further-tighten-curbs-on-household-debts-from-july-in-korea",
    "photo": {
      "path": "assets/images/61.webp",
      "alt": "서울 대치동 아파트",
      "position": "50% 45%",
      "event": false,
      "author": "Gapo(talk / Contributions) at the Korean Wikipedia",
      "source": "https://commons.wikimedia.org/wiki/File:Apartment_Daechi-dong_Seoul_Korea_001.jpg",
      "license": "Public domain",
      "terms": "https://creativecommons.org/publicdomain/mark/1.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "사회",
    "date": "2026-01-02",
    "title": "국립중앙박물관 연간 관람객 650만 명 돌파",
    "body": "국립중앙박물관은 2025년 한 해 650만 7,483명이 전시장을 찾았다고 발표했다. 2024년 약 379만 명과 비교하면 1.7배 수준이다. 박물관이 문을 연 지 80년 만에 가장 많은 연간 관람객을 맞았다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/lifestyle/arts-theater/20260102/national-museum-of-korea-drew-65-mil-visitors-in-2025",
    "photo": {
      "path": "assets/images/62.webp",
      "alt": "국립중앙박물관 전시 자료",
      "position": "50% 42%",
      "event": false,
      "author": "YMA",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/ancient-calligraphy-is-displayed-on-aged-paper-wCbs57RkRTw",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "IT",
    "date": "2025-04-24",
    "title": "개인정보위, 딥시크의 이용자 정보 국외 이전 확인",
    "body": "개인정보보호위원회가 중국 AI 업체 딥시크의 국내 서비스 운영을 조사한 결과를 발표했다. 이용자 정보가 중국과 미국의 여러 업체로 적법한 절차 없이 넘어갔다고 밝혔다. 이용자가 챗봇에 입력한 내용도 일부 전송 대상에 포함됐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/globalcommunity/20250424/deepseek-transferred-korean-users-data-abroad-without-permission-govt",
    "photo": {
      "path": "assets/images/63.webp",
      "alt": "데이터센터 서버",
      "position": "50% 42%",
      "event": false,
      "author": "Eric Stoynov",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/two-server-racks-filled-with-electronic-components-and-wires-k27hkqXuveo",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "스포츠",
    "date": "2026-11-08",
    "title": "안세영, 코리아오픈 우승으로 시즌 11번째 정상",
    "body": "여수에서 열린 코리아오픈 배드민턴 여자 단식 결승에서 세계 1위 안세영이 2위 야마구치 아카네를 꺾었다. 두 선수가 한 게임씩 나눠 가진 뒤 안세영이 마지막 게임을 21대 16으로 마무리했다. 한 해 국제대회 11회 우승 기록과 어깨를 나란히 했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20261108/badminton-star-an-se-young-wins-korea-open-for-record-tying-11th-intl-title",
    "photo": {
      "path": "assets/images/164.webp",
      "alt": "안세영 선수",
      "position": "50% 0%",
      "event": false,
      "author": "Nardisoero",
      "source": "https://commons.wikimedia.org/wiki/File:An_Se-young.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "정치",
    "date": "2025-08-04",
    "title": "군, 접경 지역 대북 확성기 20대 철거 착수",
    "body": "우리 군이 남북 접경 지역에 설치한 고정식 대북 방송 확성기 20대를 철거하기 시작했다. 앞서 6월 방송을 멈췄을 때 이동식 확성기 약 10대는 이미 철수했다. 남측의 방송 중단 뒤 북측의 소음 방송도 멈춘 상태였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/defense/20250804/south-korea-dismantles-propaganda-loudspeakers-aimed-at-north",
    "photo": {
      "path": "assets/images/65.webp",
      "alt": "비무장지대 전망대 망원경",
      "position": "50% 42%",
      "event": false,
      "author": "Alicja Podstolska",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-telescope-on-top-of-a-building-overlooking-a-valley-JXf_795hxlo",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "경제",
    "date": "2025-04-06",
    "title": "공매도 전면 재개 첫 주 거래액 6조 4천억 원",
    "body": "한국거래소는 모든 상장 종목에서 공매도를 다시 허용한 첫 주 거래액이 6조 4천억 원이라고 밝혔다. 공매도는 주식을 빌려 먼저 팔고 나중에 사서 갚는 방식이다. 주식을 빌리지 않고 매도하는 불법 거래가 드러나면서 2023년 11월부터 중단됐었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/20250406/stock-short-selling-amounts-to-438-billion-in-first-week-of-resumption",
    "photo": {
      "path": "assets/images/66.webp",
      "alt": "증권거래소 내부",
      "position": "50% 45%",
      "event": false,
      "author": "S.aderogba",
      "source": "https://commons.wikimedia.org/wiki/File:Stock-exchange-trading-floor.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2025-10-01",
    "title": "방한 관광객 카드 지출, 대만·홍콩에서 50% 넘게 증가",
    "body": "비자가 2024년 4월부터 1년간 한국 오프라인 매장에서 해외 발급 개인카드로 결제한 내역을 분석했다. 미국·일본 등 주요 7개 시장의 합산 지출은 전년 동기보다 26% 늘었다. 대만과 홍콩 여행객의 카드 지출 증가율은 각각 50%를 넘었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/others/20251001/tourists-from-taiwan-hong-kong-boost-foreigner-card-spending-in-korea",
    "photo": {
      "path": "assets/images/67.webp",
      "alt": "서울 명동 쇼핑 거리",
      "position": "50% 42%",
      "event": false,
      "author": "Harry Angara",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/busy-urban-street-with-many-people-and-vibrant-signs-HAI-xwFpFg4",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "IT",
    "date": "2025-10-22",
    "title": "삼성전자, 확장현실 헤드셋 갤럭시 XR 출시",
    "body": "삼성전자가 개발 중 ‘무한’으로 불리던 헤드셋을 갤럭시 XR이라는 이름으로 한국과 미국에 출시했다. 확장현실은 가상 공간을 보여 주거나 현실 위에 디지털 정보를 겹쳐 보여 주는 기술을 아우른다. 국내 출시 가격은 269만 원이었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/companies/20251022/samsung-launches-extended-reality-device-galaxy-xr",
    "photo": {
      "path": "assets/images/68.webp",
      "alt": "가상현실 헤드셋 체험",
      "position": "50% 42%",
      "event": false,
      "author": "Maxime Doré",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-group-of-people-in-a-room-with-virtual-headsets-4WYdpGych4c",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-09-15",
    "title": "한화 투수진, KBO 한 시즌 팀 탈삼진 기록 경신",
    "body": "한화 이글스 투수들이 보도 직전 일요일까지 삼진 1,219개를 잡았다. 2022년 롯데 자이언츠가 세운 종전 기록 1,199개를 넘어섰다. 선발진에서는 코디 폰세와 라이언 와이스가 앞장서 팀 기록을 끌어올렸다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/sports/20250915/eagles-set-kbo-strikeout-record",
    "photo": {
      "path": "assets/images/69.webp",
      "alt": "마운드 위 투수",
      "position": "50% 36%",
      "event": false,
      "author": "Gurdaas Malik",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-baseball-pitcher-on-the-mound-preparing-to-throw-CxSKeYBFPaM",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "정치",
    "date": "2025-03-11",
    "title": "한국과 시리아, 외교관계 수립에 잠정 합의",
    "body": "한국 외교부가 시리아 과도정부와 외교관계를 맺는 데 잠정 합의했다고 밝혔다. 당시 시리아는 유엔 회원국 가운데 한국이 외교관계를 맺지 않은 유일한 나라였다. 이번 발표는 정식 수교에 앞서 양측의 의사를 확인한 단계였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20250311/south-korea-reaches-tentative-agreement-with-syria-to-establish-diplomatic-ties",
    "photo": {
      "path": "assets/images/70.webp",
      "alt": "시리아 다마스쿠스의 건축물",
      "position": "50% 42%",
      "event": false,
      "author": "Laila H",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-tall-mosque-minaret-and-stone-wall-illuminated-at-night-JxJG_uzEyxw",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "경제",
    "date": "2025-03-20",
    "title": "18년 만의 국민연금 개혁, 보험료와 연금액 변화",
    "body": "국회가 국민연금 보험료율을 소득의 13%까지 올리고 명목소득대체율을 43%로 정한 개정안을 통과시켰다. 소득대체율은 은퇴 전 소득과 비교해 연금 수준을 보여 주는 기준이다. 실제 수령액은 개인의 가입 기간과 소득에 따라 달라진다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/banking-finance/20250320/national-pension-subscribers-to-pay-more-receive-more-under-first-reform-in-18-years",
    "photo": {
      "path": "assets/images/71.webp",
      "alt": "저축을 위해 마련한 유리병",
      "position": "50% 42%",
      "event": false,
      "author": "Towfiqu barbhuiya",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-woman-holding-a-jar-with-savings-written-on-it-yIIFNiEKkYI",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "사회",
    "date": "2025-12-17",
    "title": "카페 일회용 플라스틱 컵 무료 제공 금지안 공개",
    "body": "기후에너지환경부가 플라스틱 쓰레기를 줄이기 위해 일회용 플라스틱 컵을 유료화하는 계획을 밝혔다. 매장이 컵 가격을 정하되 최소 가격 기준을 두는 방식이었다. 발표에서는 최소 금액으로 100~200원 수준을 검토하고 있다고 설명했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/southkorea/environment-animals/20251217/korea-to-ban-free-disposable-plastic-cups",
    "photo": {
      "path": "assets/images/72.webp",
      "alt": "일회용 플라스틱 컵에 담긴 커피",
      "position": "50% 42%",
      "event": false,
      "author": "Abigail Ybarra",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/iced-coffee-in-plastic-cup-7lfq-LnUfwU",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "IT",
    "date": "2025-06-05",
    "title": "8년 만에 세대 바꾼 닌텐도 스위치 2",
    "body": "닌텐도가 첫 스위치 출시 8년 만에 후속 게임기 스위치 2를 세계 시장에 내놨다. 온라인에서 다른 이용자와 함께 게임을 즐길 수 있도록 소통 기능을 강화했다. 도쿄 전자제품 매장 앞에는 예약한 기기를 받으려는 사람들이 개점 전부터 줄을 섰다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/business/companies/20250605/nintendo-switch-2-launch-draws-eager-fans",
    "photo": {
      "path": "assets/images/173.webp",
      "alt": "닌텐도 스위치 2와 컨트롤러",
      "position": "50% 45%",
      "event": false,
      "author": "Leohideki86",
      "source": "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2.jpg",
      "license": "CC BY 4.0",
      "terms": "https://creativecommons.org/licenses/by/4.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "스포츠",
    "date": "2025-05-15",
    "title": "이정후, 한국 문화유산의 밤에 터뜨린 석 점 홈런",
    "body": "샌프란시스코 자이언츠가 홈구장 오라클 파크에서 한국 문화를 기념하는 행사를 연 날 이정후가 홈런을 쳤다. 애리조나 다이아몬드백스전 8회에 나온 3점 홈런이었다. 관중 4만여 명 가운데는 이정후의 이름이 적힌 유니폼을 입은 팬도 많았다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20250515/lee-jung-hoos-three-run-blast-caps-korean-heritage-night-at-oracle-park",
    "photo": {
      "path": "assets/images/74.webp",
      "alt": "키움 히어로즈 시절 이정후",
      "position": "50% 0%",
      "event": false,
      "author": "Trainholic",
      "source": "https://commons.wikimedia.org/wiki/File:Kiwoom_Heroes_Lee_Jeong-Hoo_(2019).jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "정치",
    "date": "2025-09-24",
    "title": "한국 외교장관, 안보리에서 두 국가 해법 지지",
    "body": "조현 외교부 장관이 뉴욕에서 유엔 안전보장이사회 중동 문제 회의를 주재했다. 조 장관은 이스라엘과 팔레스타인이 각각 독립 국가로 공존하는 구상을 지지했다. 장기화한 갈등을 정치적으로 풀기 위한 한국 정부의 입장을 설명한 것이다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20250924/fm-cho-says-two-state-solution-only-path-to-resolving-israel-palestine-conflict",
    "photo": {
      "path": "assets/images/175.webp",
      "alt": "유엔 안전보장이사회 회의장",
      "position": "50% 45%",
      "event": false,
      "author": "Thomas Park",
      "source": "https://commons.wikimedia.org/wiki/File:UN_Security_Council.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "경제",
    "date": "2025-06-19",
    "title": "정부, 1인당 15만~50만 원 소비쿠폰 계획 발표",
    "body": "정부가 내수 부진에 대응하기 위해 국민에게 선불 방식의 소비쿠폰을 지급하는 계획을 발표했다. 당시 발표안에 담긴 1인당 금액은 최소 15만 원에서 최대 50만 원이었다. 정부가 마련한 30조 5천억 원 규모 추가경정예산안의 일부였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/20250619/each-citizen-to-get-at-least-10880-in-prepaid-vouchers",
    "photo": {
      "path": "assets/images/76.webp",
      "alt": "국내 전통시장",
      "position": "50% 45%",
      "event": false,
      "author": "Choi2451",
      "source": "https://commons.wikimedia.org/wiki/File:Seomun_Night_Market%2C_Daegu.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2025-07-12",
    "title": "울산 반구천 암각화, 유네스코 세계유산 등재",
    "body": "프랑스 파리에서 열린 유네스코 세계유산위원회가 울산 반구천 일대 암각화의 등재를 결정했다. 바위에 새긴 그림에는 여러 해양 생물과 고래를 사냥하는 모습이 남아 있다. 선사시대 사람들이 바다와 어떤 관계를 맺고 살았는지 보여 주는 기록이다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/lifestyle/koreanheritage/20250712/koreas-7000-year-old-petroglyphs-gain-unesco-world-heritage-status",
    "photo": {
      "path": "assets/images/177.webp",
      "alt": "국립경주박물관 반구대 암각화 복제품",
      "position": "50% 45%",
      "event": false,
      "author": "ChunjaeGirl (a flickr user)",
      "source": "https://commons.wikimedia.org/wiki/File:Bangudae_Petroglyphs.jpg",
      "license": "CC BY 2.0",
      "terms": "https://creativecommons.org/licenses/by/2.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2026-10-23",
    "title": "무대에서 공장으로, 사람 닮은 로봇의 현장 시험",
    "body": "중국 휴머노이드 로봇 업체들이 한국에서 공장 시험 등 실제 업무에 로봇을 적용할 기회를 찾기 시작했다. 춤이나 동작을 선보이던 전시를 넘어 산업 현장에서 쓸 수 있는지가 관심사였다. 한국에서도 현실 공간에서 움직이는 AI에 대한 투자가 확대되던 시기였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/tech-science/20261023/chinas-humanoids-go-job-hunting-amid-koreas-bets-on-physical-ai",
    "photo": {
      "path": "assets/images/78.webp",
      "alt": "휴머노이드 로봇",
      "position": "50% 45%",
      "event": false,
      "author": "Jiuguang Wang",
      "source": "https://commons.wikimedia.org/wiki/File:Nao_humanoid_robot.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-02-09",
    "title": "최민정, 하얼빈 동계아시안게임 쇼트트랙 3관왕",
    "body": "최민정이 중국 하얼빈에서 열린 동계아시안게임 쇼트트랙 여자 1,000m 결승에서 가장 먼저 결승선을 통과했다. 같은 한국 대표팀 김길리가 뒤를 이었다. 최민정은 이 종목 우승으로 대회 세 번째 금메달을 목에 걸었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20250209/choi-min-jeong-wins-womens-1000m-short-track-gold-at-winter-asiad",
    "photo": {
      "path": "assets/images/79.webp",
      "alt": "쇼트트랙 최민정",
      "position": "50% 0%",
      "event": false,
      "author": "유사나헬스사이언스코리아",
      "source": "https://commons.wikimedia.org/wiki/File:%EC%B5%9C%EB%AF%BC%EC%A0%95_%EC%84%A0%EC%88%98.jpg",
      "license": "CC BY 3.0",
      "terms": "https://creativecommons.org/licenses/by/3.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "정치",
    "date": "2025-01-23",
    "title": "미국의 파리협정 탈퇴 선언에 민간 재단 나서",
    "body": "트럼프 대통령이 미국의 파리기후협정 탈퇴 방침을 밝히자 마이클 블룸버그가 유엔 기후변화협약 기구에 재정 지원을 약속했다. 미국의 지원 공백이 국제 기후 협상을 운영하는 기구의 활동에 미칠 영향을 줄이려는 조치였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/world/20250123/billionaire-bloomberg-to-fund-un-climate-body-after-us-withdrawal",
    "photo": {
      "path": "assets/images/80.webp",
      "alt": "파리의 기후변화 대응 집회",
      "position": "50% 42%",
      "event": false,
      "author": "Mathurin NAPOLY / matnapo",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/people-holding-banner-during-daytime-6dEyX6VzrnM",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "경제",
    "date": "2025-03-25",
    "title": "현대차그룹, 미국에 210억 달러 투자 계획",
    "body": "현대자동차그룹이 2028년까지 미국에 210억 달러를 투자하겠다고 발표했다. 조립 공장뿐 아니라 자동차 부품과 철강 생산 시설도 계획에 포함됐다. 차체에 들어가는 소재부터 완성차 생산까지 여러 단계에 걸친 투자였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/companies/20250325/hyundai-motor-group-to-invest-21-bil-in-us-by-2028",
    "photo": {
      "path": "assets/images/81.webp",
      "alt": "현대자동차 엠블럼",
      "position": "50% 42%",
      "event": false,
      "author": "Stephen Kidd",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/close-up-of-a-car-jJ2u2XEj3tQ",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "사회",
    "date": "2025-03-28",
    "title": "미얀마 규모 7.7 강진, 태국 방콕까지 충격",
    "body": "미얀마 만달레이 인근에서 규모 7.7의 지진이 발생한 뒤 규모 6.4의 여진이 이어졌다. 흔들림은 국경을 넘어 태국까지 전해졌다. 방콕에서는 공사 중인 고층 건물이 무너지면서 구조 작업이 벌어졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/world/20250328/powerful-earthquake-rocks-thailand-and-myanmar-killing-at-least-3-in-bangkok-high-rise-collapse",
    "photo": {
      "path": "assets/images/182.webp",
      "alt": "미얀마 지진으로 파손된 종교 건물",
      "position": "50% 45%",
      "event": true,
      "author": "Kofoehtet",
      "source": "https://commons.wikimedia.org/wiki/File:Debris_of_a_religious_building_after_2025_Myanmar_earthquake.jpg",
      "license": "CC BY 4.0",
      "terms": "https://creativecommons.org/licenses/by/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2025-11-29",
    "title": "국가정보자원관리원 화재로 멈춘 온라인 행정",
    "body": "9월 26일 국가정보자원관리원 화재로 서버가 손상돼 정부 웹사이트 등 주요 온라인 행정 시스템에 장애가 발생했다. 여러 기관이 사용하는 시설 한 곳의 사고가 다양한 공공서비스로 번졌다. 이후 정부는 대규모 장애와 관련해 관리원장을 직위해제했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20251129/state-data-center-chief-relieved-of-duty-over-massive-outage-after-fire",
    "photo": {
      "path": "assets/images/83.webp",
      "alt": "서버 냉각 장치",
      "position": "50% 42%",
      "event": false,
      "author": "Winston Chen",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/close-up-of-server-cooling-fans-in-a-vibrant-data-center-iZe21DzHnUg",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "스포츠",
    "date": "2026-02-11",
    "title": "최가온, 첫 올림픽 스노보드 하프파이프 결선 진출",
    "body": "이탈리아 리비뇨에서 열린 동계올림픽 여자 스노보드 하프파이프 예선에서 최가온이 82.25점을 받았다. 두 차례 연기 중 더 높은 점수를 채택하는 방식이었다. 올림픽에 처음 출전한 최가온은 24명 중 6위로 상위 12명이 오르는 결선에 진출했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20260211/snowboard-halfpipe-medal-hopeful-choi-gaon-qualifies-for-final",
    "photo": {
      "path": "assets/images/84.webp",
      "alt": "눈 위에서 점프하는 스노보드 선수",
      "position": "45% 12%",
      "event": false,
      "author": "Timon Fiedler",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/snowboarder-jumping-over-snowy-mountain-Q3wrA_OGpHI",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "정치",
    "date": "2025-09-24",
    "title": "유엔총회 연설에서 제시한 남북 평화 공존 구상",
    "body": "이재명 대통령은 제80차 유엔총회 기조연설에서 남북이 오랜 적대 관계를 끝내고 평화롭게 공존하자는 구상을 밝혔다. 한반도 평화를 위한 일련의 단계를 ‘END’라는 이름으로 소개하며 국제사회에 한국 정부의 대북 정책 방향을 설명했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/foreignaffairs/20250924/lee-outlines-vision-to-end-hostility-on-korean-peninsula",
    "photo": {
      "path": "assets/images/85.webp",
      "alt": "뉴욕 유엔 본부",
      "position": "50% 42%",
      "event": false,
      "author": "Gabriel Tovar",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-tall-building-by-the-water-with-headquarters-of-the-united-nations-in-the-background-2NHcv7reYi8",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "경제",
    "date": "2025-08-21",
    "title": "중국 전기차 BYD, 한국 진출 뒤 정비망 확대",
    "body": "중국 전기차 업체 BYD가 1월 스포츠유틸리티차 아토 3를 앞세워 한국 승용차 시장에 진출했다. 이어 두 번째 모델로 세단 실을 선보였다. 회사는 국내 고객이 차를 산 뒤 수리받을 수 있는 시설을 늘리는 데 우선순위를 뒀다고 밝혔다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/companies/20250821/byd-korea-seeks-trustworthy-growth-with-strong-after-sales-policy",
    "photo": {
      "path": "assets/images/86.webp",
      "alt": "BYD 전기차 실",
      "position": "50% 42%",
      "event": false,
      "author": "Ansis Kančs",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-sleek-gray-byd-seal-electric-car-is-pictured-Pct9kh3iT1U",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "사회",
    "date": "2025-01-11",
    "title": "로스앤젤레스 산불 연기, 도심 공기까지 뒤덮어",
    "body": "미국 로스앤젤레스 일대에서 발생한 산불로 인근 도시까지 짙은 연기가 퍼졌다. 패서디나에서는 대피 주민과 행인들이 연기를 피해 식당으로 들어갔다. 화재 현장에서 떨어진 지역에도 공기 질 경보가 내려지며 피해가 넓어졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/world/20250111/los-angeles-wildfires-trigger-air-quality-warnings-and-health-concerns",
    "photo": {
      "path": "assets/images/187.webp",
      "alt": "캘리포니아 산타모니카 해변 위로 번진 산불 연기",
      "position": "50% 45%",
      "event": true,
      "author": "BG",
      "source": "https://commons.wikimedia.org/wiki/File:8195001064568694401_2025_southern_California_wildfire_smoke_over_Santa_Monica_beach_01.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "IT",
    "date": "2025-11-26",
    "title": "SK텔레콤과 삼성전자, AI 활용한 6G 연구 협력",
    "body": "두 회사가 차세대 이동통신인 6G 기술을 함께 개발하기로 협약을 맺었다. 공동 연구 주제에는 AI를 활용한 무선접속망이 포함됐다. 휴대전화와 기지국을 연결하는 통신망에 AI를 어떻게 접목할지 탐색하는 단계였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/tech-science/20251126/sk-telecom-samsung-join-forces-to-co-develop-6g-ai-ran-technology",
    "photo": {
      "path": "assets/images/88.webp",
      "alt": "이동통신 기지국",
      "position": "50% 45%",
      "event": false,
      "author": "Steve Kazella",
      "source": "https://commons.wikimedia.org/wiki/File:Celluar_Antenna_with_tower_for_5G.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-12-06",
    "title": "북중미 월드컵 조 추첨, 한국과 멕시코 한 조",
    "body": "미국 워싱턴에서 2026년 월드컵 조 추첨이 열렸다. 한국은 공동 개최국 멕시코, 남아프리카공화국과 같은 조에 배정됐다. 추첨 당시 남은 한 자리는 유럽 플레이오프를 거쳐 올라오는 팀의 몫으로 정해졌다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/20251206/s-korea-to-face-mexico-south-africa-european-qualifier-at-2026-fifa-world-cup",
    "photo": {
      "path": "assets/images/189.webp",
      "alt": "멕시코 아스테카 경기장",
      "position": "50% 45%",
      "event": false,
      "author": "Alejan98",
      "source": "https://commons.wikimedia.org/wiki/File:Estadio_Azteca_Octubre_de_2021.jpg",
      "license": "CC0 1.0",
      "terms": "https://creativecommons.org/publicdomain/zero/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "정치",
    "date": "2025-07-03",
    "title": "김민석 국무총리 임명동의안 국회 통과",
    "body": "국회 본회의에서 김민석 국무총리 후보자 임명동의안이 찬성 173표, 반대 3표, 무효 3표로 가결됐다. 대통령이 후보자를 지명한 지 29일 만이었다. 국민의힘 의원들은 재산과 가족 관련 의혹을 이유로 표결에 참여하지 않았다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/politics/20250703/south-korean-national-assembly-approves-pm-nominee-kim-min-seok",
    "photo": {
      "path": "assets/images/90.webp",
      "alt": "2026년 4월 김민석 총리",
      "position": "50% 7%",
      "event": false,
      "author": "Saeima",
      "source": "https://commons.wikimedia.org/wiki/File:Kim_Min-seok_in_April_2026.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "경제",
    "date": "2025-02-12",
    "title": "금 수요 몰리자 시중은행 골드바 판매 제한",
    "body": "일부 시중은행이 금괴 판매를 멈추거나 판매량을 제한했다. 불확실한 경제 상황에서 안전자산을 찾는 수요가 몰리면서 한국조폐공사가 공급한 금괴 재고가 빠르게 줄었다. 수요 증가에 실물 공급이 따라가지 못한 사례였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/economy/20250212/commercial-lenders-halt-gold-bar-sales-amid-surge-in-demand-for-safe-haven-assets",
    "photo": {
      "path": "assets/images/191.webp",
      "alt": "잉글랜드은행 박물관에 전시된 금괴",
      "position": "50% 45%",
      "event": false,
      "author": "Avelludo",
      "source": "https://commons.wikimedia.org/wiki/File:Swiss_gold_bars_at_the_Bank_of_England_Museum.jpg",
      "license": "CC BY-SA 4.0",
      "terms": "https://creativecommons.org/licenses/by-sa/4.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "사회",
    "date": "2025-11-13",
    "title": "수능 지원자 55만 4천 명, 7년 만에 최다",
    "body": "2026학년도 대학수학능력시험이 전국에서 치러졌다. 교육부 집계에 따르면 원서를 낸 사람은 55만 4,174명으로 전년보다 3만 1,504명 늘었다. 출생아가 많았던 2007년생이 고등학교 3학년이 된 점도 증가 배경으로 꼽혔다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20251113/over-550000-students-set-to-take-annual-college-entrance-exam",
    "photo": {
      "path": "assets/images/92.webp",
      "alt": "교실에 놓인 책상과 의자",
      "position": "50% 42%",
      "event": false,
      "author": "Allen Y",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/empty-classroom-with-desks-and-chairs-eDLsRfSnrC0",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license"
    }
  },
  {
    "category": "IT",
    "date": "2026-01-15",
    "title": "국제우주정거장 승무원 4명, 예정보다 한 달 일찍 귀환",
    "body": "우주비행사 한 명에게 건강 문제가 생겨 네 명이 함께 국제우주정거장 임무를 조기에 마쳤다. 우주선을 타고 정거장을 떠난 지 11시간이 채 되지 않아 미국 샌디에이고 인근 태평양에 착수했다. 미 항공우주국의 첫 의료 목적 긴급 귀환이었다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/world/20260115/ailing-astronaut-returns-to-earth-early-in-nasas-first-medical-evacuation",
    "photo": {
      "path": "assets/images/93.webp",
      "alt": "크루 11 귀환 현장",
      "position": "42% 35%",
      "event": true,
      "author": "NASA Headquarters / NASA/Bill Ingalls",
      "source": "https://commons.wikimedia.org/wiki/File:NASA%E2%80%99s_SpaceX_Crew-11_Splashdown_(NHQ202601150026).jpg",
      "license": "Public domain",
      "terms": "https://creativecommons.org/publicdomain/mark/1.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "스포츠",
    "date": "2025-09-04",
    "title": "세계 양궁 선수들이 광주에 모인 이유",
    "body": "두 해마다 열리는 세계양궁선수권대회의 2025년 개최지는 광주였다. 대회 일정은 컴파운드 단체전을 시작으로 리커브 남녀 개인전과 단체전까지 이어지도록 짜였다. 한국은 홈에서 세계 각국을 상대로 두 종목의 기량을 겨루게 됐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/sports/20250904/host-korea-looking-to-flex-archery-muscles-at-world-championships",
    "photo": {
      "path": "assets/images/194.webp",
      "alt": "양궁 선수 김우진",
      "position": "36% 24%",
      "event": false,
      "author": "Trainholic",
      "source": "https://commons.wikimedia.org/wiki/File:Archery_Kim_Woo-jin.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons"
    }
  },
  {
    "category": "정치",
    "date": "2025-03-24",
    "title": "한덕수 총리 탄핵 기각, 권한대행 직무 복귀",
    "body": "헌법재판소가 한덕수 국무총리 탄핵심판에서 기각 결정을 내렸다. 심판에서는 국회가 제기한 사유가 총리를 파면할 만큼 중대한지가 쟁점이었다. 직무가 정지됐던 한 총리는 결정 직후 대통령 권한대행 업무에 복귀했다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/law-crime/20250324/how-did-prime-minister-han-duck-soo-get-reinstated",
    "photo": {
      "path": "assets/images/95.webp",
      "alt": "한덕수 국무총리",
      "position": "50% 0%",
      "event": false,
      "author": "Ricardo Stuckert/PR",
      "source": "https://commons.wikimedia.org/wiki/File:Han_Duck-soo.jpg",
      "license": "CC BY 3.0",
      "terms": "https://creativecommons.org/licenses/by/3.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "경제",
    "date": "2025-03-31",
    "title": "저가 커피에도 번진 가격 인상, 한 잔에 200원 더",
    "body": "메가커피가 4월 21일부터 아메리카노 가격을 200원 올려 1,700원에 판매하겠다고 밝혔다. 큰 용량은 300원, 에스프레소 한 샷 추가 비용은 100원 올리는 계획이었다. 매일 커피를 사는 소비자에게는 작은 인상도 한 달이면 수천 원의 차이가 났다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/business/banking-finance/20250331/coffee-lovers-frustrated-by-low-cost-brands-price-hikes",
    "photo": {
      "path": "assets/images/96.webp",
      "alt": "얼음을 넣은 커피",
      "position": "50% 45%",
      "event": false,
      "author": "Misaochaaan",
      "source": "https://commons.wikimedia.org/wiki/File:Iced_coffee_.jpg",
      "license": "CC BY-SA 3.0",
      "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "사회",
    "date": "2025-09-03",
    "title": "2024년 혼인 22만 2,400건, 두 해 연속 증가",
    "body": "통계청 자료에 따르면 2024년 결혼한 부부는 22만 2,400쌍이었다. 2023년 19만 3,700쌍과 비교하면 2만 8,700쌍 늘었다. 인구 감소가 사회적 과제로 떠오른 가운데 혼인 건수가 2년 연속 증가한 것으로 나타났다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/southkorea/society/20250903/marriages-in-korea-rise-for-2nd-straight-year-in-2024-data",
    "photo": {
      "path": "assets/images/97.webp",
      "alt": "결혼반지를 교환하는 모습",
      "position": "50% 42%",
      "event": false,
      "author": "Fotógrafo Samuel Cruz",
      "provider": "Unsplash",
      "source": "https://unsplash.com/photos/a-close-up-of-hands-exchanging-wedding-rings-IsESwCm9b4Y",
      "license": "Unsplash License",
      "terms": "https://unsplash.com/license",
      "portrait": true
    }
  },
  {
    "category": "IT",
    "date": "2025-08-04",
    "title": "독자 AI 모델 개발 사업에 국내 5개 팀 선정",
    "body": "과학기술정보통신부가 국내 기술로 인공지능 기반 모델을 개발할 다섯 팀을 발표했다. 네이버클라우드·업스테이지·SK텔레콤·NC AI·LG AI연구원이 각각 팀을 이끌었다. 여러 서비스의 바탕으로 활용할 수 있는 AI 모델을 직접 확보하는 것이 사업의 목표였다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/business/tech-science/20250804/5-consortia-selected-to-carry-out-koreas-national-ai-foundation-model-project",
    "photo": {
      "path": "assets/images/98.webp",
      "alt": "데이터센터 장비",
      "position": "50% 45%",
      "event": false,
      "author": "Raysonho @ Open Grid Scheduler / Grid Engine",
      "source": "https://commons.wikimedia.org/wiki/File:IBMPortableModularDataCenter3.jpg",
      "license": "CC BY 3.0",
      "terms": "https://creativecommons.org/licenses/by/3.0/",
      "provider": "Wikimedia Commons",
      "portrait": true
    }
  },
  {
    "category": "스포츠",
    "date": "2025-11-24",
    "title": "LPGA에서 한국 선수 7명이 우승한 2025년",
    "body": "2025년 미국여자프로골프 투어가 막을 내리면서 한 해 우승을 경험한 한국 선수는 일곱 명으로 집계됐다. 2024년 세 명에서 네 명 늘었다. 김아림이 2월 시즌 개막전을 제패했고 3월에는 김효주가 포드 챔피언십에서 정상에 올랐다.",
    "source": "코리아타임스",
    "url": "https://www.koreatimes.co.kr/amp/sports/20251124/korean-lpga-golfers-enjoy-strong-bounce-back-season-in-2025",
    "photo": {
      "path": "assets/images/99.webp",
      "alt": "골프공과 홀",
      "position": "50% 12%",
      "event": false,
      "author": "Photos2Use",
      "source": "https://commons.wikimedia.org/wiki/File:Golf_ball_near_hole.jpg",
      "license": "CC0 1.0",
      "terms": "https://creativecommons.org/publicdomain/zero/1.0/",
      "provider": "Wikimedia Commons"
    }
  }
];
