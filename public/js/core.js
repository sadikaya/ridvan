/* Saving, language, sound, confetti and small helpers. */
(() => {
  const KEY = 'ridvan-v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  R.state = Object.assign({ lang: 'da', sound: true, stars: 0, hat: 'none', levels: {}, read: false, facts: {}, stats: {}, bosses: 0 }, saved);
  if (!Object.keys(R.text).includes(R.state.lang)) R.state.lang = 'da';
  R.save = () => { try { localStorage.setItem(KEY, JSON.stringify(R.state)); } catch {} };
  R.t = (k, v = {}) => {
    const s = R.text[R.state.lang][k] ?? k;
    return typeof s === 'string' ? s.replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '') : s;
  };
  R.$ = (s, el = document) => el.querySelector(s);
  R.$$ = (s, el = document) => [...el.querySelectorAll(s)];
  R.int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  R.pick = a => a[R.int(0, a.length - 1)];
  R.shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R.int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  R.calm = matchMedia('(prefers-reduced-motion: reduce)');
  /* Restart a CSS animation class */
  R.bump = (el, cls, ms = 700) => {
    if (!el) return;
    el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms);
  };

  /* ---- Sound: everything is synthesised, no audio files ---- */
  let ac;
  const ctx = () => {
    if (!R.state.sound) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ac = ac || new AC();
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  const tone = (f, { to = f, at = 0, d = .18, type = 'triangle', v = .16 } = {}) => {
    const c = ctx(); if (!c) return;
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + d + .03);
  };
  R.sfx = {
    note: f => tone(f, { d: .4, v: .2 }),
    tap: () => tone(420, { to: 620, d: .08 }),
    munch: () => [0, .1, .2].forEach(at => tone(190, { to: 110, at, d: .08, type: 'square', v: .06 })),
    burp: () => { tone(130, { to: 62, d: .5, type: 'sawtooth', v: .13 }); },
    hop: i => tone(260 + i * 40, { to: 560 + i * 50, d: .16 }),
    splash: () => tone(500, { to: 90, d: .35, type: 'sine', v: .2 }),
    laser: () => tone(1500, { to: 180, d: .22, type: 'square', v: .05 }),
    boom: () => tone(160, { to: 40, at: .1, d: .4, type: 'sawtooth', v: .12 }),
    boing: () => { tone(170, { to: 420, d: .16 }); tone(420, { to: 150, at: .16, d: .25 }); },
    oops: () => { tone(330, { to: 300, d: .15 }); tone(260, { to: 220, at: .15, d: .25 }); },
    good: () => [523, 659, 784].forEach((f, i) => tone(f, { at: i * .08, d: .2 })),
    fanfare: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, { at: i * .12, d: .28, v: .18 }))
  };

  /* ---- Confetti ---- */
  const cv = R.$('#confetti'), g2 = cv.getContext('2d');
  let bits = [], running = false, last = 0;
  const frame = now => {
    const dt = Math.min(.04, (now - last) / 1000); last = now;
    g2.clearRect(0, 0, cv.width, cv.height);
    bits = bits.filter(b => b.y < cv.height + 30 && (b.life -= dt) > 0);
    for (const b of bits) {
      b.vy += 900 * dt; b.vx *= .99; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.s * dt;
      g2.save(); g2.translate(b.x, b.y); g2.rotate(b.a); g2.fillStyle = b.c;
      b.round ? (g2.beginPath(), g2.arc(0, 0, b.r / 2, 0, 7), g2.fill()) : g2.fillRect(-b.r / 2, -b.r / 3, b.r, b.r / 1.6);
      g2.restore();
    }
    if (bits.length) requestAnimationFrame(frame); else { running = false; g2.clearRect(0, 0, cv.width, cv.height); }
  };
  R.confetti = (n = 40, x = innerWidth / 2, y = innerHeight * .45) => {
    if (R.calm.matches) return;
    cv.width = innerWidth; cv.height = innerHeight;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.3, v = 200 + Math.random() * 550;
      bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 300, a, s: Math.random() * 14 - 7,
        r: 8 + Math.random() * 10, c: R.pick(['#ffd23f', '#ff5a4e', '#4cc26a', '#ff8fc0', '#fff', '#2f9be8']), round: Math.random() < .4, life: 4 });
    }
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  };

  /* A hat is earned with stars, or by beating a boss */
  R.hasHat = ([, stars, boss]) => boss === undefined ? R.state.stars >= stars : R.state.bosses > boss;

  /* ---- Level: 3 clean answers in a row goes up, 2 misses in a row goes down ---- */
  R.level = id => R.state.levels[id]?.n || 1;
  R.setLevel = (id, n) => { R.state.levels[id] = { n, run: 0 }; R.save(); };
  R.rate = (id, clean) => {
    const l = R.state.levels[id] = R.state.levels[id] || { n: 1, run: 0 };
    l.run = clean ? Math.max(0, l.run) + 1 : Math.min(0, l.run) - 1;
    let up = false;
    if (l.run >= 3) { l.run = 0; if (l.n < 5) { l.n++; up = true; } }
    if (l.run <= -2) { l.run = 0; l.n = Math.max(1, l.n - 1); }
    R.save();
    return up;
  };
})();
