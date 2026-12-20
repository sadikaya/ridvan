/* Front page, header, language, hats and navigation. */
(() => {
  const { $, $$, t, sfx, state } = R;
  const letters = [['R', '#ff5a4e', '#b92f2f'], ['I', '#ffd23f', '#c98d12'], ['D', '#4cc26a', '#22824a'], ['V', '#ff8fc0', '#c9508a'], ['A', '#ff9a3d', '#c4611a'], ['N', '#f4fbff', '#8fb3cc']];
  const notes = [523, 587, 659, 784, 880, 1047];
  let trail = '';

  R.showStars = () => { $('#stars').innerHTML = `${R.star()}<b>${state.stars}</b>`; $('#stars').setAttribute('aria-label', `${t('stars')}: ${state.stars}. ${t('hats')}`); };
  R.showLevel = id => { $('#level').value = R.level(id); };
  const current = () => { const id = location.hash.slice(1); return R.games.some(g => g.id === id) ? id : ''; };

  const drawHome = () => {
    $('#letters').innerHTML = letters.map(([c, a, b], i) => `<button class="letter" aria-label="${c}" style="--i:${i};--w:${c === 'I' ? 74 : 112}">${R.letter(c, a, b)}</button>`).join('');
    $$('.letter').forEach((el, i) => { el.onclick = () => {
      sfx.note(notes[i]); R.bump(el, 'jump', 650);
      trail = (trail + letters[i][0]).slice(-6);
      /* Secret: spell the name and everyone dances */
      if (trail === 'RIDVAN') { trail = ''; setTimeout(() => { sfx.fanfare(); R.confetti(160); $$('.letter').forEach((l, j) => setTimeout(() => R.bump(l, 'spin', 1000), j * 110)); R.bump($('#gumle .monster'), 'happy', 2500); }, 450); }
    }; });
    $('#places').innerHTML = R.games.map(g => `<a class="place place-${g.id}" href="#${g.id}">${R.place[g.id]}<span>${t(g.id)}</span></a>`).join('');
    drawGumle();
  };
  const drawGumle = () => { $('#gumle').innerHTML = R.monster({ hat: state.hat }); };

  const drawHats = () => {
    const next = R.hats.find(([, c]) => c > state.stars);
    $('#hats').innerHTML = `<h2>${t('hats')}</h2><p>${next ? t('hatNext', { s: state.stars, n: next[1] }) : t('hatAll')}</p>
      <div class="hat-grid">${R.hats.map(([h, c]) => `<button data-hat="${h}" ${c > state.stars ? 'disabled' : ''} aria-pressed="${state.hat === h}">${R.hatArt(h)}<span>${c > state.stars ? t('hatLocked', { n: c }) : h === 'none' ? t('hatNone') : ''}</span></button>`).join('')}</div>
      <div class="row"><button class="btn go" data-act="close">${t('close')}</button></div>`;
    $$('[data-hat]').forEach(b => { b.onclick = () => { state.hat = b.dataset.hat; R.save(); sfx.good(); $$('[data-hat]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawGumle(); const h = $('.m-seat .hat'); if (h) h.innerHTML = $('#gumle .hat').innerHTML; }; });
  };
  const openHats = () => { sfx.tap(); drawHats(); $('#hats').showModal(); };

  const route = () => {
    const id = current();
    $$('dialog[open]').forEach(d => d.close());
    document.body.dataset.view = id || 'home';
    $('#home').hidden = !!id; $('#game').hidden = !id;
    document.title = id ? `${t(id)} – Ridvan` : t('title');
    if (id) { $('#game-name').textContent = t(id); R.showLevel(id); R.startGame(id); $('#game-name').focus({ preventScroll: true }); }
    else { R.stopGame(); drawGumle(); }
    scrollTo(0, 0);
  };
  const drawAll = () => {
    document.documentElement.lang = state.lang;
    $$('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    $$('[data-label]').forEach(el => el.setAttribute('aria-label', t(el.dataset.label)));
    $('#lang').textContent = state.lang === 'da' ? 'English' : 'Dansk';
    $('#lang').lang = state.lang === 'da' ? 'en' : 'da';
    $('#level').innerHTML = [1, 2, 3, 4, 5].map(n => `<option value="${n}">${t('level')} ${n}</option>`).join('');
    $('#sound').setAttribute('aria-pressed', state.sound);
    R.showStars(); drawHome(); route();
  };

  $('#lang').onclick = () => { state.lang = state.lang === 'da' ? 'en' : 'da'; R.save(); drawAll(); };
  $('#sound').onclick = () => { state.sound = !state.sound; R.save(); $('#sound').setAttribute('aria-pressed', state.sound); sfx.tap(); };
  $('#level').onchange = e => { R.setLevel(current(), +e.target.value); R.startGame(current()); e.target.blur(); };
  $('#stars').onclick = $('#gumle').onclick = openHats;
  document.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'close') $('#hats').close();
    if (act === 'again') { $('#result').close('again'); R.startGame(current()); }
    if (act === 'home') location.hash = '';
  });
  $('#result').addEventListener('cancel', () => { location.hash = ''; });
  addEventListener('hashchange', route);

  /* Eyes follow the pointer on the front page */
  addEventListener('pointermove', e => {
    if (current()) return;
    $$('#home .eye').forEach(eye => {
      const c = eye.firstElementChild, r = c.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
      const m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 60) * c.getAttribute('r') * .38;
      eye.lastElementChild.setAttribute('transform', `translate(${(dx / m * k).toFixed(1)} ${(dy / m * k).toFixed(1)})`);
    });
  }, { passive: true });

  drawAll();
})();
