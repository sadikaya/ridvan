/* Makes the problems, and remembers the tricky ones so they come back more often. */
(() => {
  const { int, pick, state, t } = R;
  R.op = { x: () => '×', d: () => state.lang === 'da' ? ':' : '÷' };
  const P = (kind, a, b) => ({ kind, d: [a, b], ans: { add: a + b, sub: a - b, mul: a * b, div: a / b }[kind] });
  R.show = ({ kind, d: [a, b] }) => `${a} ${{ add: '+', sub: '−', mul: R.op.x(), div: R.op.d() }[kind]} ${b}`;
  const add = (lo, hi) => P('add', int(lo, hi), int(lo, hi));
  const sub = (lo, hi) => { const b = int(lo, hi); return P('sub', b + int(lo, hi), b); };
  const mul = (a, b) => P('mul', a, b);
  const div = (a, b) => P('div', a * b, a);

  /* Meteors and duels, level 1 to 5 */
  const gen = [
    () => pick([add, sub])(2, 10),
    () => Math.random() < .4 ? mul(int(2, 10), pick([2, 5, 10])) : pick([add, sub])(5, 45),
    () => Math.random() < .7 ? mul(int(2, 10), int(2, 5)) : add(15, 80),
    () => Math.random() < .7 ? mul(int(3, 10), int(3, 10)) : div(int(2, 5), int(2, 10)),
    () => Math.random() < .5 ? mul(int(6, 12), int(4, 12)) : div(int(3, 10), int(3, 10))
  ];
  /* Boss battles: all four kinds, for boss 0, 1 and 2 */
  const boss = [
    () => pick([() => add(5, 30), () => sub(4, 25), () => mul(int(2, 10), pick([2, 5, 10])), () => div(pick([2, 5, 10]), int(2, 10))]),
    () => pick([() => add(15, 60), () => sub(10, 50), () => mul(int(2, 10), int(2, 6)), () => div(int(2, 6), int(2, 10))]),
    () => pick([() => add(30, 120), () => sub(20, 90), () => mul(int(3, 10), int(3, 10)), () => div(int(3, 10), int(3, 10))])
  ];

  /* ---- Memory. A missed problem must be solved cleanly twice before it is forgotten. ---- */
  const key = p => p.kind + '|' + JSON.stringify(p.kind === 'mul' ? [...p.d].sort((a, b) => a - b) : p.d);
  let justSeen = '';
  R.record = (p, ok, lv) => {
    const s = state.stats[p.kind] = state.stats[p.kind] || { n: 0, ok: 0 };
    s.n++; if (ok) s.ok++;
    if (p.d) {
      const k = justSeen = key(p), f = state.facts[k];
      if (!ok) state.facts[k] = { kind: p.kind, d: p.d, lv, w: 2 };
      else if (f && --f.w <= 0) delete state.facts[k];
      const all = Object.keys(state.facts);
      if (all.length > 40) delete state.facts[all[0]];
    }
    R.save();
  };
  /* Now and then: a problem that was missed before */
  R.due = (kinds, lv, fits = () => true) => {
    if (Math.random() > .4) return null;
    const c = Object.entries(state.facts).filter(([k, f]) => k !== justSeen && kinds.includes(f.kind) && f.lv <= lv + 1 && fits(f)).map(e => e[1]);
    return c.length ? pick(c) : null;
  };
  const fresh = (make, prev) => { let p; do p = make(); while (prev && key(p) === key(prev)); return p; };
  const SUMS = ['add', 'sub', 'mul', 'div'];
  R.problem = (lv, prev) => { const f = R.due(SUMS, lv); return f ? P(f.kind, ...f.d) : fresh(gen[lv - 1], prev); };
  R.plainProblem = (lv, prev) => fresh(gen[lv - 1], prev);
  R.bossProblem = (i, prev) => { const f = R.due(SUMS, i + 2); return f ? P(f.kind, ...f.d) : fresh(() => boss[i]()(), prev); };
  R.choices = p => {
    const [a, b] = p.d, n = p.ans, near = p.kind === 'mul' ? [n + a, n - a, n + b, n - b, n + 1, n + 10] : [n + 1, n - 1, n + 2, n - 2, n + 10, n - 10];
    return R.shuffle([n, ...R.shuffle([...new Set(near)].filter(x => x >= 0 && x !== n)).slice(0, 3)]);
  };

  /* ---- Number pad, shared by meteors and bosses ---- */
  R.padHTML = () => `<div class="panel"><output class="screen" aria-live="off"></output><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : `<button class="num" ${k === '⌫' ? `aria-label="${t('sDel')}"` : ''}>${k}</button>`).join('')}</div></div>`;
  R.pad = (stage, api, { live, answer, hit, miss }) => {
    const out = R.$('.screen', stage);
    let typed = '';
    const show = () => { out.textContent = typed || ' '; };
    const key = k => {
      if (!live()) return;
      if (k === '⌫' || k === 'Backspace') { typed = typed.slice(0, -1); return show(); }
      if (!/^\d$/.test(k)) return;
      typed += k; R.sfx.tap(); show();
      if (+typed === answer()) return hit();
      if (typed.length >= String(answer()).length) {
        R.sfx.oops(); R.bump(out, 'shake', 500); const was = typed; typed = '';
        api.after(350).then(() => { if (!typed) show(); });
        miss(was);
      }
    };
    R.$$('.keys button', stage).forEach(b => { b.onclick = () => key(b.textContent); });
    api.on(document, 'keydown', e => { if (!e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== 'SELECT' && !R.$('dialog[open]')) key(e.key); });
    return { clear() { typed = ''; show(); } };
  };

  /* ---- Saying the time ---- */
  const DA = ['tolv', 'et', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve'];
  const EN = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
  R.sayTime = (h, m) => {
    const w = state.lang === 'da' ? DA : EN, a = w[h % 12], b = w[(h + 1) % 12];
    return (state.lang === 'da'
      ? { 0: `klokken ${a}`, 5: `fem minutter over ${a}`, 10: `ti minutter over ${a}`, 15: `kvart over ${a}`, 20: `tyve minutter over ${a}`, 25: `fem minutter i halv ${b}`, 30: `halv ${b}`, 35: `fem minutter over halv ${b}`, 40: `tyve minutter i ${b}`, 45: `kvart i ${b}`, 50: `ti minutter i ${b}`, 55: `fem minutter i ${b}` }
      : { 0: `${a} o'clock`, 5: `five past ${a}`, 10: `ten past ${a}`, 15: `quarter past ${a}`, 20: `twenty past ${a}`, 25: `twenty-five past ${a}`, 30: `half past ${a}`, 35: `twenty-five to ${b}`, 40: `twenty to ${b}`, 45: `quarter to ${b}`, 50: `ten to ${b}`, 55: `five to ${b}` })[m];
  };
  R.digital = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

  /* ---- Reading aloud. Only voices that live on the device, so nothing is sent anywhere. ---- */
  const synth = window.speechSynthesis;
  const voice = () => synth && synth.getVoices().find(v => v.localService && v.lang.toLowerCase().startsWith(state.lang));
  const PARTS = { da: { 3: 'tredjedel', 4: 'fjerdedel', 5: 'femtedel', 6: 'sjettedel', 8: 'ottendedel', 10: 'tiendedel', 12: 'tolvtedel' }, en: { 3: 'third', 4: 'quarter', 5: 'fifth', 6: 'sixth', 8: 'eighth', 10: 'tenth', 12: 'twelfth' } };
  R.spoken = text => {
    const da = state.lang === 'da';
    return text.replace(/(\d+)\/(\d+)/g, (_, a, b) => {
      if (b === '2') return da ? (a === '1' ? 'en halv' : `${a} halve`) : (a === '1' ? 'a half' : `${a} halves`);
      const w = PARTS[state.lang][b]; if (!w) return `${a} / ${b}`;
      return a === '1' ? (da ? 'en ' : 'one ') + w : `${a} ${w}${da ? 'e' : 's'}`;
    }).replace(/ × /g, da ? ' gange ' : ' times ').replace(/ [:÷] /g, da ? ' divideret med ' : ' divided by ').replace(/ − /g, ' minus ').replace(/ \+ /g, ' plus ').replace(/ = /g, da ? ' er lig med ' : ' equals ');
  };
  R.hush = () => synth?.cancel();
  R.read = el => {
    const v = state.read && voice(); if (!v) return;
    const c = el.cloneNode(true);
    R.$$('.frac', c).forEach(f => f.replaceWith(` ${f.getAttribute('aria-label')} `));
    R.$$('small', c).forEach(s => s.prepend(' '));
    const u = new SpeechSynthesisUtterance(R.spoken(c.textContent + ' ' + (el.dataset.more || '')));
    u.voice = v; u.lang = v.lang; u.rate = .92;
    synth.cancel(); synth.speak(u);
  };
  R.canRead = () => !!voice();
  if (synth) synth.addEventListener?.('voiceschanged', () => R.showRead?.());
})();
