/* Runs one round of a game: tasks, progress, level, stars. A game is
   { id, tasks, mount(stage, api) -> { next(level) } } and calls api.done(clean) after each task. */
(() => {
  const { $, t } = R;
  R.op = { x: () => R.state.lang === 'da' ? '·' : '×', d: () => R.state.lang === 'da' ? ':' : '÷' };
  R.register = g => R.games.push(g);
  let stop = () => {};
  R.stopGame = () => { stop(); stop = () => {}; };

  R.startGame = id => {
    R.stopGame();
    const g = R.games.find(x => x.id === id), stage = $('#stage'), bag = [];
    let alive = true, n = 0, clean = 0, toastTimer;
    stop = () => { alive = false; bag.forEach(f => f()); clearTimeout(toastTimer); $('#toast').classList.remove('show'); stage.innerHTML = ''; };
    stage.className = 'stage stage-' + id;
    $('#backdrop').innerHTML = R.backdrop[id];
    stage.innerHTML = '';
    $('#pips').innerHTML = '<i></i>'.repeat(g.tasks);

    const api = {
      /* Promises below simply never resolve once the game is closed */
      after: ms => new Promise(r => { const x = setTimeout(() => alive && r(), ms); bag.push(() => clearTimeout(x)); }),
      loop: fn => {
        let on = true, last = performance.now();
        const f = now => { if (!on || !alive) return; const dt = Math.min(.05, Math.max(0, now - last) / 1000); last = now; fn(dt); requestAnimationFrame(f); };
        requestAnimationFrame(f);
        return () => { on = false; };
      },
      tween: (ms, fn) => new Promise(r => { let e = 0; const end = api.loop(dt => { e = Math.min(1, e + dt * 1000 / ms); fn(e); if (e === 1) { end(); r(); } }); }),
      on: (el, ev, fn) => { el.addEventListener(ev, fn); bag.push(() => el.removeEventListener(ev, fn)); },
      say: (html, mood = '') => { const b = $('.say', stage); b.className = 'say ' + mood; b.innerHTML = html; R.bump(b, 'pop', 350); },
      yes: () => R.pick(t('yes')),
      done: async ok => {
        $('#pips').children[n].className = ok ? 'gold' : 'ok';
        n++; if (ok) clean++;
        if (R.rate(id, ok)) {
          R.showLevel(id);
          const b = $('#toast'); b.textContent = t('levelUp', { n: R.level(id) }); b.classList.add('show');
          toastTimer = setTimeout(() => b.classList.remove('show'), 2400);
        }
        await api.after(1500);
        if (n < g.tasks) return game.next(R.level(id));
        finish();
      }
    };
    const finish = () => {
      const got = clean >= g.tasks - 1 ? 3 : clean >= g.tasks / 2 ? 2 : 1, before = R.state.stars;
      R.state.stars += got; R.save(); R.showStars();
      const fresh = R.hats.filter(([, c]) => c > before && c <= R.state.stars).pop();
      if (fresh) { R.state.hat = fresh[0]; R.save(); }
      $('#result').innerHTML = `<div class="r-stars">${[1, 2, 3].map(i => `<span style="--i:${i}">${R.star(i <= got)}</span>`).join('')}</div>
        ${R.monster({ hat: R.state.hat, cls: 'happy' })}
        <h2>${t('done')[got - 1]}</h2><p>${t('doneSub', { n: clean, m: g.tasks })}</p>
        ${fresh ? `<p class="new-hat">${t('newHat')}</p>` : ''}
        <div class="row"><button class="btn go" data-act="again" autofocus>${t('again')}</button><button class="btn" data-act="home">${t('toHome')}</button></div>`;
      $('#result').showModal();
      R.sfx.fanfare(); R.confetti(130);
    };
    const game = g.mount(stage, api);
    game.next(R.level(id));
  };
})();
