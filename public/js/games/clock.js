/* Set the cuckoo clock. Drag either hand, or use the buttons. */
R.register({ id: 'clock', tasks: 6, mount(stage, api) {
  const { t, int, pick, sfx, $, $$ } = R;
  const step = (k, name) => `<div class="step"><button class="num" data-k="${k}" data-d="-1" aria-label="${name}: ${t('less')}">−</button><span>${name}</span><button class="num" data-k="${k}" data-d="1" aria-label="${name}: ${t('more')}">+</button></div>`;
  stage.innerHTML = `<div class="say" aria-live="polite"></div><div class="clock-box">${R.clockArt()}</div>
    <div class="tools"><p class="tip">${t('cHelp')}</p><div class="row steps">${step('h', t('cH'))}${step('m', t('cM'))}</div><button class="btn go">${t('ready')}</button></div>`;
  const svg = $('.clock', stage), hh = $('.hand-h', stage), mh = $('.hand-m', stage);
  let h = 3, m = 0, goal, d, clean, busy, drag = '', prev = '';
  const draw = () => { hh.style.transform = `rotate(${(h + m / 60) * 30}deg)`; mh.style.transform = `rotate(${m * 6}deg)`; };
  const addMin = x => { const all = (h * 60 + m + x + 720) % 720; h = Math.floor(all / 60); m = all % 60; };
  $$('[data-k]', stage).forEach(b => { b.onclick = () => { if (busy) return; addMin(b.dataset.d * (b.dataset.k === 'h' ? 60 : 5)); sfx.tap(); draw(); }; });

  const polar = e => {
    const r = svg.getBoundingClientRect(), k = Math.min(r.width / 340, r.height / 366);
    const x = (e.clientX - r.left - (r.width - 340 * k) / 2) / k - 170, y = (e.clientY - r.top - (r.height - 366 * k) / 2) / k - 222;
    return { a: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, r: Math.hypot(x, y) };
  };
  const gap = (a, b) => Math.abs((a - b + 540) % 360 - 180);
  const move = e => {
    if (!drag || busy) return;
    const { a } = polar(e), was = h * 60 + m;
    if (drag === 'h') h = Math.round((a - m / 2 + 360) / 30) % 12;
    else { const to = Math.round(a / 30) % 12 * 5; addMin(((to - m + 90) % 60) - 30); }
    if (h * 60 + m !== was) { sfx.tap(); draw(); }
  };
  svg.addEventListener('pointerdown', e => {
    const p = polar(e); if (busy || p.r > 130) return;
    e.preventDefault(); svg.setPointerCapture(e.pointerId);
    /* Grab the hand that points nearest to the finger; far out always prefers minutes when close */
    const dh = gap(p.a, (h + m / 60) * 30) + (p.r > 72 ? 25 : 0), dm = gap(p.a, m * 6) + (p.r < 45 ? 25 : 0);
    drag = dh < dm ? 'h' : 'm'; move(e);
  });
  svg.addEventListener('pointermove', move);
  ['pointerup', 'pointercancel'].forEach(x => svg.addEventListener(x, () => { drag = ''; }));

  $('.go', stage).onclick = async () => {
    if (busy) return;
    if (h * 60 + m === goal % 720) {
      busy = true; svg.classList.add('open'); sfx.good();
      [0, .35].forEach(x => setTimeout(() => { sfx.note(784); setTimeout(() => sfx.note(622), 160); }, 300 + x * 1000));
      R.confetti(45);
      api.say(`${api.yes()} <b>${d[0] < 3 ? R.sayTime(h, m) : R.digital(Math.floor(goal / 60), m)}</b>`, 'good');
      return api.done(clean, { kind: 'time', d });
    }
    clean = false; sfx.oops(); R.bump(svg, 'shake', 600);
    api.say(t('cWrong', { x: R.sayTime(h, m) }), 'bad');
  };
  const gen = [() => [0, int(0, 11), pick([0, 30]), 0], () => [1, int(0, 11), pick([15, 30, 45]), 0], () => [2, int(0, 11), int(0, 11) * 5, 0],
    () => [3, int(13, 23), int(0, 11) * 5, 0], () => [4, int(12, 20), int(0, 11) * 5, pick([20, 25, 35, 40, 45, 50, 75, 90])]];
  return { next(lv) {
    d = R.due(['time'], lv)?.d;
    if (!d) do d = gen[lv - 1](); while (String(d) === prev);
    prev = String(d);
    const [mode, gh, gm, len] = d;
    goal = gh * 60 + gm + len; busy = false; clean = true; svg.classList.remove('open');
    if ((h * 60 + m) === goal % 720) addMin(60 * int(1, 11));
    draw();
    api.say(mode === 4 ? t('cEnd', { a: R.digital(gh, gm), d: len }) : t('cSet', { x: mode === 3 ? R.digital(gh, gm) : R.sayTime(gh, gm) }));
  } };
} });
