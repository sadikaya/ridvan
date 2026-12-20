/* Type the answer before the meteor bounces off the planet. No lives to lose. */
R.register({ id: 'meteor', tasks: 8, mount(stage, api) {
  const { t, int, sfx, $ } = R;
  const stars = Array.from({ length: 46 }, () => `<i style="left:${int(0, 100)}%;top:${int(0, 88)}%;--d:${-int(0, 40) / 10}s;--s:${int(2, 5)}px"></i>`).join('');
  stage.innerHTML = `<div class="sky" aria-hidden="true">${stars}</div><div class="say" aria-live="polite"></div>
    <div class="space"><div class="meteor">${R.meteorArt()}<b></b></div><div class="beam"></div><div class="ship">${R.rocket()}</div></div>${R.padHTML()}`;
  const rock = $('.meteor', stage), space = $('.space', stage), beam = $('.beam', stage), ship = $('.ship', stage);
  let p, q, live = false, clean, halt = () => {};

  const hit = () => {
    live = false; halt(); sfx.laser(); sfx.boom();
    const r = rock.getBoundingClientRect(), s = ship.getBoundingClientRect(), o = space.getBoundingClientRect();
    const x0 = s.left + s.width / 2 - o.left, y0 = s.top + 8 - o.top, dx = r.left + r.width / 2 - o.left - x0, dy = r.top + r.height / 2 - o.top - y0;
    Object.assign(beam.style, { left: x0 + 'px', top: y0 + 'px', width: Math.hypot(dx, dy) + 'px', transform: `rotate(${Math.atan2(dy, dx)}rad)` });
    R.bump(beam, 'on', 260);
    rock.classList.add('bang'); R.confetti(50, r.left + r.width / 2, r.top + r.height / 2);
    api.say(`${api.yes()} <b>${q} = ${p.ans}</b>`, 'good');
    sfx.good(); api.done(clean, p);
  };
  const pad = R.pad(stage, api, { live: () => live, answer: () => p.ans, hit, miss: n => { clean = false; api.say(t('sMiss', { n }), 'bad'); } });

  return { next(lv) {
    p = R.problem(lv, p); q = R.show(p); pad.clear(); clean = true; live = true;
    $('b', rock).textContent = q; rock.className = 'meteor'; rock.style.left = int(22, 78) + '%';
    api.say(t('sAsk'), '', q);
    const secs = R.calm.matches ? 40 : 17; let y = 0;
    halt = api.loop(dt => {
      y += dt / secs;
      const floor = space.clientHeight - rock.offsetHeight;
      rock.style.transform = `translate(-50%,${y * floor}px) rotate(${Math.sin(y * 14) * 5}deg)`;
      if (y >= 1) {
        live = false; halt(); sfx.boing();
        api.say(t('sBoing', { q, a: `<b>${p.ans}</b>` }), 'bad');
        api.tween(800, e => { rock.style.transform = `translate(${-50 + e * 160}%,${floor - Math.sin(e * 2.2) * floor * 1.1}px) rotate(${e * 400}deg)`; rock.style.opacity = 1 - e; })
          .then(() => { rock.style.opacity = ''; rock.classList.add('bang'); api.done(false, p); });
      }
    });
  } };
} });
