'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const save = (k, v) => { try { localStorage.setItem('tt-' + k, v); } catch (e) {} };
  const load = k => { try { return localStorage.getItem('tt-' + k); } catch (e) { return null; } };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const names = () => $('names').value.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
  const num = (id, lo, hi, dflt) => { const n = parseInt($(id).value, 10); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : dflt; };
  // 도구 전환
  const tabs = [...document.querySelectorAll('.tt-tabs button')];
  function show(t) {
    tabs.forEach(b => b.setAttribute('aria-selected', String(b.dataset.t === t)));
    ['timer', 'pick', 'group', 'seat'].forEach(id => { $(id).hidden = id !== t; });
    $('roster').hidden = t === 'timer';
    save('tab', t);
  }
  tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.t)));
  // 명단
  const refresh = () => { $('count').textContent = names().length + '명'; save('names', $('names').value); resetPick(); };
  $('names').value = load('names') || '';
  $('names').addEventListener('input', refresh);
  $('sample').addEventListener('click', () => { const n = Math.max(names().length, 30); $('names').value = Array.from({ length: n }, (_, i) => (i + 1) + '번').join('\n'); refresh(); });
  $('clear').addEventListener('click', () => { $('names').value = ''; refresh(); });
  // 타이머
  let total = 300, left = 300, end = 0, tick = 0, audio = null;
  const paint = () => {
    const s = Math.ceil(left), c = $('clock');
    c.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    c.classList.toggle('warn', s > 0 && s <= 10);
    $('timeBar').style.width = (total ? left / total * 100 : 0) + '%';
  };
  const stop = () => { clearInterval(tick); tick = 0; $('go').textContent = left > 0 && left < total ? '계속' : '시작'; };
  const set = sec => { stop(); total = left = sec; $('clock').classList.remove('done'); paint(); $('go').textContent = '시작'; save('min', String(sec / 60)); };
  function ring() {
    try {
      const a = audio || (audio = new (window.AudioContext || window.webkitAudioContext)());
      [0, .35, .7].forEach(t => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.25, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .3); o.connect(g).connect(a.destination); o.start(a.currentTime + t); o.stop(a.currentTime + t + .3); });
    } catch (e) {}
  }
  $('go').addEventListener('click', () => {
    if (tick) { left = Math.max(0, (end - Date.now()) / 1000); stop(); paint(); return; }
    if (left <= 0) left = total;
    $('clock').classList.remove('done');
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) {}
    end = Date.now() + left * 1000; $('go').textContent = '멈춤';
    tick = setInterval(() => { left = Math.max(0, (end - Date.now()) / 1000); paint(); if (left <= 0) { stop(); $('clock').classList.add('done'); ring(); } }, 200);
  });
  $('reset').addEventListener('click', () => set(total));
  $('presets').addEventListener('click', e => { const m = e.target.dataset && e.target.dataset.m; if (m) { $('mins').value = ''; set(+m * 60); } });
  $('mins').addEventListener('input', () => { const n = num('mins', 1, 180, 0); if (n) set(n * 60); });
  $('full').addEventListener('click', () => { const t = $('timer'); if (document.fullscreenElement) document.exitFullscreen(); else if (t.requestFullscreen) t.requestFullscreen(); });
  // 뽑기
  let pool = [], picked = [];
  function resetPick() { pool = names(); picked = []; $('history').textContent = ''; $('pickLeft').textContent = pool.length ? '남은 사람 ' + pool.length + '명' : '왼쪽에 명단을 넣어 주세요'; $('picked').textContent = '누구일까요?'; }
  $('resetPick').addEventListener('click', resetPick);
  $('draw').addEventListener('click', () => {
    const all = names();
    if (!all.length) { $('picked').textContent = '명단을 넣어 주세요'; return; }
    const repeat = !$('noRepeat').checked;
    if (!repeat && !pool.length) { $('picked').textContent = '모두 뽑았어요'; return; }
    const from = repeat ? all : pool, winner = from[Math.floor(Math.random() * from.length)];
    const box = $('picked'), btn = $('draw'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    btn.disabled = true; box.classList.add('spin');
    let i = 0; const steps = calm ? 0 : 14;
    (function roll() {
      if (i++ < steps) { box.textContent = from[Math.floor(Math.random() * from.length)]; setTimeout(roll, 40 + i * 9); return; }
      box.textContent = winner; box.classList.remove('spin'); btn.disabled = false;
      if (!repeat) pool.splice(pool.indexOf(winner), 1);
      picked.push(winner);
      const li = document.createElement('li'); li.textContent = winner; $('history').append(li);
      $('pickLeft').textContent = repeat ? '' : '남은 사람 ' + pool.length + '명';
    })();
  });
  // 모둠
  let groupText = '';
  $('makeGroups').addEventListener('click', () => {
    const list = shuffle(names()), n = Math.min(num('gCount', 2, 20, 4), Math.max(1, list.length)), box = $('groups');
    box.textContent = ''; const groups = Array.from({ length: n }, () => []);
    if (!list.length) { box.textContent = '왼쪽에 명단을 넣어 주세요.'; return; }
    list.forEach((name, i) => groups[i % n].push(name));
    groups.forEach((g, i) => { const d = document.createElement('div'); d.className = 'tt-group'; const b = document.createElement('b'); b.textContent = (i + 1) + '모둠 · ' + g.length + '명'; d.append(b); g.forEach(x => { const s = document.createElement('span'); s.textContent = x; d.append(s); }); box.append(d); });
    groupText = groups.map((g, i) => (i + 1) + '모둠: ' + g.join(', ')).join('\n'); $('copyGroups').hidden = false; $('copyGroups').textContent = '복사';
  });
  $('copyGroups').addEventListener('click', async e => { try { await navigator.clipboard.writeText(groupText); e.target.textContent = '복사했어요'; } catch (err) { e.target.textContent = '복사 실패'; } });
  // 자리
  let chosen = null;
  $('makeSeats').addEventListener('click', () => {
    const r = num('rows', 1, 12, 5), c = num('cols', 1, 12, 6), list = shuffle(names()), box = $('seats');
    box.textContent = ''; box.style.gridTemplateColumns = 'repeat(' + c + ',minmax(64px,1fr))'; chosen = null;
    if (!list.length) { box.style.gridTemplateColumns = ''; box.textContent = '왼쪽에 명단을 넣어 주세요.'; return; }
    for (let i = 0; i < r * c; i++) {
      const s = document.createElement('button'); s.type = 'button'; s.className = 'tt-seat'; s.textContent = list[i] || ''; if (!list[i]) s.classList.add('empty');
      s.addEventListener('click', () => {
        if (!chosen) { chosen = s; s.classList.add('sel'); return; }
        const a = chosen.textContent, b = s.textContent; chosen.textContent = b; s.textContent = a;
        chosen.classList.toggle('empty', !b); s.classList.toggle('empty', !a); chosen.classList.remove('sel'); chosen = null;
      });
      box.append(s);
    }
    $('printSeats').hidden = false;
    const over = list.length - r * c; if (over > 0) { const p = document.createElement('p'); p.style.gridColumn = '1/-1'; p.className = 'k-error'; p.textContent = '자리가 ' + over + '개 모자라요. 줄이나 칸을 늘려 주세요.'; box.append(p); }
  });
  $('printSeats').addEventListener('click', () => window.print());
  // 시작
  const saved = parseFloat(load('min')); set(saved > 0 ? saved * 60 : 300);
  refresh(); show(load('tab') || 'timer');
})();
