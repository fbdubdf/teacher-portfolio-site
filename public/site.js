// 한국어/영어 전환. 선택은 기억하고, 주소에 ?lang=en 이 있으면 영어로 시작한다.
// 영어일 때는 <title>과 그림 대체 텍스트(data-alt-en)도 같이 바꾼다.
(() => {
  const btn = document.getElementById('lang');
  if (!btn) return;
  const q = new URLSearchParams(location.search).get('lang');
  let en = q ? q === 'en' : localStorage.getItem('intro-lang') === 'en';
  const titleKo = document.title, titleEn = document.body.dataset.titleEn || titleKo;
  const imgs = [...document.querySelectorAll('img[data-alt-en]')];
  imgs.forEach(img => { img.dataset.altKo = img.alt; });
  const apply = () => {
    document.body.classList.toggle('en-mode', en);
    document.documentElement.lang = en ? 'en' : 'ko';
    document.title = en ? titleEn : titleKo;
    imgs.forEach(img => { img.alt = en ? img.dataset.altEn : img.dataset.altKo; });
    btn.textContent = en ? '한국어' : 'EN';
    btn.setAttribute('aria-pressed', en ? 'true' : 'false');
  };
  btn.addEventListener('click', () => { en = !en; localStorage.setItem('intro-lang', en ? 'en' : 'ko'); apply(); });
  apply();
  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
})();
// 숫자가 화면에 들어오면 0부터 천천히 세어 올라간다(글자만 바뀌는 효과라 동작 줄이기 설정에서도 한다, 2026-11-18).
(() => {
  if (!('IntersectionObserver' in window)) return;
  const els = [...document.querySelectorAll('[data-count]')];
  const fmt = n => n.toLocaleString('ko-KR');
  const run = el => {
    const target = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    const t0 = performance.now(), dur = 1100;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + fmt(Math.round(target * e)) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .6 });
  els.forEach(el => io.observe(el));
})();

