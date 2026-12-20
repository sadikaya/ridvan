/* More drawings: shop, clock, garden, bosses, boss hats and the new places. */
(() => {
  const INK = '#1b1f3b';
  const s = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const inner = svg => svg.replace(/<\/?svg[^>]*>/g, '');

  /* Hats you can only win from a boss: third value is the boss number */
  Object.assign(R.hatArtwork, {
    slime: `<path d="M58 62Q54 4 120 0Q186 4 182 62Q180 84 168 82Q158 80 158 64Q150 58 142 66Q142 96 130 96Q118 96 118 68Q108 58 98 66Q96 82 84 80Q62 84 58 62Z" fill="#8fd14f" ${s()}/><circle cx="104" cy="28" r="9" fill="#fff" ${s(4)}/><circle cx="132" cy="24" r="12" fill="#fff" ${s(4)}/><circle cx="105" cy="29" r="4" fill="${INK}"/><circle cx="133" cy="25" r="5" fill="${INK}"/>`,
    ice: `<path d="M64 60L52 4L82 28L92 -26L112 22L126 -42L140 22L162 -22L166 30L192 8L176 60Q120 76 64 60Z" fill="#c8f1ff" ${s()}/><path d="M92 -8L96 30M126 -22V30M160 0L154 34" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    dragon: `<path d="M60 64Q60 -2 120 -2Q180 -2 180 64Q120 44 60 64Z" fill="#ff7a4a" ${s()}/><path d="M74 18Q50 4 54 -30Q80 -20 92 4ZM166 18Q190 4 186 -30Q160 -20 148 4Z" fill="#fff3d6" ${s()}/><path d="M104 0L120 -32L136 0ZM84 8L94 -14L106 2ZM156 8L146 -14L134 2Z" fill="#ffd23f" ${s(5)}/><path d="M76 56l8 14 8-18M148 52l8 18 8-14" fill="#fff" ${s(4)}/>`
  });
  R.hats.push(['slime', 0, 0], ['ice', 0, 1], ['dragon', 0, 2]);

  R.bosses = [{ at: 15, hp: 10, hat: 'slime' }, { at: 30, hp: 13, hat: 'ice' }, { at: 45, hp: 16, hat: 'dragon' }];
  R.bossArt = i => {
    const [c, d] = [['#8fd14f', '#5f9e33'], ['#8fdcf7', '#4aa7d1'], ['#ff7a4a', '#c9482a']][i];
    const extra = [
      `<path d="M92 50L80 -4L116 20L144 -16L172 20L208 -4L196 50Z" fill="#ffd23f" ${s()}/><circle cx="144" cy="32" r="8" fill="#ff5a4e" ${s(4)}/>`,
      `<path d="M74 66L54 6L98 40L110 -10L138 34L150 -20L168 34L196 -6L200 44L238 10L216 70Z" fill="#e6faff" ${s()}/>`,
      `<path d="M92 60Q54 44 58 -6Q98 8 116 42ZM196 60Q234 44 230 -6Q190 8 172 42Z" fill="#fff3d6" ${s()}/><path d="M120 40L144 -4L168 40Z" fill="#ffd23f" ${s()}/>`][i];
    const back = i === 2 ? `<path d="M50 150Q-10 120 -14 40Q20 60 34 52Q44 80 70 90ZM238 150Q298 120 302 40Q268 60 254 52Q244 80 218 90Z" fill="${d}" ${s()}/>` : '';
    const body = i === 0 ? 'M144 40C222 40 244 110 252 182Q262 244 226 244Q212 226 198 244Q184 258 168 244Q144 226 124 244Q106 258 92 244Q78 226 62 244Q26 244 36 182C44 110 66 40 144 40Z' : 'M144 40C222 40 246 106 250 172C254 230 206 248 144 248C82 248 34 230 38 172C42 106 66 40 144 40Z';
    return `<svg class="boss-svg" viewBox="-20 -26 328 290" aria-hidden="true"><ellipse cx="144" cy="252" rx="112" ry="10" fill="${INK}" opacity=".3"/><g class="m-body">${back}
      <path d="${body}" fill="${c}"/><path d="M190 56Q244 110 250 190Q250 236 206 240Q226 140 190 56Z" fill="${d}" opacity=".6"/><path d="${body}" fill="none" ${s()}/>${extra}
      <circle cx="108" cy="112" r="26" fill="#fff" ${s(5)}/><circle cx="178" cy="112" r="26" fill="#fff" ${s(5)}/><circle cx="112" cy="116" r="11" fill="${INK}"/><circle cx="172" cy="116" r="11" fill="${INK}"/>
      <path d="M78 78L130 98M208 78L156 98" fill="none" ${s(11)}/>
      <g class="mouth-shut"><path d="M88 176Q144 148 200 176" fill="none" ${s()}/><path d="M106 168l8-17 12 12zM182 168l-8-17-12 12z" fill="#fff" ${s(4)}/></g>
      <g class="mouth-open"><ellipse cx="144" cy="182" rx="56" ry="32" fill="#5a1533" ${s()}/><path d="M104 162l10 20 14-27zM184 162l-10 20-14-27z" fill="#fff"/><path d="M112 200Q144 180 176 200Q144 220 112 200Z" fill="#ff5a4e"/></g></g></svg>`;
  };
  R.heart = on => `<svg viewBox="0 0 50 46" aria-hidden="true"><path d="M25 42Q4 26 5 14Q8 2 18 5Q24 7 25 14Q26 7 32 5Q42 2 45 14Q46 26 25 42Z" fill="${on ? '#ff5a4e' : '#5d5a86'}" ${s(4)}/></svg>`;

  /* Things in the shop */
  const toys = [
    `<circle cx="60" cy="62" r="46" fill="#fff" ${s(5)}/><path d="M60 16Q92 60 60 108Q28 60 60 16Z" fill="#ff5a4e" ${s(5)}/><path d="M16 50Q30 62 40 62M80 62Q92 62 104 50" fill="none" ${s(5)}/>`,
    `<path d="M60 22V8" ${s(5)}/><circle cx="60" cy="8" r="6" fill="#ff5a4e" ${s(4)}/><rect x="28" y="22" width="64" height="42" rx="10" fill="#a9b7c9" ${s(5)}/><circle cx="47" cy="42" r="8" fill="#ffd23f" ${s(4)}/><circle cx="73" cy="42" r="8" fill="#ffd23f" ${s(4)}/><rect x="36" y="68" width="48" height="34" rx="6" fill="#2f9be8" ${s(5)}/><path d="M36 76L18 90M84 76L102 90M48 102v10M72 102v10" ${s(6)}/>`,
    `<path d="M62 6L102 48L58 94L22 46Z" fill="#ffd23f" ${s(5)}/><path d="M62 6L58 94L22 46Z" fill="#ff8fc0" ${s(5)}/><path d="M58 94Q80 102 62 112T84 120" fill="none" ${s(5)}/>`,
    `<path d="M10 80V62Q12 54 30 52L42 32H82L96 54Q112 56 112 66V80Z" fill="#4cc26a" ${s(5)}/><path d="M46 52L52 40H60V52ZM68 52V40H78L84 52Z" fill="#cdf2ff"/><circle cx="36" cy="84" r="14" fill="#30345a" ${s(5)}/><circle cx="86" cy="84" r="14" fill="#30345a" ${s(5)}/><circle cx="36" cy="84" r="5" fill="#fff"/><circle cx="86" cy="84" r="5" fill="#fff"/>`,
    `<path d="M20 16H88Q98 16 98 26V104H30Q20 104 20 94Z" fill="#2f9be8" ${s(5)}/><path d="M30 104Q20 104 20 95T30 86H98V104Z" fill="#fff" ${s(5)}/><path d="M60 32l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffd23f" ${s(3)}/>`,
    `<path d="M34 58L60 114L86 58Z" fill="#e0a03a" ${s(5)}/><circle cx="60" cy="38" r="30" fill="#ff8fc0" ${s(5)}/><path d="M30 56Q38 70 46 58Q54 72 62 58Q70 72 76 58Q84 68 90 56" fill="#ff8fc0" ${s(5)}/><circle cx="66" cy="8" r="8" fill="#ff5a4e" ${s(4)}/>`
  ];
  R.toy = (i, price) => `<svg viewBox="-2 -4 170 130" aria-hidden="true">${toys[i % toys.length]}<path d="M96 70L112 56H166V92H112Z" fill="#fff3d6" ${s(4)}/><circle cx="111" cy="74" r="3.5" fill="${INK}"/><text x="140" y="83" text-anchor="middle" font-size="25" fill="${INK}">${price}</text></svg>`;
  R.money = n => {
    if (n >= 50) { const [c, d] = n === 50 ? ['#c7a6ea', '#9a72c9'] : n === 100 ? ['#ffc36b', '#e0932a'] : ['#9bdc9b', '#58ad62'];
      return `<svg viewBox="0 0 128 76" aria-hidden="true"><rect x="4" y="4" width="120" height="66" rx="6" fill="${c}" ${s(5)}/><path d="M12 58Q22 36 34 58M74 17h38" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/><text x="${n > 99 ? 78 : 84}" y="58" text-anchor="middle" font-size="36" fill="${INK}">${n}</text></svg>`; }
    const gold = n >= 10, r = { 1: 27, 2: 32, 5: 37, 10: 31, 20: 36 }[n];
    return `<svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="44" r="${r}" fill="${gold ? '#c98d12' : '#8d9bb0'}" ${s(4)}/><circle cx="42" cy="41" r="${r}" fill="${gold ? '#ffd23f' : '#dfe7f0'}" ${s(4)}/><circle cx="42" cy="41" r="${r - 7}" fill="none" stroke="${gold ? '#e0a03a' : '#a9b7c9'}" stroke-width="3"/><text x="42" y="${n > 9 ? 52 : 53}" text-anchor="middle" font-size="31" fill="${INK}">${n}</text></svg>`;
  };

  /* The cuckoo clock */
  R.clockArt = () => {
    const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${(170 + Math.sin(a) * 84).toFixed(1)}" y="${(222 - Math.cos(a) * 84).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="25" fill="${INK}">${i + 1}</text>`; }).join('');
    const ticks = Array.from({ length: 60 }, (_, i) => { const a = i * Math.PI / 30, r = i % 5 ? 106 : 102; return `M${(170 + Math.sin(a) * r).toFixed(1)} ${(222 - Math.cos(a) * r).toFixed(1)}L${(170 + Math.sin(a) * 111).toFixed(1)} ${(222 - Math.cos(a) * 111).toFixed(1)}`; }).join('');
    return `<svg class="clock" viewBox="0 0 340 366" aria-hidden="true"><path d="M40 120H300V346Q170 372 40 346Z" fill="#c9824a" ${s()}/><path d="M256 120H300V346Q280 352 256 354Z" fill="#9a5c2e"/><path d="M40 120H300V346Q170 372 40 346Z" fill="none" ${s()}/>
      <path d="M14 132L170 10L326 132L300 148L170 48L40 148Z" fill="#ff5a4e" ${s()}/><path d="M142 106V84Q142 58 170 58Q198 58 198 84V106Z" fill="#30345a" ${s(5)}/>
      <g class="cuckoo"><circle cx="170" cy="84" r="19" fill="#ffd23f" ${s(5)}/><circle cx="163" cy="80" r="4" fill="${INK}"/><circle cx="178" cy="80" r="4" fill="${INK}"/><path d="M163 89h15l-7 12z" fill="#ff7a4a" ${s(3)}/></g>
      <circle cx="170" cy="222" r="118" fill="#fff" ${s()}/><path d="${ticks}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${nums}
      <g class="hand-h"><path d="M170 232V172" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M170 230V173" stroke="#ff5a4e" stroke-width="11" stroke-linecap="round"/></g>
      <g class="hand-m"><path d="M170 236V132" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M170 234V133" stroke="#2f9be8" stroke-width="7" stroke-linecap="round"/></g><circle cx="170" cy="222" r="10" fill="#ffd23f" ${s(5)}/></svg>`;
  };
  R.bunny = () => `<svg class="bunny-svg" viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="144" rx="42" ry="6" fill="${INK}" opacity=".2"/><path d="M40 60Q18 14 34 6Q50 4 54 54ZM80 60Q102 14 86 6Q70 4 66 54Z" fill="#fff" ${s(5)}/><path d="M38 44Q30 20 37 16Q44 20 47 46ZM82 44Q90 20 83 16Q76 20 73 46Z" fill="#ff8fc0"/><ellipse cx="60" cy="116" rx="36" ry="28" fill="#fff" ${s(5)}/><circle cx="60" cy="76" r="32" fill="#fff" ${s(5)}/><circle cx="48" cy="72" r="5" fill="${INK}"/><circle cx="72" cy="72" r="5" fill="${INK}"/><path d="M55 82h10l-5 6zM60 88v6M50 94q10 8 20 0" fill="#ff8fc0" ${s(4)}/><ellipse cx="42" cy="140" rx="15" ry="8" fill="#fff" ${s(5)}/><ellipse cx="78" cy="140" rx="15" ry="8" fill="#fff" ${s(5)}/></svg>`;
  R.carrot = () => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 16Q8 4 12 2Q18 4 20 12Q22 0 28 3Q30 8 22 16Z" fill="#37a356" ${s(2.5)}/><path d="M11 17Q20 12 29 17Q27 32 20 38Q13 32 11 17Z" fill="#ff9a3d" ${s(2.5)}/></svg>`;

  const cloud = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M40 88Q6 88 12 62Q18 42 44 48Q54 12 92 20Q120 2 140 36Q184 30 188 62Q190 88 160 88Z" fill="#fff"/>`;
  const wrap = d => `<svg class="backdrop" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d}</svg>`;
  const house = (x, y, w, h, c, r) => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${c}" ${s(5)}/><path d="M${x - 12} ${y}L${x + w / 2} ${y - 70}L${x + w + 12} ${y}Z" fill="${r}" ${s(5)}/><path d="M${x + w * .2} ${y + 30}h${w * .22}v36h-${w * .22}zM${x + w * .58} ${y + 30}h${w * .22}v36h-${w * .22}z" fill="#fff3b0" ${s(4)}/>`;
  Object.assign(R.backdrop, {
    clock: wrap(`<rect width="1200" height="800" fill="#ffc9a3"/><path d="M0 0H1200V300Q600 200 0 300Z" fill="#ffb08f"/>${cloud(160, 60, .8)}${cloud(860, 110, .9)}${house(40, 470, 150, 200, '#5ec8f2', '#30345a')}${house(210, 520, 130, 160, '#ffd23f', '#ff5a4e')}${house(880, 500, 140, 180, '#ff8fc0', '#7a4a9a')}${house(1030, 450, 150, 220, '#fff', '#ff5a4e')}<path d="M0 650Q600 600 1200 650V800H0Z" fill="#5fcb74"/>`),
    shop: wrap(`<rect width="1200" height="800" fill="#8fe0d0"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 120} 0h60v470h-60z" fill="#a8ebdd"/>`).join('')}<path d="M0 470H1200V800H0Z" fill="#c9824a"/><path d="M0 470H1200V496H0Z" fill="#e6a568"/><path d="M0 470H1200" ${s()}/><path d="M60 600H420M700 560H1160M240 710H900" stroke="#b26f3a" stroke-width="7" stroke-linecap="round"/>`),
    garden: wrap(`<rect width="1200" height="800" fill="#8fdcf7"/>${cloud(120, 30, .9)}${cloud(880, 60, .8)}<path d="M0 200Q300 110 640 190T1200 150V800H0Z" fill="#a4e5a6"/><path d="M0 260Q420 200 800 256T1200 240V800H0Z" fill="#6ad07d"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 78 + 8} 270V204L${i * 78 + 24} 190L${i * 78 + 40} 204V270Z" fill="#fff" ${s(4)}/>`).join('')}`),
    duel: '', boss: wrap(`<rect width="1200" height="800" fill="#1d5160"/><path d="M0 0H1200V330H0Z" fill="#153f4c"/><circle cx="980" cy="130" r="64" fill="#fff3d6"/><path d="M0 460L160 250L300 420L470 210L660 440L840 280L1000 430L1200 260V800H0Z" fill="#256b7a"/><path d="M0 540Q600 450 1200 540V800H0Z" fill="#3c8f86"/><path d="M60 120l-24 60h24l-18 58 60-78h-28l22-40z" fill="#ffd23f" ${s(4)}/>`)
  });

  Object.assign(R.place, {
    clock: `<svg viewBox="0 0 240 200" aria-hidden="true"><path d="M74 188V66H166V188Z" fill="#c9824a" ${s()}/><path d="M144 66H166V188H144Z" fill="#9a5c2e"/><path d="M58 68L120 4L182 68Z" fill="#ff5a4e" ${s()}/><g class="peek"><circle cx="120" cy="106" r="40" fill="#fff" ${s()}/><path d="M120 76v5M120 131v5M90 106h5M145 106h5" ${s(5)}/><path d="M120 106V84M120 106L136 114" ${s(7)}/></g><path d="M106 188V164Q120 150 134 164V188Z" fill="#30345a" ${s(5)}/></svg>`,
    shop: `<svg viewBox="0 0 240 200" aria-hidden="true"><path d="M40 92V188M200 92V188" ${s(9)}/><path d="M24 130H216V188H24Z" fill="#c9824a" ${s()}/><path d="M170 130H216V188H170Z" fill="#9a5c2e"/><path d="M24 130H216V188H24Z" fill="none" ${s()}/><path d="M18 86L40 40H200L222 86Q205 104 188 86Q171 104 154 86Q137 104 120 86Q103 104 86 86Q69 104 52 86Q35 104 18 86Z" fill="#2f9be8" ${s()}/><path d="M86 86L96 40H120V86Q103 104 86 86ZM154 86L146 40H172L188 86Q171 104 154 86Z" fill="#fff" ${s(4)}/><g class="peek"><g transform="translate(42 96) scale(.52)">${inner(R.money(20))}</g><g transform="translate(88 84) scale(.46)">${toys[1]}</g><g transform="translate(146 90) scale(.42)">${toys[0]}</g></g></svg>`,
    garden: `<svg viewBox="0 0 240 200" aria-hidden="true"><path d="M14 188L40 130H200L226 188Z" fill="#8a5230" ${s()}/><path d="M60 132L44 186M102 132L96 186M140 132L146 186M180 132L196 186" stroke="#6b3a1e" stroke-width="6"/><g class="peek"><g transform="translate(64 2) scale(.94)">${inner(R.bunny())}</g></g><g transform="translate(16 122) scale(1.35)">${inner(R.carrot())}</g><g transform="translate(168 122) scale(1.35)">${inner(R.carrot())}</g></svg>`,
    duel: `<svg viewBox="0 0 240 200" aria-hidden="true"><path d="M60 146Q120 164 180 146" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M60 146Q120 164 180 146" fill="none" stroke="#e0a03a" stroke-width="6" stroke-linecap="round"/><g class="peek"><g transform="translate(-4 74) scale(.46)">${inner(R.monster({ color: '#ff8a7a', dark: '#e5604e' }))}</g></g><g transform="translate(134 74) scale(.46)">${inner(R.monster({ color: '#5ec8f2', dark: '#2f9be8' }))}</g><path d="M120 24l9 24 26-6-14 22 20 17-26 4 1 26-16-20-16 20 1-26-26-4 20-17-14-22 26 6z" fill="#ffd23f" ${s(5)}/></svg>`
  });
  R.castle = `<svg viewBox="0 0 260 190" aria-hidden="true"><path d="M20 184V60h18v14h16V60h18v124zM188 184V60h18v14h16V60h18v124z" fill="#5f7f9a" ${s()}/><path d="M70 184V84h20v14h24V84h32v14h24V84h20v100z" fill="#86a6c0" ${s()}/><path d="M20 60L46 14L72 60ZM188 60L214 14L240 60Z" fill="#ff5a4e" ${s()}/><path d="M100 184v-34q30-40 60 0v34z" fill="#1d2b40" ${s()}/><g class="peek"><circle cx="118" cy="158" r="8" fill="#ffd23f"/><circle cx="142" cy="158" r="8" fill="#ffd23f"/></g><path d="M38 100v18M214 100v18" ${s(9)}/></svg>`;
})();
