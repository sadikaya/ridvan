/* Pay the exact amount, or give the right change, with Danish coins and notes. */
R.register({ id: 'shop', tasks: 6, mount(stage, api) {
  const { t, int, sfx, $, $$ } = R;
  stage.innerHTML = `<div class="order"><div class="cust"></div><div class="say" aria-live="polite"></div></div>
    <div class="goods"></div><div class="counter"><p class="sum"></p><div class="laid"></div></div>
    <div class="tools"><p class="tip">${t('kTip')}</p><div class="wallet"></div><button class="btn go">${t('kGive')}</button></div>`;
  const laid = $('.laid', stage), wallet = $('.wallet', stage), cust = $('.cust', stage), sumEl = $('.counter .sum', stage);
  const skins = [['#ffb03b', '#e58a1a'], ['#b99cf0', '#8f6fd0'], ['#8fd14f', '#69a832'], ['#ff8a7a', '#e5604e'], ['#5ec8f2', '#2f9be8']];
  let due, on, clean, busy, level, look = 0;
  const total = () => on.reduce((a, b) => a + b, 0);
  const coin = n => `<button class="coin ${n >= 50 ? 'note' : ''}" data-n="${n}" aria-label="${n} kr.">${R.money(n)}</button>`;
  const draw = () => {
    laid.innerHTML = on.map(coin).join('');
    $$('.coin', laid).forEach((b, i) => { b.onclick = () => { if (busy) return; on.splice(i, 1); sfx.hop(0); draw(); }; });
    sumEl.textContent = `${t('kSum')}: ${level <= 2 || busy ? total() : '?'} kr.`;
  };
  $('.go', stage).onclick = async () => {
    if (busy || !on.length) return;
    const sum = total();
    if (sum === due) {
      busy = true; draw(); sfx.good(); R.confetti(45); $('.monster', cust).classList.add('happy');
      api.say(`${api.yes()} ${on.length > 1 ? [...on].sort((a, b) => b - a).join(' + ') + ' = ' : ''}<b>${due} kr.</b>`, 'good');
      return api.done(clean, { kind: 'money' });
    }
    clean = false; sfx.oops(); R.bump($('.monster', cust), 'shake', 600);
    api.say(t(sum < due ? 'kLow' : 'kHigh', { n: `<b>${sum}</b>` }), 'bad');
  };
  return { next(lv) {
    level = lv; on = []; clean = true; busy = false;
    const two = lv === 3 || lv === 5, [lo, hi] = [[3, 20], [21, 99], [11, 60], [12, 95], [21, 90]][lv - 1];
    const prices = Array.from({ length: two ? 2 : 1 }, () => int(lo, hi)), price = prices.reduce((a, b) => a + b, 0);
    const pay = lv === 4 ? (price < 50 && Math.random() < .5 ? 50 : 100) : lv === 5 ? 200 : 0;
    due = pay ? pay - price : price;
    const [color, dark] = skins[look++ % skins.length], toys = R.shuffle([0, 1, 2, 3, 4, 5]);
    cust.innerHTML = R.monster({ color, dark }); R.bump(cust, 'walk-in', 600);
    $('.goods', stage).innerHTML = prices.map((p, i) => `<span role="img" aria-label="${p} kr.">${R.toy(toys[i], p)}</span>`).join('');
    wallet.innerHTML = (lv === 1 ? [1, 2, 5, 10] : [1, 2, 5, 10, 20, 50, 100]).map(coin).join('');
    $$('.coin', wallet).forEach(b => { b.onclick = () => { if (busy) return; if (on.length >= 14) return R.bump(laid, 'shake', 500); on.push(+b.dataset.n); sfx.note(900 - b.dataset.n * 3); draw(); }; });
    draw();
    api.say(t(['kPay', 'kPay', 'kTwo', 'kBack', 'kBack2'][lv - 1], { n: price, p: pay }), '', two ? prices.map(p => p + ' kr.').join(' + ') : '');
  } };
} });
