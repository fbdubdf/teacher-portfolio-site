// 소개 본문 페이지 전용. 스크립트가 없어도 모든 내용이 그대로 보인다.
(() => {
  // 첫 화면 사진 묶음: 맨 위 장이 옆으로 빠져 뒤로 들어간다. 끌어서 넘길 수 있고, 마우스를 올리거나 멈춤을 누르면 멈춘다.
  const deck = document.getElementById('hero-deck');
  if (deck) {
    const stack = deck.querySelector('.deck-stack');
    const cards = [...stack.querySelectorAll('.deck-card')];
    const count = deck.querySelector('.deck-count');
    const btn = (a) => deck.querySelector(`[data-act="${a}"]`);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const order = cards.map((_, i) => i);
    const OUT_MS = reduce ? 0 : 230;
    const REST_MS = reduce ? 0 : 200;
    const EVERY_MS = 3400;
    const WORDS = {
      ko: { group: '수업과 활동 사진', prev: '이전 사진', next: '다음 사진', pause: '자동 넘기기 멈추기', play: '자동 넘기기 시작' },
      en: { group: 'Photos from class and events', prev: 'Previous photo', next: 'Next photo', pause: 'Stop auto-advance', play: 'Start auto-advance' },
    };
    const connection = navigator.connection;
    const saveBandwidth = !!(connection && (connection.saveData || ['slow-2g', '2g', '3g'].includes(connection.effectiveType)));
    let moving = false, stopped = reduce || saveBandwidth, hover = false, focus = false, seen = true, drag = null;
    const words = () => WORDS[document.body.classList.contains('en-mode') ? 'en' : 'ko'];
    const labels = () => {
      const w = words();
      deck.setAttribute('aria-label', w.group);
      btn('prev').setAttribute('aria-label', w.prev);
      btn('next').setAttribute('aria-label', w.next);
      btn('pause').setAttribute('aria-label', stopped ? w.play : w.pause);
      btn('pause').querySelector('path').setAttribute('d', stopped ? 'M4.5 2.5v11l9-5.5z' : 'M4 3h3v10H4zM9 3h3v10H9z');
      count.setAttribute('aria-live', stopped ? 'polite' : 'off');
    };
    const paint = () => {
      const n = cards.length;
      order.forEach((c, i) => {
        const el = cards[c];
        el.dataset.pos = i < 3 ? String(i) : (i === n - 1 ? '3' : 'far');
        el.style.zIndex = i === n - 1 ? '1' : String(10 - Math.min(i, 8));
        el.classList.toggle('is-top', i === 0);
        el.setAttribute('aria-hidden', String(i !== 0));
      });
      count.textContent = `${order[0] + 1} / ${n}`;
    };
    const next = () => {
      if (moving || drag) return;
      moving = true;
      const top = cards[order[0]];
      top.style.transform = '';
      top.classList.add('is-out');
      setTimeout(() => {
        order.push(order.shift());
        top.classList.remove('is-out');
        paint();
        setTimeout(() => { moving = false; }, REST_MS);
      }, OUT_MS);
    };
    const prev = () => {
      if (moving || drag) return;
      moving = true;
      order.unshift(order.pop());
      const top = cards[order[0]];
      top.style.transition = 'none';
      top.dataset.pos = '0';
      top.style.zIndex = '20';
      top.classList.add('is-out');
      void top.offsetWidth;
      top.style.transition = '';
      top.classList.remove('is-out');
      paint();
      top.style.zIndex = '20';
      setTimeout(() => { top.style.zIndex = '10'; moving = false; }, reduce ? 0 : 420);
    };
    // 직접 넘기면 시계를 처음부터 다시 잰다. 누른 직후 또 넘어가지 않게 한다.
    let timer = 0;
    const arm = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!stopped && !hover && !focus && seen && !drag && !document.hidden) next();
        arm();
      }, EVERY_MS);
    };
    btn('next').addEventListener('click', () => { next(); arm(); });
    btn('prev').addEventListener('click', () => { prev(); arm(); });
    btn('pause').addEventListener('click', () => { stopped = !stopped; labels(); });
    deck.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { prev(); arm(); }
      else if (e.key === 'ArrowRight') { next(); arm(); }
    });
    if (matchMedia('(hover: hover)').matches) {
      deck.addEventListener('pointerenter', () => { hover = true; });
      deck.addEventListener('pointerleave', () => { hover = false; });
    }
    deck.addEventListener('focusin', () => { focus = true; });
    deck.addEventListener('focusout', () => { focus = false; });
    // 끌어서 넘기기: 왼쪽으로 끌면 다음, 오른쪽으로 끌면 이전
    stack.addEventListener('pointerdown', (e) => {
      if (moving || e.button) return;
      const top = cards[order[0]];
      drag = { x: e.clientX, dx: 0, top };
      top.style.transition = 'none';
      stack.classList.add('is-drag');
      stack.setPointerCapture(e.pointerId);
    });
    stack.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.dx = e.clientX - drag.x;
      const shown = drag.dx > 0 ? Math.min(drag.dx, 60) : drag.dx;
      drag.top.style.transform = `translateX(${shown}px) rotate(${shown / 26}deg)`;
    });
    const release = () => {
      if (!drag) return;
      const { dx, top } = drag;
      drag = null;
      stack.classList.remove('is-drag');
      top.style.transition = '';
      top.style.transform = '';
      if (dx < -50) next();
      else if (dx > 50) prev();
      arm();
    };
    stack.addEventListener('pointerup', release);
    stack.addEventListener('pointercancel', release);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => { seen = entries.some((e) => e.isIntersecting); }, { threshold: 0.25 }).observe(stack);
    }
    new MutationObserver(labels).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    deck.classList.add('deck-on');
    paint();
    labels();
    arm();
  }

  // 숫자 그림은 화면에 들어올 때 한 번만 자란다(동작 줄이기 설정에서도 차오르는 것은 보인다, 2026-11-18).
  const viz = document.querySelector('.facts-viz');
  if (viz && 'IntersectionObserver' in window) {
    viz.classList.add('fv-wait');
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      viz.classList.remove('fv-wait');
      io.disconnect();
    }, { threshold: 0.2 });
    io.observe(viz);
  }

  // 학술제 포스터: 처음에는 대표 6개만. 주제를 고르면 그 주제 전부를 보인다. 전시장은 언제나 30개 전부다.
  const fair = document.getElementById('fair');
  const grid = fair && fair.querySelector('.fair-grid');
  const wrap = fair && fair.querySelector('.fair-more-wrap');
  if (!grid || !wrap) return;
  const btn = wrap.querySelector('.fair-more');
  const filters = fair.querySelector('.fair-filters');
  let open = false;
  let filtered = false;
  const paint = () => {
    grid.toggleAttribute('data-collapsed', !open && !filtered);
    wrap.hidden = filtered;
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => {
    open = !open;
    paint();
    if (!open) grid.scrollIntoView({ block: 'nearest' });
  });
  const hint = fair.querySelector('.fair-hint');
  if (filters && hint) filters.after(hint);
  if (filters) {
    filters.addEventListener('click', (e) => {
      const chip = e.target.closest('.fair-chip');
      if (!chip) return;
      filtered = chip !== filters.firstElementChild;
      paint();
    });
  }
  paint();
})();

// 스크롤 효과. 처음에는 지금 화면에 걸친 것만 보이고, 나머지는 화면 안쪽으로 들어올 때 스윽 올라오며 나타난다.
// 위쪽으로 나가면 사라지고, 되돌아오면 다시 나타난다. 스크립트가 없으면 모두 그대로 보인다. 동작 줄이기 설정이면 위치는 움직이지 않고 투명도만 바뀐다(2026-11-18).
(() => {
  if (!('IntersectionObserver' in window)) return;
  const LISTS = '.cases,.flow,.adopt-steps,.adopt-grid,.apart-grid,.about-grid,.small-works,.press,.videos,.timeline,.creds,.reads,.dev-list,.hx-flow,.hx-rules,.hx-tiers,.hx-ms';
  let items;
  try {
    items = [...document.querySelectorAll([
      '.hero-copy', '#hero-deck', '.hero-notes>*', '.dev-box>:not(.dev-list)', '.facts-viz>.fv', '.more-numbers', '.km-sec>*',
      `.block>:not(${LISTS},.fair,.learn-feature,.hx-fig)`, '.fair>*', '.learn-feature>:not(.reads)', '.hx-fig>*', `:is(${LISTS})>*`,
    ].join(','))];
  } catch (e) { return; }
  const header = document.querySelector('.top');
  const settle = new WeakMap();
  const isHidden = (el) => el.classList.contains('rv-below') || el.classList.contains('rv-above');
  const paint = (el, state) => {
    el.classList.toggle('rv-below', state === 'below');
    el.classList.toggle('rv-above', state === 'above');
  };
  // 움직이는 동안만 전환 규칙을 붙인다. 끝나면 떼어 원래의 마우스 효과를 그대로 둔다.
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
    const h = innerHeight;
    // 지금 화면에 걸친 것은 그대로 두고, 화면 밖의 것만 숨긴다. 그래서 처음 그려진 내용이 깜빡이지 않는다.
    const plan = items.map((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return null;
      return r.bottom <= 0 ? 'above' : r.top >= h ? 'below' : null;
    });
    items.forEach((el, i) => {
      clearTimeout(settle.get(el));
      el.classList.remove('rv-move');
      el.style.removeProperty('--rv-d');
      paint(el, plan[i]);
    });
    const first = new WeakSet(items);
    const topLine = header.offsetHeight + Math.round(Math.min(h * 0.09, 84));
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
  setup();
  // 주소창이 줄어드는 휴대폰 스크롤에는 다시 계산하지 않고, 폭이 바뀔 때와 언어를 바꿀 때만 다시 잰다.
  let width = innerWidth, timer = 0, en = document.body.classList.contains('en-mode');
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (innerWidth !== width) { width = innerWidth; setup(); } }, 200);
  });
  new MutationObserver(() => {
    const now = document.body.classList.contains('en-mode');
    if (now !== en) { en = now; setup(); }
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();

// 학술제 연도 탭(2026·2025, 2026-11-08). 스크립트가 없으면 탭 없이 두 해가 모두 보인다. 주소 #fair-2025로 2025를 바로 연다.
(() => {
  const bar = document.querySelector('.fair-years');
  if (!bar) return;
  const tabs = [...bar.querySelectorAll('[role="tab"]')];
  const show = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab, panel = document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  };
  bar.hidden = false;
  tabs.forEach((t) => t.addEventListener('click', () => show(t)));
  bar.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement), k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (i < 0 || !k) return;
    e.preventDefault(); show(tabs[(i + k + tabs.length) % tabs.length], true);
  });
  const want = /^#(fair-2025|class-kace-2025)/.test(location.hash) ? 'fair-2025' : 'fair';
  show(tabs.find((t) => t.getAttribute('aria-controls') === want) || tabs[0]);
})();
