/* Customers order fractions. Cut the pizza, then tap the slices they should get. */
R.register({ id: 'pizza', tasks: 6, mount(stage, api) {
  const { t, pick, sfx, $, $$ } = R;
  stage.innerHTML = `<div class="order"><div class="cust"></div><div class="say" aria-live="polite"></div></div>
    <div class="table"><svg class="pizza" viewBox="-135 -135 270 270"><circle r="130" fill="#b5763f" stroke="#1b1f3b" stroke-width="5"/><circle r="116" fill="#d19a5c"/><g></g></svg></div>
    <div class="tools"><p class="tip"></p><div class="cuts"></div><button class="btn go serve">${t('pServe')}</button></div>`;
  const pie = $('.pizza g', stage), cuts = $('.cuts', stage), cust = $('.cust', stage), serve = $('.serve', stage);
  const fr = (a, b) => `<span class="frac" role="img" aria-label="${a}/${b}"><i>${a}</i><i>${b}</i></span>`;
  // [order as fractions to add, slices the pizza is locked to (0 = choose yourself)]
  const levels = [
    [[[[1, 2]], 0], [[[1, 4]], 0], [[[1, 3]], 0], [[[3, 4]], 0], [[[2, 3]], 0], [[[1, 6]], 0]],
    [[[[3, 4]], 0], [[[2, 5]], 0], [[[5, 6]], 0], [[[3, 8]], 0], [[[4, 5]], 0], [[[5, 8]], 0], [[[3, 5]], 0]],
    [[[[1, 2]], 8], [[[1, 2]], 6], [[[1, 4]], 8], [[[1, 3]], 6], [[[2, 3]], 6], [[[3, 4]], 8], [[[1, 2]], 4], [[[1, 2]], 10]],
    [[[[1, 4], [2, 4]], 0], [[[1, 5], [2, 5]], 0], [[[3, 8], [2, 8]], 0], [[[2, 6], [3, 6]], 0], [[[1, 8], [6, 8]], 0], [[[2, 5], [2, 5]], 0], [[[2, 3]], 12]],
    [[[[1, 2], [1, 4]], 8], [[[1, 2], [1, 3]], 6], [[[1, 4], [3, 8]], 8], [[[1, 2], [1, 6]], 12], [[[1, 3], [1, 4]], 12], [[[1, 2], [2, 5]], 10], [[[2, 3], [1, 6]], 12]]
  ];
  const skins = [['#8fd14f', '#69a832'], ['#5ec8f2', '#2f9be8'], ['#ffb03b', '#e58a1a'], ['#b99cf0', '#8f6fd0'], ['#ff8a7a', '#e5604e']];
  let order, n, on, clean, busy, last, look = 0, want, lock;

  const draw = () => {
    if (!n) { pie.innerHTML = '<circle r="106" fill="#e0a03a" stroke="#1b1f3b" stroke-width="4"/><circle r="91" fill="#ff7a4a"/><circle r="86" fill="#ffdf6b"/>' + [[-40, -34], [30, -48], [48, 20], [-8, 6], [-48, 34], [8, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#d93a3a"/>`).join(''); }
    else pie.innerHTML = Array.from({ length: n }, (_, i) => { const p = R.pizzaSlice(n, i);
      return `<g class="slice" role="button" tabindex="0" aria-pressed="false" aria-label="${t('pSlice', { n: i + 1 })}" style="--x:${(Math.cos(p.mid) * 15).toFixed(1)}px;--y:${(Math.sin(p.mid) * 15).toFixed(1)}px">${p.svg}</g>`; }).join('');
    $$('.slice', pie).forEach((el, i) => {
      const flip = () => { if (busy) return; on.has(i) ? on.delete(i) : on.add(i); el.setAttribute('aria-pressed', on.has(i)); sfx.hop(on.size); };
      el.onclick = flip;
      el.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    });
    $$('button', cuts).forEach(b => b.setAttribute('aria-pressed', +b.textContent === n));
    $('.tip', stage).textContent = lock ? t('pLocked', { n }) + ' ' + t('pTap') : n ? t('pTap') : t('pCut');
    serve.disabled = !n;
  };
  const cut = k => { if (busy) return; n = k; on = new Set(); sfx.laser(); draw(); R.bump($('.pizza', stage), 'pop', 350); };
  const face = () => $('.monster', cust);

  serve.onclick = async () => {
    if (busy || !n) return;
    if (!on.size) { sfx.oops(); return api.say(t('pNone'), 'bad'); }
    busy = true;
    const [a, b] = want;
    if (on.size * b === a * n) {
      face().classList.add('open', 'happy'); sfx.munch(); stage.classList.add('served');
      await api.after(450);
      face().classList.remove('open'); sfx.good(); R.confetti(45);
      const steps = order.map(f => fr(...f)).join(' + ');
      const same = order.length === 1 && order[0][0] === on.size && order[0][1] === n;
      api.say(`${api.yes()} ${steps}${same ? '' : ' = ' + fr(on.size, n)}`, 'good');
      return api.done(clean, { kind: 'frac', d: last });
    }
    clean = false; sfx.oops(); R.bump(face(), 'shake', 600);
    api.say(t('pWrong', { f: fr(on.size, n), g: order.map(f => fr(...f)).join(' + ') }), 'bad');
    await api.after(500); busy = false;
  };

  return { next(lv) {
    let o = R.due(['frac'], lv)?.d; if (!o) do { o = pick(levels[lv - 1]); } while (o === last);
    last = o; [order, lock] = o;
    want = order.reduce(([a, b], [c, d]) => [a * d + c * b, b * d], [0, 1]);
    n = lock; on = new Set(); clean = true; busy = false;
    stage.classList.remove('served');
    const [color, dark] = skins[look++ % skins.length];
    cust.innerHTML = R.monster({ color, dark }); R.bump(cust, 'walk-in', 600);
    cuts.hidden = !!lock;
    cuts.innerHTML = [2, 3, 4, 5, 6, 8].map(k => `<button class="num">${k}</button>`).join('');
    $$('button', cuts).forEach(b => { b.onclick = () => cut(+b.textContent); });
    draw();
    api.say(t('pAsk', { f: order.map(f => fr(...f)).join(' + ') }));
  } };
} });
