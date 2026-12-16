/* =========================================================
   프로그램별 자료 (카탈로그 · 리플렛 · 연간계획안 · 홍보영상 · 공식 사이트)
   - 키 이름은 programs-data.js 의 프로그램 이름과 똑같이 적어 주세요.
   - 파일은 assets/docs/<폴더>/ 안에 넣고 경로를 적으면 됩니다.
   - catalog / plan : PDF 파일 (plan 은 비밀번호를 물어봅니다)
   - leaflet : 사진(jpg) 여러 장을 pages 에 적으면 넘겨 보기로 열립니다
   - video : mp4 파일(f) 또는 유튜브 주소 ID(yt)
   ========================================================= */
const PLAN_PASSWORD = '1004';   // 연간계획안 비밀번호

const MD = 'assets/docs/';
const KIZM = { name: '키즈엠 젤리아이', url: 'https://jelly-ai.com/' };
const KIZMEDU = { name: '키즈엠에듀', url: 'https://web.kizmedu.co.kr/' };
const ION = { name: '아이온에듀', url: 'https://iedu4u.com/new/main/index.html' };

const PROGRAM_MATERIALS = {
  '이야기모자': {
    site: KIZMEDU,
    catalog: [{ t: '이야기모자 브로슈어', f: MD + 'iyagimoja/iyagimoja-brochure.pdf' }],
    leaflet: [{ t: '이야기모자 학부모 안내문', pages: [MD + 'iyagimoja/iyagimoja-parent.jpg'] }],
    plan: [
      { t: '이야기모자 책 놀이 연간 계획안', f: MD + 'iyagimoja/iyagimoja-plan.pdf' },
      { t: '이야기모자 연간 도서목록', f: MD + 'iyagimoja/iyagimoja-booklist.pdf' },
    ],
    video: [{ t: '이야기모자 + 젤리아이 영상', yt: '_GPwaWyBKaY' }],
  },
  '책보플러스': {
    site: KIZMEDU,
    leaflet: [
      { t: '책보플러스 전단지', pages: [MD + 'chaekbo-plus/chaekbo-plus-flyer.jpg'] },
      { t: '책보플러스 학부모 안내문', pages: [MD + 'chaekbo-plus/chaekbo-plus-parent.jpg'] },
    ],
    plan: [{ t: '책보플러스 연간 구성안', f: MD + 'chaekbo-plus/chaekbo-plus-plan.pdf' }],
    video: [{ t: '책보플러스 홍보영상', yt: 'JJ9WUI3zxXA' }],
  },
  '책톡톡': {
    site: KIZMEDU,
    catalog: [{ t: '책톡톡 브로슈어', f: MD + 'chaektoktok/chaektoktok-brochure.pdf' }],
    leaflet: [
      { t: '책톡톡 전단지', pages: [MD + 'chaektoktok/chaektoktok-flyer.jpg'] },
      { t: '책톡톡 학부모 안내문', pages: [MD + 'chaektoktok/chaektoktok-parent.jpg'] },
    ],
    plan: [{ t: '책톡톡 연간 계획안', f: MD + 'chaektoktok/chaektoktok-plan.pdf' }],
    video: [{ t: '책톡톡 홍보영상', yt: 'ZVobB9i5l-4' }],
  },
  '맵프렌즈': {
    site: { name: '윔스토리 맵프렌즈', url: 'http://www.wimstory.com/' },
    catalog: [{ t: '맵프렌즈 소개 자료', f: MD + 'mapfriends/mapfriends-intro.pdf' }],
    plan: [{ t: '맵프렌즈 연간 계획안', f: MD + 'mapfriends/mapfriends-plan.pdf' }],
    video: [{ t: '맵프렌즈 설명 영상 (수업 예시 포함)', yt: 'tZy8y_4NoVc' }],
  },
  '레디셋잉글리쉬': {
    site: KIZMEDU,
    catalog: [{ t: '레디셋 잉글리시 브로슈어', f: MD + 'readyset-english/readyset-english-brochure.pdf' }],
    leaflet: [
      { t: '레디셋 잉글리시 전단지', pages: [MD + 'readyset-english/readyset-english-flyer.jpg'] },
      { t: '레디셋 잉글리시 학부모 안내문', pages: [MD + 'readyset-english/readyset-english-parent.jpg'] },
    ],
    plan: [{ t: '레디셋 잉글리시 연간 계획안', f: MD + 'readyset-english/readyset-english-plan.pdf' }],
    video: [{ t: '레디셋 잉글리시 홍보영상', yt: 'zWP8HimRlm8' }],
  },
  '잉글리쉬 크레용': {
    site: KIZMEDU,
    catalog: [{ t: '잉글리시 크레용 브로슈어', f: MD + 'english-crayon/english-crayon-brochure.pdf' }],
    leaflet: [
      { t: '잉글리시 크레용 전단지', pages: [MD + 'english-crayon/english-crayon-flyer.jpg'] },
      { t: '잉글리시 크레용 학부모 안내문', pages: [MD + 'english-crayon/english-crayon-parent.jpg'] },
    ],
    plan: [{ t: '잉글리시 크레용 연간 계획안', f: MD + 'english-crayon/english-crayon-plan.pdf' }],
    video: [{ t: '잉글리시 크레용 홍보영상', yt: 'Y9d2BvAaOa8' }],
  },
  '도대체 과학연구소': {
    site: KIZMEDU,
    catalog: [{ t: '도대체 과학연구소 브로슈어', f: MD + 'dodaeche-science/dodaeche-science-brochure.pdf' }],
    leaflet: [{ t: '도대체 과학연구소 학부모 안내문', pages: [MD + 'dodaeche-science/dodaeche-science-parent.jpg'] }],
    plan: [{ t: '도대체 과학연구소 연간 계획안', f: MD + 'dodaeche-science/dodaeche-science-plan.pdf' }],
    video: [{ t: '젤리아이 도대체 과학연구소 영상', yt: 'y3KcHoQ7ZM4' }],
  },
  '엉뚱한 과학이야기': {
    site: ION,
    leaflet: [1, 2, 3].map(n => ({ t: `엉뚱한 과학 전단 (${n}단계)`, pages: [1, 2].map(p => MD + `eongttung-science/eongttung-science-step${n}-p${p}.jpg`) })),
    plan: [1, 2, 3].map(n => ({ t: `엉뚱한 과학 연간 계획안 ${n}단계`, f: MD + `eongttung-science/eongttung-science-plan${n}.pdf` })),
    video: [{ t: '엉뚱한 과학이야기 홍보영상', yt: 'j5i00DTIAn8' }],
  },
  '컬러미': {
    site: ION,
    leaflet: [0, 1, 2, 3].map(n => ({ t: `컬러미 전단 (${n}단계)`, pages: [1, 2].map(p => MD + `colorme/colorme-step${n}-p${p}.jpg`) })),
    plan: [0, 1, 2, 3].map(n => ({ t: `컬러미 STEP ${n} (만 ${n + 2}세) 연간 계획안`, f: MD + `colorme/colorme-plan${n}.pdf` })),
    video: [{ t: '컬러미 홍보영상', yt: 'HJEueZ0KRG0' }],
  },
  '한글어드벤처': {
    site: KIZMEDU,
    catalog: [{ t: '한글어드벤처 브로슈어', f: MD + 'hangul-adventure/hangul-adventure-brochure.pdf' }],
    leaflet: [
      { t: '한글어드벤처 전단지', pages: [MD + 'hangul-adventure/hangul-adventure-flyer.jpg'] },
      { t: '한글어드벤처 학부모 안내문', pages: [MD + 'hangul-adventure/hangul-adventure-parent.jpg'] },
    ],
    plan: [{ t: '한글어드벤처 연간 계획안', f: MD + 'hangul-adventure/hangul-adventure-plan.pdf' }],
    video: [{ t: '한글어드벤처 홍보영상', yt: 'loe05V-d2Ms' }],
  },
  'AI수학어드벤처': {
    site: KIZMEDU,
    catalog: [{ t: 'AI 수학어드벤처 브로슈어', f: MD + 'ai-math-adventure/ai-math-adventure-brochure.pdf' }],
    leaflet: [{ t: '수학어드벤처 학부모 안내문', pages: [MD + 'ai-math-adventure/ai-math-adventure-parent.jpg'] }],
    plan: [{ t: '수학어드벤처 연간 계획안', f: MD + 'ai-math-adventure/ai-math-adventure-plan.pdf' }],
    video: [{ t: '젤리아이 AI 수학어드벤처 영상', yt: 'eCdL--jWekc' }],
  },
  '매쓰캥거루': {
    site: { name: '매쓰캥거루 공식 홈페이지', url: 'https://kangaroomath.co.kr/' },
    catalog: [{ t: '2026 매쓰캥거루 소개', f: MD + 'math-kangaroo/math-kangaroo-intro.pdf' }],
    leaflet: [{ t: '매쓰캥거루 리플렛', pages: [1, 2].map(p => MD + `math-kangaroo/math-kangaroo-leaflet-p${p}.jpg`) }],
    plan: [5, 6, 7].map(n => ({ t: `매쓰캥거루 ${n}세 연간 계획안`, f: MD + `math-kangaroo/math-kangaroo-plan${n}.pdf` })),
    video: [{ t: '매쓰캥거루 소개 영상 (1분 30초)', yt: '_KdqUuQSdoA' }],
  },
  '플레이콩': {
    site: KIZMEDU,
    catalog: [{ t: '플레이콩 브로슈어', f: MD + 'playkong/playkong-brochure.pdf' }],
    leaflet: [
      { t: '플레이콩 전단지 1', pages: [MD + 'playkong/playkong-flyer1.jpg'] },
      { t: '플레이콩 전단지 2', pages: [MD + 'playkong/playkong-flyer2.jpg'] },
      { t: '플레이콩 학부모 안내문', pages: [MD + 'playkong/playkong-parent.jpg'] },
    ],
    plan: [{ t: '플레이콩 연간 구성안', f: MD + 'playkong/playkong-plan.pdf' }],
    video: [{ t: '플레이콩 홍보영상', yt: 'h5rRUckdbEU' }],
  },
  '울랄라': {
    site: ION,
    leaflet: [
      { t: '울랄라 전단 (1단계 울라)', pages: [1, 2].map(p => MD + `ulala/ulala-step1-p${p}.jpg`) },
      { t: '울랄라 전단 (2단계 랄라)', pages: [1, 2].map(p => MD + `ulala/ulala-step2-p${p}.jpg`) },
    ],
    plan: [
      { t: '울랄라 1단계 연간 계획안', f: MD + 'ulala/ulala-plan1.pdf' },
      { t: '울랄라 2단계 연간 계획안', f: MD + 'ulala/ulala-plan2.pdf' },
    ],
    video: [{ t: '울랄라 홍보영상', yt: 'jgPHYJgHuLo' }],
  },
  '리틀루트': {
    catalog: [{ t: '리틀루트 카탈로그', f: MD + 'little-root/little-root-catalog.pdf' }],
    leaflet: [{ t: '리틀루트 1장 리플렛', pages: [MD + 'little-root/little-root-leaflet.jpg'] }],
    plan: [
      { t: '리틀루트 만1세 연간 계획안', img: MD + 'little-root/little-root-plan1.jpg' },
      { t: '리틀루트 만2세 연간 계획안', img: MD + 'little-root/little-root-plan2.jpg' },
    ],
  },
  '마음빛깔': {
    site: ION,
    leaflet: [
      { t: '마음빛깔 전단 (영아용)', pages: [1, 2].map(p => MD + `maeumbitkkal/maeumbitkkal-infant-p${p}.jpg`) },
      { t: '마음빛깔 전단 (유아용)', pages: [1, 2].map(p => MD + `maeumbitkkal/maeumbitkkal-kid-p${p}.jpg`) },
    ],
    plan: [0, 1, 2, 3].map(n => ({ t: `마음빛깔 연간 계획안 ${n}단계`, f: MD + `maeumbitkkal/maeumbitkkal-plan${n}.pdf` })),
    video: [{ t: '마음빛깔 소개 영상 (1분)', yt: 'w4rBbIBnvc4' }],
  },
  '다정다감공감학교': {
    site: { name: '다정다감공감학교', url: 'https://dajungschool.kr/' },
    leaflet: [{ t: '다정다감공감학교 1장 안내문', pages: [MD + 'dajeong-school/dajeong-school-leaflet.jpg'] }],
    plan: [{ t: '2027 다정다감공감학교 연간 교육계획안', f: MD + 'dajeong-school/dajeong-school-plan.pdf' }],
  },
  '젤리아이': {
    site: KIZM,
    leaflet: [{ t: '젤리아이 전단지', pages: [MD + 'jelly-i/jelly-i-flyer.jpg'] }],
    plan: [{ t: '젤리아이 누리과정 연간 계획안', f: MD + 'jelly-i/jelly-i-nuri-plan.pdf' }],
    video: [{ t: '젤리아이 홍보영상', yt: 'gF2KdxsqQEA' }],
  },
  '기어블럭': {
    site: { name: '투네이처', url: 'http://www.2nature.kr/' },
    leaflet: [{ t: '기어기어 블록 학부모 안내문', pages: [MD + 'gear-block/gear-block-parent.jpg'] }],
    plan: [{ t: '기어기어 블록 연간 교육계획안 (P·A·B·C)', f: MD + 'gear-block/gear-block-plan.pdf' }],
    video: [{ t: '기어블록 홍보영상', yt: 'a3mbRFina8c' }],
  },
  '럭스블럭': {
    site: { name: '럭스블럭', url: 'https://luxblock.co.kr/' },
    video: [{ t: '럭스블럭 홍보영상', yt: 'bIer9i-yxX8' }],
  },
  '프랭크 사이언스 2.0': {
    site: ION,
    leaflet: [{ t: '프랭크 사이언스 2.0 전단', pages: [1, 2].map(p => MD + `frank-science/frank-science-leaflet-p${p}.jpg`) }],
    plan: [1, 2, 3].map(n => ({ t: `프랭크 사이언스 2.0 ${n}단계 (만 ${n + 2}세) 연간 계획안`, f: MD + `frank-science/frank-science-plan${n}.pdf` })),
    video: [{ t: '프랭크 사이언스 2.0 OT 영상', yt: 'NWjbN1trASg' }],
  },
  '누리나래': {
    site: ION,
    leaflet: [{ t: '누리나래 전단', pages: [1, 2].map(p => MD + `nurinarae/nurinarae-leaflet-p${p}.jpg`) }],
    plan: [
      ...[1, 2, 3].map(n => ({ t: `누리나래 ${n}단계 연간 계획안`, f: MD + `nurinarae/nurinarae-plan${n}.pdf` })),
      { t: '누리나래 안전교육 연간 계획안', f: MD + 'nurinarae/nurinarae-plan-safety.pdf' },
    ],
    video: [{ t: '누리나래 OT 영상', yt: 'we-n4Dj607s' }],
  },
  '아이쿡': {
    labels: { catalog: '요리활동 안내', leaflet: '월별 메뉴' },
    catalog: [
      { t: '2027 아이쿡 요리활동 안내', pages: [1, 2, 3, 4].map(n => MD + `icook/icook-2027-guide-${n}.jpg`) },
      { t: '1월 아이쿡 주문 안내 (요리활동 일정)', pages: [MD + 'icook/icook-2027-01-order.jpg'] },
    ],
    leaflet: [{ t: '2027 아이쿡 월별 메뉴 (3월~2월)', pages: [1, 2, 3, 4].map(n => MD + `icook/icook-2027-menu-${n}.jpg`) }],
  },
};


/* =========================================================
   프로그램별 한눈에 보기 (카드 아래)
   - lead : 맨 위 한 줄 요약
   - points : 짧은 특징 3~4개
   - 키 이름은 programs-data.js 의 프로그램 이름과 똑같이 적어 주세요.
   ========================================================= */
const PROGRAM_POINTS = {
  '이야기모자': { lead: '수상작 그림책으로 시작하는 유아 독서 습관', points: ['세계 그림책상 수상작·국내 우수 작가 그림책', '읽기·말하기·몸 표현의 영국식 독서 놀이', '원에서 가정으로 이어지는 독서'] },
  '책보플러스': { lead: '놀이로 키우는 영유아 문해력', points: ['신간 그림책·체험형 빅북', '성우 동화 구연·디지털 도서관', '말잼 챈트·카드·키트로 어휘 놀이', '문해 놀이북 「책친구」·가정 QR 연계'] },
  '책톡톡': { lead: '독서 + 한글, 문해력 패키지', points: ['그림책 공감톡·생각톡 놀이판', '한글 어드벤처 언어 그림책·놀이책', '낱말 카드로 읽기·쓰기 기초', '2022 개정 교육과정 기초 문해력 대비'] },
  '맵프렌즈': { lead: '지도로 시작하는 유아 인문학', points: ['나라를 땅 모양(지도)으로 기억', '지도 캐릭터와 놀이로 세계 탐험', '자연·문화·역사·사람 이야기', '초등 사회 시간에 다시 만나는 나라'] },
  '레디셋잉글리쉬': { lead: '매일 10분, 말문이 트이는 영어', points: ['해외 작가 그림책·아이캔스피크 북', '파닉스 북·단어 카드', '데일리 송·댄스 영상'] },
  '잉글리쉬 크레용': { lead: '쉽고, 즐겁게, 영어에 푹 빠지는 유아 영어', points: ['해외 유명 작가 그림책', '파닉스로 소리·리듬 익히기', '그림책 독후 게임 활동'] },
  '도대체 과학연구소': { lead: '"왜 그럴까?"를 실험으로 푸는 탐구 과학', points: ['변인 실험으로 차이와 이유 찾기', '매월 풍성한 모둠 실험 재료', '구체물 교구 + 디지털 실험실', '지구 환경 사이언스 데이'] },
  '엉뚱한 과학이야기': { lead: '질문하고 탐구하는 미래형 유아 과학', points: ['주차별 자기주도·협동·문화·환경 과학', '변인을 바꿔 비교하는 실험', '매호 Wacky Book 워크북', 'Wacky News로 가정 연계'] },
  '컬러미': { lead: '색부터 입체까지, 표현력이 자라는 유아 미술', points: ['매주 색채·회화·입체·역할 표현', '삼원색·색상환 등 색의 기초', '명화 감상·콜라주·찍기 기법'] },
  '한글어드벤처': { lead: '자음·모음 캐릭터와 떠나는 한글 모험', points: ['매일 10분 데일리 한글 영상', '소리 중심 한글 파닉스', '언어 그림책·놀이책·낱말 카드'] },
  'AI수학어드벤처': { lead: 'AI 교구로 놀이하는 유아 수학', points: ['초등 수학 연계 5개 영역', '젤리아이 AI 교구·맞춤 피드백', '실생활·경제·코딩 "토핑 수학"', '디지털 + 교재로 기초 연산 다지기'] },
  '매쓰캥거루': { lead: '110여 개국이 함께하는 창의사고력 수학', points: ['50년 쌓인 국제 수학 콘텐츠', 'STEAM 융합·IB형 주제 탐구', '프로젝트 중심 수업', '세계 최대 창의사고력 수학 경시대회'] },
  '플레이콩': { lead: '영아 두뇌 발달을 돕는 오감·상상 놀이', points: ['만1세 오감 놀이 · 만2세 상상 놀이', '소리책·촉감책·플랩책 등 놀이 그림책', '친환경 놀잇감·퍼포먼스 DAY', '기본생활 습관·안전 교육'] },
  '울랄라': { lead: '생활 주제로 놀며 배우는 영아 프로그램', points: ['어린이집·봄·가족 등 월별 주제', '공·폼폼 등 신체 놀이 교구', '그림책·지그재그북·놀이북', '식습관·배변·안전 습관 놀이'] },
  '리틀루트': { lead: '매월 가방 하나에 담긴 9종 통합 놀이', points: ['만1세 터치: 오감 탐색', '만2세 플레이: 독서·감각·미술', '기본 생활 습관·안전 교육'] },
  '프랭크 사이언스 2.0': { lead: '숭실대 산학협력단과 만든 창의융합 놀이과학', points: ['도입 동화로 시작하는 스토리텔링 활동북', '생활 속 과학 원리와 연계된 확장 활동', '달팽이·버섯·장수풍뎅이 등 생태 프로그램', '탐험가·실험가·발명가 이야기'] },
  '누리나래': { lead: '놀이 중심 누리과정 통합 프로그램', points: ['5개 영역 입체 구체물 놀잇감', '자연생태 프로젝트 (STEAM)', '창의 인성동화와 인성 상장', '그림 나래 콘테스트·가정 연계'] },
  '마음빛깔': { lead: '감정과 인성을 한 달에 하나씩', points: ['기쁨·사랑·두려움·슬픔·화 등 감정', '질서·존중·예절 등 생활 가치', '만나요 → 느껴요 → 표현해요 → 나눠요'] },
  '다정다감공감학교': { lead: '감정을 알고 공감하는 힘을 키우는 인성 교육', points: ['만2세: 인사·감사·배려·약속 습관', '만3~5세: 감정으로 배우는 마음 가치', '감사·용서·위로·용기·겸손', '두 달에 1호, 연 6호'] },
  '젤리아이': { lead: '키즈엠 AI 유아교육 플랫폼', points: ['전자칠판 터치 한 번으로 오늘의 수업', 'AI 도서관·AI 수업 도우미', '한글·독서·영어·누리과정 콘텐츠·XR 체험', '진도·성취도 학습 관리'] },
  '아이쿡': { lead: '1인 밀키트가 아닌, 반별로 함께하는 유아 요리 활동', points: ['매달 4가지 메뉴(퓨전·세계·디저트·추천) 중 원하는 달·메뉴만 신청 (최소 10인분)', '행사일(수·목·금) 2주 전 월·화에 주문, 유아 1인 재료비 8,000원', '아이스박스 우체국 택배 배송, 순서도·동영상·제품성분표 제공', '안전성 확인 식재료, 생산물 배상 책임 보험 가입'] },
  '기어블럭': { lead: '톱니가 돌아가는 움직이는 입체 블록', points: ['평면·입체·조형·작동 경험', '회전·작동 원리를 놀이로', '매달 주제별 작품 만들기'] },
};
