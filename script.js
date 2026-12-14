{
  // ---- 설정 읽기 (config.js + 링크 뒤 ?to=&age=&from=&msg=) ----
  const C = Object.assign({}, window.CONFIG || {});
  const q = new URLSearchParams(location.search);
  if (q.get('to')) C.to = q.get('to');
  if (q.get('from')) C.from = q.get('from');
  if (q.get('age') && !isNaN(+q.get('age'))) C.age = +q.get('age');
  if (q.get('msg')) C.finalMessage = q.get('msg');
  C.age = Math.max(1, Math.round(+C.age || 1));

  const fill = s => String(s || '').replace(/\{(\w+)\}/g, (m, k) => C[k] ?? m);
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = fill(C[el.dataset.t]));
  document.title = `${C.to}님께 새해 나이 배달 왔어요`;
  document.getElementById('bigYear').textContent = C.year;
  document.getElementById('sign').textContent = `– ${C.from} 드림 –`;

  // 수령증
  const rows = [
    ['수령인', `${C.to} 님`], ['보낸이', `${C.from} (그리고 시간)`], ['품목', '나이 1살 (새 상품)'],
    ['수량', '1개 · 매년 자동 배송'], ['배송비', '무료 (대신 세월로 결제)'], ['반품', '불가'], ['유통기한', '평생']
  ];
  const dl = document.getElementById('receiptRows');
  rows.forEach(([k, v], i) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = v;
    dt.style.animationDelay = dd.style.animationDelay = (0.3 + i * 0.22) + 's';
    dl.append(dt, dd);
  });

  // 나이 롤
  const roll = document.getElementById('roll');
  const inner = document.createElement('div'); inner.className = 'inner';
  [C.age - 1, C.age].forEach(n => { const s = document.createElement('span'); s.textContent = n; inner.append(s); });
  roll.append(inner);

  // ---- 장면 진행 ----
  const scenes = [...document.querySelectorAll('.scene')];
  const hint = document.getElementById('hint');
  const last = scenes.length - 1;
  let cur = -1, lock = false;
  const waitFor = { 2: true, 6: true };   // 버튼으로만 넘어가는 장면
  const minTime = [600, 1400, 600, 2000, 2300, 3200, 0];

  function go(n) {
    cur = n; lock = true;
    scenes.forEach((s, i) => s.classList.toggle('on', i === n));
    hint.classList.add('off');
    hint.textContent = n === 0 ? '화면을 톡 눌러 문 열기' : '톡 눌러서 계속';
    if (n === 3) setTimeout(() => confetti(80), 1000);
    if (n === 4) {
      inner.style.transform = 'none'; document.getElementById('barFill').style.width = '0';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        inner.style.transform = 'translateY(-1em)';
        document.getElementById('barFill').style.width = '100%';
      }));
    }
    if (n === 6) confetti(140);
    if (n === 2) resetNo();
    setTimeout(() => { lock = false; if (!waitFor[n]) hint.classList.remove('off'); }, minTime[n]);
  }

  document.getElementById('stage').addEventListener('click', e => {
    if (e.target.closest('button') || lock || waitFor[cur]) return;
    if (cur < last) go(cur + 1);
  });

  // 반품 불가 장면: "수령 거부"는 도망가요
  const no = document.getElementById('no'), noMsg = document.getElementById('noMsg');
  const jokes = ['안 돼요 😅', '거부는 접수되지 않습니다', '고객님 도망가시면 안 돼요', '이미 결제 완료(세월로)', '포기하시면 편해요'];
  let tries = 0;
  function resetNo() { tries = 0; no.style.transform = 'none'; no.textContent = '수령 거부'; noMsg.textContent = ''; }
  function flee(e) {
    e.preventDefault(); e.stopPropagation();
    tries++;
    const x = (Math.random() * 2 - 1) * Math.min(130, innerWidth / 3), y = (Math.random() * 2 - 1) * 110;
    no.style.transform = `translate(${x}px,${y}px) rotate(${(Math.random() * 40 - 20)}deg)`;
    noMsg.textContent = jokes[(tries - 1) % jokes.length];
    if (tries >= 4) no.textContent = '받을게요…';
    if (tries >= 5) go(3);
  }
  no.addEventListener('pointerdown', flee);
  no.addEventListener('click', flee);
  no.addEventListener('mouseenter', e => { if (tries < 3) flee(e); });
  document.getElementById('yes').addEventListener('click', () => go(3));

  // 마지막 장면 버튼
  document.getElementById('again').addEventListener('click', () => { document.getElementById('confetti').innerHTML = ''; go(0); });
  const copyBtn = document.getElementById('copy');
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); copyBtn.textContent = '복사 완료!'; }
    catch { copyBtn.textContent = '주소창 링크를 복사해 주세요'; }
    setTimeout(() => copyBtn.textContent = '링크 복사', 2000);
  });

  // 꽃가루
  const box = document.getElementById('confetti');
  const colors = ['#ff3b3b', '#fff', '#2b1a10', '#ff8fa3', '#7fd3ff', '#3ad07a'];
  function confetti(n) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
      p.style.setProperty('--r', (Math.random() * 1080) + 'deg');
      p.style.animationDuration = (2 + Math.random() * 2) + 's';
      p.style.animationDelay = (Math.random() * 0.6) + 's';
      box.append(p);
      setTimeout(() => p.remove(), 5000);
    }
  }

  go(0);
}
