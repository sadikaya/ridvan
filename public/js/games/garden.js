/* Draw a rectangle with the right area, fence or both. Often more than one answer works. */
R.register({ id: 'garden', tasks: 6, mount(stage, api) {
  const { t, int, sfx, $, $$ } = R, COLS = 10, ROWS = 6;
  const step = (k, name) => `<div class="step"><button class="num" data-k="${k}" data-d="-1" aria-label="${name}: ${t('less')}">−</button><span>${name}</span><button class="num" data-k="${k}" data-d="1" aria-label="${name}: ${t('more')}">+</button></div>`;
  stage.innerHTML = `<div class="say" aria-live="polite"></div>
    <div class="yard"><div class="bun">${R.bunny()}</div><div class="soil">${'<i></i>'.repeat(COLS * ROWS)}<div class="plot" hidden><b class="pw"></b><b class="ph"></b></div></div></div>
    <div class="tools"><p class="tip">${t('gTip')}</p><div class="row steps">${step('w', t('gW'))}${step('h', t('gH'))}</div><button class="btn go">${t('ready')}</button></div>`;
  const soil = $('.soil', stage), plot = $('.plot', stage), cells = $$('.soil i', stage);
  let x = 0, y = 0, w = 0, h = 0, want, clean, busy, from = null, prev = '';
  const draw = () => {
    plot.hidden = !w;
    Object.assign(plot.style, { left: x * 10 + '%', top: y * 100 / ROWS + '%', width: w * 10 + '%', height: h * 100 / ROWS + '%' });
    $('.pw', plot).textContent = w; $('.ph', plot).textContent = h;
    cells.forEach((c, i) => c.classList.toggle('in', i % COLS >= x && i % COLS < x + w && Math.floor(i / COLS) >= y && Math.floor(i / COLS) < y + h));
  };
  const cell = e => { const r = soil.getBoundingClientRect(), lim = (v, n) => Math.max(0, Math.min(n - 1, Math.floor(v * n))); return [lim((e.clientX - r.left) / r.width, COLS), lim((e.clientY - r.top) / r.height, ROWS)]; };
  const pull = e => {
    if (!from || busy) return;
    const [a, b] = cell(e), was = `${x},${y},${w},${h}`;
    x = Math.min(a, from[0]); y = Math.min(b, from[1]); w = Math.abs(a - from[0]) + 1; h = Math.abs(b - from[1]) + 1;
    if (was !== `${x},${y},${w},${h}`) { sfx.tap(); draw(); }
  };
  soil.addEventListener('pointerdown', e => { if (busy) return; e.preventDefault(); soil.setPointerCapture(e.pointerId); from = cell(e); pull(e); });
  soil.addEventListener('pointermove', pull);
  ['pointerup', 'pointercancel'].forEach(k => soil.addEventListener(k, () => { from = null; }));
  $$('[data-k]', stage).forEach(b => { b.onclick = () => {
    if (busy) return; const d = +b.dataset.d;
    if (!w) { x = y = 0; w = h = 1; }
    else if (b.dataset.k === 'w') { w = Math.max(1, Math.min(COLS, w + d)); x = Math.min(x, COLS - w); }
    else { h = Math.max(1, Math.min(ROWS, h + d)); y = Math.min(y, ROWS - h); }
    sfx.tap(); draw();
  }; });

  $('.go', stage).onclick = () => {
    if (busy) return;
    const a = w * h, p = 2 * (w + h), bad = [];
    if (!w) { sfx.oops(); return api.say(t('gNone'), 'bad'); }
    if (want.a && a !== want.a) bad.push(t('gIsA', { a }));
    if (want.p && p !== want.p) bad.push(t('gIsP', { p }));
    if (want.s && w !== want.s && h !== want.s) bad.push(t('gIsS', { s: want.s }));
    if (bad.length) { clean = false; sfx.oops(); R.bump($('.bun', stage), 'shake', 600); return api.say(`${bad.join(' ')}<small>${ask()}</small>`, 'bad'); }
    busy = true; sfx.good(); R.confetti(45); $('.bun', stage).classList.add('joy');
    cells.filter(c => c.classList.contains('in')).forEach((c, i) => { c.innerHTML = R.carrot(); c.style.setProperty('--d', i * 25 + 'ms'); });
    api.say(`${api.yes()} ${[want.a && `<b>${w} × ${h} = ${a}</b>`, want.p && `<b>${w} + ${h} + ${w} + ${h} = ${p}</b>`].filter(Boolean).join('<br>')}`, 'good');
    api.done(clean, { kind: 'area' });
  };
  const ask = () => want.a && want.p ? t('gBoth', want) : want.p ? t('gFence', want) : want.s ? t('gSide', want) : t('gArea', want);
  return { next(lv) {
    let a, b;
    do {
      [a, b] = [[int(2, 5), int(2, 4)], [int(4, 10), int(3, 6)], [int(2, 8), int(2, 5)], [int(3, 10), int(3, 6)], [int(3, 10), int(2, 6)]][lv - 1];
      want = [{ a: a * b }, { a: a * b }, { p: 2 * (a + b) }, { a: a * b, s: b }, { a: a * b, p: 2 * (a + b) }][lv - 1];
    } while (JSON.stringify(want) === prev);
    prev = JSON.stringify(want);
    w = h = x = y = 0; clean = true; busy = false; from = null;
    cells.forEach(c => { c.innerHTML = ''; }); $('.bun', stage).classList.remove('joy'); draw(); api.say(ask());
  } };
} });
