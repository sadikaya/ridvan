/* Two players, one screen, a tug-of-war. Each side has its own level. */
R.register({ id: 'duel', own: true, mount(stage, api) {
  const { t, sfx, $, $$, state } = R, GOAL = 8, KEYS = [['1', '2', '3', '4'], ['7', '8', '9', '0']];
  state.duel = state.duel || [1, 1];
  const side = i => `<section class="side s${i}" aria-label="${t(i ? 'dBlue' : 'dRed')}"><div class="q"></div><div class="opts"></div></section>`;
  stage.innerHTML = `${side(0)}<div class="rope"><i></i><div class="mid">${R.monster({ hat: state.hat })}</div><b class="p0">0</b><b class="p1">0</b></div>${side(1)}`;
  const sides = $$('.side', stage), mid = $('.mid', stage), score = [0, 0], cur = [null, null], stuck = [false, false];
  let on = false;
  const ready = [false, false];
  const keyHint = i => matchMedia('(hover:hover) and (pointer:fine)').matches ? `<small>${t('dKeys', { k: KEYS[i].join(' ') })}</small>` : '';
  const setup = i => {
    $('.q', sides[i]).innerHTML = `<strong>${t(i ? 'dBlue' : 'dRed')}</strong><small>${t('dTip', { n: GOAL })}</small>${keyHint(i)}`;
    $('.opts', sides[i]).innerHTML = `<div class="step"><button class="num" aria-label="${t('level')}: ${t('less')}">−</button><span>${t('level')} ${state.duel[i]}</span><button class="num" aria-label="${t('level')}: ${t('more')}">+</button></div><button class="btn go">${t('ready')}</button>`;
    const [a, go, b] = [$$('.num', sides[i])[0], $('.go', sides[i]), $$('.num', sides[i])[1]];
    const ch = d => { state.duel[i] = Math.max(1, Math.min(5, state.duel[i] + d)); R.save(); sfx.tap(); $('.step span', sides[i]).textContent = `${t('level')} ${state.duel[i]}`; };
    a.onclick = () => ch(-1); b.onclick = () => ch(1);
    go.onclick = async () => {
      ready[i] = true; go.disabled = a.disabled = b.disabled = true; sfx.hop(i * 3);
      if (!ready[0] || !ready[1]) return;
      for (const n of [3, 2, 1]) { $$('.q', stage).forEach(q => { q.innerHTML = `<strong class="count">${n}</strong>`; }); $$('.opts', stage).forEach(o => { o.innerHTML = ''; }); sfx.note(523); await api.after(700); }
      sfx.note(1047); on = true; ask(0); ask(1);
    };
  };
  const ask = i => {
    const p = cur[i] = R.plainProblem(state.duel[i], cur[i]), el = sides[i];
    $('.q', el).innerHTML = `<strong>${R.show(p)}</strong>`;
    $('.opts', el).innerHTML = R.choices(p).map((n, k) => `<button class="num" data-n="${n}" aria-keyshortcuts="${KEYS[i][k]}">${n}</button>`).join('');
    /* pointerdown, so both players can press at the same time on one tablet */
    $$('.num', el).forEach(b => { b.onpointerdown = e => { e.preventDefault(); tap(i, b); }; b.onclick = e => { if (e.detail === 0) tap(i, b); }; });
  };
  const tap = async (i, b) => {
    if (!on || stuck[i] || b.disabled) return;
    if (+b.dataset.n !== cur[i].ans) {
      /* A wrong guess costs a short break, so guessing doesn't pay */
      b.disabled = true; stuck[i] = true; sfx.oops(); sides[i].classList.add('stuck');
      await api.after(1300); stuck[i] = false; sides[i].classList.remove('stuck'); return;
    }
    score[i]++; sfx.hop(score[i]); $('.p' + i, stage).textContent = score[i];
    mid.style.setProperty('--pull', (score[1] - score[0]) / GOAL); R.bump(mid, 'munch', 400);
    if (score[i] < GOAL) return ask(i);
    on = false; sides[i].classList.add('won'); sfx.good();
    await api.after(900);
    const [c, d] = [['#ff8a7a', '#e5604e'], ['#5ec8f2', '#2f9be8']][i];
    api.finish({ got: 1, title: t('dWin', { x: t(i ? 'dBlue' : 'dRed') }), sub: `${t('dSub', { a: GOAL, b: score[1 - i] })}. ${t('dPlus')}`, art: R.monster({ color: c, dark: d, hat: 'crown', cls: 'happy' }) });
  };
  api.on(document, 'keydown', e => {
    if (e.repeat || !on || e.ctrlKey || e.metaKey || e.altKey) return;
    KEYS.forEach((ks, i) => { const k = ks.indexOf(e.key); if (k >= 0) { const b = $$('.num', sides[i])[k]; if (b) tap(i, b); } });
  });
  return { next() { setup(0); setup(1); } };
} });
