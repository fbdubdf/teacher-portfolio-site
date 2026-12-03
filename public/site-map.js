/* 도구 모음 지식맵: 시나브로 도구를 쓰임새로 묶어 보여 준다.
   소개 페이지를 영어로 바꾸면(body.en-mode) 지도도 영어로 다시 그린다(2026-11-08). */
(function () {
  var el = document.getElementById('siteMap'); if (!el || !window.KnowledgeMap) return; el.textContent = '';
  var isEn = function () { return document.body.classList.contains('en-mode'); };
  // 영어 이름·설명: 주소로 찾는다. 표에 없는 도구는 한국어 그대로 보인다.
  var EN = {
    'https://school-ai.cmhong95.com/': ['Sinabro AI', 'An AI tutor that keeps questions inside the school. It asks students to think first instead of writing the answer for them.'],
    'https://pico.cmhong95.com/': ['Sinabro Pico IDE', 'Code a Raspberry Pi Pico in the browser. Try it on a virtual Pico first, with sensor guides and an AI studio.'],
    'https://judge.cmhong95.com/': ['Sinabro Judge', '200 Python problems with sandboxed grading, linked to the Pico challenges.'],
    'https://data-cards-exam.web.app/': ['Data Explorer Cards', 'Review data science concepts with quizzes, flip cards and short answers.'],
    'https://data.cmhong95.com/': ['Sinabro Data Lab', 'Connect widgets to analyze data and try machine learning, Orange3-style. Export the flow as Python or Jupyter code.'],
    'https://studypython.cmhong95.com/': ['Sinabro Python', 'Write and run real Python in the browser, lesson by lesson: predict, run, explain.'],
    'https://ai-fundamental-e3ebd.web.app/': ['PyCode Racer', 'Python AI code practice for the AI basics class: 39 typing missions, quiz battles and self-checks.'],
    'https://cyberlife.cmhong95.com/': ['Cyber Life game', 'A security game where anyone from middle schoolers to seniors lives through scams and hacks before they happen.'],
    '/teacher-tools.html': ['Classroom toolbox', 'Timer, name picker, groups and seating on one screen. Rosters stay on the device.'],
    'https://docs.cmhong95.com/': ['Sinabro Docs Workshop', '13 PDF tools in the browser: merge, split, compress, N-up, permanent redaction, metadata clean, and more. Files never leave your device.'],
    'https://conference.cmhong95.com/': ['Class board (instead of Padlet)', 'Students post photos and files to the front screen and give feedback. Files stay on the school server.'],
    'https://data-cards-exam.web.app/teacher': ['Data Explorer Cards · teacher view', 'See your class’s progress, weak concepts and written answers; write or edit questions.'],
    'https://data.cmhong95.com/teacher': ['Sinabro Data Lab · teacher view', 'Create a class, invite students with a code, and follow tutorial progress, recent errors and submissions.'],
    'https://hackathon.cmhong95.com/': ['Teacher hackathon platform', 'Teachers use AI to build tools for their own class and admin problems.'],
    'https://adoption.cmhong95.com/': ['School usage dashboard', 'A dashboard and API demo for seeing how much a new tool is used after a school adopts it.'],
    '/learn/': ['Lesson library', 'Sensor guides and lesson materials (Korean).'],
    'https://blog.cmhong95.com/': ['Tech blog', 'Notes on lessons and running the school servers (Korean).'],
    '/': ['About', 'This page.'],
    '/#fair': ['Student gallery', 'AI convergence fair and class projects.'],
    'https://conference.cmhong95.com/|픽셀광장': ['PixelPlaza', 'A training space where you walk around and meet as pixel characters.']
  };
  var HUB_EN = { '학생 수업 도구': 'Student tools', '선생님 · 연수': 'Teachers & training', '읽을거리': 'Reading',
    '학생 수업': 'For students', '데이터·AI': 'Data & AI', '만들기·피코': 'Making & Pico', '선생님 도구': 'For teachers' };
  var HINT_EN = { '학생이 직접 쓰는 도구': 'Tools students use themselves', '데이터 분석과 AI 공부': 'Data analysis and learning AI',
    '코드와 피지컬 컴퓨팅': 'Code and physical computing', '수업 진행과 연수': 'Running classes and training', '수업 사례와 자료': 'Class stories and materials' };
  var hubs = [['learn', '학생 수업', '학생이 직접 쓰는 도구'], ['data', '데이터·AI', '데이터 분석과 AI 공부'], ['make', '만들기·피코', '코드와 피지컬 컴퓨팅'], ['teach', '선생님 도구', '수업 진행과 연수'], ['read', '읽을거리', '수업 사례와 자료']];
  var items = [
    ['learn', '시나브로 AI', '학교 서버에서 돌아가는 AI 튜터', 'https://school-ai.cmhong95.com/'], ['learn', '사이버 인생게임', '사기·해킹을 미리 겪어 보는 보안 게임', 'https://cyberlife.cmhong95.com/'], ['learn', '데이터 탐험 카드', '데이터 과학 개념 복습', 'https://data-cards-exam.web.app/'],
    ['data', '시나브로 데이터 랩', '위젯을 이어 데이터 분석', 'https://data.cmhong95.com/'], ['data', 'PyCode Racer', '파이썬 AI 코드 연습', 'https://ai-fundamental-e3ebd.web.app/'],
    ['make', '시나브로 Pico IDE', '브라우저에서 피코 코딩', 'https://pico.cmhong95.com/'], ['make', '시나브로 파이썬', '브라우저에서 배우는 파이썬', 'https://studypython.cmhong95.com/'], ['make', '시나브로 저지', '파이썬 문제와 채점', 'https://judge.cmhong95.com/'], ['make', '교사 해커톤', '말로 웹앱 만들기', 'https://hackathon.cmhong95.com/'],
    ['teach', '수업 도구함', '타이머·뽑기·모둠·자리', '/teacher-tools.html'], ['teach', '수업 교실', '패들렛처럼 자료 올리고 피드백', 'https://conference.cmhong95.com/'], ['teach', '픽셀광장', '캐릭터로 만나는 연수 공간', 'https://conference.cmhong95.com/'],
    ['read', '기술 블로그', '수업과 서버 운영 기록', 'https://blog.cmhong95.com/'], ['read', '수업 자료실', '센서 가이드와 수업 자료', '/learn/'], ['read', '학생 작품 갤러리', 'AI융합학술제와 수업 작품', '/#fair'],
  ];
  var fallback = hubs.map(function (h) { return { id: h[0], label: h[1], hint: h[2] }; }).concat(items.map(function (x, i) { return { id: 'i' + i, parent: x[0], label: x[1], hint: x[2], href: x[3] }; }));
  function tr(n) {
    if (!isEn()) return n;
    var c = {}; for (var k in n) c[k] = n[k];
    if (!n.parent) { c.label = HUB_EN[n.label] || n.label; c.hint = n.hint ? (HINT_EN[n.hint] || '') : n.hint; }
    else { var e = EN[n.href + '|' + n.label] || EN[n.href]; if (e) { c.label = e[0]; c.hint = e[1]; } }
    return c;
  }
  var base = null, handle = null, shown = null;
  function draw() {
    var en = isEn(); shown = en;
    if (handle && handle.destroy) handle.destroy();
    el.textContent = '';
    var sec = el.closest('.km-sec'); if (sec) sec.setAttribute('aria-label', en ? 'Map of tools and resources' : '도구와 자료 지식맵');
    handle = KnowledgeMap.mount(el, { center: { label: en ? 'Sinabro' : '시나브로' }, title: en ? 'Sinabro knowledge map' : '시나브로 지식맵',
      nodes: base.map(tr), lang: en ? 'en' : 'ko', height: Math.min(500, Math.max(350, innerHeight * .55)) });
  }
  // 언어 단추는 <html lang>을 바꾼다: 바뀌면 다시 그린다
  if (window.MutationObserver) new MutationObserver(function () { if (base && isEn() !== shown) draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  // 개인정보처리방침·메일 같은 바닥글 링크는 지도에 넣지 않는다
  var skip = function (href) { return /^#|^mailto:|privacy\.html|email-protection|\/cdn-cgi\//.test(href); };  // Cloudflare가 메일 링크를 /cdn-cgi/l/email-protection 으로 바꾼다
  fetch('/tools.html').then(function (r) { return r.text(); }).then(function (t) {
    var doc = new DOMParser().parseFromString(t, 'text/html'), out = [], seen = {};
    [].forEach.call(doc.querySelectorAll('h2'), function (h, hi) {
      var hub = 'g' + hi, kids = [], n = h.nextElementSibling;
      while (n && n.tagName !== 'H2') { [].forEach.call(n.matches('a[href]') ? [n] : n.querySelectorAll('a[href]'), function (a) { var href = a.getAttribute('href'), label = a.textContent.trim(); if (!label || seen[href] || skip(href)) return; seen[href] = 1; var box = a.closest('li,div,article'), sp = box && box.querySelector('span'); kids.push({ id: hub + 'k' + kids.length, parent: hub, label: label, hint: sp ? sp.textContent.trim().slice(0, 80) : '', href: href }); }); n = n.nextElementSibling; }
      if (kids.length) { out.push({ id: hub, label: h.textContent.replace(/^\s*\d+\s*/, '').trim() }); out = out.concat(kids); }
    });
    base = out.length >= 4 ? out : fallback; draw();
  }).catch(function () { base = fallback; draw(); });
})();
