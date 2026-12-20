/* A fixed number of equal hops must land on the fly: times tables on a number line. */
R.register({ id: 'frog', tasks: 6, mount(stage, api) {
  const { t, int, pick, sfx, $ } = R;
  stage.innerHTML = `<div class="say" aria-live="polite"></div>
    <div class="pond"><div class="line"><div class="pads"></div><div class="fly">${R.fly()}</div><div class="frog"><div>${R.frog()}</div></div></div></div>
    <div class="choices"></div>`;
  const line = $('.line', stage), pads = $('.pads', stage), frog = $('.frog', stage), fly = $('.fly', stage), box = $('.choices', stage);
  const gen = [
    () => [int(2, 5), pick([2, 5, 10])],
    () => [int(2, 5), int(2, 5)],
    () => [int(3, 7), int(2, 8)],
    () => [int(3, 10), int(3, 10)],
    () => [int(6, 10), int(6, 12)]
  ];
  let hops, size, goal, axis, busy, clean, prev;
  const pos = v => 4 + v / axis * 90;
  const pad = (v, cls = '') => { const p = document.createElement('div'); p.className = 'pad ' + cls; p.style.left = pos(v) + '%'; p.innerHTML = `<b>${v}</b>`; pads.append(p); return p; };
  const put = (v, y = 0, sx = 1, sy = 1) => { frog.style.left = pos(v) + '%'; frog.firstChild.style.transform = `translateY(${-y}px) scale(${sx},${sy})`; };
  const reset = () => { pads.innerHTML = ''; pad(0, 'big'); pad(goal, 'goal big'); put(0); };

  const go = async (s, btn) => {
    if (busy) return;
    busy = true; box.classList.add('off'); reset();
    const high = Math.min(110, line.clientHeight * .42);
    for (let i = 0; i < hops; i++) {
      await api.tween(110, p => put(i * s, 0, 1 + p * .14, 1 - p * .2));
      sfx.hop(i);
      await api.tween(hops > 6 ? 260 : 360, p => put((i + p) * s, Math.sin(p * Math.PI) * high, .92, 1.1));
      put((i + 1) * s);
      if ((i + 1) * s !== goal) pad((i + 1) * s, i % 2 ? 'low' : '');
    }
    if (s === size) {
      fly.classList.add('eaten'); frog.classList.add('joy'); sfx.good(); R.confetti(45);
      btn.classList.add('right');
      api.say(`${api.yes()} <b>${hops} ${R.op.x()} ${s} = ${goal}</b>`, 'good');
      return api.done(clean, { kind: 'mul', d: [hops, size] });
    }
    clean = false; btn.disabled = true; sfx.splash();
    api.say(t('fWrong', { h: hops, s, r: `<b>${hops * s}</b>` }), 'bad');
    await api.tween(500, p => { put(hops * s, -p * 40, 1 + p * .2, 1 - p * .9); });
    await api.after(1300);
    reset(); box.classList.remove('off'); busy = false;
  };

  return { next(lv) {
    const old = R.due(['mul'], lv, f => Math.min(...f.d) >= 2 && Math.min(...f.d) <= 10);
    if (old) [hops, size] = old.d[0] <= 10 ? old.d : [old.d[1], old.d[0]];
    else do { [hops, size] = gen[lv - 1](); } while (hops + 'x' + size === prev);
    prev = hops + 'x' + size;
    goal = hops * size; busy = false; clean = true;
    const set = new Set([size]);
    while (set.size < 4) { const c = size + int(-3, 3); if (c > 0) set.add(c); }
    const opts = [...set].sort((a, b) => a - b);
    axis = hops * opts[3];
    frog.classList.remove('joy'); fly.classList.remove('eaten'); fly.style.left = pos(goal) + '%';
    box.classList.remove('off');
    box.innerHTML = opts.map(o => `<button class="num">${o}</button>`).join('');
    R.$$('button', box).forEach((b, i) => { b.onclick = () => go(opts[i], b); });
    reset();
    api.say(t('fAsk', { h: `<b>${hops}</b>`, n: `<b>${goal}</b>` }));
  } };
} });
