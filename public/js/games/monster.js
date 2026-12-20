/* Feed Gumle foods that add up to exactly the number he wants. */
R.register({ id: 'monster', tasks: 6, mount(stage, api) {
  const { t, int, sfx, $ } = R;
  stage.innerHTML = `<div class="say" aria-live="polite"></div>
    <div class="m-seat">${R.monster({ hat: R.state.hat, belly: true })}</div>
    <p class="sum" aria-live="polite"></p>
    <div class="foods"></div>
    <button class="btn spit">${t('mSpit')}</button>`;
  const mon = $('.monster', stage), box = $('.foods', stage), spit = $('.spit', stage);
  //           how many, smallest, biggest
  const levels = [[2, 1, 10], [3, 2, 12], [2, 11, 50], [3, 8, 60], [3, 25, 250]];
  let target, eaten, busy, clean, level;

  const total = () => eaten.reduce((a, b) => a + b.n, 0);
  const show = () => {
    $('.belly', mon).textContent = level <= 2 || !busy && total() === target ? total() : '?';
    $('.sum', stage).textContent = eaten.length ? eaten.map(e => e.n).join(' + ') + (total() === target ? ' = ' + target : '') : '';
    spit.disabled = !eaten.length;
  };
  const empty = () => { eaten.forEach(e => { e.el.style.visibility = ''; R.bump(e.el, 'pop', 350); }); eaten = []; show(); };
  spit.onclick = () => { if (busy || !eaten.length) return; sfx.hop(1); empty(); api.say(t('mAsk', { n: `<b>${target}</b>` })); };

  const eat = async (el, n) => {
    if (busy) return;
    busy = true; sfx.tap();
    mon.classList.add('open');
    const a = el.getBoundingClientRect(), c = el.cloneNode(true);
    Object.assign(c.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', margin: 0, zIndex: 9, pointerEvents: 'none' });
    el.blur(); stage.append(c); el.style.visibility = 'hidden';
    const m = $('.mouth-open', mon).getBoundingClientRect(), dx = m.left + m.width / 2 - a.left - a.width / 2, dy = m.top + m.height / 2 - a.top - a.height / 2;
    await api.tween(360, p => { c.style.transform = `translate(${dx * p}px,${dy * p - Math.sin(p * Math.PI) * 70}px) scale(${1 - p * .75}) rotate(${p * 200}deg)`; });
    c.remove(); mon.classList.remove('open'); R.bump(mon, 'munch', 400); sfx.munch();
    eaten.push({ el, n });
    const sum = total();
    if (sum === target) {
      busy = false; show(); busy = true;
      sfx.good(); mon.classList.add('happy'); R.confetti(45);
      api.say(`${api.yes()} ${eaten.map(e => e.n).join(' + ')} = <b>${target}</b>`, 'good');
      return api.done(clean, { kind: 'add' });
    }
    show();
    if (sum > target) {
      clean = false; sfx.burp(); mon.classList.add('open'); R.bump(mon, 'shake', 600);
      api.say(t('mOver', { n: `<b>${sum}</b>` }), 'bad');
      await api.after(1500);
      mon.classList.remove('open'); empty();
    } else if (!R.$$('.food', box).some(f => f.style.visibility !== 'hidden' && +f.dataset.n <= target - sum)) {
      api.say(t('mStuck')); R.bump(spit, 'nudge', 1200);
    }
    busy = false;
  };

  return { next(lv) {
    level = lv;
    const [k, lo, hi] = levels[lv - 1], nums = new Set();
    while (nums.size < k) nums.add(int(lo, hi));
    target = [...nums].reduce((a, b) => a + b, 0);
    while (nums.size < 6) { const n = int(lo, hi); if (n !== target) nums.add(n); }
    eaten = []; busy = false; clean = true;
    mon.classList.remove('happy', 'open');
    const skin = R.shuffle([0, 1, 2, 3, 4, 5]);
    box.innerHTML = R.shuffle([...nums]).map((n, i) => `<button class="food" data-n="${n}" aria-label="${n}">${R.food(skin[i], n)}</button>`).join('');
    R.$$('.food', box).forEach(el => { el.onclick = () => eat(el, +el.dataset.n); });
    show();
    api.say(`${t('mAsk', { n: `<b>${target}</b>` })}<small>${t('mHelp', { n: target })}</small>`);
  } };
} });
