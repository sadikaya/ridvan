/* Type the answer before the meteor bounces off the planet. No lives to lose. */
R.register({ id: 'meteor', tasks: 8, mount(stage, api) {
  const { t, int, pick, sfx, $ } = R;
  const stars = Array.from({ length: 46 }, () => `<i style="left:${int(0, 100)}%;top:${int(0, 88)}%;--d:${-int(0, 40) / 10}s;--s:${int(2, 5)}px"></i>`).join('');
  stage.innerHTML = `<div class="sky" aria-hidden="true">${stars}</div><div class="say" aria-live="polite"></div>
    <div class="space"><div class="meteor">${R.meteorArt()}<b></b></div><div class="beam"></div><div class="ship">${R.rocket()}</div></div>
    <div class="panel"><output class="screen" aria-live="off"></output><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : `<button class="num" ${k === '⌫' ? `aria-label="${t('sDel')}"` : ''}>${k}</button>`).join('')}</div></div>`;
  const rock = $('.meteor', stage), space = $('.space', stage), out = $('.screen', stage), beam = $('.beam', stage), ship = $('.ship', stage);
  const add = (lo, hi) => { const a = int(lo, hi), b = int(lo, hi); return [`${a} + ${b}`, a + b]; };
  const sub = (lo, hi) => { const b = int(lo, hi), c = int(lo, hi); return [`${b + c} − ${b}`, c]; };
  const mul = (a, b) => [`${a} ${R.op.x()} ${b}`, a * b];
  const div = (a, b) => [`${a * b} ${R.op.d()} ${a}`, b];
  const gen = [
    () => pick([add, sub])(2, 10),
    () => Math.random() < .4 ? mul(int(2, 10), pick([2, 5, 10])) : pick([add, sub])(5, 45),
    () => Math.random() < .7 ? mul(int(2, 10), int(2, 5)) : add(15, 80),
    () => Math.random() < .7 ? mul(int(3, 10), int(3, 10)) : div(int(2, 5), int(2, 10)),
    () => Math.random() < .5 ? mul(int(6, 12), int(4, 12)) : div(int(3, 10), int(3, 10))
  ];
  let q, a, typed, live = false, clean, halt = () => {}, prev, x;
  const show = () => { out.textContent = typed || ' '; };

  const hit = () => {
    live = false; halt(); sfx.laser(); sfx.boom();
    const r = rock.getBoundingClientRect(), s = ship.getBoundingClientRect(), o = space.getBoundingClientRect();
    const x0 = s.left + s.width / 2 - o.left, y0 = s.top + 8 - o.top, dx = r.left + r.width / 2 - o.left - x0, dy = r.top + r.height / 2 - o.top - y0;
    Object.assign(beam.style, { left: x0 + 'px', top: y0 + 'px', width: Math.hypot(dx, dy) + 'px', transform: `rotate(${Math.atan2(dy, dx)}rad)` });
    R.bump(beam, 'on', 260);
    rock.classList.add('bang'); R.confetti(50, r.left + r.width / 2, r.top + r.height / 2);
    api.say(`${api.yes()} <b>${q} = ${a}</b>`, 'good');
    sfx.good(); api.done(clean);
  };
  const key = k => {
    if (!live) return;
    if (k === '⌫' || k === 'Backspace') { typed = typed.slice(0, -1); return show(); }
    if (!/^\d$/.test(k)) return;
    typed += k; sfx.tap(); show();
    if (+typed === a) return hit();
    if (typed.length >= String(a).length) {
      clean = false; sfx.oops(); R.bump(out, 'shake', 500);
      api.say(t('sMiss', { n: typed }), 'bad'); typed = '';
      api.after(350).then(show);
    }
  };
  R.$$('.keys button', stage).forEach(b => { b.onclick = () => key(b.textContent); });
  api.on(document, 'keydown', e => { if (!e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== 'SELECT') key(e.key); });

  return { next(lv) {
    do { [q, a] = gen[lv - 1](); } while (q === prev);
    prev = q; typed = ''; clean = true; live = true; show();
    x = int(22, 78);
    $('b', rock).textContent = q; rock.className = 'meteor'; rock.style.left = x + '%';
    api.say(t('sAsk'));
    const secs = R.calm.matches ? 40 : 17; let p = 0;
    halt = api.loop(dt => {
      p += dt / secs;
      const floor = space.clientHeight - rock.offsetHeight;
      rock.style.transform = `translate(-50%,${p * floor}px) rotate(${Math.sin(p * 14) * 5}deg)`;
      if (p >= 1) {
        live = false; halt(); sfx.boing();
        api.say(t('sBoing', { q, a: `<b>${a}</b>` }), 'bad');
        api.tween(800, e => { rock.style.transform = `translate(${-50 + e * 160}%,${floor - Math.sin(e * 2.2) * floor * 1.1}px) rotate(${e * 400}deg)`; rock.style.opacity = 1 - e; })
          .then(() => { rock.style.opacity = ''; rock.classList.add('bang'); api.done(false); });
      }
    });
  } };
} });
