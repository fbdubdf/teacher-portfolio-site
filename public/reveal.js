// cmhong95.com 공통 스크롤 효과(2026-11-18). 첫 화면(home.js)과 같은 움직임을 다른 모든 쪽에도 준다.
// 처음에는 지금 화면에 걸친 것만 보이고, 나머지는 화면 안쪽으로 들어올 때 스윽 올라오며 나타난다.
// 위쪽으로 나가면 사라지고, 되돌아오면 다시 나타난다. 스크립트가 없으면 모두 그대로 보인다. 동작 줄이기 설정이면 위치는 움직이지 않고 투명도만 바뀐다(2026-11-18)(reveal.css).
// 숨길 때는 opacity·transform만 쓴다(자리·글은 그대로라 검색 로봇과 찾기 기능이 글을 그대로 읽는다). 광고 칸은 건드리지 않는다.
(() => {
  if (window.__rvCommon) return;
  window.__rvCommon = 1;
  if (!('IntersectionObserver' in window)) return;
  const LISTS = '.cases,.flow,.adopt-steps,.adopt-grid,.apart-grid,.about-grid,.small-works,.press,.videos,.timeline,.creds,.reads,.dev-list,.hx-flow,.hx-rules,.hx-tiers,.hx-ms';
  const SEL = [
    // 자료실·블로그·도구 안내(build_learn.py와 블로그 내보내기가 만드는 쪽)
    '.post-h>.post-thumb', '.body>*', '.post>.try', '.post>.author', '.post>.comments', '.post>.related', '.post>.pn',
    '.hub-h>.hub-facts', '.hub-h>.jump', '.cat>h2', '.cat>.cat-note', '.cards>li', '.guide-grid>li', '.blog-list>li', '.how>*', '.plain>:not(.body)',
    // 영어 소개(첫 화면과 같은 틀 — home.js와 같은 묶음)
    '.hero-notes>*', '.dev-box>:not(.dev-list)', '.facts-viz>.fv', '.more-numbers', '.km-sec>*',
    `.block>:not(${LISTS},.fair,.learn-feature,.hx-fig)`, '.fair>*', '.learn-feature>:not(.reads)', '.hx-fig>*', `:is(${LISTS})>*`,
    // 도구 모음·처리방침·보고서·수업 도구함 안내
    'main.tools>:not(ul)', 'main.tools>ul>li', 'main.doc>*', '.tt-guide>*',
  ].join(',');
  const SKIP = 'script,style,link,ins,iframe,.adsbygoogle,.google-auto-placed,[data-ad-slot],.toc';
  let items = [];
  const collect = () => {
    let all;
    try { all = [...document.querySelectorAll(SEL)]; } catch (e) { return []; }
    const set = new Set(all.filter((el) => !el.matches(SKIP) && !el.querySelector('ins,iframe') && getComputedStyle(el).position !== 'sticky' && getComputedStyle(el).position !== 'fixed'));
    // 바깥 상자와 안쪽 칸이 둘 다 뽑히면 안쪽만 움직인다(같은 것이 두 번 움직이지 않게)
    for (const el of [...set]) {
      for (let p = el.parentElement; p; p = p.parentElement) { if (set.has(p)) { set.delete(p); } }
    }
    return [...set];
  };
  const header = document.querySelector('.top,.lh,.tt-top');
  const settle = new WeakMap();
  const isHidden = (el) => el.classList.contains('rv-below') || el.classList.contains('rv-above');
  const paint = (el, state) => {
    el.classList.toggle('rv-below', state === 'below');
    el.classList.toggle('rv-above', state === 'above');
  };
  const move = (el, state, delay) => {
    clearTimeout(settle.get(el));
    el.classList.add('rv-move');
    if (delay) el.style.setProperty('--rv-d', `${delay}ms`); else el.style.removeProperty('--rv-d');
    paint(el, state);
    settle.set(el, setTimeout(() => { el.classList.remove('rv-move'); el.style.removeProperty('--rv-d'); }, 1250 + delay));
  };
  let io = null;
  const setup = () => {
    if (io) io.disconnect();
    items.forEach((el) => { paint(el, null); el.classList.remove('rv-move'); el.style.removeProperty('--rv-d'); });
    items = collect();
    const h = innerHeight;
    // 지금 화면에 걸친 것은 그대로 두고, 화면 밖의 것만 숨긴다. 그래서 처음 그려진 내용이 깜빡이지 않는다.
    const plan = items.map((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return null;
      return r.bottom <= 0 ? 'above' : r.top >= h ? 'below' : null;
    });
    items.forEach((el, i) => paint(el, plan[i]));
    const first = new WeakSet(items);
    const topLine = (header && getComputedStyle(header).position !== 'static' ? header.offsetHeight : 0) + Math.round(Math.min(h * 0.09, 84));
    io = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        const el = e.target;
        const fresh = first.delete(el);
        if (e.isIntersecting) {
          if (isHidden(el)) move(el, null, Math.min(n++, 5) * 70);
        } else if (!fresh && !isHidden(el) && e.boundingClientRect.height) {
          move(el, e.boundingClientRect.top < innerHeight / 2 ? 'above' : 'below', 0);
        }
      }
    }, { rootMargin: `-${topLine}px 0px -8% 0px` });
    items.forEach((el) => io.observe(el));
  };
  // 코드 상자 꾸미기·그림이 자리를 잡은 뒤에 잰다(늦어도 2.5초 안에는 시작).
  let started = false;
  const start = () => { if (started) return; started = true; setup(); };
  if (document.readyState === 'complete') setTimeout(start, 60);
  else { addEventListener('load', () => setTimeout(start, 60), { once: true }); setTimeout(start, 2500); }
  // 인쇄할 때는 모두 보이게
  addEventListener('beforeprint', () => items.forEach((el) => paint(el, null)));
  // 주소창이 줄어드는 휴대폰 스크롤에는 다시 계산하지 않고, 폭이 바뀔 때만 다시 잰다.
  let width = innerWidth, timer = 0;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (started && innerWidth !== width) { width = innerWidth; setup(); } }, 200);
  });
})();
