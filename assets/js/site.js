/* =========================================================
   동광주동심 홈페이지 공통 설정
   - 연락처, 메뉴, 카카오톡 주소는 여기서만 고치면
     모든 페이지에 똑같이 바뀝니다.
   ========================================================= */
const SITE = {
  name: '동광주동심',
  tagline: '유아교육 파트너 · 광주·전남',
  since: 1999,
  kakao: 'https://pf.kakao.com/_sYnYj',
  office: '062-673-2187',
  ceo: '박창욱',
  address: '광주광역시 남구 대남대로 99',
  biz: [
    { name: '동광주동심', no: '410-04-69688' },
    { name: '써니북스', no: '385-22-01353' },
  ],
  email: 'edpia114@hanmail.net',
  // 배경음악: file 에 mp3 경로를 넣으면 그 노래를 틀고, 비워 두면 동광주동심 창작곡을 연주합니다.
  //   예) music: { on: true, file: 'assets/audio/brand-song.mp3', volume: 0.5 }
  //   음악을 아예 끄려면 on: false
  //   지금 곡: 「Kids Loop」 The_Mountain 작곡, Pixabay 무료 음원(홈페이지 사용 가능, 출처 표시 의무 없음)
  music: { on: true, file: 'assets/audio/bgm-kids-loop.mp3', volume: 0.3 },
  mapNaver: 'https://map.naver.com/p/search/' + encodeURIComponent('광주광역시 남구 대남대로 99'),
  mapKakao: 'https://map.kakao.com/link/search/' + encodeURIComponent('광주광역시 남구 대남대로 99'),
  staff: [
    { role: '대표', name: '박창욱', tel: '010-3632-0935', color: 'navy' },
    { role: '부장', name: '김용석', tel: '010-9338-0730', color: 'teal' },
    { role: '과장', name: '박성혁', tel: '010-9928-2187', color: 'coral' },
    { role: '실장', name: '이선희', tel: '010-3542-0200', color: 'violet' },
  ],
};

const NAV = [
  { href: 'programs.html', label: '교육 프로그램', icon: '<img src="img/do-program.webp" alt="">' },
  { href: 'events.html', label: '원내행사', icon: '<img src="img/do-event.webp" alt="">' },
  { href: 'parent-education.html', label: '부모교육행사', icon: '<img src="img/do-parent.webp" alt="">' },
  { href: 'support.html', label: '원운영상품', small: '(교재·교구 포함)', icon: '<img src="img/do-goods.webp" alt="">' },
  { href: 'resources.html', label: '자료실', icon: '<img src="img/prog-reading.webp" alt="">' },
  // { href: 'about.html', label: '대표인사말', icon: '' },  // 대표인사말 메뉴 숨김 (페이지는 그대로 있음)
];

const telHref = (t) => 'tel:' + t.replace(/[^0-9]/g, '');
const here = document.body.dataset.page || location.pathname.split('/').pop() || 'index.html';

function renderHeader() {
  const el = document.querySelector('[data-header]');
  if (!el) return;
  el.outerHTML = `
  <div class="progress" id="progress"></div>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="index.html"><img src="img/logo.svg" alt="동광주동심 × 써니북스"></a>
      <nav class="main" aria-label="주 메뉴">
        ${NAV.map(n => `<a href="${n.href}" class="${here === n.href ? 'on' : ''}"${here === n.href ? ' aria-current="page"' : ''}>${n.label}</a>`).join('')}
      </nav>
      <a class="btn btn-navy head-cta" href="contact.html">상담 문의</a>
      <button class="menu-btn" aria-label="전체 메뉴 열기" data-open-menu><i></i><i></i></button>
    </div>
  </header>`;
}

function renderContactBand() {
  const el = document.querySelector('[data-contact-band]');
  if (!el) return;
  el.outerHTML = `
  <section class="ctaband">
    <div class="wrap">
      <div class="contact-band rv">
        <div>
          <div class="eyebrow">CONTACT</div>
          <h2>필요한 교육,<br>동광주동심과 함께 준비하세요</h2>
          <p class="lead">프로그램 도입, 원내·부모 행사, 원복·가방·교재교구까지 편하게 물어보세요.</p>
          <div class="btns">
            <a class="btn btn-navy" href="contact.html">상담 안내 보기</a>
            <a class="btn btn-kakao" data-ask href="contact.html">담당자 카톡·전화 상담</a>
          </div>
        </div>
        <div class="tel-box">
          <img src="img/char-ball.webp" alt="">
          <div class="tel-list">
            ${SITE.staff.map(s => `<a class="tel-row" href="${telHref(s.tel)}"><small>${s.role}</small><span>${s.name}</span><b>${s.tel}</b></a>`).join('')}
            <a class="tel-row" href="${telHref(SITE.office)}"><small>사무실</small><span></span><b>${SITE.office}</b></a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderFooter() {
  const el = document.querySelector('[data-footer]');
  if (!el) return;
  el.outerHTML = `
  <footer class="foot">
    <div class="snow" aria-hidden="true"></div>
    <div class="wrap">
      <div class="fgrid">
        <div>
          <div class="flogo"><img src="img/logo-white.svg" alt="동광주동심 × 써니북스"></div>
          <p>아이들의 배움부터 원 운영까지,<br>${SITE.since}년부터 광주·전남 유치원·어린이집과 함께해 온 유아교육 파트너</p>
          <div class="fsns"><a href="${SITE.kakao}" target="_blank" rel="noopener">동광주동심 채널</a></div>
        </div>
        <dl>
          <dt>대표자</dt><dd>${SITE.ceo}</dd>
          <dt>사무실</dt><dd><a href="${telHref(SITE.office)}">${SITE.office}</a></dd>
          <dt>사업자</dt><dd>${SITE.biz.map(b => `${b.name} ${b.no}`).join('<br>')}</dd>
          <dt>이메일</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd>
          <dt>영업담당</dt><dd>${SITE.staff.slice(1).map(s => `${s.name} ${s.role} <a href="${telHref(s.tel)}">${s.tel}</a>`).join('<br>')}</dd>
          <dt>주소</dt><dd><a href="${SITE.mapNaver}" target="_blank" rel="noopener">${SITE.address}</a></dd>
        </dl>
      </div>
      <div class="copy">© ${SITE.since}–${new Date().getFullYear()} 동광주동심 · 써니북스(키즈엠 동광주지사). All rights reserved. · 각 프로그램의 이름과 자료는 해당 공급사의 자산입니다.</div>
      <div class="copy-note">사이트의 일부 그림은 AI로 만든 이미지입니다.</div>
    </div>
  </footer>
  <nav class="dock" aria-label="빠른 메뉴">
    <a href="index.html" class="${here === 'index.html' ? 'on' : ''}"><i><img src="img/char-house-edu.webp" alt=""></i><span>홈</span></a>
    <a href="programs.html" class="${here === 'programs.html' ? 'on' : ''}"><i><img src="img/do-program.webp" alt=""></i><span>프로그램</span></a>
    <a href="events.html" class="${here === 'events.html' ? 'on' : ''}"><i><img src="img/do-event.webp" alt=""></i><span>원내행사</span></a>
    <a href="${telHref(SITE.office)}"><i><img src="img/ch-tel.webp" alt=""></i><span>전화</span></a>
    <button data-open-menu><i>☰</i><span>전체메뉴</span></button>
  </nav>
  <div class="mm" id="mm" aria-hidden="true">
    <div class="mm-box">
      <div class="mm-head"><img src="img/logo.svg" alt="동광주동심"><button class="mm-x" aria-label="닫기" data-close-menu>×</button></div>
      <div class="mm-grid">
        <a href="index.html"><i><img src="img/char-house-edu.webp" alt=""></i>홈</a>
        ${NAV.map(n => `<a href="${n.href}"><i>${n.icon}</i>${n.label}</a>`).join('')}
        <a href="contact.html"><i><img src="img/ch-staff.webp" alt=""></i>상담 문의</a>
      </div>
      <div class="mm-foot">
        <a class="btn btn-kakao" data-ask href="contact.html">담당자 상담</a>
        <a class="btn btn-navy" href="${telHref(SITE.office)}">사무실 ${SITE.office}</a>
      </div>
    </div>
  </div>`;
}

function fillContactSlots() {
  document.querySelectorAll('[data-kakao]').forEach(a => { a.href = 'contact.html'; a.removeAttribute('target'); });
  document.querySelectorAll('[data-office]').forEach(a => { a.href = telHref(SITE.office); if (!a.textContent.trim()) a.textContent = SITE.office; });
  const staffBox = document.querySelector('[data-staff-cards]');
  if (staffBox) {
    staffBox.innerHTML = SITE.staff.map(s => `
      <a class="staff c-${s.color}" href="${telHref(s.tel)}">
        <span class="role">${s.role}</span><b>${s.name}</b><em>${s.tel}</em><span class="call">전화 걸기 →</span>
      </a>`).join('') + `
      <a class="staff c-office" href="${telHref(SITE.office)}">
        <span class="role">사무실</span><b>동광주동심</b><em>${SITE.office}</em><span class="call">전화 걸기 →</span>
      </a>`;
  }
  document.querySelectorAll('[data-address]').forEach(e => { e.textContent = SITE.address; });
  document.querySelectorAll('[data-email]').forEach(a => { a.href = 'mailto:' + SITE.email; a.textContent = SITE.email; });
  document.querySelectorAll('[data-map-naver]').forEach(a => { a.href = SITE.mapNaver; a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-map-kakao]').forEach(a => { a.href = SITE.mapKakao; a.target = '_blank'; a.rel = 'noopener'; });
}

function bindUI() {
  const mm = document.getElementById('mm');
  document.querySelectorAll('[data-open-menu]').forEach(b => b.addEventListener('click', () => { mm.classList.add('open'); mm.setAttribute('aria-hidden', 'false'); }));
  document.querySelectorAll('[data-close-menu]').forEach(b => b.addEventListener('click', () => { mm.classList.remove('open'); mm.setAttribute('aria-hidden', 'true'); }));
  mm && mm.addEventListener('click', e => { if (e.target === mm) mm.classList.remove('open'); });

  const bar = document.getElementById('progress');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    document.body.classList.toggle('scrolled', scrollY > 10);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // 스크롤하면 살짝 떠오르는 효과
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 }) : null;
  document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // 프로그램 필터
  document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('on', b === btn));
    document.querySelectorAll('[data-tags]').forEach(c => { c.style.display = (f === 'all' || c.dataset.tags.includes(f)) ? '' : 'none'; });
  }));

  // 자주 묻는 질문 열고 닫기
  document.querySelectorAll('.faq button').forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('open')));

  // 눈 내리는 효과 (12월~2월에만 자동으로 나옵니다)
  if (SEASON.snow) document.querySelectorAll('.snow').forEach(box => {
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('i');
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDuration = 6 + Math.random() * 8 + 's';
      s.style.animationDelay = -Math.random() * 12 + 's';
      s.style.opacity = .35 + Math.random() * .6;
      s.style.transform = `scale(${.5 + Math.random()})`;
      box.appendChild(s);
    }
  });
}

/* =========================================================
   계절·시기 자동 설정
   - 오늘 날짜에 맞춰 첫 화면 인사 문구, 배경 그림, 눈 효과,
     공지 4칸, 원내행사 추천 표시가 저절로 바뀝니다.
   - 설날·추석 날짜(양력)는 해마다 아래에 한 줄씩 추가하세요.
   - 미리 보기: 주소 끝에 ?date=2027-04-10 처럼 붙이면 그날 모습이 보입니다.
   ========================================================= */
const HOLIDAYS = {
  설날: ['2026-02-17', '2027-02-07', '2028-01-27', '2029-02-13', '2030-02-03', '2031-01-23'],
  추석: ['2026-09-25', '2027-09-15', '2028-10-03', '2029-09-22', '2030-09-12', '2031-10-01'],
};
// 옛장터 예약이 이미 거의 찬 명절: 여기 적힌 날짜는 '빠른 예약' 공지를 띄우지 않습니다.
const MARKET_FULL = ['2027-02-07'];
// 명절 며칠 전부터 '빠른 예약' 공지를 띄울지
const MARKET_NOTICE_DAYS = 90;

const TODAY = (() => {
  const q = new URLSearchParams(location.search).get('date');
  const d = q ? new Date(q + 'T12:00:00') : new Date();
  return isNaN(d) ? new Date() : d;
})();
/* ---------- 아이쿡 월별 주문 안내 ----------
   매달 새 주문 안내표가 나오면 한 줄 추가하세요.
   from: 이 날부터 첫 화면·아이쿡 카드에 이 달 안내가 보입니다 (다음 달 줄의 from 전날까지)
   to  : 이 날이 지나면 안내를 숨깁니다 (다음 달 안내가 아직 없을 때 대비)
   pop : 첫 화면 팝업에 이 날부터 미리 같이 보여 줍니다 (앞 달 주문이 끝나지 않았으면 두 달을 함께 보여 줌) */
const ICOOK_ORDERS = [
  { m: '1월', from: '2026-12-01', to: '2027-01-31', img: 'assets/docs/icook/icook-2027-01-order.jpg', menu: '버섯 잡채 밀전병, 꿀떡 당고, 스틱 강정, 부엉이 라이스 칩',
    // 주문일(월·화)과 그 주문으로 하는 요리활동 날(수·목·금). 맨 위 소식 띠의 남은 날 계산에 씁니다.
    orders: [['2026-12-21', '2026-12-22', '1월 6~8일'], ['2026-12-28', '2026-12-29', '1월 13~15일'], ['2027-01-04', '2027-01-05', '1월 20~22일'], ['2027-01-11', '2027-01-12', '1월 27~29일']] },
  { m: '2월', from: '2027-01-13', pop: '2027-01-01', to: '2027-02-28', img: 'assets/docs/icook/icook-2027-02-order-v2.jpg', menu: '동글 찹떡 경단, 약과 샌드, 라이스페이퍼 만두, 프레첼 초콜릿',
    orders: [['2027-01-18', '2027-01-19', '2월 3~5일'], ['2027-01-25', '2027-01-26', '2월 10~12일'], ['2027-02-01', '2027-02-02', '2월 17~19일·24~26일']] },
  // 2027년 3월 ~ 2028년 2월: 매달 1일부터 팝업에 다음 달 안내가 함께 뜹니다 (pop)
  { m: '3월', from: '2027-02-13', pop: '2027-02-01', to: '2027-03-31', img: 'assets/docs/icook/icook-2027-03-order.jpg', menu: '봄나물 간장 비빔밥, 와플 치킨, 미니머핀 양양~, 누들 소떡 꼬치',
    orders: [['2027-02-22', '2027-02-23', '3월 10~12일'], ['2027-03-02', '2027-03-02', '3월 17~19일'], ['2027-03-08', '2027-03-09', '3월 24~26일'], ['2027-03-15', '2027-03-16', '3월 31~4월 2일']] },
  { m: '4월', from: '2027-03-13', pop: '2027-03-01', to: '2027-04-30', img: 'assets/docs/icook/icook-2027-04-order.jpg', menu: '돌돌 유부말이, 플라워 카프레제, 나비 도넛, 도시락 텃밭 케이크',
    orders: [['2027-03-22', '2027-03-23', '4월 7~9일'], ['2027-03-29', '2027-03-30', '4월 14~16일'], ['2027-04-05', '2027-04-06', '4월 21~23일'], ['2027-04-12', '2027-04-13', '4월 28~30일']] },
  { m: '5월', from: '2027-04-13', pop: '2027-04-01', to: '2027-05-31', img: 'assets/docs/icook/icook-2027-05-order.jpg', menu: '참외 피클, 모듬 컵 꼬치, 핑거쿠키 케이크, 곰돌이 뉴욕 롤',
    orders: [['2027-04-19', '2027-04-20', '5월 6~7일'], ['2027-04-26', '2027-04-27', '5월 12·14일'], ['2027-05-04', '2027-05-04', '5월 19~21일'], ['2027-05-10', '2027-05-11', '5월 26~28일']] },
  { m: '6월', from: '2027-05-13', pop: '2027-05-01', to: '2027-06-30', img: 'assets/docs/icook/icook-2027-06-order.jpg', menu: '도토리 묵 냉채, 치즈 핫도그, 컵 파르페, 로제 크림 우동',
    orders: [['2027-05-17', '2027-05-18', '6월 2~4일'], ['2027-05-24', '2027-05-25', '6월 9~11일'], ['2027-05-31', '2027-06-01', '6월 16~18일'], ['2027-06-07', '2027-06-08', '6월 23~25일']] },
  { m: '7월', from: '2027-06-13', pop: '2027-06-01', to: '2027-07-31', img: 'assets/docs/icook/icook-2027-07-order.jpg', menu: '닭가슴살 무쌈말이, 모닝 시카고 피자, 과일 곤약 젤리, 블루베리 청',
    orders: [['2027-06-21', '2027-06-22', '7월 7~9일'], ['2027-06-28', '2027-06-29', '7월 14~16일'], ['2027-07-05', '2027-07-06', '7월 21~23일'], ['2027-07-12', '2027-07-13', '7월 28~30일']] },
  { m: '8월', from: '2027-07-13', pop: '2027-07-01', to: '2027-08-31', img: 'assets/docs/icook/icook-2027-08-order.jpg', menu: '태극기 강정, 보스톡, 썸머 라이스칩 샌드, 딸기 라떼',
    orders: [['2027-07-20', '2027-07-20', '8월 4~6일'], ['2027-07-26', '2027-07-27', '8월 11~13일'], ['2027-08-02', '2027-08-03', '8월 18~20일'], ['2027-08-09', '2027-08-10', '8월 25~27일']] },
  { m: '9월', from: '2027-08-13', pop: '2027-08-01', to: '2027-09-30', img: 'assets/docs/icook/icook-2027-09-order.jpg', menu: '무화과 증편 카나페, 고구마 콘치즈 퀘사디아, 페스츄리 고구마 밤 타르트, 인절미 꿀오랑',
    orders: [['2027-08-17', '2027-08-17', '9월 1~3일'], ['2027-08-23', '2027-08-24', '9월 8~10일'], ['2027-09-06', '2027-09-07', '9월 22~24일'], ['2027-09-13', '2027-09-13', '9월 29~10월 1일']] },
  { m: '10월', from: '2027-09-13', pop: '2027-09-01', to: '2027-10-31', img: 'assets/docs/icook/icook-2027-10-order.jpg', menu: '고구마 밤 경단, 샌드위치, 바나나 푸딩, 유령 오픈 꿀호떡',
    orders: [['2027-09-20', '2027-09-21', '10월 6~8일'], ['2027-09-27', '2027-09-28', '10월 13~15일'], ['2027-10-05', '2027-10-05', '10월 20~22일'], ['2027-10-12', '2027-10-12', '10월 27~29일']] },
  { m: '11월', from: '2027-10-13', pop: '2027-10-01', to: '2027-11-30', img: 'assets/docs/icook/icook-2027-11-order.jpg', menu: '연근 유자 장아찌, 새송이 라따뚜이, 바나나빵 빼빼로, 미니 돈가스 스틱',
    orders: [['2027-10-18', '2027-10-19', '11월 3~5일'], ['2027-10-25', '2027-10-26', '11월 10~12일'], ['2027-11-01', '2027-11-02', '11월 17~19일'], ['2027-11-08', '2027-11-09', '11월 24~26일']] },
  { m: '12월', from: '2027-11-13', pop: '2027-11-01', to: '2027-12-31', img: 'assets/docs/icook/icook-2027-12-order.jpg', menu: '궁중 떡볶이 그라탕, 커리덮밥, 트리 보틀 케이크, 모짜렐라 팥 도리야끼',
    orders: [['2027-11-15', '2027-11-16', '12월 1~3일'], ['2027-11-22', '2027-11-23', '12월 8~10일'], ['2027-11-29', '2027-11-30', '12월 15~17일'], ['2027-12-06', '2027-12-07', '12월 22~24일']] },
  { m: '1월', from: '2027-12-13', pop: '2027-12-01', to: '2028-01-31', img: 'assets/docs/icook/icook-2028-01-order.jpg', menu: '버섯 잡채, 오코노미야끼 토스트, 후렌치파이 밀푀유, 찹떡 모나카',
    orders: [['2027-12-20', '2027-12-21', '1월 5~7일'], ['2027-12-28', '2027-12-28', '1월 12~14일'], ['2028-01-03', '2028-01-04', '1월 19~21일']] },
  { m: '2월', from: '2028-01-13', pop: '2028-01-01', to: '2028-02-29', img: 'assets/docs/icook/icook-2028-02-order.jpg', menu: '찹쌀 부꾸미, 라이스페이퍼 딤섬, 블루베리 초코팝, 어묵 꽃다발',
    orders: [['2028-01-17', '2028-01-18', '2월 2~4일'], ['2028-01-24', '2028-01-25', '2월 9~11일'], ['2028-01-31', '2028-02-01', '2월 16~18일'], ['2028-02-07', '2028-02-08', '2월 23~25일']] },
];
/* ---------- 아이쿡 상시 이벤트: 월별 메뉴와 상관없이 언제든 신청하는 수업 (항목을 고치면 팝업·아이쿡 카드에 함께 반영) ---------- */
const ICOOK_EVENT = {
  items: [{ name: '핫도그', price: '9,000원' }, { name: '레인보우 미니케이크', price: '12,000원' }],
  pics: [
    { src: 'assets/docs/icook/icook-event-v2.jpg', cap: '아이쿡 상시 이벤트 안내' },
    { src: 'assets/docs/icook/icook-event-hotdog.jpg', cap: '핫도그 활동 순서도' },
    { src: 'assets/docs/icook/icook-event-cake.jpg', cap: '레인보우 미니케이크 활동 순서도' },
  ],
};
function icookOrderNow() {
  const t = `${TODAY.getFullYear()}-${String(TODAY.getMonth() + 1).padStart(2, '0')}-${String(TODAY.getDate()).padStart(2, '0')}`;
  return ICOOK_ORDERS.filter(o => o.from <= t && t <= o.to).pop() || null;
}
const SEASON = (() => {
  const d = TODAY, y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate(), md = m * 100 + day;
  const t0 = Date.UTC(y, m - 1, day);
  const daysTo = s => { const [a, b, c] = s.split('-').map(Number); return Math.round((Date.UTC(a, b - 1, c) - t0) / 864e5); };
  // 가장 가까운 명절 (지난 지 3일 이내 포함)
  const near = name => HOLIDAYS[name].map(s => ({ name, date: s, days: daysTo(s) })).filter(h => h.days >= -3).sort((a, b) => a.days - b.days)[0];
  const seol = near('설날'), chuseok = near('추석');
  const within = (h, before, after) => h && h.days <= before && h.days >= -after;
  const between = (from, to) => from <= to ? md >= from && md <= to : md >= from || md <= to; // 월일(예: 1201) 범위
  const season = between(1201, 229) ? 'winter' : m <= 5 ? 'spring' : m <= 8 ? 'summer' : 'autumn';
  // 학년도: 10월부터는 다음 해 학년도 준비
  const schoolYear = m >= 10 ? y + 1 : y;

  // 첫 화면 인사 문구 + 배경 (위에서부터 먼저 맞는 것 하나)
  const GREETS = [
    [within(seol, 10, 2), 'Happy New Year', '설 명절, 새해 복 많이 받으세요', 'winter'],
    [within(chuseok, 10, 2), 'Happy Chuseok', '풍성하고 넉넉한 한가위 보내세요', 'autumn'],
    [between(1201, 1225), 'Merry Christmas', '따뜻하고 행복한 연말 보내세요', 'xmas'],
    [between(1226, 1231), 'Happy New Year', '올 한 해 감사했습니다. 새해 복 많이 받으세요', 'winter'],
    [m === 1, 'Happy New Year', `${y}년 새해, 건강하고 행복한 한 해 되세요`, 'winter'],
    [m === 2, 'Congratulations', '졸업과 수료를 진심으로 축하합니다', 'winter'],
    [m === 3, 'Welcome', '새 학기, 새 친구들의 입학을 축하합니다', 'spring'],
    [m === 4, 'Hello Spring', '꽃 피는 봄, 즐거운 배움이 가득하길 바랍니다', 'spring'],
    [between(501, 505), "Happy Children's Day", '세상의 모든 아이들, 어린이날을 축하합니다', 'spring'],
    [between(511, 515), 'Thank you, Teachers', '스승의 날, 현장의 모든 선생님께 감사드립니다', 'spring'],
    [m === 5, 'Happy May', '사랑이 가득한 가정의 달 보내세요', 'spring'],
    [m === 6, 'Hello Summer', '싱그러운 초여름, 건강하게 보내세요', 'summer'],
    [m <= 8, 'Hello Summer', '시원하고 즐거운 여름 보내세요', 'summer'],
    [m === 11, 'Thank you', '한 해 동안 함께해 주셔서 감사합니다', 'autumn'],
    [true, 'Hello Autumn', '풍성한 가을, 배움도 무르익는 계절입니다', 'autumn'],
  ];
  const [, greetEn, greetKo, bg] = GREETS.find(g => g[0]);

  // 명절 전 옛장터 빠른 예약 안내 (명절 90일 전부터 전날까지, 예약이 찬 명절은 제외)
  const rush = [seol, chuseok].filter(h => h && h.days >= 1 && h.days <= MARKET_NOTICE_DAYS && !MARKET_FULL.includes(h.date)).sort((a, b) => a.days - b.days)[0];

  // 원내행사 추천 표시 (anchor 이름 기준). hot: true면 테두리 강조 + 맨 앞으로
  const PICKS = {
    igloo: season === 'winter' && { label: '겨울 추천 행사', c: 'winter', hot: true },
    garden: between(301, 731) && { label: '봄·여름 추천 행사', c: 'spring', hot: true },
    sea: between(601, 831) && { label: '여름 추천 행사', c: 'summer', hot: true },
    camping: { label: '사계절 추천 행사', c: 'all', hot: season === 'autumn' },
    glamping: TODAY < new Date(2027, 3, 1) ? { label: '2027년 4월 새 행사', c: 'spring', hot: false } : { label: '새 행사', c: 'spring', hot: between(401, 1031) },
    market: { label: rush ? `${rush.name} 전 빠른 예약` : '명절 전 예약 필수', c: 'holiday', hot: !!rush },
  };
  return { season, snow: season === 'winter', greetEn, greetKo, bg, schoolYear, rush, picks: PICKS, between, md, y };
})();

// 첫 화면 공지 4칸 후보. 날짜에 맞는 것 중 점수(p)가 높은 4개가 보입니다.
function seasonNotices() {
  const S = SEASON, b = S.between, list = [];
  const add = (p, n) => { if (p) list.push({ p, ...n }); };
  const inRange = (from, to) => { const t = `${TODAY.getFullYear()}-${String(TODAY.getMonth() + 1).padStart(2, '0')}-${String(TODAY.getDate()).padStart(2, '0')}`; return t >= from && t <= to; };
  add(inRange('2026-10-01', '2027-05-31') && 90, { c: 'new', tag: '2027 신규 프로그램', title: '이야기모자 · 엉뚱한 과학이야기', text: '2027학년도 새로 선보이는 독서·과학 교재예요. 새 학기 도입 상담도 받고 있어요.', href: 'programs.html#reading', more: '신규 프로그램 보기' });
  add(!inRange('2026-10-01', '2027-05-31') && b(1001, 228) && 72, { c: 'new', tag: `${S.schoolYear}학년도 준비`, title: `${S.schoolYear}학년도 교육 프로그램 상담`, text: '새 학년도 교육과정에 맞는 프로그램을 미리 비교해 보세요. 담당자가 직접 찾아가 안내해 드려요.', href: 'programs.html', more: '교육 프로그램 보기' });
  if (S.rush) { const [, mm, dd] = S.rush.date.split('-').map(Number); add(88, { c: 'holiday', tag: '명절 행사 빠른 예약', title: `${S.rush.name} 맞이 옛장터 행사`, text: `${S.rush.name}(${mm}월 ${dd}일) 전에는 예약이 몰려요. 원하시는 날짜가 있다면 미리 문의해 주세요.`, href: 'events.html#market', more: '옛장터 행사 보기' }); }
  else add(15, { c: 'holiday', tag: '전통 놀이 행사', title: '옛장터 시장놀이', text: '북청사자 놀이, 한약 만들기, 엽전 시장놀이까지. 명절 전에는 예약이 몰리니 미리 문의해 주세요.', href: 'events.html#market', more: '옛장터 행사 보기' });
  add(S.season === 'winter' && 85, { c: 'winter', tag: '겨울 추천 행사', title: '이글루 겨울놀이', text: '이글루 만들기, 빙어낚시, 매운탕 놀이까지. 원 안에서 즐기는 겨울 체험이에요.', href: 'events.html#igloo', more: '이글루 행사 보기' });
  add(b(301, 531) ? 85 : b(601, 731) ? 74 : 0, { c: 'spring', tag: '봄·여름 추천 행사', title: '가드닝 꽃심기 체험', text: '꽃 심기, 딸기 따기, 튤립 포토존까지. 우리 원만의 꽃밭을 만들어 보세요.', href: 'events.html#garden', more: '가드닝 행사 보기' });
  add(b(601, 831) && 86, { c: 'summer', tag: '여름 추천 행사', title: '바다여행 물놀이 체험', text: '해저터널을 지나 바닷속으로! 물 없이 즐기는 시원한 물놀이 체험이에요.', href: 'events.html#sea', more: '바다여행 행사 보기' });
  add(S.season === 'autumn' ? 80 : 20, { c: 'all', tag: '사계절 추천 행사', title: '룰루랄라 감성 캠핑', text: '우쿨렐레 선율, 바비큐 파티, 낚시터 체험까지. 계절 상관없이 즐기는 캠핑 놀이예요.', href: 'events.html#camping', more: '감성 캠핑 보기' });
  // 아이쿡 월별 주문 안내: 아래 ICOOK_ORDERS 에서 오늘 날짜에 맞는 달이 자동으로 나옵니다
  const io = icookOrderNow();
  if (io) add(88, { c: 'cook', tag: '아이쿡 주문 안내', title: `${io.m} 아이쿡 요리 주문 안내`, text: `${io.menu}. 행사일 2주 전 월·화에 주문해 주세요.`, href: 'programs.html#cooking', zoom: io.img, go: `${io.m} 요리활동 아이쿡 주문 안내 알아보러 가기`, more: '주문 안내 보기' });
  // 한정 특가 (얼음 블럭): 판매가 끝나면 on 을 false 로 바꾸면 첫 화면 칸이 사라져요
  const ICE_SALE = { on: true, from: '2026-12-29', to: '2027-12-31' };
  add(ICE_SALE.on && inRange(ICE_SALE.from, ICE_SALE.to) && 86, { c: 'winter', tag: '한정 수량 특가', title: '얼음 블럭 40P 한정 특가', text: '얼음처럼 투명하게 반짝이는 쌓기 블럭 40개. 여름엔 냇가, 겨울엔 이글루로 사계절 활용해요. 동광주동심 특가 260,000원.', href: 'support.html#iceblock', go: '얼음 블럭 한정 특가 보러 가기', more: '특가 보기' });
  // 교구 주문 (두손아이 쇼핑몰, 새 창)
  add(87, { c: 'tools', tag: '교구 주문', title: '한 해 마무리·새 학기 준비, 교구 주문', text: '한 해 마무리부터 새 학기 교실 준비까지, 두손아이 쇼핑몰에서 교재·교구를 한 번에 주문하세요.', href: 'support.html#dooson', order: true, go: '한 해 마무리·새 학기 준비, 교구 주문하기', more: '두손아이 바로가기' });
  add(b(101, 310) ? 82 : b(1201, 1231) ? 70 : 0, { c: '', tag: '새 학기 준비', title: '원복·가방·교재교구 주문', text: '3월 입학 일정에 맞춰 원복과 가방, 교재교구를 미리 준비하세요.', href: 'support.html', more: '원운영상품 보기' });
  add(b(410, 505) ? 84 : b(115, 220) ? 60 : 0, { c: 'gift', tag: b(410, 505) ? '어린이날 선물' : '졸업·수료 선물', title: '동광주동심 추천 선물', text: '아이들이 좋아하는 선물을 미리 준비해 보세요. 가격과 수량은 편하게 문의해 주세요.', href: 'support.html#gifts', more: '추천 선물 보기' });
  add(b(415, 531) && 79, { c: 'family', tag: '가정의 달', title: '부모참여·초청 행사', text: '가정의 달, 부모님과 아이가 함께 웃는 시간을 준비해 드려요.', href: 'parent-education.html', more: '부모교육행사 보기' });
  add(5, { c: '', tag: '언제든 상담', title: '교육 프로그램 상담', text: '원에 맞는 프로그램과 행사를 담당자가 직접 찾아가 안내해 드려요.', href: 'contact.html', more: '상담 문의하기' });
  return list.sort((a, b2) => b2.p - a.p).slice(0, 4);
}

/* 메인 파스텔 카드 4칸: 위 seasonNotices() 에서 오늘 날짜에 맞는 4개를 받아 짧은 글로 보여 줍니다.
   카드 색과 캐릭터는 자리마다 고정이고, 글과 연결만 바뀝니다. */
function quickText(n) {
  const S = SEASON, io = icookOrderNow();
  if (n.zoom) return [`${io.m} 요리활동 아이쿡`, '주문 안내 보기'];
  if (n.order) return [...(S.between(1101, 310) ? ['새 학기 준비', '교구 주문하기'] : ['교재·교구 주문', '주문 요청하기'])];
  const T = { 'programs.html#reading': '2027 신규 프로그램', 'programs.html': `${S.schoolYear}학년도 프로그램`, 'events.html#market': '옛장터 시장놀이', 'events.html#igloo': '이글루 겨울놀이', 'events.html#garden': '가드닝 꽃심기', 'events.html#sea': '바다여행 물놀이', 'events.html#camping': '룰루랄라 감성 캠핑', 'support.html': '원복·가방 준비', 'parent-education.html': '부모참여·초청 행사', 'contact.html': '프로그램 상담', 'support.html#iceblock': '얼음 블럭 한정 특가' };
  return [T[n.href] || n.tag, n.href === 'contact.html' ? '상담 문의하기' : n.href === 'support.html#iceblock' ? '특가 보러 가기' : '알아보러 가기'];
}
function renderQuickCards(box) {
  const look = [['#e3f4db', 'half', 93], ['#ffe3de', 'ball', 112], ['#e1eaff', 'cube', 112], ['#fff1c4', 'tri', 112]];
  // 신규 → 아이쿡 → 교구 → 나머지 순서로, 점수가 높은 4개
  box.innerHTML = seasonNotices().map((n, i) => {
    const [t, go] = quickText(n), [bg, ch, w] = look[i];
    return `<a href="${n.href}" style="background:${bg}"${n.order ? ' data-tool-order' : ''}${n.zoom ? ` data-zoom="${n.zoom}" data-cap="${esc(n.title)}"` : ''}><strong>${esc(t)}</strong><span>${go} →</span><img src="img/char-${ch}.webp" style="width:${w}px" alt=""></a>`;
  }).join('');
}

function applySeason() {
  const S = SEASON;
  // 시간대: 보는 사람의 지금 시각 기준 (낮 · 노을 · 밤). 미리 보기는 주소 끝에 ?time=18 처럼
  const tq = new URLSearchParams(location.search).get('time');
  const hr = tq !== null && tq !== '' && !isNaN(+tq) ? +tq : new Date().getHours();
  // [낮 시작, 노을 시작, 밤 시작] 시각 (계절마다 해 지는 시간에 맞춰)
  const slot = { winter: [7, 16, 18], spring: [6, 17, 19], summer: [6, 18, 20], autumn: [6, 17, 19] }[S.season];
  const tod = hr >= slot[0] && hr < slot[1] ? 'day' : hr >= slot[1] && hr < slot[2] ? 'dusk' : 'night';
  const bgImg = tod === 'night' ? (S.bg === 'xmas' ? 'gen-hero.jpg' : `gen-hero-${S.bg}.jpg`) : `gen-hero-${S.bg}-${tod}.jpg`;
  document.querySelectorAll('.hero').forEach(el => { el.dataset.tod = tod; });
  document.querySelectorAll('.hero-bg').forEach(el => { el.style.backgroundImage = `url(assets/img/${bgImg})`; });
  document.querySelectorAll('.hero .season').forEach(el => { el.innerHTML = `<b>${esc(S.greetEn)}</b> ${esc(S.greetKo)}`; });
  document.body.dataset.season = S.season;
  const box = document.querySelector('[data-notices]');
  if (box && box.dataset.notices === 'card') renderQuickCards(box);
  else if (box) {
    // 바로가기 문구: "○○ 알아보러 가기"처럼 짧고 분명하게
    const GO = { 'programs.html#reading': '2027 신규 프로그램 알아보러 가기', 'programs.html': `${S.schoolYear}학년도 프로그램 알아보러 가기`, 'events.html#market': '옛장터 시장놀이 알아보러 가기', 'events.html#igloo': '이글루 겨울놀이 알아보러 가기', 'events.html#garden': '가드닝 꽃심기 알아보러 가기', 'events.html#sea': '바다여행 물놀이 알아보러 가기', 'events.html#camping': '감성 캠핑 알아보러 가기', 'events.html#costume': '발표회·졸업식 의상 알아보러 가기', 'support.html': '원복·가방·교재교구 알아보러 가기', 'parent-education.html': '부모참여·초청 행사 알아보러 가기', 'contact.html': '상담 문의하러 가기' };
    box.innerHTML = seasonNotices().map((n, i) => {
      const ic = ''; const tg = n.tag;
      const go = n.go || GO[n.href] || `${tg} 알아보러 가기`;
      return `
      <a class="notice rv ${n.c}${i === 0 ? ' first' : ''}" href="${n.href}"${n.ext ? ' target="_blank" rel="noopener"' : ''}${n.order ? ' data-tool-order' : ''}${n.zoom ? ` data-zoom="${n.zoom}" data-cap="${esc(n.title)}"` : ''}>
        <span class="ic">${ic}</span>
        <span class="tag">${esc(tg)}</span>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.text)}</p>
        <span class="more">${n.more} →</span>
        <span class="go"><b>${esc(go)}</b><i>→</i></span>
      </a>`;
    }).join('');
  }
}

/* ---------- 자료실 ----------
   · 프롬프트 메이커: 비밀번호를 넣으면 새 창으로 열림
   · RES_DOCS: 자료 묶음. pages 는 쪽 그림, pdf 는 내려받기 파일 */
const PROMPT_MAKER = { url: 'https://empower-promptmaker1.netlify.app/', pass: '2187' };
const RES_DOCS = [
  { id: 'ot-proposal', t: '2027학년도 오리엔테이션 제안서', sub: 'AI시대, 실력 있는 원은 OT부터 다릅니다', by: '임파워먼트연구소',
    text: '신입·재원·예비 부모님이 모두 안심하는 체험형 오리엔테이션 제안서예요. 4가지 OT 컨셉과 진행 순서, 영상·음원, 컨셉별 키트, 2027 연간 운영까지 담았어요.',
    tags: ['무럭무럭 마을', '우리원 집들이', '나는야 꼬마 능력자', '두근두근 러닝 페스티벌'],
    pages: Array.from({ length: 13 }, (_, i) => `assets/docs/ot2027/ot-proposal-${i + 1}.jpg`), pdf: 'assets/docs/ot2027/2027-ot-proposal.pdf' },
  { id: 'headline', t: 'AI시대 끝까지 남는 실력, 배움의 헤드라인', sub: 'AI 시대, 아이들에게 정말 필요한 네 가지 배움', by: '임파워먼트연구소',
    text: '올해 OT 컨셉 네 가지가 왜 필요한지, 연구 근거와 함께 정리한 자료예요. 부모님 설명회나 원장님 인사말을 준비할 때 참고하기 좋아요.',
    tags: ['#함께 [연결]', '#평생 [배움]', '#나를 [이해]', '#깊이 [생각]'],
    pages: Array.from({ length: 8 }, (_, i) => `assets/docs/ot2027/headline-${i + 1}.jpg`), pdf: 'assets/docs/ot2027/ai-headline.pdf' },
];
function renderResources() {
  const box = document.querySelector('[data-res-docs]');
  if (box) box.innerHTML = RES_DOCS.map(d => `
    <article class="res-doc rv">
      <button class="res-cover" data-res-open="${d.id}" aria-label="${esc(d.t)} 넘겨 보기"><img src="${d.pages[0]}" alt="${esc(d.t)} 표지" loading="lazy"><span>${d.pages.length}쪽 · 눌러서 넘겨 보기</span></button>
      <div class="res-bd"><small>${esc(d.by)}</small><h3>${esc(d.t)}</h3><p class="res-sub">${esc(d.sub)}</p><p>${esc(d.text)}</p>
        <div class="res-tags">${d.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="res-btns"><button class="btn btn-navy" data-res-open="${d.id}">자료 넘겨 보기</button><a class="btn btn-line" href="${d.pdf}" target="_blank" rel="noopener" download>PDF 내려받기</a></div>
      </div>
    </article>`).join('');
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-res-open]');
    if (o) { e.preventDefault(); const d = RES_DOCS.find(x => x.id === o.dataset.resOpen); if (d) window.dsViewer.gallery(d.pages.map((p, i) => ({ src: p, cap: `${d.t} · ${i + 1}쪽` })), 0); return; }
    const pm = e.target.closest('[data-prompt-maker]');
    if (pm) {
      e.preventDefault();
      const go = () => {
        const w = window.open(PROMPT_MAKER.url, '_blank');
        if (w) { try { w.opener = null; } catch (x) {} document.querySelector('.viewer.open .vx')?.click(); }
        else window.dsViewer.panel(`<h4>프롬프트 메이커</h4><p class="vp-note">아래 버튼을 누르면 새 창으로 열려요.</p><a class="btn btn-navy" style="width:100%;justify-content:center" href="${PROMPT_MAKER.url}" target="_blank" rel="noopener">프롬프트 메이커 열기 ↗</a>`);
      };
      // 들어갈 때마다 비밀번호를 묻습니다 (기억하지 않음)
      askPassword({ title: '프롬프트 메이커', note: '프롬프트 메이커는 비밀번호를 입력하신 뒤 쓰실 수 있어요.', pass: PROMPT_MAKER.pass, key: '', done: go });
    }
  });
}

/* ---------- 교구 주문 요청서 ----------
   두손아이에서 품목을 고른 뒤, 그 목록을 담당자에게 보내는 창입니다.
   (두손아이에서 바로 결제하지 않고 동광주동심을 통해 주문하도록 안내) */
const DOOSON_URL = 'https://dooson-i.com/';
function openToolOrder() {
  const touch = window.matchMedia('(pointer:coarse)').matches;
  // 받을 담당자: 이선희 실장 대신 사무실 (문자는 휴대폰 담당자에게만 보낼 수 있어요)
  const OFFICE = { name: '사무실', role: '', tel: '062-673-2187', tel2: '061-802-2187', office: true };
  const toWho = [...(SITE.staff || []).filter(s => s.name !== '이선희'), OFFICE];
  const opts = toWho.map((s, i) => `<option value="${i}">${s.office ? `사무실 ${esc(s.tel)} (${esc(s.tel2)})` : `${esc(s.name)} ${esc(s.role)} (${esc(s.tel)})`}</option>`).join('');
  window.dsViewer.panel(`<div class="to-pop"><h4>교구 주문 요청</h4>
    <p class="vp-note">교구 주문은 <b>동광주동심 담당자를 통해</b> 진행돼요. 두손아이 쇼핑몰에서 품목을 골라 보내 주시면, 확인 후 주문을 도와드립니다.</p>
    <ol class="to-steps">
      <li><b>품목 고르기</b><span>두손아이에서 원하시는 교구의 상품번호(예: DS279112)와 이름, 수량을 적어 두세요.</span><a class="to-mall" href="${DOOSON_URL}" target="_blank" rel="noopener">두손아이 쇼핑몰 열기 ↗</a></li>
      <li><b>담당자에게 보내기</b><span>아래 요청서에 품목을 적어 담당자에게 보내 주세요.</span></li>
      <li><b>확인 후 주문</b><span>담당자가 품목과 가격을 확인해 연락드리고 주문을 진행해요.</span></li>
    </ol>
    <p class="to-warn">쇼핑몰에서 바로 결제하지 마시고, 고르신 품목을 담당자에게 먼저 보내 주세요.</p>
    <form class="to-form">
      <label>원 이름<input name="org" placeholder="예) 햇살어린이집" autocomplete="organization"></label>
      <label>연락처<input name="tel" placeholder="예) 010-0000-0000" inputmode="tel" autocomplete="tel"></label>
      <label>품목 (상품번호 · 이름 · 수량)<textarea name="items" rows="4" placeholder="예) DS279112 우리반이야기놀이종합세트 1개&#10;DS227184 젤리듀젤리블록스어드밴스200p 2개"></textarea></label>
      <label>받을 담당자<select name="who"><option value="">평소 연락하시는 담당자를 골라 주세요</option>${opts}</select></label>
      <p class="to-err" hidden></p>
      <div class="to-btns">
        ${touch ? '<button type="button" data-send="sms" class="to-main">문자로 보내기</button>' : ''}
        <button type="button" data-send="copy"${touch ? '' : ' class="to-main"'}>내용 복사 (카톡에 붙여 넣기)</button>
        <button type="button" data-send="mail">메일로 보내기</button>
      </div>
      <p class="to-ok" hidden></p>
    </form></div>`, el => {
    const f = el.querySelector('form'), err = el.querySelector('.to-err'), ok = el.querySelector('.to-ok');
    const msg = () => {
      const v = n => f.elements[n].value.trim();
      return `[교구 주문 요청]\n원 이름: ${v('org') || '-'}\n연락처: ${v('tel') || '-'}\n품목:\n${v('items')}\n\n(동광주동심 홈페이지에서 보냄)`;
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-send]'); if (!b) return;
      err.hidden = true; ok.hidden = true;
      if (!f.elements.items.value.trim()) { err.textContent = '품목을 적어 주세요.'; err.hidden = false; f.elements.items.focus(); return; }
      const s = toWho[f.elements.who.value];
      const kind = b.dataset.send, body = msg();
      if (kind === 'sms') {
        if (!s) { err.textContent = '받을 담당자를 골라 주세요.'; err.hidden = false; f.elements.who.focus(); return; }
        if (s.office) { err.textContent = '사무실 전화로는 문자를 받을 수 없어요. 담당자를 고르시거나 "내용 복사"나 "메일로 보내기"를 이용해 주세요.'; err.hidden = false; return; }
      } else if (kind === 'copy') {
        const done = () => { if (s && s.office) ok.innerHTML = `복사했어요. <a href="${SITE.kakao}" target="_blank" rel="noopener">동광주동심 카카오톡 채널</a> 대화창에 붙여 넣어 보내 주세요.`; else ok.textContent = `복사했어요. ${s ? s.name + ' ' + s.role + '님' : '담당자'} 카카오톡 대화창에 붙여 넣어 보내 주세요.`; ok.hidden = false; };
        (navigator.clipboard ? navigator.clipboard.writeText(body) : Promise.reject()).then(done).catch(() => {
          const ta = document.createElement('textarea'); ta.value = body; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (x) { err.textContent = '복사가 안 돼요. 문자나 메일로 보내 주세요.'; err.hidden = false; }
          ta.remove();
        });
      } else {
        const subj = `[교구 주문 요청] ${f.elements.org.value.trim()}${s ? (s.office ? ' (사무실)' : ' (' + s.name + ' ' + s.role + ' 담당)') : ''}`;
        location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
      }
    });
  });
}
function bindToolOrder() {
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-tool-order]'); if (!a) return;
    e.preventDefault(); e.stopPropagation();
    openToolOrder();
  }, true);
}
/* ---------- 맨 위 소식 띠: 다음 아이쿡 주문일까지 남은 날 ----------
   ICOOK_ORDERS 의 orders(주문 시작일, 주문 마지막 날, 요리활동 날)를 보고 날마다 저절로 바뀝니다.
   주문일이 남아 있지 않으면 띠가 나오지 않습니다. × 를 누르면 그날 하루 숨깁니다. */
function newsBar() {
  const top = document.querySelector('header.top'); if (!top) return;
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = ymd(TODAY);
  try { if (localStorage.getItem('ds-news-x') === today) return; } catch (e) {}
  const all = ICOOK_ORDERS.flatMap(o => (o.orders || []).map(([s, e, ev]) => ({ s, e, ev, img: o.img, m: o.m })));
  const nx = all.filter(x => x.e >= today).sort((a, b) => a.s < b.s ? -1 : 1)[0]; if (!nx) return;
  const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const wk = '일월화수목금토', md = s => { const d = day(s); return `${d.getMonth() + 1}월 ${d.getDate()}일(${wk[d.getDay()]})`; };
  const left = Math.round((day(nx.s) - day(today)) / 864e5);
  let tag, msg;
  if (left > 0) { tag = `D-${left}`; msg = `<b>${nx.ev} 요리활동분</b> 아이쿡 마감이 <b>${nx.s === nx.e ? md(nx.s) : `${md(nx.s)}~${md(nx.e).replace(/^\d+월 /, '')}`}</b>이에요`; }
  else if (today < nx.e) { tag = '주문 중'; msg = `<b>${nx.ev} 요리활동분</b> 아이쿡 마감이 <b>${md(nx.e)}</b>까지예요`; }
  else { tag = '오늘 마감'; msg = `<b>${nx.ev} 요리활동분</b> 아이쿡 마감이 <b>오늘</b>이에요`; }
  const bar = document.createElement('div'); bar.className = 'news-bar' + (left <= 0 ? ' now' : '');
  bar.innerHTML = `<div class="nb-in"><img src="img/char-ball.webp" alt=""><span class="nb-tag">${tag}</span><span class="nb-msg">${msg}</span><button type="button" class="nb-go" data-zoom="${nx.img}" data-cap="${esc(nx.m)} 아이쿡 주문 안내">주문표 보기 →</button><button type="button" class="nb-x" aria-label="오늘 하루 소식 숨기기">×</button></div>`;
  top.insertAdjacentElement('afterend', bar);
  bar.querySelector('.nb-x').onclick = () => { try { localStorage.setItem('ds-news-x', today); } catch (e) {} bar.remove(); };
}
/* ---------- 첫 화면 캐릭터: 마우스를 올리거나 누르면 통 튀고, 가끔 혼자 뛰기도 합니다 ---------- */
function castPlay() {
  const cast = document.querySelector('.hero .cast'); if (!cast) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const kids = [...cast.children], groups = [];
  kids.forEach((el, i) => { if (el.tagName !== 'IMG' || el.classList.contains('season-item')) return;
    const g = [el]; const sh = kids[i - 1]; if (sh && sh.tagName === 'I') g.push(sh);
    for (let j = i + 1; j < kids.length && kids[j].classList.contains('season-item'); j++) g.push(kids[j]);
    groups.push(g); });
  const hop = g => { if (g[0].classList.contains('hop')) return; g.forEach(el => el.classList.add('hop'));
    setTimeout(() => g.forEach(el => el.classList.remove('hop')), 750); };
  cast.style.pointerEvents = 'auto';
  groups.forEach(g => { g[0].style.cursor = 'pointer'; g[0].addEventListener('pointerenter', () => hop(g)); g[0].addEventListener('click', () => hop(g)); });
  setInterval(() => { if (document.hidden) return; hop(groups[Math.floor(Math.random() * groups.length)]); }, 4200);
}/* ---------- 첫 화면 팝업: 이번 달 아이쿡 주문 안내 ----------
   '하루 동안 보지 않기'를 누르면 24시간 동안 안 뜹니다. (DAYS 숫자로 날 수 조정)
   다음 달 안내로 바뀌면(ICOOK_ORDERS) 다시 뜹니다. */
function icookPopup() {
  if (here !== 'index.html') return;
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, t = ymd(TODAY);
  // 지금 주문할 수 있는 달: 안내 기간 안이고, 그 달 주문 마감이 아직 남은 것 (1월 1일부터는 1월분·2월분 함께)
  let list = ICOOK_ORDERS.filter(o => (o.pop || o.from) <= t && t <= o.to && (!o.orders || o.orders.some(x => x[1] >= t)));
  if (!list.length) { const one = icookOrderNow(); if (!one) return; list = [one]; }
  const key = 'ds-pop-icook-' + list.map(o => o.from).join('+'), DAYS = 1;
  try { const until = +(localStorage.getItem(key) || 0), left = until - Date.now(); if (left > 0 && left <= DAYS * 864e5) return; } catch (e) {} // 예전에 일주일로 눌러 둔 것은 다시 뜸
  const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const wk = '일월화수목금토', md = s => { const d = day(s); return `${d.getMonth() + 1}월 ${d.getDate()}일(${wk[d.getDay()]})`; };
  const due = o => { const x = (o.orders || []).find(r => r[1] >= t); if (!x) return '';
    const when = x[1] === t ? '오늘' : x[0] <= t ? `${md(x[1])}까지` : x[0] === x[1] ? md(x[0]) : `${md(x[0])}~${md(x[1]).replace(/^\d+월 /, '')}`;
    return `<b>${esc(x[2])} 요리활동분</b> 마감 ${when}`; };
  const two = list.length > 1, names = list.map(o => o.m).join('·');
  const w = document.createElement('div');
  w.className = 'ds-pop';
  w.innerHTML = `<div class="ds-pop-box" role="dialog" aria-label="${esc(names)} 아이쿡 주문 안내">
      <div class="ds-pop-head"><span>${esc(names)} 요리활동</span><b>아이쿡 주문 안내</b>${two ? `<em>${esc(list[1].m)}분도 지금 미리 주문할 수 있어요</em>` : ''}</div>
      ${two ? `<div class="ds-pop-tabs" role="tablist">${list.map((o, i) => `<button type="button" role="tab" data-pop-tab="${i}" class="${i ? '' : 'on'}" aria-selected="${!i}">${esc(o.m)}분</button>`).join('')}</div>` : ''}
      ${list.map((o, i) => `<div class="ds-pop-pane" data-pop-pane="${i}"${i ? ' hidden' : ''}>
        ${due(o) ? `<p class="ds-pop-due">${due(o)}</p>` : ''}
        <button class="ds-pop-img" data-zoom="${o.img}" data-cap="${esc(o.m)} 아이쿡 주문 안내"><img src="${o.img}" alt="${esc(o.m)} 아이쿡 주문 안내표"></button></div>`).join('')}
      ${typeof ICOOK_EVENT !== 'undefined' ? `<button type="button" class="ds-pop-ev" data-pop-ev><span class="t">상시 이벤트</span><span class="m">${ICOOK_EVENT.items.map(x => `${esc(x.name)} <b>${esc(x.price)}</b>`).join(' · ')}</span><span class="g">보기 →</span></button>` : ''}
      <div class="ds-pop-act"><p>그림을 누르면 크게 볼 수 있어요</p><a href="programs.html#cooking">아이쿡 자세히 보기 →</a></div>
      <div class="ds-pop-foot"><button data-pop-week>하루 동안 보지 않기</button><button data-pop-x>닫기 ✕</button></div>
    </div>`;
  const close = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 250); };
  w.addEventListener('click', e => {
    const tb = e.target.closest('[data-pop-tab]');
    if (tb) { w.querySelectorAll('[data-pop-tab]').forEach(b => { const on = b === tb; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      w.querySelectorAll('[data-pop-pane]').forEach(p => { p.hidden = p.dataset.popPane !== tb.dataset.popTab; }); return; }
    if (e.target.closest('[data-pop-ev]')) { close(); window.dsViewer.gallery(ICOOK_EVENT.pics, 0); return; }
    if (e.target === w || e.target.closest('[data-pop-x]')) close();
    else if (e.target.closest('[data-pop-week]')) { try { localStorage.setItem(key, String(Date.now() + DAYS * 864e5)); } catch (x) {} close(); }
    else if (e.target.closest('[data-zoom]')) setTimeout(close, 50);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && w.isConnected) close(); });
  setTimeout(() => { document.body.appendChild(w); requestAnimationFrame(() => w.classList.add('on')); }, 700);
}

/* ---------- 파비콘(브라우저 탭 아이콘) ---------- */
function addFavicon() {
  const l = document.createElement('link'); l.rel = 'icon'; l.href = 'assets/img/logo-mark.png'; document.head.appendChild(l);
}

const esc = (s = '') => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nl = (s = '') => esc(s).replace(/\n/g, '<br>');
const ageText = (it) => it.age ? `만${it.age[0]}세~만${it.age[1]}세` : (it.step || '전 연령');

/* ---------- 프로그램 (메인 바로가기 / 흐르는 띠 / 프로그램 페이지) ---------- */
function renderProgramBits() {
  if (typeof PROGRAM_GROUPS === 'undefined') return;
  document.querySelectorAll('[data-program-shots]').forEach(box => {
    box.innerHTML = PROGRAM_GROUPS.map(g => `
      <a class="shot tile rv" href="programs.html#${g.id}" style="--c:${g.color}"><img src="${g.img}" alt="${esc(g.name)} 프로그램" loading="lazy">
        <b>${esc(g.name)}<small>${g.items.map(i => esc(i.name)).slice(0, 3).join(' · ')}${g.items.length > 3 ? ' 외' : ''}</small></b><span class="go">↗</span></a>`).join('');
  });
  document.querySelectorAll('[data-program-pins]').forEach(box => {
    box.innerHTML = PROGRAM_GROUPS.map(g => `<a href="programs.html#${g.id}">${esc(g.name)}</a>`).join('');
  });
  document.querySelectorAll('[data-program-ticker]').forEach(box => {
    const one = PROGRAM_GROUPS.flatMap(g => g.items.map(i => i.img ? `<a class="tk-logo" href="programs.html#${g.id}" title="${esc(i.name)}"><img src="${i.img}" alt="${esc(i.name)}"></a>` : `<span>${g.icon} ${esc(i.name)}</span>`)).join('');
    box.innerHTML = one + one;
  });
  document.querySelectorAll('[data-program-count]').forEach(e => { e.textContent = PROGRAM_GROUPS.reduce((n, g) => n + g.items.length, 0) + '종'; });
  document.querySelectorAll('[data-group-count]').forEach(e => { e.textContent = PROGRAM_GROUPS.length + '개 영역'; });

  const page = document.querySelector('[data-programs]');
  if (!page) return;
  const isInfant = it => !it.age || it.age[0] <= 2;
  const isKid = it => !it.age || it.age[1] >= 3;
  page.innerHTML = `
    <div class="pg-bar">
      <div class="pg-cats">${PROGRAM_GROUPS.map(g => `<a href="#${g.id}" style="--c:${g.color}"><img src="img/prog-${g.id}.webp" alt="">${esc(g.name)}</a>`).join('')}</div>
      <div class="filters pg-age">
        <button class="on" data-age="all">전체 연령</button>
        <button data-age="infant">영아 (만0~2세)</button>
        <button data-age="kid">유아 (만3~5세)</button>
      </div>
    </div>
    ${PROGRAM_GROUPS.map(g => `
    <div class="pg-group rv" id="${g.id}" style="--c:${g.color}">
      <div class="pg-head">
        <img src="${g.img}" alt="${esc(g.name)}" loading="lazy">
        <div><h3>${esc(g.name)} 프로그램 <small>${g.items.length}종</small></h3><p>${esc(g.desc)}</p></div>
      </div>
      <div class="pg-items">
        ${g.items.map(it => `
        <div class="pg-item" data-infant="${isInfant(it)}" data-kid="${isKid(it)}">
          <div class="pg-logo">${it.img ? `<img src="${it.img}" alt="${esc(it.name)} 로고" loading="lazy">` : `<em>${esc(it.name)}</em>`}</div>
          <div class="pg-meta"><div><b>${esc(it.name)}</b>${it.sub ? `<small>${esc(it.sub)}</small>` : ''}<span class="age">${ageText(it)}</span>${it.badge ? `<span class="badge">${esc(it.badge)}</span>` : ''}${it.isNew ? `<span class="badge new">2027 신규</span>` : ''}</div>
          <a class="ask" data-kakao href="#">문의</a></div>
          ${matChips(it.name)}
          ${pointsOf(it.name)}
        </div>`).join('')}
      </div>
    </div>`).join('')}`;
  page.querySelectorAll('[data-age]').forEach(b => b.addEventListener('click', () => {
    const a = b.dataset.age;
    page.querySelectorAll('[data-age]').forEach(x => x.classList.toggle('on', x === b));
    page.querySelectorAll('.pg-item').forEach(it => { it.style.display = (a === 'all' || it.dataset[a] === 'true') ? '' : 'none'; });
    page.querySelectorAll('.pg-group').forEach(gr => { gr.style.display = [...gr.querySelectorAll('.pg-item')].some(i => i.style.display !== 'none') ? '' : 'none'; });
  }));
}

/* ---------- 행사 (영상 카드 / 사진 카드) ---------- */
// 지금 계절 추천 행사(hot)를 맨 앞으로, 나머지는 원래 순서
function seasonOrder(items) {
  const hot = it => !!(it.anchor && SEASON.picks[it.anchor] && SEASON.picks[it.anchor].hot);
  return [...items.filter(hot), ...items.filter(it => !hot(it))];
}

function eventCard(it, g) {
  const meta = `${it.age ? `<span>${esc(it.age)}</span>` : ''}${it.tag ? `<span>${esc(it.tag)}</span>` : ''}`;
  let media = '';
  if (it.yt) media = `<button class="ev-media vid" data-yt="${it.yt}" data-title="${esc(it.title)}" aria-label="${esc(it.title)} 영상 보기"><img src="https://i.ytimg.com/vi/${it.yt}/hqdefault.jpg" alt="" loading="lazy"><span class="play">▶</span></button>`;
  else if (it.img) media = `<button class="ev-media pic" data-zoom="${it.img}" data-cap="${esc(it.title)}"><img src="${it.img}" alt="${esc(it.title)}" loading="lazy"></button>`;
  else if (it.gallery && it.lead) { const G = it.gallery, more = G.length - 5; media = `<div class="ev-gal lead">${G.map((s, k) => `<button data-zoom="${s}" data-group="${esc(it.title)}" data-cap="${esc(it.title)}"${k > 4 ? ' hidden data-keep' : ''}${k === 4 && more > 0 ? ` data-more="+${more}"` : ''}><img src="${s}" alt="${k ? '' : esc(it.title) + ' 행사 모습'}" loading="lazy"></button>`).join('')}</div>`; }
  else if (it.gallery) media = `<div class="ev-gal">${it.gallery.map(s => `<button data-zoom="${s}" data-group="${esc(it.title)}" data-cap="${esc(it.title)}"><img src="${s}" alt="" loading="lazy"></button>`).join('')}</div>`;
  const pk = (it.anchor && SEASON.picks[it.anchor]) || (it.pick ? { label: it.pick, c: 'winter', hot: true } : null);
  return `
  <article class="ev-card rv${pk && pk.hot ? ' pick' : ''}" data-tag="${esc(it.tag || '')}"${it.anchor ? ` id="${esc(it.anchor)}"` : ''}>
    ${pk ? `<span class="ev-pick c-${pk.c}">${esc(pk.label)}</span>` : ''}${media}
    <div class="bd">
      ${meta ? `<div class="tags">${meta}</div>` : ''}
      <h3>${esc(it.title)}</h3>
      ${it.sub ? `<p class="sub">${esc(it.sub)}</p>` : ''}
      ${it.desc ? `<p>${nl(it.desc)}</p>` : ''}
      ${it.materials ? `<p class="mat"><b>구성</b> ${esc(it.materials)}</p>` : ''}
      ${it.info && it.info.length ? `<ul class="info">${it.info.map(i => { const [k, ...v] = i.split(':'); return `<li><b>${esc(k)}</b>${esc(v.join(':'))}</li>`; }).join('')}</ul>` : ''}
      ${it.note ? `<p class="nt">※ ${esc(it.note)}</p>` : ''}
      ${it.yt ? `<a class="yt-link" href="https://www.youtube.com/watch?v=${it.yt}" target="_blank" rel="noopener">유튜브에서 보기 ↗</a>` : ''}
    </div>
  </article>`;
}
function renderEvents() {
  if (typeof EVENT_GROUPS === 'undefined') return;
  document.querySelectorAll('[data-events]').forEach(box => {
    const ids = box.dataset.events.split(',');
    const gs = ids.map(id => EVENT_GROUPS.find(g => g.id === id)).filter(Boolean);
    const tabs = gs.length > 1;
    box.innerHTML = (tabs ? `<div class="filters ev-tabs">${gs.map((g, i) => `<button class="${i ? '' : 'on'}" data-tab="${g.id}">${esc(g.title)} <small>${g.items.length}</small></button>`).join('')}</div>` : '')
      + gs.map((g, i) => `<div class="ev-grid" data-pane="${g.id}" ${tabs && i ? 'hidden' : ''}>${seasonOrder(g.items).map(it => eventCard(it, g)).join('')}</div>`).join('');
    box.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
      box.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
      box.querySelectorAll('[data-pane]').forEach(p => { p.hidden = p.dataset.pane !== b.dataset.tab; p.querySelectorAll('.rv').forEach(e => e.classList.add('in')); });
    }));
    if (box.dataset.tagFilter !== undefined) {
      const tags = [...new Set(gs.flatMap(g => g.items.map(i => i.tag)).filter(Boolean))];
      const bar = document.createElement('div'); bar.className = 'filters';
      bar.innerHTML = `<button class="on" data-t="">전체</button>` + tags.map(t => `<button data-t="${esc(t)}">${esc(t)}</button>`).join('');
      box.prepend(bar);
      bar.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        bar.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
        box.querySelectorAll('.ev-card').forEach(c => { c.style.display = (!b.dataset.t || c.dataset.tag === b.dataset.t) ? '' : 'none'; });
      }));
    }
  });
}

/* ---------- 의상 카탈로그 ---------- */
const COSTUME = [
  { name: '댄스의상', pages: [3, 6] }, { name: '표현율동의상', pages: [7, 9] }, { name: '스포츠율동의상', pages: [10, 10] },
  { name: '세계민속의상', pages: [11, 12] }, { name: '캐롤합창의상', pages: [13, 13] }, { name: '클래식의상', pages: [14, 17] },
  { name: '대한민국의상', pages: [18, 21] }, { name: '캐릭터의상', pages: [22, 32] }, { name: '동물의상', pages: [33, 36] },
];
function renderCostume() {
  const box = document.querySelector('[data-costume]');
  if (!box) return;
  const pg = n => `assets/img/costume/p${String(n).padStart(2, '0')}.jpg`;
  const range = ([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  box.innerHTML = `
    <div class="filters"><button class="on" data-c="all">전체 보기</button>${COSTUME.map((c, i) => `<button data-c="${i}">${String(i + 1).padStart(2, '0')} ${c.name}</button>`).join('')}</div>
    <div class="cos-grid">
      <button class="cos" data-c="cover" data-zoom="${pg(1)}" data-group="costume" data-cap="동광주동심 무대의상"><img src="${pg(1)}" alt="카탈로그 표지" loading="lazy"><span>표지</span></button>
      ${COSTUME.map((c, i) => range(c.pages).map(n => `<button class="cos" data-c="${i}" data-zoom="${pg(n)}" data-group="costume" data-cap="${c.name} · ${n}쪽"><img src="${pg(n)}" alt="${c.name}" loading="lazy"><span>${c.name}</span></button>`).join('')).join('')}
    </div>`;
  box.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    box.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
    box.querySelectorAll('.cos').forEach(c => { c.style.display = (b.dataset.c === 'all' || c.dataset.c === b.dataset.c) ? '' : 'none'; });
  }));
}


/* ---------- 프로그램 자료 (카탈로그 · 리플렛 · 연간계획안 · 영상 · 사이트) ---------- */
const MAT_TYPES = [
  ['order', '', '주문 안내'], ['event', '', '상시 이벤트'], ['catalog', '', '카탈로그'], ['leaflet', '', '리플렛'], ['plan', '', '연간계획안'], ['video', '▶', '홍보영상'],
];
// 아이쿡 카드에 이번 달 주문 안내 버튼을 따로 붙임
(function () {
  if (typeof PROGRAM_MATERIALS === 'undefined' || !PROGRAM_MATERIALS['아이쿡']) return;
  const o = icookOrderNow(); if (!o) return;
  const m = PROGRAM_MATERIALS['아이쿡'];
  m.order = [{ t: `${o.m} 아이쿡 주문 안내 (요리활동 일정)`, pages: [o.img] }];
  m.labels = Object.assign({}, m.labels, { order: `${o.m} 주문 안내` });
  if (typeof ICOOK_EVENT !== 'undefined') { m.event = ICOOK_EVENT.pics.map(x => ({ t: x.cap, img: x.src })); m.labels.event = '상시 이벤트 (' + ICOOK_EVENT.items.map(x => x.name).join('·') + ')'; }
})();function matOf(name) { return (typeof PROGRAM_MATERIALS !== 'undefined' && PROGRAM_MATERIALS[name]) || null; }
function matChips(name, withSite = true) {
  const m = matOf(name); if (!m) return '';
  const chips = MAT_TYPES.filter(([k]) => m[k] && m[k].length)
    .map(([k, ic, label]) => `<button type="button" class="mc mc-${k}" data-mat="${k}" data-prog="${esc(name)}">${(m.labels && m.labels[k]) || label}${m[k].length > 1 ? ` <small>${m[k].length}</small>` : ''}</button>`);
  if (withSite && m.site) chips.push(`<a class="mc mc-site" href="${m.site.url}" target="_blank" rel="noopener" title="${esc(m.site.name)}">↗ 공식 사이트</a>`);
  return chips.length ? `<div class="pg-mat">${chips.join('')}</div>` : '';
}
function pointsOf(name) {
  const p = typeof PROGRAM_POINTS !== 'undefined' && PROGRAM_POINTS[name];
  if (!p) return '';
  const lead = Array.isArray(p) ? '' : p.lead, pts = Array.isArray(p) ? p : (p.points || []);
  return `<div class="pg-sum">${lead ? `<p class="pg-lead">${esc(lead)}</p>` : ''}${pts.length ? `<ul class="pg-points">${pts.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}</div>`;
}
function planUnlocked() { try { return sessionStorage.getItem('ds-plan') === 'ok'; } catch (e) { return false; } }
function openMatItem(it, kind, all) {
  const V = window.dsViewer;
  if (it.pages || it.img) {
    const src = all.filter(x => x.pages || x.img);
    const pics = src.flatMap(x => (x.pages || [x.img]).map((p, i, a) => ({ src: p, cap: x.t + (a.length > 1 ? ` · ${i + 1}쪽` : '') })));
    const first = pics.findIndex(p => p.src === (it.pages || [it.img])[0]);
    V.gallery(pics, Math.max(0, first)); return;
  }
  if (it.yt) { V.youtube(it.yt, it.t); return; }
  if (kind === 'video') { V.video(it.f, it.t); return; }
  const pg = pdfGallery(it.f, it.t); if (pg) { V.gallery(pg, 0); return; }
  window.open(it.f, '_blank', 'noopener');
}
function openMat(kind, name) {
  const m = matOf(name); if (!m || !m[kind]) return;
  const items = m[kind], label = (m.labels && m.labels[kind]) || (MAT_TYPES.find(t => t[0] === kind) || [])[2] || '';
  if (kind === 'leaflet') { openMatItem(items[0], kind, items); return; }
  if (items.length === 1 && kind !== 'plan') { openMatItem(items[0], kind, items); return; }
  window.dsViewer.panel(`<h4>${esc(name)} ${label}</h4>${kind === 'plan' ? '<p class="vp-note">연간계획안은 원 운영 참고용 자료입니다.</p>' : ''}<div class="vp-list">${items.map((it, i) => `<button type="button" data-mi="${i}">${esc(it.t)}</button>`).join('')}</div>`, el => {
    el.querySelectorAll('[data-mi]').forEach(b => b.addEventListener('click', () => openMatItem(items[+b.dataset.mi], kind, items)));
  });
}
/* ---------- 문의 창: 상담·문의 버튼을 누르면 담당자 4명 연락처(전화·문자)가 뜨는 창 ---------- */
function openAsk(title) {
  const staff = (SITE.staff || []).map(s => `<li class="c-${s.color}"><span><small>${esc(s.role)}</small> ${esc(s.name)}<em>${esc(s.tel)}</em></span><span class="ask-btns"><a href="${telHref(s.tel)}">전화</a><a href="sms:${s.tel.replace(/[^0-9]/g, '')}">문자</a></span></li>`).join('');
  window.dsViewer.panel(`<div class="ask-pop"><h4>${esc(title || '담당자 상담')}</h4><p class="vp-note">담당자에게 직접 전화나 문자, 카카오톡으로 연락 주세요. 빠르게 안내해 드립니다.</p>
    <ul class="vp-ask">${staff}</ul>
    <p class="ask-tip">카카오톡 상담은 담당자 번호를 휴대폰에 저장하신 뒤 메시지를 보내 주세요.</p>
    <p class="ask-office">사무실 <a href="${telHref(SITE.office)}">${esc(SITE.office)}</a></p></div>`);
}
function bindAsk() {
  const clean = t => t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').replace(/\s+/g, ' ').trim();
  document.addEventListener('click', e => {
    const a = e.target.closest('a,button');
    if (!a || a.closest('.vpanel')) return;
    const label = clean(a.textContent || '');
    // 상담 버튼(data-ask, data-kakao)과 '문의'라고 적힌 짧은 버튼은 담당자 연락처 창을 띄움
    const isAsk = a.hasAttribute('data-ask') || a.hasAttribute('data-kakao') || (label.includes('문의') && label.length <= 12 && /(^|\/)contact\.html$/.test(a.getAttribute('href') || ''));
    if (!isAsk) return;
    e.preventDefault();
    // 어떤 항목의 문의인지 제목에 보여 주기
    const item = a.closest('.pg-item, .gift-card, .ev-card, .card');
    const name = item && item.querySelector('b, h4, h3');
    const title = a.dataset.askTitle ? a.dataset.askTitle : name && !a.classList.contains('chcard') ? `${clean(name.textContent)} 문의` : (label.includes('문의') && label.length <= 12 ? label : '담당자 상담');
    document.querySelector('[data-close-menu]')?.click();
    openAsk(title);
  }, true);
}

function askPlanPassword(done) {
  askPassword({ title: '연간계획안', note: '연간계획안은 비밀번호를 입력하신 뒤 보실 수 있어요.', pass: typeof PLAN_PASSWORD !== 'undefined' ? PLAN_PASSWORD : '', key: 'ds-plan', done });
}
/* 비밀번호 창 (연간계획안 · 자료실 프롬프트 메이커 공통) */
function askPassword(o) {
  // 비밀번호 문의 담당자 (이름을 바꾸면 순서·사람이 바뀝니다)
  const askNames = ['박성혁', '김용석', '이선희'];
  const askList = askNames.map(n => (SITE.staff || []).find(s => s.name === n)).filter(Boolean)
    .map(s => `<li><span>${esc(s.name)} ${esc(s.role)}</span><a href="${telHref(s.tel)}">${esc(s.tel)}</a></li>`).join('');
  window.dsViewer.panel(`<h4>${esc(o.title)}</h4><p class="vp-note">${esc(o.note)}<br>비밀번호는 아래 담당자에게 문의해 주세요.</p>${askList ? `<ul class="vp-ask">${askList}</ul>` : ''}
    <form class="vp-pw"><input type="password" inputmode="numeric" autocomplete="off" placeholder="비밀번호" aria-label="비밀번호"><button type="submit">확인</button></form><p class="vp-err" hidden>비밀번호가 맞지 않아요.</p>`, el => {
    const f = el.querySelector('form'), inp = f.querySelector('input'), err = el.querySelector('.vp-err');
    setTimeout(() => inp.focus(), 50);
    f.addEventListener('submit', e => { e.preventDefault();
      if (inp.value.trim() === String(o.pass)) { if (o.key) { try { sessionStorage.setItem(o.key, 'ok'); } catch (x) {} } o.done(); }
      else { err.hidden = false; inp.value = ''; inp.focus(); }
    });
  });
}
function bindMaterials() {
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-mat]'); if (!b) return;
    e.preventDefault();
    const kind = b.dataset.mat, name = b.dataset.prog;
    if (kind === 'plan' && !planUnlocked()) { askPlanPassword(() => openMat(kind, name)); return; }
    openMat(kind, name);
  });
  const box = document.querySelector('[data-materials]');
  if (!box || typeof PROGRAM_GROUPS === 'undefined') return;
  box.innerHTML = PROGRAM_GROUPS.map(g => {
    const rows = g.items.filter(it => matOf(it.name)).map(it => `<div class="mt-row"><div class="mt-name">${it.img ? `<img src="${it.img}" alt="" loading="lazy">` : ''}<b>${esc(it.name)}</b></div>${matChips(it.name)}</div>`).join('');
    return rows ? `<div class="mt-group rv" style="--c:${g.color}"><h3><img src="img/prog-${g.id}.webp" alt="" loading="lazy">${esc(g.name)}</h3>${rows}</div>` : '';
  }).join('');
}

/* ---------- PDF 를 내려받지 않고 쪽 그림으로 넘겨 보기 ----------
   assets/js/pdf-pages.js 의 PDF_PAGES 목록에 있는 PDF 는 보기 창에서 바로 열립니다. (PDF 내려받기 버튼은 그대로 둠) */
function pdfGallery(href, title) {
  if (typeof PDF_PAGES === 'undefined' || !href) return null;
  const key = decodeURI(String(href)).replace(/^\.?\//, '').split(/[?#]/)[0];
  const n = PDF_PAGES[key]; if (!n) return null;
  const dir = key.replace(/\.pdf$/i, '');
  return Array.from({ length: n }, (_, i) => ({ src: `${dir}/${i + 1}.jpg`, cap: `${title || ''}${n > 1 ? ` · ${i + 1}쪽` : ''}`.replace(/^ · /, ''), pdf: key }));
}

/* ---------- 영상 팝업 / 사진 크게 보기 ---------- */
function bindViewer() {
  const v = document.createElement('div'); v.className = 'viewer'; v.innerHTML = `<button class="vx" aria-label="닫기">×</button><button class="vn vp" aria-label="이전">‹</button><div class="vstage"></div><button class="vn vnx" aria-label="다음">›</button><p class="vcap"></p><div class="vbar"><button class="vb vb-p" aria-label="이전 장">‹ 이전</button><span class="vb-n"></span><button class="vb vb-x" aria-label="다음 장">다음 ›</button></div>`;
  document.body.appendChild(v);
  const stage = v.querySelector('.vstage'), cap = v.querySelector('.vcap');
  let list = [], idx = 0;
  const show = () => { const el = list[idx]; const src = el.src || el.dataset.zoom; stage.innerHTML = `<img src="${src}" alt="">`; cap.innerHTML = esc((el.cap ?? el.dataset.cap) || '') + (list.length > 1 ? `  (${idx + 1}/${list.length})` : '') + (el.src ? ` · <a href="${src}" target="_blank" rel="noopener">원본 크게 보기</a>` : '') + (el.pdf ? ` · <a href="${el.pdf}" target="_blank" rel="noopener" download>PDF 내려받기</a>` : ''); v.classList.toggle('multi', list.length > 1);
    /* 다음 쪽 미리 불러오기 */ if (el.pdf) [1, 2].forEach(k => { const nx = list[idx + k]; if (nx && nx.src) (new Image()).src = nx.src; }); v.querySelector('.vb-n').textContent = list.length > 1 ? `${idx + 1} / ${list.length}` : ''; };
  const close = () => { v.classList.remove('open', 'pane'); stage.innerHTML = ''; window.dsMusic && window.dsMusic.release(); };
  const hold = () => { window.dsMusic && window.dsMusic.hold(); };
  const openYt = (id, title) => { hold(); list = []; v.classList.remove('multi', 'pane'); stage.innerHTML = `<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="${esc(title || '')}"></iframe></div>`; cap.innerHTML = `${esc(title || '')} · <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">유튜브에서 보기</a>`; v.classList.add('open'); };
  window.dsViewer = {
    gallery(items, i = 0) { list = items; idx = i; v.classList.remove('pane'); show(); v.classList.add('open'); },
    video(src, title) { hold(); list = []; v.classList.remove('multi', 'pane'); stage.innerHTML = `<div class="vframe"><video src="${src}" controls autoplay playsinline preload="metadata"></video></div>`; cap.innerHTML = `${esc(title || '')} · <a href="${src}" target="_blank" rel="noopener">새 창에서 보기</a>`; v.classList.add('open'); },
    youtube: openYt,
    panel(html, init) { list = []; v.classList.remove('multi'); v.classList.add('pane'); stage.innerHTML = `<div class="vpanel">${html}</div>`; cap.textContent = ''; v.classList.add('open'); init && init(stage.querySelector('.vpanel')); },
  };
  document.addEventListener('click', e => {
    const y = e.target.closest('[data-yt]');
    if (y) { e.preventDefault();
      if (location.protocol === 'file:') { window.open('https://www.youtube.com/watch?v=' + y.dataset.yt, '_blank', 'noopener'); return; }
      hold(); list = []; v.classList.remove('multi'); stage.innerHTML = `<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="${y.dataset.title || ''}"></iframe></div>`; cap.innerHTML = `${esc(y.dataset.title || '')} · <a href="https://www.youtube.com/watch?v=${y.dataset.yt}" target="_blank" rel="noopener">유튜브에서 보기</a>`; v.classList.add('open'); return; }
    const pa = e.target.closest('a[href$=".pdf"]:not([download])');
    if (pa) { const t = [...pa.childNodes].filter(n => !(n.nodeType === 1 && (n.matches('small, .pdf')))).map(n => n.textContent).join('').replace(/카탈로그 PDF 보기/, '').trim();
      const pg = pdfGallery(pa.getAttribute('href'), pa.dataset.title || t || '카탈로그'); if (pg) { e.preventDefault(); window.dsViewer.gallery(pg, 0); return; } }
    const vd = e.target.closest('[data-video]');
    if (vd) { e.preventDefault(); window.dsViewer.video(vd.dataset.video, vd.dataset.title || ''); return; }
    const z = e.target.closest('[data-zoom]');
    if (z) { e.preventDefault(); const gname = z.dataset.group; list = gname ? [...document.querySelectorAll(`[data-zoom][data-group="${gname}"]`)].filter(x => x.offsetParent !== null || x.dataset.keep !== undefined) : [z]; idx = Math.max(0, list.indexOf(z)); show(); v.classList.add('open'); }
  });
  v.querySelector('.vx').onclick = close;
  v.addEventListener('click', e => { if (e.target === v) close(); });
  v.querySelector('.vp').onclick = () => { idx = (idx - 1 + list.length) % list.length; show(); };
  v.querySelector('.vnx').onclick = () => { idx = (idx + 1) % list.length; show(); };
  // 휴대폰: 아래 큰 버튼 줄 + 옆으로 밀어서 넘기기
  v.querySelector('.vb-p').onclick = () => v.querySelector('.vp').click();
  v.querySelector('.vb-x').onclick = () => v.querySelector('.vnx').click();
  let tx = null, ty = 0;
  stage.addEventListener('touchstart', e => { if (list.length > 1 && e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } else tx = null; }, { passive: true });
  stage.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) v.querySelector(dx < 0 ? '.vnx' : '.vp').click(); }, { passive: true });
  document.addEventListener('keydown', e => { if (!v.classList.contains('open')) return; if (e.key === 'Escape') close(); if (list.length > 1 && e.key === 'ArrowRight') v.querySelector('.vnx').click(); if (list.length > 1 && e.key === 'ArrowLeft') v.querySelector('.vp').click(); });
}

/* ---------- 배경음악 (오른쪽 아래 ON/OFF 버튼) ----------
   · 브라우저는 소리 자동 재생을 막기 때문에, 화면을 처음 누르는 순간 음악이 시작됩니다.
   · OFF 를 누르면 기억해 두었다가 다음에 와도 조용히 있습니다.
   · 다른 페이지로 옮겨도 듣던 곳부터 이어서 연주합니다.
   · 계절마다 그 계절 연주곡 → 동광주동심 창작곡 순서로 연주합니다. (12월 1~25일은 징글벨 포함)
     봄(3~5월) 「봄 소풍」, 여름(6~8월) 「여름 물놀이」, 가을(9~11월) 「가을 산책」, 겨울(12~2월) 「겨울 눈꽃」
   · 「동광주동심 창작곡」과 계절 연주곡은 동광주동심을 위해 새로 만든 곡입니다.
   · 악보 적는 법: 음이름+옥타브/박자 (예: C5/1 = 도 한 박, R/1 = 한 박 쉼), chords 는 마디마다 화음 하나 */
const M_BOUNCE = [[0, 'r'], [1, 'f'], [2, 'o'], [3, 'f']];
const M_PERC = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5].map(b => [b, 'shk']).concat([[1, 'clap'], [3, 'clap']]);
const SONGS = {
  dongsim: { title: '동광주동심 창작곡', bpm: 126, bpc: 4, bass: M_BOUNCE, stab: [1, 3], perc: M_PERC,
    mel: [
      // 인트로
      'G5/0.5 C6/0.5 E6/0.5 C6/0.5 G5/0.5 C6/0.5 E6/1', 'D6/0.5 B5/0.5 G5/0.5 B5/0.5 D6/1 R/1',
      // A
      'E5/0.5 G5/0.5 C6/1 B5/0.5 C6/0.5 G5/1', 'A5/0.5 A5/0.5 C6/0.5 A5/0.5 G5/1 F5/1',
      'D5/0.5 E5/0.5 F5/0.5 G5/0.5 A5/0.5 G5/0.5 F5/0.5 D5/0.5', 'E5/1 G5/1 C6/2',
      'A5/0.5 B5/0.5 C6/0.5 E6/0.5 D6/1 C6/1', 'A5/0.5 C6/0.5 A5/0.5 F5/0.5 G5/1 A5/1',
      'B5/0.5 A5/0.5 G5/0.5 F5/0.5 E5/0.5 F5/0.5 G5/0.5 D5/0.5', 'C5/1 E5/0.5 G5/0.5 C6/2',
      // B
      'C6/1.5 A5/0.5 F5/1 A5/1', 'B5/1.5 G5/0.5 D5/1 G5/1',
      'E5/0.5 G5/0.5 B5/0.5 E6/0.5 D6/1 B5/1', 'C6/1.5 B5/0.5 A5/2',
      'F5/0.5 G5/0.5 A5/0.5 C6/0.5 F6/1 E6/0.5 D6/0.5', 'D6/1 B5/0.5 G5/0.5 A5/0.5 B5/0.5 D6/1',
      'C6/0.5 G5/0.5 E5/0.5 G5/0.5 C6/0.5 E6/0.5 D6/0.5 C6/0.5', 'D6/1 R/0.5 G5/0.5 G5/0.5 A5/0.5 B5/1',
      // A'
      'E5/0.5 G5/0.5 C6/1 B5/0.5 C6/0.5 G5/1', 'A5/0.5 A5/0.5 C6/0.5 A5/0.5 G5/1 F5/1',
      'D5/0.5 E5/0.5 F5/0.5 G5/0.5 A5/0.5 G5/0.5 F5/0.5 D5/0.5', 'E5/1 G5/1 C6/2',
      'A5/0.5 B5/0.5 C6/0.5 E6/0.5 D6/1 C6/1', 'A5/0.5 C6/0.5 A5/0.5 F5/0.5 G5/1 A5/1',
      'B5/0.5 A5/0.5 G5/0.5 F5/0.5 E5/0.5 F5/0.5 G5/0.5 D5/0.5', 'C6/1 G5/0.5 E5/0.5 C5/2',
    ].join(' '),
    chords: 'C G  C F G C Am F G C  F G Em Am F G C G  C F G C Am F G C' },
  // 봄 소풍: 가볍고 산뜻한 바 장조(F)
  spring: { title: '봄 소풍 (동광주동심 창작곡)', bpm: 116, bpc: 4, bass: M_BOUNCE, stab: [1, 3], perc: M_PERC, repeat: 2,
    mel: [
      'C5/0.5 F5/0.5 A5/1 G5/0.5 F5/0.5 C5/1', 'D5/0.5 E5/0.5 G5/1 C6/1 Bb5/1', 'A5/0.5 G5/0.5 F5/0.5 A5/0.5 D6/1 C6/1', 'Bb5/0.5 A5/0.5 G5/0.5 F5/0.5 G5/2',
      'C5/0.5 F5/0.5 A5/1 G5/0.5 F5/0.5 C6/1', 'D6/0.5 C6/0.5 Bb5/0.5 A5/0.5 Bb5/1 D6/1', 'C6/0.5 Bb5/0.5 A5/0.5 G5/0.5 E5/1 G5/1', 'F5/1 A5/0.5 C6/0.5 F5/2',
      'D6/1.5 C6/0.5 Bb5/1 D6/1', 'C6/1.5 A5/0.5 F5/1 A5/1', 'Bb5/0.5 A5/0.5 G5/0.5 A5/0.5 Bb5/1 D6/1', 'C6/1 G5/1 E5/1 C5/1',
      'D6/0.5 D6/0.5 C6/0.5 Bb5/0.5 A5/1 Bb5/1', 'C6/0.5 A5/0.5 F5/0.5 A5/0.5 C6/2', 'Bb5/0.5 A5/0.5 G5/0.5 F5/0.5 G5/1 A5/0.5 Bb5/0.5', 'C6/2 R/1 C5/1',
      'C5/0.5 F5/0.5 A5/1 G5/0.5 F5/0.5 C5/1', 'D5/0.5 E5/0.5 G5/1 C6/1 Bb5/1', 'A5/0.5 G5/0.5 F5/0.5 A5/0.5 D6/1 C6/1', 'Bb5/0.5 A5/0.5 G5/0.5 F5/0.5 G5/2',
      'C5/0.5 F5/0.5 A5/1 G5/0.5 F5/0.5 C6/1', 'D6/0.5 C6/0.5 Bb5/0.5 A5/0.5 Bb5/1 D6/1', 'C6/0.5 Bb5/0.5 A5/0.5 G5/0.5 E5/1 G5/1', 'F5/1 C5/1 F5/2',
    ].join(' '),
    chords: 'F C Dm C F Bb C F  Bb F Gm C Bb F Gm C  F C Dm C F Bb C F' },
  // 여름 물놀이: 빠르고 신나는 사 장조(G)
  summer: { title: '여름 물놀이 (동광주동심 창작곡)', bpm: 138, bpc: 4, bass: M_BOUNCE, stab: [1, 3], perc: M_PERC, repeat: 2,
    mel: [
      'D5/0.5 G5/0.5 B5/0.5 D6/1 B5/0.5 G5/1', 'E6/0.5 D6/0.5 C6/0.5 E6/1 C6/0.5 G5/1', 'F#5/0.5 A5/0.5 D6/0.5 F#6/1 E6/0.5 D6/1', 'B5/1 D6/0.5 B5/0.5 G5/2',
      'E5/0.5 G5/0.5 B5/0.5 E6/1 D6/0.5 B5/1', 'C6/0.5 B5/0.5 A5/0.5 G5/0.5 E5/1 G5/1', 'A5/0.5 B5/0.5 C6/0.5 B5/0.5 A5/1 F#5/1', 'G5/1 R/0.5 D5/0.5 G5/2',
      'E6/1 E6/0.5 D6/0.5 C6/1 E6/1', 'D6/1 D6/0.5 B5/0.5 G5/1 B5/1', 'C6/0.5 B5/0.5 A5/0.5 B5/0.5 C6/1 E6/1', 'D6/1.5 C6/0.5 B5/1 A5/1',
      'G5/0.5 A5/0.5 C6/0.5 E6/0.5 G6/1 E6/1', 'D6/0.5 B5/0.5 G5/0.5 B5/0.5 D6/2', 'C6/0.5 B5/0.5 A5/0.5 G5/0.5 A5/1 B5/0.5 C6/0.5', 'D6/2 A5/1 F#5/1',
      'D5/0.5 G5/0.5 B5/0.5 D6/1 B5/0.5 G5/1', 'E6/0.5 D6/0.5 C6/0.5 E6/1 C6/0.5 G5/1', 'F#5/0.5 A5/0.5 D6/0.5 F#6/1 E6/0.5 D6/1', 'B5/1 D6/0.5 B5/0.5 G5/2',
      'E5/0.5 G5/0.5 B5/0.5 E6/1 D6/0.5 B5/1', 'C6/0.5 B5/0.5 A5/0.5 G5/0.5 E5/1 G5/1', 'A5/0.5 B5/0.5 C6/0.5 B5/0.5 A5/1 F#5/1', 'G5/1 D6/0.5 B5/0.5 G5/2',
    ].join(' '),
    chords: 'G C D G Em C D G  C G Am D C G Am D  G C D G Em C D G' },
  // 가을 산책: 부드러운 3박자 왓츠
  autumn: { title: '가을 산책 (동광주동심 창작곡)', bpm: 132, bpc: 3, tone: 'soft', bass: [[0, 'r']], stab: [1, 2], perc: [[1, 'shk'], [2, 'shk']],
    mel: [
      'E5/1 A5/1 C6/1', 'C6/2 A5/1', 'B5/1 D6/1 B5/1', 'G5/2 E5/1', 'F5/1 A5/1 D6/1', 'D6/1.5 C6/0.5 B5/1', 'C6/1 E6/1 C6/1', 'B5/2 G#5/1',
      'A5/1 C6/1 E6/1', 'F6/1.5 E6/0.5 D6/1', 'D6/1 C6/1 A5/1', 'B5/1.5 A5/0.5 G5/1', 'E6/1 D6/1 C6/1', 'A5/1 C6/1 F6/1', 'E6/1.5 D6/0.5 B5/1', 'A5/3',
      'A5/1 C6/1 F6/1', 'E6/2 C6/1', 'D6/1 B5/1 G5/1', 'C6/2 G5/1', 'A5/1 C6/1 F6/1', 'E6/1.5 D6/0.5 C6/1', 'D6/1 F6/1 A5/1', 'B5/2 R/1',
      'E5/1 A5/1 C6/1', 'C6/2 A5/1', 'B5/1 D6/1 B5/1', 'G5/2 E5/1', 'F5/1 A5/1 D6/1', 'D6/1.5 C6/0.5 B5/1', 'C6/1 E6/1 C6/1', 'B5/2 G#5/1',
      'A5/1 C6/1 E6/1', 'F6/1.5 E6/0.5 D6/1', 'D6/1 C6/1 A5/1', 'B5/1.5 A5/0.5 G5/1', 'E6/1 D6/1 C6/1', 'A5/1 C6/1 F6/1', 'E6/1.5 D6/0.5 B5/1', 'A5/3',
    ].join(' '),
    chords: 'Am F G C Dm G C E Am F Dm G C F E Am  F C G C F C Dm G  Am F G C Dm G C E Am F Dm G C F E Am' },
  // 겨울 눈꽃: 느리고 따뜻한 오르골 소리
  winter: { title: '겨울 눈꽃 (동광주동심 창작곡)', bpm: 100, bpc: 4, tone: 'bell', bass: [[0, 'r'], [2, 'f']], stab: [1, 3], perc: [[0, 'shk'], [1, 'shk'], [2, 'shk'], [3, 'shk']], repeat: 2,
    mel: [
      'E5/1 G5/1 C6/1.5 B5/0.5', 'A5/2 E5/2', 'F5/1 A5/1 C6/1 D6/1', 'D6/1.5 C6/0.5 B5/2', 'G5/1 B5/1 E6/1.5 D6/0.5', 'C6/2 A5/2', 'A5/1 C6/1 F6/1 E6/0.5 D6/0.5', 'D6/4',
      'E6/1 D6/1 C6/1 G5/1', 'A5/1 C6/1 E6/2', 'F6/1.5 E6/0.5 D6/1 C6/1', 'B5/1 D6/1 G5/2', 'A5/1 C6/1 F6/1 E6/1', 'D6/1.5 B5/0.5 G5/2', 'C6/1 E6/1 A5/1 C6/1', 'B5/1 D6/1 G6/2',
      'E5/1 G5/1 C6/1.5 B5/0.5', 'A5/2 E5/2', 'F5/1 A5/1 C6/1 D6/1', 'D6/1.5 C6/0.5 B5/2', 'G5/1 B5/1 E6/1.5 D6/0.5', 'C6/2 A5/2', 'A5/1 C6/1 F6/1 E6/0.5 D6/0.5', 'C6/4',
    ].join(' '),
    chords: 'C Am F G Em Am F G  C Am F G F G Am G  C Am F G Em Am F C' },
  jingle: { title: '징글벨', bpm: 132, bpc: 4, bass: M_BOUNCE, stab: [1, 3], perc: M_PERC,
    mel: 'E5/1 E5/1 E5/2 E5/1 E5/1 E5/2 E5/1 G5/1 C5/1.5 D5/0.5 E5/4 F5/1 F5/1 F5/1.5 F5/0.5 F5/1 E5/1 E5/1 E5/0.5 E5/0.5 E5/1 D5/1 D5/1 E5/1 D5/2 G5/2 E5/1 E5/1 E5/2 E5/1 E5/1 E5/2 E5/1 G5/1 C5/1.5 D5/0.5 E5/4 F5/1 F5/1 F5/1.5 F5/0.5 F5/1 E5/1 E5/1 E5/0.5 E5/0.5 G5/1 G5/1 F5/1 D5/1 C5/4',
    chords: 'C C C C F C D G C C C C F C G C', repeat: 2 },
};
const M_NI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function mMidi(n) { const m = n.match(/^([A-G])([#b]?)(\d)$/); return (+m[3] + 1) * 12 + M_NI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); }
function mChord(ch, tr) {
  const m = ch.match(/^([A-G][#b]?)(m?)/); let root = mMidi(m[1] + '3') + tr;
  while (root > 52) root -= 12; while (root < 40) root += 12;
  return { root, tri: [0, m[2] ? 3 : 4, 7].map(i => root + 12 + i) };
}
function buildSong(s, tr = 0) {
  const ev = []; let base = 0;
  for (let r = 0; r < (s.repeat || 1); r++) {
    let b = base;
    s.mel.trim().split(/\s+/).forEach(tok => { const [n, d] = tok.split('/'); if (n !== 'R') ev.push({ b, m: mMidi(n) + tr, d: +d, t: 'lead', tone: s.tone }); b += +d; });
    let cb = base + (s.pickup || 0);
    s.chords.trim().split(/\s+/).forEach(ch => {
      const c = mChord(ch, tr);
      (s.bass || []).forEach(([o, k]) => ev.push({ b: cb + o, m: c.root + (k === 'f' ? 7 : k === 'o' ? 12 : 0), d: 0.5, t: 'bass' }));
      (s.stab || []).forEach(o => c.tri.forEach(m => ev.push({ b: cb + o, m, d: 0.25, t: 'stab' })));
      (s.perc || []).forEach(([o, k]) => ev.push({ b: cb + o, m: 0, d: 0.1, t: k }));
      cb += s.bpc;
    });
    base = Math.max(b, cb);
  }
  ev.sort((x, y) => x.b - y.b);
  return { bpm: s.bpm, ev, total: base + 1 };
}
function musicVoice(ctx, out) {
  const nb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.2), ctx.sampleRate), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const env = (g, t, peak, len) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + len); };
  const osc = (type, f, t, peak, len) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; env(g, t, peak, len); o.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.05); };
  const noise = (t, peak, len, type, freq) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = nb; f.type = type; f.frequency.value = freq; env(g, t, peak, len); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + len + 0.02); };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  return (e, t, spb) => {
    if (e.t === 'lead' && e.tone === 'bell') { const f = hz(e.m), len = Math.min(1.6, e.d * spb * 1.6 + 0.3); // 오르골 소리
      osc('sine', f, t, 0.17, len); osc('sine', f * 2, t, 0.05, len * 0.5); osc('sine', f * 3, t, 0.025, len * 0.3); }
    else if (e.t === 'lead' && e.tone === 'soft') { const f = hz(e.m), len = Math.min(1.1, e.d * spb + 0.25); // 부드러운 피리 소리
      osc('sine', f, t, 0.19, len); osc('triangle', f * 2, t, 0.035, len * 0.5); }
    else if (e.t === 'lead') { const f = hz(e.m), len = Math.min(0.9, e.d * spb + 0.18);
      osc('triangle', f, t, 0.17, len); osc('sine', f * 2, t, 0.07, len * 0.6); osc('sine', f * 4, t, 0.03, len * 0.35); }
    else if (e.t === 'bass') osc('triangle', hz(e.m), t, 0.22, Math.min(0.3, e.d * spb));
    else if (e.t === 'stab') { osc('triangle', hz(e.m), t, 0.05, 0.16); osc('sine', hz(e.m) * 2, t, 0.02, 0.1); }
    else if (e.t === 'shk') noise(t, 0.02, 0.045, 'highpass', 7000);
    else if (e.t === 'clap') noise(t, 0.06, 0.08, 'bandpass', 1800);
  };
}
function initMusic() {
  const cfg = SITE.music || {};
  if (cfg.on === false) return;
  const vol = cfg.volume ?? 0.5;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'music-btn';
  document.body.appendChild(btn);
  let wanted = localStorage.getItem('ds-music') !== 'off', playing = false, started = false;
  const label = () => { btn.classList.toggle('on', playing); btn.classList.toggle('wait', wanted && !playing);
    btn.innerHTML = `<span class="eq"><i></i><i></i><i></i></span><span>배경음악 <b>${playing ? 'ON' : 'OFF'}</b></span>`;
    btn.setAttribute('aria-label', playing ? '배경음악 끄기' : '배경음악 켜기'); };
  let engine;
  if (cfg.file) {
    const au = new Audio(cfg.file); au.loop = true; au.volume = vol;
    try { const t = +sessionStorage.getItem('ds-music-t'); if (t) au.currentTime = t; } catch (e) {}
    setInterval(() => { if (!au.paused) try { sessionStorage.setItem('ds-music-t', au.currentTime); } catch (e) {} }, 1000);
    engine = { play: () => au.play(), pause: () => au.pause() };
  } else engine = synthEngine(vol);
  const start = () => Promise.resolve(engine.play()).then(() => { playing = true; started = true; label(); }).catch(() => {});
  const stop = () => { engine.pause(); playing = false; label(); };
  btn.addEventListener('click', () => {
    if (playing) { wanted = false; localStorage.setItem('ds-music', 'off'); stop(); }
    else { wanted = true; localStorage.removeItem('ds-music'); start(); }
  });
  const firstTouch = e => {
    if (e.target.closest && e.target.closest('.music-btn')) return;
    ['pointerdown', 'keydown', 'touchstart'].forEach(k => document.removeEventListener(k, firstTouch, true));
    if (wanted && !started) start();
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach(k => document.addEventListener(k, firstTouch, true));
  label();
  // 영상 창이 열리면 배경음악을 잠시 멈췄다가, 창을 닫으면 다시 재생
  let held = false;
  window.dsMusic = { hold() { if (playing) { held = true; stop(); } }, release() { if (held) { held = false; if (wanted) start(); } } };
  if (wanted) start(); // 소리를 허용한 브라우저에서는 바로 재생
}
function musicPlaylist() {
  // 계절 연주곡 → 동광주동심 창작곡 순서. 12월 1~25일은 징글벨도 함께
  const k = SEASON.season, xmas = SEASON.between(1201, 1225);
  const order = xmas ? [['jingle', 0], [k, 0], ['dongsim', 0], ['jingle', 2]] : [[k, 0], ['dongsim', 0], [k, 2]];
  return order.map(([k, tr]) => buildSong(SONGS[k], tr));
}
function synthEngine(vol) {
  const list = musicPlaylist();
  let ctx, bus, voice, si = 0, song, t0 = 0, spb = 0.5, ei = 0, timer;
  try { const s = JSON.parse(sessionStorage.getItem('ds-music-pos') || 'null'); if (s && s.i < list.length) si = s.i; } catch (e) {}
  const begin = (i, from = 0) => { si = i; song = list[i]; spb = 60 / song.bpm; t0 = ctx.currentTime + 0.15 - from * spb; ei = song.ev.findIndex(e => e.b >= from); if (ei < 0) ei = song.ev.length; };
  const tick = () => {
    const now = ctx.currentTime, ahead = now + (document.hidden ? 1.6 : 0.35);
    while (ei < song.ev.length && t0 + song.ev[ei].b * spb < ahead) { const e = song.ev[ei++]; voice(e, Math.max(now, t0 + e.b * spb), spb); }
    if (t0 + song.total * spb < now) begin((si + 1) % list.length, 0);
    try { sessionStorage.setItem('ds-music-pos', JSON.stringify({ i: si, b: (now - t0) / spb })); } catch (e) {}
  };
  const setup = () => {
    const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC();
    const master = ctx.createGain(); master.gain.value = vol * 0.9;
    const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    bus = ctx.createGain(); bus.connect(master);
    const dl = ctx.createDelay(), fb = ctx.createGain(), wet = ctx.createGain();
    dl.delayTime.value = 0.24; fb.gain.value = 0.15; wet.gain.value = 0.1;
    bus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(master);
    voice = musicVoice(ctx, bus);
    let from = 0; try { const s = JSON.parse(sessionStorage.getItem('ds-music-pos') || 'null'); if (s && s.i === si && s.b > 0) from = s.b; } catch (e) {}
    begin(si, from);
  };
  return {
    play() {
      if (!ctx) setup();
      return ctx.resume().then(() => {
        if (ctx.state !== 'running') throw new Error('blocked');
        if (!timer) timer = setInterval(tick, 60);
        tick();
      });
    },
    pause() { if (timer) { clearInterval(timer); timer = null; } if (ctx) ctx.suspend(); },
  };
}

applySeason(); // 로고 아이콘은 각 페이지 <head>에 직접 적혀 있습니다
renderHeader();
renderContactBand();
renderFooter();
renderProgramBits();
renderEvents();
renderCostume();
renderResources();
fillContactSlots();
bindUI();
bindViewer();
bindAsk();
bindMaterials();
bindToolOrder();
icookPopup();
try { newsBar(); } catch (e) {}
try { castPlay(); } catch (e) {}
try { initMusic(); } catch (e) {} // 저장 공간을 막은 브라우저에서도 멈추지 않게
// 주소 끝 #이름 으로 들어오면, 나중에 그려지는 칸(예: events.html#igloo)으로 이동
// 위에 붙어 따라오는 메뉴·배너(상단 메뉴, 프로그램 영역 배너, 행사 바로가기 줄)의 높이를 재서 그만큼 아래에 멈춤
function coverHeight() {
  let h = 0;
  document.querySelectorAll('.top, .pg-bar, .jump-bar').forEach(el => {
    const cs = getComputedStyle(el);
    if (cs.position === 'sticky' || cs.position === 'fixed') h = Math.max(h, (parseFloat(cs.top) || 0) + el.offsetHeight);
  });
  return (h || 90) + 16;
}
function goTo(target, smooth) {
  target.classList.add('in');
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - coverHeight(), behavior: smooth ? 'smooth' : 'instant' });
}
if (location.hash.length > 1) {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) {
    setTimeout(() => goTo(target), 350);
    setTimeout(() => goTo(target), 1000); // 그림이 늦게 뜨며 위치가 밀린 경우 한 번 더 맞춤
  }
}
// 프로그램 페이지 안의 영역 배너(독서, 영어 ...)를 눌렀을 때도 배너에 가리지 않게
document.addEventListener('click', e => {
  const a = e.target.closest('.pg-cats a[href^="#"]');
  if (!a) return;
  const target = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
  if (!target) return;
  e.preventDefault();
  history.replaceState(null, '', a.getAttribute('href'));
  goTo(target, true);
});

/* 페이지 안 바로가기: 지금 보고 있는 칸 표시, 상단 메뉴 높이 맞추기 */
(function () {
  const bar = document.querySelector('.jump-bar'); if (!bar) return;
  const top = document.querySelector('.top');
  const fit = () => { if (top) document.documentElement.style.setProperty('--top-h', top.offsetHeight + 'px'); };
  fit(); addEventListener('resize', fit);
  const links = [...bar.querySelectorAll('a[href^="#"]')];
  const secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const mark = () => {
    const y = bar.getBoundingClientRect().bottom + 120; let cur = null;
    secs.forEach(s => { if (s.getBoundingClientRect().top <= y) cur = s; });
    links.forEach(a => a.classList.toggle('on', !!cur && a.getAttribute('href') === '#' + cur.id));
  };
  addEventListener('scroll', mark, { passive: true }); mark();
})();
