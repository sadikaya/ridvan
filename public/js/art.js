/* Every drawing on the site. Plain SVG, so it stays sharp on any screen. */
(() => {
  const INK = '#1b1f3b';
  const s = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  let uid = 0;

  /* Hats sit on a head whose top is at (120, 44) */
  const hats = {
    none: '',
    cap: `<path d="M70 58Q72 6 122 6Q170 8 170 58Z" fill="#ff5a4e" ${s()}/><path d="M120 58Q190 44 214 62Q190 74 120 66Z" fill="#d93a3a" ${s()}/><circle cx="121" cy="5" r="7" fill="#ffd23f" ${s(5)}/>`,
    party: `<path d="M82 58L122 -36L162 58Q122 74 82 58Z" fill="#2f9be8" ${s()}/><path d="M97 25L150 33M110 -6L134 -4" stroke="#ffd23f" stroke-width="9"/><circle cx="122" cy="-36" r="12" fill="#ff8fc0" ${s(5)}/>`,
    crown: `<path d="M72 58L64 -2L94 24L120 -16L146 24L176 -2L168 58Q120 72 72 58Z" fill="#ffd23f" ${s()}/><circle cx="120" cy="40" r="8" fill="#ff5a4e" ${s(4)}/><circle cx="90" cy="42" r="5" fill="#2f9be8"/><circle cx="150" cy="42" r="5" fill="#2f9be8"/>`,
    viking: `<path d="M68 34Q22 24 26 -28Q48 4 82 8Z" fill="#fff3d6" ${s()}/><path d="M172 34Q218 24 214 -28Q192 4 158 8Z" fill="#fff3d6" ${s()}/><path d="M64 60Q64 -4 120 -4Q176 -4 176 60Z" fill="#a9b7c9" ${s()}/><path d="M60 60Q120 76 180 60L180 44Q120 58 60 44Z" fill="#e0a03a" ${s()}/>`,
    pirate: `<path d="M36 56Q60 48 66 18Q120 -44 174 18Q180 48 204 56Q120 82 36 56Z" fill="#30345a" ${s()}/><circle cx="120" cy="20" r="14" fill="#fff"/><path d="M112 34h16v8h-16z" fill="#fff"/><circle cx="114" cy="20" r="4" fill="${INK}"/><circle cx="126" cy="20" r="4" fill="${INK}"/>`,
    wizard: `<path d="M76 54Q104 -8 152 -44Q140 -8 166 54Z" fill="#1f7f8c" ${s()}/><path d="M46 60Q120 34 196 58Q120 86 46 60Z" fill="#17636e" ${s()}/><path d="M118 12l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#ffd23f"/><circle cx="138" cy="-10" r="4" fill="#ffd23f"/>`,
    space: `<circle cx="120" cy="106" r="100" fill="#bfeaff" fill-opacity=".32" ${s()}/><path d="M50 62Q66 32 98 22" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M120 6V-24" ${s()}/><circle cx="120" cy="-28" r="9" fill="#ff5a4e" ${s(5)}/>`
  };
  R.hatArtwork = hats;
  R.hats = [['none', 0], ['cap', 3], ['party', 6], ['crown', 10], ['viking', 15], ['pirate', 21], ['wizard', 28], ['space', 36]];

  R.monster = ({ color = '#ff8fc0', dark = '#e56aa3', hat = 'none', belly = false, cls = '' } = {}) => {
    const id = 'm' + ++uid, body = 'M120 42C186 42 208 98 212 158C216 222 176 240 120 240C64 240 24 222 28 158C32 98 54 42 120 42Z';
    return `<svg class="monster ${cls}" viewBox="0 -52 240 306" aria-hidden="true">
      <clipPath id="${id}"><path d="${body}"/></clipPath>
      <ellipse cx="120" cy="244" rx="92" ry="9" fill="${INK}" opacity=".2"/>
      <ellipse cx="84" cy="238" rx="27" ry="13" fill="${dark}" ${s()}/><ellipse cx="156" cy="238" rx="27" ry="13" fill="${dark}" ${s()}/>
      <g class="m-body">
        <path class="arm-l" d="M36 150Q6 160 12 196Q26 204 44 184Z" fill="${dark}" ${s()}/>
        <path class="arm-r" d="M204 150Q234 160 228 196Q214 204 196 184Z" fill="${dark}" ${s()}/>
        <path d="M58 78Q28 66 30 34Q62 34 80 56Z" fill="${dark}" ${s()}/><path d="M182 78Q212 66 210 34Q178 34 160 56Z" fill="${dark}" ${s()}/>
        <path d="${body}" fill="${color}"/>
        <path d="M150 20Q214 120 150 260H250V20Z" fill="${dark}" opacity=".55" clip-path="url(#${id})"/>
        <path d="${body}" fill="none" ${s()}/>
        ${belly ? `<ellipse cx="120" cy="206" rx="60" ry="23" fill="#fff" ${s(4)}/><text class="belly" x="120" y="216" text-anchor="middle">0</text>` : `<circle cx="74" cy="190" r="8" fill="${dark}"/><circle cx="96" cy="212" r="6" fill="${dark}"/><circle cx="160" cy="206" r="9" fill="${dark}"/>`}
        <g class="eye"><circle cx="90" cy="102" r="22" fill="#fff" ${s(5)}/><circle class="pupil" cx="92" cy="104" r="10" fill="${INK}"/></g>
        <g class="eye"><circle cx="146" cy="98" r="27" fill="#fff" ${s(5)}/><circle class="pupil" cx="148" cy="100" r="12" fill="${INK}"/></g>
        <g class="mouth-shut"><path d="M78 142Q118 172 162 140" fill="none" ${s()}/><path d="M102 154l4 13 12-10z" fill="#fff" ${s(4)}/></g>
        <g class="mouth-open"><ellipse cx="120" cy="154" rx="42" ry="25" fill="#5a1533" ${s()}/><path d="M92 168Q120 148 148 168Q120 186 92 168Z" fill="#ff5a4e"/><path d="M96 134l8 14 10-17zM130 131l10 16 8-13z" fill="#fff"/></g>
        <g class="hat">${hats[hat] || ''}</g>
      </g></svg>`;
  };
  R.hatArt = h => R.monster({ hat: h });

  R.letter = (ch, color, dark) => {
    const w = ch === 'I' ? 74 : 112, m = w / 2;
    const e = { R: [44, 70, 43], I: [26, 48, 46], D: [40, 72, 62], V: [38, 74, 44], A: [44, 69, 64], N: [38, 74, 52] }[ch] || [40, 72, 50];
    const eye = (x, r) => `<g class="eye"><circle cx="${x}" cy="${e[2]}" r="${r}" fill="#fff" ${s(4)}/><circle class="pupil" cx="${x}" cy="${e[2]}" r="${r * .48}" fill="${INK}"/></g>`;
    return `<svg viewBox="0 0 ${w} 156" aria-hidden="true">
      <ellipse cx="${m}" cy="150" rx="${m * .7}" ry="5" fill="${INK}" opacity=".22"/>
      <path class="legs" d="M${m - 15} 122v22h-9M${m + 15} 122v22h9" fill="none" ${s(7)}/>
      <g class="l-body"><text x="${m + 4}" y="129" text-anchor="middle" fill="${dark}" stroke="${INK}" stroke-width="13" stroke-linejoin="round" paint-order="stroke">${ch}</text>
      <text x="${m}" y="125" text-anchor="middle" fill="${color}" stroke="${INK}" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${ch}</text>
      ${eye(e[0], 12)}${eye(e[1], 14)}</g></svg>`;
  };

  R.frog = () => `<svg class="frog-svg" viewBox="0 0 130 104" aria-hidden="true">
    <path d="M20 94Q0 60 34 56L56 92Z" fill="#37a356" ${s(5)}/><path d="M110 94Q130 60 96 56L74 92Z" fill="#37a356" ${s(5)}/>
    <path d="M22 70Q22 30 65 30Q108 30 108 70Q104 96 65 96Q26 96 22 70Z" fill="#5fd47c" ${s(5)}/>
    <path d="M44 84Q65 70 86 84Q82 94 65 94Q48 94 44 84Z" fill="#dff7c8"/>
    <circle cx="42" cy="26" r="17" fill="#5fd47c" ${s(5)}/><circle cx="88" cy="26" r="17" fill="#5fd47c" ${s(5)}/>
    <circle cx="43" cy="26" r="10" fill="#fff"/><circle cx="89" cy="26" r="10" fill="#fff"/><circle cx="46" cy="27" r="5.5" fill="${INK}"/><circle cx="92" cy="27" r="5.5" fill="${INK}"/>
    <path d="M38 58Q65 78 92 58" fill="none" ${s(5)}/><circle cx="33" cy="60" r="5" fill="#ff8fc0"/><circle cx="97" cy="60" r="5" fill="#ff8fc0"/></svg>`;
  R.fly = () => `<svg class="fly-svg" viewBox="0 0 70 60" aria-hidden="true"><ellipse class="wing" cx="24" cy="18" rx="11" ry="17" fill="#e9fbff" ${s(4)} transform="rotate(-28 24 18)"/><ellipse class="wing" cx="46" cy="18" rx="11" ry="17" fill="#e9fbff" ${s(4)} transform="rotate(28 46 18)"/><ellipse cx="35" cy="38" rx="19" ry="15" fill="#4a5080" ${s(4)}/><circle cx="28" cy="35" r="7" fill="#fff"/><circle cx="43" cy="35" r="7" fill="#fff"/><circle cx="28" cy="36" r="3.5" fill="${INK}"/><circle cx="42" cy="36" r="3.5" fill="${INK}"/></svg>`;

  const foods = [
    `<path d="M60 34Q30 20 18 48Q10 84 42 104Q52 108 60 102Q68 108 78 104Q110 84 102 48Q90 20 60 34Z" fill="#ff5a4e" ${s(5)}/><path d="M60 34Q58 20 64 10" fill="none" ${s(5)}/><path d="M64 20Q80 4 94 14Q84 30 64 20Z" fill="#4cc26a" ${s(4)}/>`,
    `<circle cx="60" cy="60" r="46" fill="#e0a03a" ${s(5)}/><g fill="#6b3a1e"><circle cx="40" cy="32" r="6"/><circle cx="82" cy="36" r="7"/><circle cx="28" cy="66" r="5"/><circle cx="92" cy="72" r="5"/><circle cx="44" cy="92" r="6"/><circle cx="76" cy="94" r="5"/></g>`,
    `<path d="M10 50L84 18Q108 26 110 50V96H10Z" fill="#ffd23f" ${s(5)}/><path d="M10 50H110" ${s(5)}/><circle cx="24" cy="84" r="7" fill="#e0a03a"/><circle cx="96" cy="64" r="7" fill="#e0a03a"/><circle cx="72" cy="36" r="6" fill="#e0a03a"/>`,
    `<circle cx="60" cy="60" r="48" fill="#f0b565" ${s(5)}/><path d="M60 18Q104 18 100 62Q104 98 76 94Q58 106 40 96Q14 92 20 60Q18 20 60 18Z" fill="#ff8fc0" ${s(4)}/><path d="M36 34l8 5M80 30l-5 8M92 60l-9 2M30 76l8-3M74 88l-3-8" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M6 40Q60 130 114 40Z" fill="#37a356" ${s(5)}/><path d="M18 42Q60 112 102 42Z" fill="#ff5a4e"/><path d="M6 40H114" ${s(5)}/><g fill="${INK}"><circle cx="30" cy="52" r="3"/><circle cx="90" cy="52" r="3"/><circle cx="60" cy="90" r="3"/></g>`,
    `<path d="M60 8Q82 10 82 36Q106 52 102 80Q98 108 60 108Q22 108 18 80Q14 52 38 36Q38 10 60 8Z" fill="#b5dd4c" ${s(5)}/><path d="M60 10Q58 2 66 -2" fill="none" ${s(5)}/>`
  ];
  R.food = (i, n) => `<svg viewBox="-2 -4 124 118" aria-hidden="true">${foods[i % foods.length]}<ellipse cx="60" cy="64" rx="${n > 99 ? 36 : 29}" ry="23" fill="#fff" ${s(4)}/><text x="60" y="75" text-anchor="middle" font-size="31" fill="${INK}">${n}</text></svg>`;

  const pt = (r, a) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  R.pizzaSlice = (n, i) => {
    const a0 = i / n * Math.PI * 2 - Math.PI / 2, a1 = a0 + Math.PI * 2 / n, mid = (a0 + a1) / 2, w = a1 - a0;
    const wedge = r => `M0 0L${pt(r, a0)}A${r} ${r} 0 ${w > Math.PI ? 1 : 0} 1 ${pt(r, a1)}Z`;
    const pep = (r, a, q = 9) => { const [x, y] = pt(r, a).split(' '); return `<circle cx="${x}" cy="${y}" r="${q}" fill="#d93a3a" stroke="#a32626" stroke-width="2.5"/>`; };
    const leaf = (r, a) => { const [x, y] = pt(r, a).split(' '); return `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.5" fill="#37a356" transform="rotate(${i * 47} ${x} ${y})"/>`; };
    const tops = n <= 4 ? pep(45, mid) + pep(70, mid - w * .28) + pep(70, mid + w * .28) + leaf(62, mid) + leaf(28, mid - w * .2) : pep(58, mid, n > 6 ? 8 : 9) + leaf(78, mid + w * .2) + leaf(38, mid);
    return { mid, svg: `<path d="${wedge(106)}" fill="#e0a03a" ${s(4)}/><path d="${wedge(91)}" fill="#ff7a4a"/><path d="${wedge(86)}" fill="#ffdf6b"/>${tops}<path d="${wedge(106)}" fill="none" ${s(4)}/>` };
  };

  R.meteorArt = () => `<svg viewBox="0 0 150 130" aria-hidden="true"><path d="M75 8Q112 2 126 34Q152 58 134 90Q118 128 76 122Q32 130 18 92Q0 62 24 36Q40 4 75 8Z" fill="#b98d6b" ${s(5)}/><path d="M112 20Q152 58 130 94Q112 124 76 120Q118 92 112 20Z" fill="#8f674b"/><circle cx="36" cy="38" r="8" fill="#8f674b"/><circle cx="104" cy="104" r="9" fill="#744f38"/><circle cx="54" cy="108" r="5" fill="#8f674b"/><path d="M75 8Q112 2 126 34Q152 58 134 90Q118 128 76 122Q32 130 18 92Q0 62 24 36Q40 4 75 8Z" fill="none" ${s(5)}/></svg>`;
  R.rocket = () => `<svg class="rocket-svg" viewBox="0 0 110 170" aria-hidden="true"><path class="flame" d="M38 130Q55 190 72 130Z" fill="#ffd23f" ${s(5)}/><path d="M28 84Q4 100 8 136L34 122Z" fill="#ff5a4e" ${s(5)}/><path d="M82 84Q106 100 102 136L76 122Z" fill="#d93a3a" ${s(5)}/><path d="M55 8Q92 46 80 130H30Q18 46 55 8Z" fill="#fff"/><path d="M60 14Q92 46 80 130H60Q76 70 60 14Z" fill="#c9d8e8"/><path d="M55 8Q74 28 80 50H30Q36 28 55 8Z" fill="#ff5a4e"/><path d="M55 8Q92 46 80 130H30Q18 46 55 8Z" fill="none" ${s(5)}/><circle cx="55" cy="76" r="17" fill="#5ec8f2" ${s(5)}/><path d="M46 72q4-7 11-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;

  R.star = (on = true) => `<svg class="star" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 5l7.6 16.2 17.6 2.3-13 12.2 3.4 17.6L30 44.6 14.4 53.3l3.4-17.6-13-12.2 17.6-2.3z" fill="${on ? '#ffd23f' : '#c9d3e0'}" ${s(5)}/></svg>`;

  /* Scenery behind the games */
  const cloud = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M40 88Q6 88 12 62Q18 42 44 48Q54 12 92 20Q120 2 140 36Q184 30 188 62Q190 88 160 88Z" fill="#fff"/>`;
  const reed = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 120V20M26 120V50M-22 120Q-26 70 -44 50M44 120Q48 80 66 66" fill="none" ${s(6)}/><rect x="-9" y="-24" width="18" height="50" rx="9" fill="#8a5230" ${s(5)}/><rect x="18" y="14" width="16" height="42" rx="8" fill="#8a5230" ${s(5)}/></g>`;
  const wave = (x, y) => `<path d="M${x} ${y}q22-12 44 0t44 0" fill="none" stroke="#8fe0f2" stroke-width="6" stroke-linecap="round"/>`;
  const wrap = d => `<svg class="backdrop" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d}</svg>`;
  R.backdrop = {
    monster: wrap(`<rect width="1200" height="800" fill="#8fdcf7"/>${cloud(90, 110, 1)}${cloud(900, 160, .8)}<path d="M0 420Q200 250 460 380T900 330T1200 380V800H0Z" fill="#a4e5a6"/><path d="M0 470Q400 370 760 450T1200 430V800H0Z" fill="#5fcb74"/><g ${s(6)}><path d="M180 450V380" /><circle cx="180" cy="330" r="58" fill="#37a356"/><path d="M1040 450V390"/><circle cx="1040" cy="345" r="50" fill="#37a356"/></g>${[[120, 600], [300, 700], [900, 560], [1080, 680], [260, 540]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle cx="-9" r="8" fill="#fff"/><circle cx="9" r="8" fill="#fff"/><circle cy="-9" r="8" fill="#fff"/><circle cy="9" r="8" fill="#fff"/><circle r="6" fill="#ffd23f"/></g>`).join('')}`),
    frog: wrap(`<rect width="1200" height="800" fill="#bdeeff"/>${cloud(120, 40, .9)}${cloud(860, 70, .8)}<path d="M0 230Q240 130 520 210T1200 170V400H0Z" fill="#7fd68a"/><path d="M0 262Q300 236 600 262T1200 256V800H0Z" fill="#38b6dd"/><path d="M0 520Q300 490 600 520T1200 510V800H0Z" fill="#2ba5d0"/>${[[260, 330], [620, 310], [880, 360], [420, 400], [80, 620], [980, 640], [540, 740]].map(a => wave(...a)).join('')}${reed(120, 170, 1)}${reed(1070, 160, 1.1)}`),
    pizza: '<div class="backdrop cloth"></div>', meteor: ''
  };

  /* Places on the front page */
  R.place = {
    monster: `<svg viewBox="0 0 240 200" aria-hidden="true"><path d="M8 188Q10 40 92 26Q150 -4 190 54Q236 84 232 188Z" fill="#9a86b8"/><path d="M190 54Q236 84 232 188H150Q212 130 190 54Z" fill="#79669a"/><path d="M8 188Q10 40 92 26Q150 -4 190 54Q236 84 232 188Z" fill="none" ${s()}/><path d="M50 188Q48 78 120 76Q192 78 190 188Z" fill="#2b2350" ${s()}/><g class="peek"><circle cx="100" cy="132" r="16" fill="#fff"/><circle cx="142" cy="128" r="20" fill="#fff"/><circle cx="102" cy="134" r="8" fill="${INK}"/><circle cx="143" cy="131" r="9" fill="${INK}"/></g><path d="M62 82l10 22 14-26zM152 79l14 24 10-18z" fill="#fff" ${s(4)}/><path d="M64 188l10-20 14 20M150 188l12-22 12 22" fill="#fff" ${s(4)}/><path d="M30 130q10-8 18 0M196 120q10-6 16 4" fill="none" ${s(5)}/></svg>`,
    frog: `<svg viewBox="0 0 240 200" aria-hidden="true"><ellipse cx="120" cy="150" rx="112" ry="42" fill="#1d86b8" ${s()}/><ellipse cx="116" cy="144" rx="94" ry="28" fill="#38b6dd"/><path d="M60 136q16-7 30 0M150 162q16-7 32 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M204 136V52M220 142V74" ${s(6)}/><rect x="196" y="30" width="16" height="42" rx="8" fill="#8a5230" ${s(5)}/><rect x="213" y="54" width="14" height="36" rx="7" fill="#8a5230" ${s(5)}/><ellipse cx="108" cy="130" rx="58" ry="17" fill="#37a356" ${s(5)}/><g class="peek"><g transform="translate(58 46) scale(.78)">${R.frog().replace(/<\/?svg[^>]*>/g, '')}</g></g></svg>`,
    pizza: `<svg viewBox="0 0 240 200" aria-hidden="true"><path d="M30 84H210V188H30Z" fill="#fff3d6" ${s()}/><path d="M160 84H210V188H160Z" fill="#efd6a4"/><path d="M30 84H210V188H30Z" fill="none" ${s()}/><path d="M20 84L38 46H202L220 84Z" fill="#fff" ${s()}/><path d="M20 84L38 46H65L54 84ZM88 84L92 46H120V84ZM152 84L148 46H175L186 84Z" fill="#ff5a4e"/><path d="M20 84q17 20 34 0q17 20 34 0q16 20 32 0q16 20 32 0q17 20 34 0q17 20 34 0" fill="#ff5a4e" ${s()}/><path d="M48 188V118H92V188Z" fill="#37a356" ${s(5)}/><circle cx="82" cy="154" r="4" fill="#ffd23f"/><rect x="110" y="116" width="84" height="46" rx="4" fill="#5ec8f2" ${s(5)}/><path d="M122 152l20-26" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g class="peek"><circle cx="120" cy="34" r="30" fill="#e0a03a" ${s(5)}/><circle cx="120" cy="34" r="22" fill="#ffdf6b"/><circle cx="112" cy="28" r="5" fill="#d93a3a"/><circle cx="128" cy="32" r="5" fill="#d93a3a"/><circle cx="116" cy="44" r="5" fill="#d93a3a"/></g></svg>`,
    meteor: `<svg viewBox="0 0 240 200" aria-hidden="true"><path d="M60 188L74 158H166L180 188Z" fill="#8d9bb0" ${s()}/><path d="M190 188V40M190 60L166 84M190 100L162 126M206 188V40H190" fill="none" ${s(6)}/><g class="peek"><g transform="translate(66 -2) scale(.98)">${R.rocket().replace(/<\/?svg[^>]*>/g, '')}</g></g><path d="M34 188q-18-2-14-18q4-14 18-10q6-16 22-8q16-4 16 12q12 6 4 18q-2 6-12 6z" fill="#fff" ${s(5)}/></svg>`
  };
})();
