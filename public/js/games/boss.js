/* Boss battle with all four kinds of problems. Running out of hearts never ends the fight. */
R.bossNow = () => Math.min(R.state.bosses, 2);
R.bossOpen = () => R.state.bosses > 2 || R.state.stars >= R.bosses[R.state.bosses].at;
R.register({ id: 'boss', own: true, mount(stage, api) {
  const { t, sfx, $, state } = R;
  /* All beaten? Then any of them can turn up again. */
  const i = state.bosses > 2 ? R.int(0, 2) : R.bossNow(), me = R.bosses[i], name = t('bNames')[i], HEARTS = 4;
  stage.innerHTML = `<div class="say" aria-live="polite"></div>
    <div class="arena"><div class="hero-side"><div class="hearts"></div>${R.monster({ hat: state.hat })}</div><div class="boss-side"><div class="hp" role="img"><i></i></div>${R.bossArt(i)}</div><div class="shot"></div></div>
    <div class="ask"><b></b><div class="fuse"><i></i></div></div>${R.padHTML()}`;
  const boss = $('.boss-svg', stage), gum = $('.monster', stage), shot = $('.shot', stage), arena = $('.arena', stage), fuse = $('.fuse i', stage);
  let hp = me.hp, hearts = HEARTS, p, live = false, clean, halt = () => {};
  const bars = () => {
    $('.hp i', stage).style.width = hp / me.hp * 100 + '%'; $('.hp', stage).setAttribute('aria-label', `${name}: ${hp}/${me.hp}`);
    $('.hearts', stage).innerHTML = Array.from({ length: HEARTS }, (_, k) => R.heart(k < hearts)).join('');
  };
  const fly = async (a, b, html) => {
    const o = arena.getBoundingClientRect(), f = a.getBoundingClientRect(), g = b.getBoundingClientRect(), mid = r => [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top];
    const [x, y] = mid(f), [u, v] = mid(g);
    shot.innerHTML = html; shot.style.visibility = 'visible';
    await api.tween(420, k => { shot.style.transform = `translate(${x + (u - x) * k - 28}px,${y + (v - y) * k - Math.sin(k * Math.PI) * 80 - 28}px) rotate(${k * 360}deg)`; });
    shot.style.visibility = 'hidden';
  };
  const hit = async () => {
    live = false; halt(); R.record(p, clean, i + 2); sfx.laser();
    await fly(gum, boss, R.food(R.int(0, 5), p.ans));
    hp--; bars(); sfx.boom(); R.bump(boss, 'shake', 500); boss.classList.add('open');
    api.say(t('bHit', { q: `${R.show(p)} = ${p.ans}` }), 'good');
    await api.after(850); boss.classList.remove('open');
    if (hp > 0) return next();
    sfx.good(); boss.classList.add('beaten'); R.confetti(120); await api.after(1300);
    api.finish({ got: 3, title: t('bWin', { x: name }), sub: t('bWinSub'), win: () => { if (state.bosses === i) state.bosses = i + 1; } });
  };
  const slow = async () => {
    live = false; halt(); R.record(p, false, i + 2);
    api.say(t('bSlow', { q: `${R.show(p)} = ${p.ans}` }), 'bad');
    boss.classList.add('open'); await fly(boss, gum, `<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25" fill="${['#8fd14f', '#e6faff', '#ff7a4a'][i]}" stroke="#1b1f3b" stroke-width="5"/></svg>`);
    hearts--; bars(); sfx.boing(); R.bump(gum, 'shake', 500); await api.after(1700); boss.classList.remove('open');
    if (!hearts) { hearts = HEARTS; hp = Math.min(me.hp, hp + 2); bars(); sfx.fanfare(); api.say(t('bNap')); await api.after(2400); }
    next();
  };
  const pad = R.pad(stage, api, { live: () => live, answer: () => p.ans, hit, miss: n => { clean = false; api.say(t('bMiss', { n }), 'bad'); } });
  const next = () => {
    p = R.bossProblem(i, p); clean = true; live = true; pad.clear();
    $('.ask b', stage).textContent = R.show(p); R.bump($('.ask b', stage), 'pop', 350);
    api.say(t('bAsk'), '', R.show(p));
    const secs = R.calm.matches ? 45 : [26, 24, 22][i]; let k = 0;
    halt = api.loop(dt => { k += dt / secs; fuse.style.width = Math.max(0, 1 - k) * 100 + '%'; if (k >= 1) slow(); });
  };
  return { async next() { bars(); $('.ask b', stage).textContent = ' '; api.say(t('bStart', { x: name })); sfx.burp(); boss.classList.add('open'); await api.after(1900); boss.classList.remove('open'); next(); } };
} });
