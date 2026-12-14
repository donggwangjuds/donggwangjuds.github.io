/* =========================================================
   교육 프로그램 목록
   - 교재를 추가하려면 해당 영역의 items 에 한 줄을 넣으면 됩니다.
     예) { name: '새 교재', age: [3, 5] }
   - age: [시작 나이, 끝 나이] (만 나이). 나이 대신 단계면 step 에 적습니다.
   - img: 교재 표지 사진을 넣으면 카드에 표시됩니다. 예) img: 'assets/img/books/iyagimoja.jpg'
   ========================================================= */
const PROGRAM_GROUPS = [
  { id: 'reading', name: '독서', icon: '📚', color: '#e8743b', img: 'assets/img/gen-reading.jpg',
    desc: '매달 새로 만나는 그림책으로 읽고, 이야기 나누고, 표현하며 책과 친해지는 습관을 만듭니다.',
    items: [
      { name: '이야기모자', isNew: true, age: [2, 5], img: 'assets/img/books/iyagimoja.png' },
      { name: '책보플러스', age: [2, 5], img: 'assets/img/books/chaekbo-plus.jpg' },
      { name: '책톡톡', age: [3, 5], img: 'assets/img/books/chaektoktok.jpg' },
    ] },
  { id: 'humanities', name: '인문학', icon: '🗺️', color: '#3c8dbc', img: 'assets/img/gen-humanities.jpg',
    desc: '세계 여러 나라와 문화, 지도를 놀이로 만나며 생각을 넓혀 갑니다.',
    items: [
      { name: '맵프렌즈', age: [2, 5], img: 'assets/img/books/mapfriends.jpg' },
    ] },
  { id: 'english', name: '영어', icon: '🔤', color: '#2f80ed', img: 'assets/img/gen-english.jpg',
    desc: '노래와 챈트, 놀이로 영어 소리에 자연스럽게 익숙해지는 유아 영어 프로그램입니다.',
    items: [
      { name: '레디셋잉글리쉬', age: [2, 5], img: 'assets/img/books/readyset-english.jpg' },
      { name: '잉글리쉬 크레용', age: [2, 5], img: 'assets/img/books/english-crayon.jpg' },
    ] },
  { id: 'science', name: '과학', icon: '🔬', color: '#16a085', img: 'assets/img/gen-science.jpg',
    desc: '관찰하고 실험하며 "왜?"를 스스로 찾아가는 탐구 중심 과학 활동입니다.',
    items: [
      { name: '도대체 과학연구소', age: [3, 5], img: 'assets/img/books/dodaeche-science.jpg' },
      { name: '엉뚱한 과학이야기', isNew: true, age: [3, 5], img: 'assets/img/books/eongttung-science.jpg' },
      { name: '프랭크 사이언스 2.0', age: [3, 5], img: 'assets/img/books/frank-science.jpg' },
    ] },
  { id: 'art', name: '미술', icon: '🎨', color: '#d6457a', img: 'assets/img/gen-art.jpg',
    desc: '다양한 재료로 마음껏 그리고 만들며 표현력과 창의성을 키웁니다.',
    items: [
      { name: '컬러미', age: [2, 5], img: 'assets/img/books/colorme.jpg' },
    ] },
  { id: 'hangul', name: '한글·수', icon: '🔢', color: '#8e44ad', img: 'assets/img/gen-hangul.jpg',
    desc: '교구를 만지고 놀이하며 한글 소리와 수 개념을 단계별로 익혀 갑니다.',
    items: [
      { name: '한글어드벤처', age: [3, 5], img: 'assets/img/books/hangul-adventure.jpg' },
      { name: 'AI수학어드벤처', age: [3, 5], img: 'assets/img/books/ai-math-adventure.jpg' },
      { name: '매쓰캥거루', age: [3, 5], img: 'assets/img/books/math-kangaroo.jpg' },
      { name: '에반이즈', age: [3, 5], sub: '수학 · 언어', img: 'assets/img/books/evanis.jpg' },
      { name: '위대한영재발견', age: [1, 5], badge: '연간', img: 'assets/img/books/great-gifted.jpg' },
      { name: '한글/수학은내친구', step: '1단계~8단계' },
    ] },
  { id: 'standard', name: '표준보육과정', icon: '🧸', color: '#f39c12', img: 'assets/img/gen-standard.jpg',
    desc: '영아의 발달에 맞춘 오감·신체·언어 놀이로 하루 일과를 알차게 채웁니다.',
    items: [
      { name: '플레이콩', age: [1, 2], img: 'assets/img/books/playkong.jpg' },
      { name: '울랄라', age: [1, 2], img: 'assets/img/books/ulala.jpg' },
      { name: '리틀루트', age: [1, 2], img: 'assets/img/books/little-root.jpg' },
    ] },
  { id: 'character', name: '인성', icon: '💛', color: '#e67e22', img: 'assets/img/gen-sel.jpg',
    desc: '내 마음을 알고 친구 마음을 헤아리는 힘을 길러 주는 인성·사회정서 프로그램입니다.',
    items: [
      { name: '마음빛깔', age: [2, 5], img: 'assets/img/books/maeumbitkkal.jpg' },
      { name: '다정다감공감학교', age: [2, 5], img: 'assets/img/books/dajeong-school.png' },
    ] },
  { id: 'nuri', name: '누리과정', icon: '🌱', color: '#27ae60', img: 'assets/img/gen-nuri.jpg',
    desc: '놀이 중심 누리과정에 맞춘 주제별 활동 자료와 교사용 안내를 함께 제공합니다.',
    items: [
      { name: '누리나래', age: [3, 5], img: 'assets/img/books/nurinarae.jpg' },
    ] },
  { id: 'multi', name: '멀티콘텐츠·코딩', icon: '💻', color: '#34495e', img: 'assets/img/gen-coding.jpg',
    desc: '전자칠판 영상 콘텐츠와 놀이형 코딩으로 수업을 더 생생하게 만들어 줍니다.',
    items: [
      { name: '젤리아이', age: [2, 5], img: 'assets/img/books/jelly-i.jpg' },
      { name: '테비박스', age: [1, 5], img: 'assets/img/books/tebibox.png' },
      { name: '메타코딩', age: [3, 5], img: 'assets/img/books/meta-coding.jpg' },
    ] },
  { id: 'cooking', name: '요리', icon: '🍳', color: '#c0392b', img: 'assets/img/gen-cooking.jpg',
    desc: '직접 만지고 만들어 먹으며 오감과 생활 습관을 키우는 요리 활동입니다.',
    items: [
      { name: '아이쿡', img: 'assets/img/books/icook.jpg' },
    ] },
  { id: 'block', name: '블럭', icon: '🧱', color: '#2980b9', img: 'assets/img/gen-block.jpg',
    desc: '쌓고, 연결하고, 만들어 보며 공간 감각과 문제 해결력을 키우는 블록 놀이입니다.',
    items: [
      { name: '기어블럭', age: [2, 5], img: 'assets/img/books/gear-block.png' },
      { name: '럭스블럭', age: [2, 5], img: 'assets/img/books/lux-block.png' },
      { name: '뚝딱블럭', step: 'step1~2', img: 'assets/img/books/ttukttak-block.png' },
    ] },
];
