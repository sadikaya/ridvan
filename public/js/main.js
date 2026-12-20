/* Front page, header, language, hats and navigation. */
(() => {
  const { $, $$, t, sfx, state } = R;
  history.scrollRestoration = 'manual';
  const letters = [['R', '#ff5a4e', '#b92f2f'], ['I', '#ffd23f', '#c98d12'], ['D', '#4cc26a', '#22824a'], ['V', '#ff8fc0', '#c9508a'], ['A', '#ff9a3d', '#c4611a'], ['N', '#f4fbff', '#8fb3cc']];
  const notes = [523, 587, 659, 784, 880, 1047];
  let trail = '';

  R.showStars = () => { $('#stars').innerHTML = `${R.star()}<b>${state.stars}</b>`; $('#stars').setAttribute('aria-label', `${t('stars')}: ${state.stars}. ${t('hats')}`); };
  R.showLevel = id => { $('#level').value = R.level(id); };
  const current = () => { const id = location.hash.slice(1); return id === 'grown' || R.games.some(g => g.id === id) && (id !== 'boss' || R.bossOpen()) ? id : ''; };
  R.showRead = () => { $('#read').hidden = !R.canRead(); $('#read').setAttribute('aria-pressed', state.read); };

  const drawHome = () => {
    $('#letters').innerHTML = letters.map(([c, a, b], i) => `<button class="letter" aria-label="${c}" style="--i:${i};--w:${c === 'I' ? 74 : 112}">${R.letter(c, a, b)}</button>`).join('');
    $$('.letter').forEach((el, i) => { el.onclick = () => {
      sfx.note(notes[i]); R.bump(el, 'jump', 650);
      trail = (trail + letters[i][0]).slice(-6);
      /* Secret: spell the name and everyone dances */
      if (trail === 'RIDVAN') { trail = ''; setTimeout(() => { sfx.fanfare(); R.confetti(160); $$('.letter').forEach((l, j) => setTimeout(() => R.bump(l, 'spin', 1000), j * 110)); R.bump($('#gumle .monster'), 'happy', 2500); }, 450); }
    }; });
    $('#places').innerHTML = R.games.filter(g => g.id !== 'boss').map(g => `<a class="place place-${g.id}" href="#${g.id}">${R.place[g.id]}<span>${t(g.id)}</span></a>`).join('');
    $('#guides').innerHTML = Object.entries(R.guides).map(([id, u]) => `<a href="${u[state.lang]}">${t(id)}</a>`).join('');
    drawBoss(); drawGumle();
  };
  const drawBoss = () => {
    const open = R.bossOpen(), b = $('#boss-place');
    b.className = open ? 'open' : 'shut'; b.setAttribute('aria-disabled', !open);
    b.innerHTML = `${R.castle}<span><strong>${t('boss')}</strong>${state.bosses > 2 ? t('bAll') : open ? t('bOpen', { x: t('bNames')[state.bosses] }) : t('bLocked', { n: R.bosses[state.bosses].at })}</span>`;
  };
  const drawGumle = () => { $('#gumle').innerHTML = R.monster({ hat: state.hat }); };

  const drawHats = () => {
    const next = R.hats.find(h => h[2] === undefined && !R.hasHat(h));
    $('#hats').innerHTML = `<h2>${t('hats')}</h2><p>${next ? t('hatNext', { s: state.stars, n: next[1] }) : t('hatAll')}</p>
      <div class="hat-grid">${R.hats.map(hat => { const [h, c, boss] = hat, has = R.hasHat(hat); return `<button data-hat="${h}" ${has ? '' : 'disabled'} aria-pressed="${state.hat === h}">${R.hatArt(h)}<span>${has ? (h === 'none' ? t('hatNone') : '') : boss === undefined ? t('hatLocked', { n: c }) : t('bNames')[boss]}</span></button>`; }).join('')}</div>
      <div class="row"><button class="btn go" data-act="close">${t('close')}</button></div>`;
    $$('[data-hat]').forEach(b => { b.onclick = () => { state.hat = b.dataset.hat; R.save(); sfx.good(); $$('[data-hat]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawGumle(); const h = $('.m-seat .hat'); if (h) h.innerHTML = $('#gumle .hat').innerHTML; }; });
  };
  const openHats = () => { sfx.tap(); drawHats(); $('#hats').showModal(); };

  const route = () => {
    const id = current();
    $$('dialog[open]').forEach(d => d.close());
    document.body.dataset.view = id || 'home';
    const game = R.games.find(g => g.id === id);
    document.body.classList.toggle('own', !!game?.own);
    $('#home').hidden = !!id; $('#game').hidden = !game; $('#grown-page').hidden = id !== 'grown';
    document.title = id ? `${t(id)} – Ridvan` : t('title');
    if (id) { $('#game-name').textContent = t(id); if (game) { R.showLevel(id); R.startGame(id); } else { R.stopGame(); drawGrown(); } $('#game-name').focus({ preventScroll: true }); }
    else { R.stopGame(); drawBoss(); drawGumle(); }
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
    R.showStars(); R.showRead(); drawHome(); route();
  };

  $('#lang').onclick = () => { state.lang = state.lang === 'da' ? 'en' : 'da'; R.save(); drawAll(); };
  $('#sound').onclick = () => { state.sound = !state.sound; R.save(); $('#sound').setAttribute('aria-pressed', state.sound); sfx.tap(); };
  $('#read').onclick = () => { state.read = !state.read; R.save(); R.showRead(); sfx.tap(); const el = $('#stage .say') || $('.hint'); state.read ? R.read(el) : R.hush(); };
  $('#boss-place').onclick = e => { if (!R.bossOpen()) { e.preventDefault(); sfx.boing(); R.bump($('#boss-place'), 'shake', 500); } };

  /* ---- The page for grown-ups ---- */
  let installer;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; if (current() === 'grown') drawGrown(); });
  const factText = f => f.kind === 'frac' ? f.d[0].map(x => x.join('/')).join(' + ') + (f.d[1] ? ` (${f.d[1]})` : '')
    : f.kind === 'time' ? (f.d[0] === 4 ? `${R.digital(f.d[1], f.d[2])} + ${f.d[3]} min` : f.d[0] === 3 ? R.digital(f.d[1], f.d[2]) : R.sayTime(f.d[1], f.d[2])) : R.show(f);
  const drawGrown = () => {
    const topics = t('topics'), rows = Object.keys(topics).filter(k => state.stats[k]?.n), facts = Object.values(state.facts);
    $('#grown-page').innerHTML = `<h1>${t('grown')}</h1><p class="lead">${t('aIntro')}</p>
      <section><h2>${t('aDone')}</h2>${rows.length ? `<dl>${rows.map(k => { const { n, ok } = state.stats[k], p = Math.round(ok / n * 100); return `<dt>${topics[k]}</dt><dd><span class="bar"><i style="width:${p}%"></i></span>${t('aRow', { n, p })}</dd>`; }).join('')}</dl>` : `<p>${t('aNone')}</p>`}</section>
      <section><h2>${t('aTricky')}</h2>${facts.length ? `<p>${t('aTrickyTip')}</p><ul class="facts">${facts.map(f => `<li>${factText(f)}</li>`).join('')}</ul>` : `<p>${t('aTrickyNone')}</p>`}</section>
      <section><h2>${t('aApp')}</h2><p>${t('aAppIos')}</p><p>${t('aAppAnd')}</p><p>${t('aAppOff')}</p>${installer ? `<button class="btn go" id="install">${t('aInstall')}</button>` : ''}</section>
      <section><h2>${t('aStats')}</h2><p>${t('aStatsText')}</p></section>
      <section><h2>${t('aReset')}</h2><p>${t('aResetTip')}</p><button class="btn" id="reset">${t('aResetBtn')}</button></section>`;
    if (installer) $('#install').onclick = async () => { installer.prompt(); await installer.userChoice; installer = null; drawGrown(); };
    $('#reset').onclick = () => { if (confirm(t('aSure'))) { const { lang, sound, read } = state; Object.assign(state, { lang, sound, read, stars: 0, hat: 'none', levels: {}, facts: {}, stats: {}, bosses: 0, duel: [1, 1] }); R.save(); drawAll(); } };
  };
  $('#level').onchange = e => { R.setLevel(current(), +e.target.value); R.startGame(current()); e.target.blur(); };
  $('#stars').onclick = $('#gumle').onclick = openHats;
  document.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'close') $('#hats').close();
    if (act === 'again') { $('#result').close('again'); current() ? R.startGame(current()) : location.hash = ''; }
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

  /* Links from the readable pages say which language to open in */
  const want = new URLSearchParams(location.search).get('lang');
  if (R.text[want]) { state.lang = want; R.save(); }
  if (location.search) history.replaceState(null, '', location.pathname + location.hash);

  drawAll();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
})();
