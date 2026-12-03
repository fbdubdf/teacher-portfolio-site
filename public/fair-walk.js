// 2026 AI융합학술제 갤러리 워크: 3D로 돌아가는 포스터 고리, 휙 밀어 넘기기, 확대·이동, 이미지 회전, 자동 둘러보기. 의존성 없음.
(function () {
  'use strict';
  var BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  var root = document.getElementById('fair');
  if (!root || !window.HTMLDialogElement) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll('.fair-card'));
  if (!cards.length) return;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var en = function () { return document.body.classList.contains('en-mode'); };
  var label = function (e) { var s = e.querySelector(en() ? '.en' : '.ko'); return s ? s.textContent : e.textContent; };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var btn = function (cls, glyph, ko, eng) { var b = el('button', 'walk-btn ' + cls, glyph); b.type = 'button'; b.dataset.ko = ko; b.dataset.en = eng; return b; };
  var mod = function (a, n) { return ((a % n) + n) % n; };

  var HD = '?hd=5';
  // ── 주제별로 골라 보기 ─────────────────────────
  function fromCard(c) { var b = c.querySelector('b'); return { el: c, n: c.dataset.n, full: c.getAttribute('href') + HD, mid: c.getAttribute('href').replace('.webp', '-m.webp') + HD, ring: c.getAttribute('href').replace('.webp', '-r.webp') + HD, thumb: function () { return c.querySelector('img').src; }, title: function () { return label(b); } }; }
  var fair = cards.map(fromCard), wallList = fair.slice(), list = wallList;
  var filters = el('div', 'fair-filters'); filters.setAttribute('role', 'group'); filters.setAttribute('aria-label', '주제');
  var tags = [];
  cards.forEach(function (c) { var k = c.parentNode.dataset.tag; if (tags.indexOf(k) < 0) tags.push(k); });
  function chip(tag, ko, eng) {
    var b = el('button', 'fair-chip'); b.type = 'button';
    var a = el('span', 'ko', ko), z = el('span', 'en', eng); z.lang = 'en'; b.appendChild(a); b.appendChild(z);
    b.setAttribute('aria-pressed', tag === null ? 'true' : 'false');
    b.addEventListener('click', function () {
      Array.prototype.forEach.call(filters.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      wallList = list = fair.filter(function (it) { var show = tag === null || it.el.parentNode.dataset.tag === tag; it.el.parentNode.hidden = !show; return show; });
    });
    return b;
  }
  filters.appendChild(chip(null, '전체 ' + cards.length, 'All ' + cards.length));
  tags.forEach(function (k) {
    var same = cards.filter(function (c) { return c.parentNode.dataset.tag === k; });
    var tag = same[0].querySelector('.fair-tag');
    filters.appendChild(chip(k, tag.querySelector('.ko').textContent + ' ' + same.length, tag.querySelector('.en').textContent + ' ' + same.length));
  });
  root.querySelector('.fair-grid').before(filters);

  // ── 전시 화면 ─────────────────────────────────
  var dlg = el('dialog', 'walk'); dlg.setAttribute('aria-label', '2026 AI융합학술제 지도 작품');
  var top = el('div', 'walk-top'), count = el('span', 'walk-count'), title = el('p', 'walk-title'); title.setAttribute('aria-live', 'polite');
  var tools = el('div', 'walk-tools');
  var play = btn('walk-play', '▶', '자동으로 둘러보기', 'Auto tour');
  var turn = btn('walk-turn', '⟳', '이미지 90도 회전 (R)', 'Rotate image 90° (R)');
  var out = btn('', '−', '축소', 'Zoom out'), fit = btn('walk-fit', '100%', '처음 크기로', 'Reset view'), inn = btn('', '+', '확대', 'Zoom in');
  var close = btn('', '✕', '닫기', 'Close');
  // PDF로 낸 작품(목록에 pdf가 있을 때만 보임): 이름을 가리고 다시 만든 PDF를 내려받는다
  var pdfA = el('a', 'walk-btn walk-pdf', 'PDF ↓'); pdfA.dataset.ko = '이름을 가린 PDF 내려받기'; pdfA.dataset.en = 'Download the PDF (names removed)';
  pdfA.style.cssText = 'display:none;align-items:center;justify-content:center;text-decoration:none;box-sizing:border-box;white-space:nowrap';
  [pdfA, play, turn, out, fit, inn, close].forEach(function (b) { tools.appendChild(b); });
  top.appendChild(count); top.appendChild(title); top.appendChild(tools);
  var stage = el('div', 'walk-stage'), ring = el('div', 'walk-ring'), img = el('img', 'walk-img'); img.src = BLANK; img.draggable = false; img.alt = '';
  var prev = btn('walk-nav walk-prev', '‹', '이전 작품', 'Previous'), next = btn('walk-nav walk-next', '›', '다음 작품', 'Next');
  stage.appendChild(ring); stage.appendChild(img); stage.appendChild(prev); stage.appendChild(next);
  var bar = el('div', 'walk-progress'), barFill = el('i'), barText = el('span'); bar.hidden = true; bar.setAttribute('role', 'status'); bar.appendChild(barText); var barTrack = el('b'); barTrack.appendChild(barFill); bar.appendChild(barTrack); stage.appendChild(bar);
  var strip = el('div', 'walk-strip'), body = el('div', 'walk-body'), side = el('aside', 'walk-side');
  body.appendChild(stage); body.appendChild(side);
  dlg.appendChild(top); dlg.appendChild(body); dlg.appendChild(strip);
  document.body.appendChild(dlg);

  // ── 오른쪽: 소감, 활동 사진 (학생 이름·학번은 2026-11-08부터 싣지 않음) ─────────
  var setId = null;
  function fillSide(c) {
    var on = !!c.side; dlg.classList.toggle('has-side', on); side.textContent = '';
    if (!on) return;
    side.scrollTop = 0;
    if (c.photos && c.photos.length) {
      side.appendChild(el('p', 'walk-side-label', en() ? 'In the classroom' : '활동 사진'));
      var ph = el('div', 'walk-photos');
      c.photos.forEach(function (f) { var i = el('img'); i.src = f.src; i.alt = ''; i.loading = 'lazy'; i.width = f.w; i.height = f.h; ph.appendChild(i); });
      side.appendChild(ph);
    }
    side.appendChild(el('p', 'walk-side-label', en() ? 'Reflections (in Korean)' : '소감'));
    if (c.notes && c.notes.length) c.notes.forEach(function (t) { var q = el('blockquote', 'walk-note'); t.split('\n').forEach(function (line) { if (line.trim()) q.appendChild(el('p', '', line)); }); side.appendChild(q); });
    else side.appendChild(el('p', 'walk-note-none', en() ? 'No reflection was posted for this project.' : '이 작품에는 남긴 소감이 없어요.'));
  }
  // 수업 카드: 패들렛 작품을 같은 전시장에서 본다
  var cache = {};
  function openClass(id, from, want) {
    var go2 = function (items) {
      list = items; setId = 'class-' + id;
      var rs = items.map(function (x) { return x.ratio; }).sort(function (a, b) { return a - b; }); cardRatio = rs[Math.floor(rs.length / 2)] || 1.416;
      var at = 0; if (want) { items.forEach(function (x, k) { if (x.n === want) at = k; }); }
      open(at, from);
    };
    if (cache[id]) return go2(cache[id]);
    fetch('/gallery/' + id + '.json' + HD, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      cache[id] = d.items.map(function (x) {
        return { n: x.n, full: x.file + '.webp' + HD, mid: x.file + '-m.webp' + HD, ring: x.file + '-r.webp' + HD, thumb: function () { return x.file + '-t.webp' + HD; }, title: function () { return x.title ? (en() && x.title_en ? x.title_en : x.title) : (en() ? 'Project ' : '작품 ') + x.n; }, ratio: x.h / x.w, side: x.side !== false, notes: x.notes, photos: x.photos, pdf: x.pdf || '' };
      });
      go2(cache[id]);
    }).catch(function () { if (from && from.href) location.href = from.href; });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-gallery]'), function (a) {
    a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); openClass(a.dataset.gallery, a, a.dataset.n); });
  });

  // ── 고화질 불러오기: 받은 만큼 진행 막대로 보여 주고, 다 받으면 바꾼다 ──────
  // 받은 파일은 브라우저 캐시에 남으므로 같은 주소를 img에 넣으면 다시 받지 않는다.
  var jobs = {}, ready = {}, keep = [], barJob = null, barTimer = 0;
  function barPaint() {
    var j = barJob; if (!j) return;
    bar.hidden = false; bar.classList.toggle('is-unknown', j.pct === null); barFill.style.width = (j.pct === null ? 100 : j.pct) + '%';
    barText.textContent = (en() ? 'Loading full resolution' : '고화질 불러오는 중') + (j.pct === null ? '…' : ' ' + j.pct + '%');
  }
  function barShow(j) { barJob = j; clearTimeout(barTimer); barTimer = setTimeout(barPaint, 160); }
  function barHide(j) { if (j && barJob !== j) return; barJob = null; clearTimeout(barTimer); bar.hidden = true; }
  function fetchHD(url) {
    if (ready[url]) return null;
    if (jobs[url]) return jobs[url];
    var ctrl = window.AbortController ? new AbortController() : null, j = { url: url, pct: 0, ctrl: ctrl };
    var decode = function () {
      var m = new Image(); m.src = url; keep.push(m); if (keep.length > 8) keep.shift();
      return (m.decode ? m.decode() : Promise.reject()).catch(function () { return new Promise(function (ok, no) { if (m.complete && m.naturalWidth) ok(); else { m.onload = ok; m.onerror = no; } }); });
    };
    var pull = (window.fetch && window.ReadableStream) ? fetch(url, ctrl ? { signal: ctrl.signal } : {}).then(function (r) {
      if (!r.ok || !r.body) throw new Error('http');
      var total = +r.headers.get('content-length') || 0, got = 0, rd = r.body.getReader(); if (!total) j.pct = null;
      return (function step() { return rd.read().then(function (x) {
        if (x.done) return;
        got += x.value.length; if (total) { j.pct = Math.min(99, Math.round(got / total * 100)); if (barJob === j) barPaint(); }
        return step();
      }); })();
    }) : Promise.reject(new Error('no stream'));
    j.promise = pull.catch(function (e) { if (e && e.name === 'AbortError') throw e; j.pct = null; if (barJob === j) barPaint(); }).then(decode).then(function () { ready[url] = true; delete jobs[url]; return url; }, function (e) { delete jobs[url]; throw e; });
    jobs[url] = j; return j;
  }
  var bgJob = null;
  function background(url) {          // 멈춰 있는 작품의 확대용 원본을 미리 받아 둔다
    if (ready[url] || (navigator.connection && navigator.connection.saveData)) return;
    if (bgJob && bgJob.url !== url && bgJob.ctrl && barJob !== bgJob) bgJob.ctrl.abort();
    bgJob = fetchHD(url); if (bgJob) bgJob.promise.catch(function () {});
  }

  // ── 포스터 고리 ───────────────────────────────
  var STEP = 27, HALF = 3;                 // 한 칸 27도, 앞뒤 3장씩 보인다
  var pool = [];
  for (var j = 0; j < HALF * 2 + 1; j++) { var w = el('div', 'walk-card'), im = el('img'); im.src = BLANK; im.alt = ''; im.draggable = false; w.appendChild(im); ring.appendChild(w); pool.push({ box: w, img: im, k: null }); }
  var pos = 0, target = 0, raf = 0, last = 0, cardW = 300, cardH = 424, radius = 600, current = -1, cardRatio = 1.416;
  function size() {
    var r = stage.getBoundingClientRect();
    cardH = Math.max(160, r.height - 28); cardW = cardH / cardRatio;
    if (cardW > r.width * 0.74) { cardW = r.width * 0.74; cardH = cardW * cardRatio; }
    radius = cardW * 1.9;
    ring.style.perspective = Math.max(900, cardW * 4.2) + 'px';
    pool.forEach(function (p) { p.box.style.width = cardW + 'px'; p.box.style.height = cardH + 'px'; p.box.style.margin = (-cardH / 2) + 'px 0 0 ' + (-cardW / 2) + 'px'; });
  }
  function render() {
    var n = list.length, base = Math.round(pos), half = Math.min(HALF, Math.floor((n - 1) / 2));
    pool.forEach(function (p, i) {
      var k = base + i - HALF;
      if (Math.abs(k - base) > half) { p.box.hidden = true; p.k = null; return; }
      p.box.hidden = false;
      if (p.k !== k) {
        p.k = k; p.mid = false;
        var c = list[mod(k, n)]; p.box.dataset.n = c.n;
        if (ready[c.mid]) { p.img.src = c.mid; p.mid = true; }
        else {
          p.img.src = ready[c.ring] ? c.ring : c.thumb();
          if (!ready[c.ring]) (function (q, kk, u) { var r = new Image(); r.onload = function () { ready[u] = true; if (q.k === kk && !q.mid) q.img.src = u; }; r.src = u; })(p, k, c.ring);
        }
      }
      var d = k - pos, a = d * STEP, rad = a * Math.PI / 180;
      p.box.style.transform = 'translate3d(' + (Math.sin(rad) * radius) + 'px,0,' + ((Math.cos(rad) - 1) * radius) + 'px) rotateY(' + a + 'deg)';
      p.box.style.opacity = Math.max(0, Math.min(1, 3.2 - Math.abs(d)));
      p.box.style.zIndex = 100 - Math.round(Math.abs(d) * 10);
      p.box.classList.toggle('is-front', k === base);
    });
    var at = mod(base, n);
    if (at !== current) { current = at; info(); }
  }
  function info() {
    var c = list[current], n = c.n;
    count.textContent = n + ' · ' + (current + 1) + '/' + list.length;
    title.textContent = c.title();
    if (c.pdf) { pdfA.href = c.pdf + HD; pdfA.setAttribute('download', (setId || 'class') + '-' + n + '.pdf'); pdfA.style.display = 'inline-flex'; } else { pdfA.removeAttribute('href'); pdfA.style.display = 'none'; }
    fillSide(c);
    stage.dataset.current = n;
    Array.prototype.forEach.call(strip.children, function (b, k) {
      if (k === current) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest', inline: 'center' }); } else b.removeAttribute('aria-current');
    });
  }
  function frame(now) {
    var dt = Math.min(48, now - (last || now)); last = now;
    pos += (target - pos) * (calm ? 1 : 1 - Math.exp(-dt / 105));
    if (Math.abs(target - pos) < 0.002) { pos = target; render(); raf = 0; last = 0; settled(); return; }
    render(); raf = requestAnimationFrame(frame);
  }
  function go() { stage.classList.add('is-spinning'); if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function medium(c) { return c.mid; }
  // 멈춘 포스터는 화면 해상도로 바꾸고, 확대에 쓸 원본을 미리 받아 둔다. 휙휙 넘기는 동안에는 작은 이미지만 쓴다.
  var idle = 0;
  function settled() {
    stage.classList.remove('is-spinning');
    var c = list[current]; if (!c) return;
    pool.forEach(function (p) {
      if (p.k === target && !p.mid) {
        p.mid = true; var k = p.k, u = medium(c), j = fetchHD(u), put = function () { if (p.k === k) p.img.src = u; };
        if (!j) put(); else { barShow(j); j.promise.then(function () { barHide(j); put(); }, function () { barHide(j); }); }
      }
    });
    (new Image()).src = medium(list[mod(current + 1, list.length)]); (new Image()).src = medium(list[mod(current - 1, list.length)]);
    clearTimeout(idle); idle = setTimeout(function () { var now = list[current]; if (now === c && dlg.open) background(c.full); }, 700);
    try { history.replaceState(null, '', '#' + (setId || 'fair') + '-' + c.n); } catch (e) {}
  }
  function flip(by) { zoomOff(); target += by; go(); }
  function jump(i) { var n = list.length, d = mod(i - mod(target, n), n); if (d > n / 2) d -= n; flip(d); }

  // ── 확대·회전 (포스터 한 장) ──────────────────
  var s = 1, x = 0, y = 0, rot = 0, MAX = 8, fullOf = null, token = 0;
  var solo = function () { return s > 1.01 || rot % 360 !== 0; };
  function apply() {
    var r = stage.getBoundingClientRect(), side = mod(rot, 180) !== 0, ratio = 1;
    if (side) { var ih = r.height - 20, iw = Math.min(r.width - 20, ih / cardRatio); ih = iw * cardRatio; ratio = Math.min((r.width - 20) / ih, (r.height - 20) / iw); }
    var sc = s * ratio, mx = Math.max(0, r.width * (s - 1) / 2), my = Math.max(0, r.height * (s - 1) / 2);
    x = Math.min(mx, Math.max(-mx, x)); y = Math.min(my, Math.max(-my, y));
    img.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + rot + 'deg) scale(' + sc + ')';
    stage.classList.toggle('is-zoomed', s > 1.01); stage.classList.toggle('is-solo', solo());
    fit.textContent = Math.round(s * 100) + '%';
  }
  function swapFull(u) {
    var my = ++token, j = fetchHD(u), put = function () { if (my === token) img.src = u; };
    if (!j) { put(); barHide(); return; }
    barShow(j); j.promise.then(function () { barHide(j); put(); }, function () { barHide(j); });
  }
  function soloOn() {
    var c = list[current];
    if (!solo() || img.dataset.n !== c.n) { img.dataset.n = c.n; img.src = pool[HALF].img.src; img.alt = c.title(); fullOf = null; swapFull(medium(c)); }
  }
  function wantFull() { var c = list[current]; if ((s > 1.02 || rot % 360 !== 0) && fullOf !== c) { fullOf = c; swapFull(c.full); } }
  function zoomOff() { if (!solo() && s === 1) return; token++; s = 1; x = 0; y = 0; rot = 0; apply(); barHide(); }
  function zoomAt(cx, cy, ns) {
    ns = Math.min(MAX, Math.max(1, ns));
    if (Math.abs(pos - target) > 0.002) { pos = target; render(); }
    soloOn();
    var r = stage.getBoundingClientRect(), px = cx - r.left - r.width / 2, py = cy - r.top - r.height / 2;
    x = px - (px - x) * (ns / s); y = py - (py - y) * (ns / s); s = ns; apply(); wantFull();
    if (!solo()) zoomOff();
  }
  function center(f) { var r = stage.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 2, s * f); }
  function rotate() { stop(); soloOn(); rot += 90; if (rot >= 360) rot = 0; x = 0; y = 0; apply(); wantFull(); if (!solo()) zoomOff(); }

  // ── 열기·닫기·자동 ─────────────────────────────
  var timer = null, opener = null;
  function tips() { [pdfA, play, turn, out, fit, inn, close, prev, next].forEach(function (b) { var n = en() ? b.dataset.en : b.dataset.ko; b.title = n; b.setAttribute('aria-label', n); }); }
  function buildStrip() {
    strip.textContent = '';
    list.forEach(function (c, i) {
      var b = el('button', 'walk-thumb'); b.type = 'button'; var th = el('img'); th.src = c.thumb(); th.alt = ''; th.loading = 'lazy';
      b.appendChild(th); b.setAttribute('aria-label', c.n + '. ' + c.title());
      b.addEventListener('click', function () { stop(); jump(i); });
      strip.appendChild(b);
    });
  }
  function open(i, from) {
    opener = from || null; tips(); buildStrip();
    document.documentElement.classList.add('walk-open'); dlg.showModal();
    if (list[i] && list[i].side) dlg.classList.add('has-side');
    size(); pool.forEach(function (p) { p.k = null; p.mid = false; });
    s = 1; x = 0; y = 0; rot = 0; apply(); pos = target = i; current = -1; render(); settled();
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } play.textContent = '▶'; play.setAttribute('aria-pressed', 'false'); }
  function start() { timer = setInterval(function () { flip(1); }, 4000); play.textContent = '❚❚'; play.setAttribute('aria-pressed', 'true'); }
  dlg.addEventListener('close', function () {
    stop(); token++; barHide(); clearTimeout(idle); if (bgJob && bgJob.ctrl) bgJob.ctrl.abort(); if (raf) { cancelAnimationFrame(raf); raf = 0; } list = wallList; setId = null; cardRatio = 1.416; dlg.classList.remove('has-side');
    document.documentElement.classList.remove('walk-open'); img.removeAttribute('src'); img.dataset.n = '';
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (opener) opener.focus();
  });
  cards.forEach(function (c) {
    c.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); list = wallList; setId = null; open(list.map(function (x) { return x.el; }).indexOf(c), c); });
  });
  var startBtn = root.querySelector('.fair-start');
  if (startBtn) startBtn.addEventListener('click', function () { list = wallList; setId = null; open(0, startBtn); start(); });
  play.addEventListener('click', function () { if (timer) stop(); else start(); });
  turn.addEventListener('click', rotate);
  prev.addEventListener('click', function () { stop(); flip(-1); });
  next.addEventListener('click', function () { stop(); flip(1); });
  inn.addEventListener('click', function () { stop(); center(1.5); });
  out.addEventListener('click', function () { center(1 / 1.5); });
  fit.addEventListener('click', zoomOff);
  close.addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    var k = e.key, z = s > 1.01;
    if (k === 'ArrowRight' && !z) { stop(); flip(1); }
    else if (k === 'ArrowLeft' && !z) { stop(); flip(-1); }
    else if (k === 'ArrowRight') { x -= 80; apply(); }
    else if (k === 'ArrowLeft') { x += 80; apply(); }
    else if (k === 'ArrowUp' && z) { y += 80; apply(); }
    else if (k === 'ArrowDown' && z) { y -= 80; apply(); }
    else if (k === '+' || k === '=') { stop(); center(1.5); }
    else if (k === '-') center(1 / 1.5);
    else if (k === '0') zoomOff();
    else if (k === 'r' || k === 'R') rotate();
    else return;
    e.preventDefault();
  });

  // ── 휠: 돌리기(확대 중이거나 Ctrl이면 확대) ─────
  var wheelSum = 0, wheelAt = 0;
  stage.addEventListener('wheel', function (e) {
    e.preventDefault(); stop();
    if (e.ctrlKey || s > 1.01) { zoomAt(e.clientX, e.clientY, s * (e.deltaY < 0 ? 1.2 : 1 / 1.2)); return; }
    var now = Date.now(); if (now - wheelAt > 250) wheelSum = 0; wheelAt = now;
    wheelSum += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(wheelSum) >= 50) { flip(wheelSum > 0 ? 1 : -1); wheelSum = 0; }
  }, { passive: false });

  // ── 끌기·던지기·두 손가락 확대 ─────────────────
  var pts = new Map(), sx = 0, sy = 0, startPos = 0, moved = false, pinch = 0, lastTap = 0, samples = [], dragging = false;
  function gap() { var v = Array.from(pts.values()); return Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y); }
  stage.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button')) return;
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    sx = e.clientX; sy = e.clientY; moved = false; dragging = false; samples = [{ t: e.timeStamp, x: e.clientX }];
    if (pts.size === 2) pinch = gap();
    if (pts.size === 1 && !solo()) { stop(); startPos = pos; if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  });
  stage.addEventListener('pointermove', function (e) {
    var p = pts.get(e.pointerId); if (!p) return;
    var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (pts.size === 2) {
      var g = gap(); if (pinch) { var v = Array.from(pts.values()); stop(); zoomAt((v[0].x + v[1].x) / 2, (v[0].y + v[1].y) / 2, s * g / pinch); }
      pinch = g; moved = true; return;
    }
    if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 6) moved = true;
    if (s > 1.01) { x += dx; y += dy; apply(); return; }
    if (solo()) return;
    if (moved) {
      dragging = true; stage.classList.add('is-spinning');
      pos = startPos - (e.clientX - sx) / (cardW * 0.8); target = Math.round(pos); render();
      samples.push({ t: e.timeStamp, x: e.clientX }); if (samples.length > 6) samples.shift();
    }
  });
  function up(e) {
    if (!pts.has(e.pointerId)) return;
    var single = pts.size === 1; pts.delete(e.pointerId); pinch = 0;
    if (!single) return;
    if (dragging) {
      // 놓는 순간의 빠르기만큼 더 돈다
      var a = samples[0], b = samples[samples.length - 1], ms = Math.max(1, b.t - a.t), v = (b.x - a.x) / ms;
      var extra = -v / (cardW * 0.8) * 320;
      target = Math.round(pos + Math.max(-9, Math.min(9, extra))); dragging = false; go(); return;
    }
    if (rot % 360 !== 0 && s <= 1.01) {
      var dx = e.clientX - sx; if (Math.abs(dx) > 60) { flip(dx < 0 ? 1 : -1); return; }
    }
    if (moved) return;
    if (s > 1.01 || rot % 360 !== 0) {
      var now = Date.now(); if (now - lastTap < 320) { zoomOff(); lastTap = 0; } else lastTap = now;
      return;
    }
    var hit = document.elementFromPoint(e.clientX, e.clientY), box = hit && hit.closest && hit.closest('.walk-card');
    if (!box) return;
    if (box.classList.contains('is-front')) { stop(); zoomAt(e.clientX, e.clientY, 2.5); return; }
    var pk = pool.filter(function (q) { return q.box === box; })[0];
    if (pk && pk.k !== null) { stop(); flip(pk.k - target); }
  }
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
  window.addEventListener('resize', function () { if (dlg.open) { size(); render(); apply(); } });
  // 주소로 특정 작품 바로 열기: /#fair-07
  var m = /^#fair-(\d\d)$/.exec(location.hash);
  if (m) { var c0 = fair.filter(function (c) { return c.n === m[1]; })[0]; if (c0) { root.scrollIntoView(); open(fair.indexOf(c0), c0.el); } }
  var g = /^#class-([\w-]+?)-(\d+)$/.exec(location.hash);
  if (g) { var tg = document.querySelector('[data-gallery="' + g[1] + '"]'); if (tg) { tg.scrollIntoView(); openClass(g[1], tg, g[2]); } }
})();
