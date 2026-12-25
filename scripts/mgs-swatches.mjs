// The camo helper's swatches: every camouflage as a small shirt (c-) and every face paint as a face (f-), named after it.
// The patterns are our own, in the colors of the cloth in the game. mgs-icons.mjs writes them out with the other icons.
const INK = '#16181d', SKIN = '#dba57a';
const SHIRT = 'M16 5l8 4 8-4 13 8-5 12-5-2v21H13V23l-5 2L3 13z', FACE = 'M24 2c11 0 17 7 17 18 0 13-8 26-17 26S7 33 7 20C7 9 13 2 24 2z';
const flat = (k, d) => `<path d="${d}" fill="${k}"/>`, box = (k, x, y, w, h) => flat(k, `M${x} ${y}h${w}v${h}h-${w}z`);
const line = (k, d, w, x = '') => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x && ' ' + x}/>`, bar = (k, d, w) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}"/>`;
const dots = (k, R, at) => at.map(([x, y, q = R]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${k}"/>`).join('');
const turn = (a, x, y, body) => `<g transform="rotate(${a} ${x} ${y})">${body}</g>`;
// The same seed always gives the same cloth.
const chance = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/** Loose patches on a grid of nx by ny, about w by h each. rag: how torn. sharp: straight edges. up: they lie this much the same way. */
const splat = (seed, k, nx, ny, w, h = w, { rag = 0.45, sharp = false, lean = 180, skip = 0.12 } = {}) => {
  const R = chance(seed), n = 7, f = v => +v.toFixed(1); let d = '';
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const cx = (i + 0.15 + R() * 0.7) * 48 / nx, cy = (j + 0.15 + R() * 0.7) * 48 / ny, a = (R() - 0.5) * lean * Math.PI / 180, big = 0.75 + R() * 0.6;
    const P = Array.from({ length: n }, (_, q) => { const t = q * 2 * Math.PI / n, m = big * (1 + (R() - 0.5) * 2 * rag), x = Math.cos(t) * w / 2 * m, y = Math.sin(t) * h / 2 * m; return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; });
    if (R() < skip) continue;
    if (sharp) { d += 'M' + P.map(p => p.map(f).join(' ')).join('L') + 'z'; continue; }
    const mid = q => { const A = P[q % n], B = P[(q + 1) % n]; return f((A[0] + B[0]) / 2) + ' ' + f((A[1] + B[1]) / 2); };
    d += 'M' + mid(0) + P.map((_, q) => { const c = P[(q + 1) % n]; return `Q${f(c[0])} ${f(c[1])} ${mid(q + 1)}`; }).join('') + 'z';
  }
  return flat(k, d);
};
/** Many short strokes: rain, bark. */
const rain = (seed, k, nx, ny, len, w, slope = 0) => { const R = chance(seed); let d = ''; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i + 0.2 + R() * 0.6) * 48 / nx, y = (j + R() * 0.8) * 48 / ny, L = len * (0.6 + R() * 0.7); d += `M${x.toFixed(1)} ${y.toFixed(1)}l${(slope * L).toFixed(1)} ${L.toFixed(1)}`; } return line(k, d, w); };

const cut = (d, base, body, over) => `<clipPath id="k"><path d="${d}"/></clipPath><g clip-path="url(#k)">${flat(base, d)}${body}</g>${over}`;
const LIGHT = '<path d="M3 13L16 5v6L6 24zM45 13L32 5v6l10 13z" fill="#fff" opacity=".1"/><path d="M35 5l10 8-5 12-5-2v21h-8V10z" fill="#000" opacity=".16"/>';
const COLLAR = flat('#16181d', 'M16 5l8 4 8-4-8 10z').replace('/>', ' opacity=".6"/>') + line(INK, 'M24 15v29', 1.2);
const cloth = (base, body, neck = COLLAR) => cut(SHIRT, base, body, LIGHT + neck);
const CHEST = flat(SKIN, 'M16 5l8 4 8-4-3 6h-10z') + line('#8a5a3a', 'M24 13v4M17 22c2 2 5 2 7 0 2 2 5 2 7 0', 1.4);
const face = (base, body, eyes = true) => cut(FACE, base, body, `<path d="M24 2c11 0 17 7 17 18 0 13-8 26-17 26 9-7 12-16 12-26S32 5 24 2z" fill="#000" opacity=".2"/>` + (eyes ? EYES : ''));
const EYES = '<ellipse cx="17" cy="22" rx="3.2" ry="2" fill="#fff"/><ellipse cx="31" cy="22" rx="3.2" ry="2" fill="#fff"/>' + dots(INK, 1.6, [[17, 22], [31, 22]]) + line('#3a261a', 'M20 34c3 1.5 5 1.5 8 0', 2);
const bands = (cols, up) => cols.map((k, i) => up ? box(k, +(7 + i * 34 / cols.length).toFixed(1), 0, +(34 / cols.length + 0.5).toFixed(1), 48) : box(k, 0, +(2 + i * 44 / cols.length).toFixed(1), 48, +(44 / cols.length + 0.5).toFixed(1))).join('');
const tiger = (seed, a, b) => splat(seed, a, 3, 8, 19, 3.4, { lean: 22, rag: 0.5, skip: 0 }) + splat(seed + 5, b, 3, 7, 13, 1.7, { lean: 22, rag: 0.4, skip: 0.1 });
const heart = (k, x, y, q) => flat(k, `M${x} ${y + q}c-${q * 1.5}-${q}-${q * 1.3}-${q * 2} ${-q * 0.5}-${q * 1.8}q${q * 0.4} 0 ${q * 0.5} ${q * 0.6}q0-${q * 0.6} ${q * 0.5}-${q * 0.6}c${q * 0.9}-${q * 0.2} ${q}${' '}${q * 0.8}-${q * 0.5} ${q * 1.8}z`);
const duck = (x, y, k = '#f6cf2f') => dots(k, 5.4, [[x, y]]) + `<ellipse cx="${x}" cy="${y + 1.8}" rx="3.4" ry="1.5" fill="#ef8b2a"/>` + dots(INK, 0.8, [[x - 2, y - 1.4], [x + 2, y - 1.4]]);
const banana = (x, y, a) => turn(a, x, y, flat('#f4e04a', `M${x - 7} ${y - 3}c4 5 10 5 14 0-1 9-13 9-14 0z`) + line('#6f8f22', `M${x - 7} ${y - 3}c4 5 10 5 14 0-1 9-13 9-14 0z`, 0.9));
const fishy = (x, y, a, k) => turn(a, x, y, flat(k, `M${x - 6} ${y}c3-4 8-4 11 0l4-3v6l-4-3c-3 4-8 4-11 0z`));
const fly = (x, y) => dots('#8f8a72', 1.3, [[x - 1.5, y - 1], [x + 1.5, y - 1]]) + dots(INK, 1.2, [[x, y]]);
const pile = (x, y) => flat('#8a4a1c', `M${x - 5.500} ${y + 4}c-1-3 1-3 1.500-3-0.500-2 1-3 2-3 0-2 1.500-3 3-4 0 2 2 2 2 4 1 0 2 1 1.500 3 1 0 2.500 0.500 1.500 3z`);
const cap = (x, y) => `<rect x="${x - 3}" y="${y - 6}" width="2.2" height="2" fill="#8d8f86"/><circle cx="${x}" cy="${y}" r="4.6" fill="#7a3a2c"/><path d="M${x - 4.6} ${y}h9.200M${x} ${y - 4.6}v9.200" stroke="#4e2218" stroke-width="1"/><path d="M${x - 1.6} ${y - 8}h3.600v3.600h-3.600z" fill="#a9aca0"/><path d="M${x + 2} ${y - 7.500}l3.500 2v4" fill="none" stroke="#a9aca0" stroke-width="1.200"/>`;
const bow = flat('#191b20', 'M17.500 9.500l6.500 3 6.500-3v8l-6.500-3-6.500 3z') + dots('#3b3e48', 1.5, [[24, 13.500]]);
const lapel = (k, edge) => flat('#f7f7f5', 'M17 5.500l7 3.500 7-3.500-7 27z') + dots('#a9742c', 0.9, [[24, 20], [24, 25]]) + flat(k, 'M16 5l1.500 1L24 33l-7-9-3-13zM32 5l-1.500 1L24 33l7-9 3-13z') + line(edge, 'M17.500 6L24 33l6.500-27', 1) + bow;

const SWATCHES = {
  // the ones you start with or find
  'c-naked': cloth(SKIN, '', CHEST), 'c-olive-drab': cloth('#5f6641', ''), 'c-black': cloth('#2b2e36', ''),
  'c-tiger-stripe': cloth('#8b8a58', tiger(4, '#3a332a', '#c6c08c')), 'c-desert-tiger': cloth('#d8bf90', tiger(9, '#6b4826', '#efe0bd')), 'c-urban-tiger': cloth('#74767a', splat(3, '#aaa686', 2, 5, 25, 5.500, { lean: 26 }) + splat(8, '#4c4f55', 2, 5, 20, 3, { lean: 26 })),
  'c-leaf': cloth('#8a985a', splat(2, '#4c5f34', 5, 5, 9, 4) + splat(6, '#b9bd84', 4, 4, 6, 3) + splat(11, '#262a26', 5, 4, 6, 2.6)), 'c-dpm': cloth('#76543f', splat(7, '#76a83f', 4, 4, 13, 5, { rag: 0.6 }) + splat(13, '#efe6b9', 3, 4, 10, 3, { rag: 0.6 }) + splat(21, '#1d1a18', 4, 4, 10, 2.800, { rag: 0.6 })),
  'c-tree-bark': cloth('#54473a', splat(5, '#6d7f4a', 6, 3, 3.600, 12, { lean: 14 }) + splat(12, '#2d251d', 6, 3, 2.600, 13, { lean: 12 }) + rain(3, '#8f8a68', 7, 3, 8, 0.900)),
  'c-choco-chip': cloth('#ddcea2', splat(4, '#b7a272', 4, 4, 13, 7) + splat(15, '#8f7443', 3, 3, 8, 4) + dots('#241d17', 1.400, [[11, 12], [20, 18], [33, 13], [17, 28], [30, 25], [21, 38], [32, 36]]) + dots('#fffaf0', 0.900, [[12.300, 13], [21.300, 19], [34.300, 14], [18.300, 29], [31.300, 26], [22.300, 39], [33.300, 37]])),
  'c-splitter': cloth('#a5a4a6', splat(3, '#c9c9cc', 4, 4, 13, 9, { sharp: true }) + splat(10, '#77736d', 4, 4, 10, 7, { sharp: true }) + splat(17, '#5f6368', 3, 3, 8, 5, { sharp: true })),
  'c-raindrop': cloth('#a3a8a4', splat(5, '#6c716f', 3, 4, 13, 7, { sharp: true }) + splat(14, '#a3583a', 3, 3, 8, 4.500, { sharp: true }) + rain(2, '#4c504f', 10, 5, 5, 0.700)),
  'c-squares': cloth('#574c44', [[2, 8], [8, 14], [14, 8], [26, 8], [38, 14], [14, 20], [20, 20], [32, 14], [20, 26], [26, 32], [32, 26], [14, 32], [14, 38], [26, 38], [8, 20], [32, 38]].map(([x, y], i) => box(i % 4 === 3 ? '#8a7f74' : '#dd6428', x, y, 6, 6)).join('')),
  'c-water': cloth('#8aa3b5', splat(8, '#5d788d', 5, 6, 10, 4, { lean: 80 }) + splat(19, '#b7c8d3', 5, 5, 8, 2.800, { lean: 80 })), 'c-snow': cloth('#eef0ea', splat(3, '#2f8a34', 4, 4, 11, 5, { rag: 0.9, sharp: true }) + splat(9, '#15171a', 4, 4, 9, 4, { rag: 0.9, sharp: true })),
  'c-animals': cloth('#dda468', dots('#4a2a16', 2.300, [[7, 14], [13, 11], [12, 18], [18, 15], [17, 22], [24, 19]]) + dots('#c07a35', 1.200, [[7, 14], [13, 11], [12, 18], [18, 15], [17, 22], [24, 19]]) + flat('#f4f1ea', 'M27 0h21v26c-8 3-15 0-19-7z') + splat(6, '#191a1d', 3, 2, 8, 6).replace('<path', '<path transform="translate(20 4) scale(.55)"') + flat('#e08a35', 'M0 28c10-5 20 0 30-2v22H0z') + line('#2a1a12', 'M13 31l8 2M14 36l9 1M13 41l10 1M27 30l-3 3M28 36l-4 1', 2) + flat('#f4f1ea', 'M26 28c5-2 9-1 12 0v18H26z') + line('#191a1d', 'M28 31l6 2M27 36l8-1M28 41l7 1', 2.200)),
  'c-hornet-stripe': cloth('#d79a34', [10, 19, 28, 37].map((y, i) => box('#b87a16', 0, y - 1.500, 48, 3) + `<g transform="translate(0 ${y - 21})">${splat(20 + i, '#584650', 4, 1, 14, 5, { lean: 16, rag: 0.7, skip: 0 })}</g>`).join('')),
  'c-spider': cloth('#6c6040', splat(4, '#4b4230', 4, 4, 11, 7) + line('#d5cf86', 'M-2 6Q20 14 50 4M-2 20q24 6 52-6M2 34q22 0 46-14M8 46Q28 36 50 32M6 0q6 20 2 48M20 0q4 24-6 48M34 0q0 26-14 48M48 6q-6 24-18 42', 1.100)),
  'c-moss': cloth('#2f4726', splat(5, '#5bb03a', 6, 6, 7, 5, { rag: 0.7 }) + splat(16, '#7fd052', 5, 5, 3.500, 3, { rag: 0.7 }) + splat(23, '#5a4429', 4, 4, 5, 3.500)), 'c-fire': cloth('#d2403c', splat(5, '#2a2425', 4, 4, 13, 6, { rag: 0.6 }) + splat(14, '#6c5f60', 3, 4, 10, 4, { rag: 0.6 })),
  'c-spirit': cloth('#7d8a94', splat(6, '#47525c', 5, 5, 11, 5) + splat(18, '#b9c5cd', 5, 5, 8, 4)), 'c-snake': cloth('#454b54', splat(9, '#c9bfa6', 4, 5, 11.500, 6.500) + splat(9, '#7b8794', 4, 5, 9, 4.500)),
  'c-cold-war': cloth('#c9553c', box('#f3f1ea', 0, 0, 24, 48) + [22, 28, 34, 40, 46].map(y => box('#c8322f', 0, y, 24, 3)).join('') + box('#4a5f93', 0, 0, 24, 21) + dots('#ffffff', 1, [[7, 12], [12, 12], [17, 12], [9.500, 16], [14.500, 16], [19.500, 16], [12, 8.500], [7, 20], [12, 20], [17, 20]]) + flat('#f3c53a', 'M32 15l1.200 2.700 3 .3-2.200 2 .6 2.900-2.600-1.500-2.600 1.500.6-2.900-2.200-2 3-.3z')),
  'c-ga-ko': cloth('#fbf7ee', dots('#7a4a22', 4.500, [[30, 14], [15, 33], [40, 14]]) + dots('#ea8a2c', 4.500, [[21, 21], [32, 38]]) + duck(12, 15) + duck(30, 26) + duck(20, 39) + duck(38, 20) + duck(21, 12)), 'c-fly': cloth('#f6e08a', dots('#fff3c4', 5, [[10, 14], [29, 30], [20, 40]]) + pile(12, 15) + pile(32, 17) + pile(20, 28) + pile(30, 38) + pile(16, 41) + fly(21, 16) + fly(30, 27) + fly(22, 37)),
  // disguises and suits
  'c-scientist': cloth('#f1f3f6', '', flat('#5d6068', 'M17.500 5.500L24 9l6.500-3.500L24 20z') + line('#8b8f98', 'M21 8v5M24 9.500v7M27 8v5', 0.900) + line('#b1b8c2', 'M17 6l7 14 7-14M24 20v24', 1.500) + box('#f0a9a6', 28, 28, 5, 6) + line('#b1b8c2', 'M15 30h6v7h-6z', 1.300)),
  'c-officer': cloth('#8d9160', flat('#6d7146', 'M16 5l3 15-6 4zM32 5l-3 15 6 4z'), flat('#c3c596', 'M16 5l8 5 8-5-2 12H18z') + flat('#7e3432', 'M22 9.500h4l1 4-1 3 2 14-4 5-4-5 2-14-1-3z') + dots('#e0b84c', 1, [[17, 32], [31, 32]])),
  'c-maintenance': cloth('#86a5c0', line('#64829c', 'M13 22v22M35 22v22M14 29h7v7h-7z', 1.400), flat('#a9c2d8', 'M16 5l8 6-6 6zM32 5l-8 6 6 6z') + flat('#4b372b', 'M19 6.500l5 2.500 5-2.500-5 5z') + line('#4d5a66', 'M24 11v33', 1.800) + box('#d3a855', 22.800, 15, 2.400, 4)),
  'c-sneaking-suit': cloth('#4a525d', line('#2a2f37', 'M13 23c4-2 7-5 8-10M35 23c-4-2-7-5-8-10M13 33h22', 1.800) + line('#7d8794', 'M17 27h5M26 27h5M17 38h5M26 38h5', 2.200), COLLAR + line('#8f8a5a', 'M34 7l-3 12', 2.400)),
  'c-sneaking-suit-peace-walker': cloth('#3d454f', flat('#5b7f8e', 'M12 10l8 4-2 12-6-3zM36 10l-8 4 2 12 6-3z') + flat('#7c8a3c', 'M3 13l5-3 2 12-4 3z') + line('#20242b', 'M13 30h22M18 14l2 30M30 14l-2 30', 1.700)),
  'c-battle-dress-peace-walker': cloth('#33363d', flat('#575c66', 'M14 12h9v13h-9zM25 12h9v13h-9z') + flat('#4a4e57', 'M15 28h18v5H15zM15 35h18v5H15z') + line('#7e8591', 'M15 13h7M26 13h7', 1.200) + dots('#9aa1ad', 0.900, [[18, 42], [30, 42]])),
  'c-crocodile-suit': cloth('#5a7a3e', splat(7, '#3f5a2b', 6, 7, 5.500, 3.600, { lean: 20, rag: 0.2, skip: 0 }) + flat('#d5cf9a', 'M19 12h10l1 36H18z') + line('#a79d64', 'M18 19h12M18 25h12M18 31h12M18 37h12M18 43h12', 1.200), flat('#16181d', 'M16 5l8 4 8-4-8 8z').replace('/>', ' opacity=".6"/>')),
  'c-tuxedo': cloth('#25282f', '', lapel('#3a3e48', '#5b606c')), 'c-white-tuxedo': cloth('#f0eee8', '', lapel('#ffffff', '#a9a69c')),
  'c-naked-woodland': cloth(SKIN, splat(5, '#5c6b38', 3, 4, 13, 6) + splat(12, '#4a3524', 3, 3, 10, 4), CHEST), 'c-naked-ammunition-belt': cloth(SKIN, line('#5a3a1f', 'M12 8l24 30M36 8L12 38', 5.500) + line('#f2c75a', 'M12 8l24 30M36 8L12 38', 4).replace('/>', ' stroke-dasharray="0.100 5"/>'), CHEST),
  'c-gold': cloth('#c9922a', line('#fff0b0', 'M8 12l8-5M16 20v20M30 14l8 5', 2.400) + line('#7a5212', 'M13 30h22M20 14l-3 14M28 14l3 14', 1.300)),
  // after the story
  'c-flecktarn': cloth('#8a946a', splat(3, '#4f6a3c', 6, 6, 6, 5, { rag: 0.7 }) + splat(11, '#8a5636', 5, 5, 4.500, 4, { rag: 0.7 }) + splat(22, '#1f2420', 6, 5, 3.600, 3, { rag: 0.7 })), 'c-auscam': cloth('#d8ccb4', splat(6, '#8f8d84', 4, 5, 8, 6, { rag: 0.25 }) + splat(13, '#4b211c', 4, 4, 6.500, 5, { rag: 0.25 }) + splat(24, '#f1e8d6', 4, 4, 5, 4, { rag: 0.25 })),
  'c-banana': cloth('#7fb52c', banana(12, 15, -30) + banana(33, 14, 35) + banana(20, 25, 60) + banana(31, 30, -40) + banana(17, 38, 10) + banana(32, 43, 25) + banana(41, 17, -70)), 'c-grenade': cloth('#4a4e3f', line('#383b30', 'M24 0v48M0 24h48M12 0v48M36 0v48', 1) + cap(13, 17) + cap(34, 17) + cap(18, 31) + cap(30, 31) + cap(18, 43) + cap(30, 43)),
  'c-mummy': cloth('#dfe3b4', line('#a8b077', 'M0 10l22 6M20 14l30-5M4 21l20 0M12 27l24-7M12 28l24 6M12 35l24-3M12 41l24 3', 1.300) + line('#f6f8dc', 'M0 13l22 6M22 17l28-5M12 31l24 6M12 38l24-3', 2), flat('#8d9560', 'M16 5l8 4 8-4-8 8z').replace('/>', ' opacity=".7"/>')),
  'c-santa-claus': cloth('#c22c2a', line('#8d1b1c', 'M15 31h6v6h-6zM27 31h6v6h-6z', 1.300), flat('#f1ecdc', 'M16 5l6 4v35h4V9l6-4 3 4-7 8v27h-8V17l-7-8z') + flat('#5b5f68', 'M19 6.500l5 2.500 5-2.500-5 9z')),
  'c-st-valentine': cloth('#a62f42', heart('#f3e6c4', 12, 14, 4.500) + heart('#d8556a', 21, 23, 4) + heart('#f3e6c4', 32, 29, 4.500) + heart('#f3e6c4', 18, 37, 4.500) + dots('#d23a4b', 4.500, [[33, 15], [29, 41], [6, 20]]) + dots('#7c1d2c', 2.200, [[33, 15], [29, 41], [6, 20]]) + dots('#e98a94', 0.900, [[33, 15], [29, 41]])),
  'c-former-east-germany': cloth('#b49a68', rain(6, '#6d5532', 11, 6, 5, 0.900)), 'c-former-west-germany': cloth('#73725c', '', COLLAR + box('#17181b', 28, 18, 7, 2) + box('#c23b2e', 28, 20, 7, 2) + box('#e3b13a', 28, 22, 7, 2) + line('#55543f', 'M15 28h6v7h-6zM27 28h6v7h-6z', 1.300)),
  'c-soviet-woodland': cloth('#8a5f3f', splat(4, '#5a3c28', 4, 4, 13, 8, { rag: 0.55 }) + splat(17, '#a97b55', 3, 4, 8, 4, { rag: 0.55 }) + splat(25, '#38261a', 3, 3, 8, 3.500, { rag: 0.55 })), 'c-klmk': cloth('#7f7d3e', splat(5, '#aaa75f', 6, 6, 6, 4, { rag: 0.8, sharp: true }) + splat(14, '#bdb977', 4, 4, 3, 2.500, { rag: 0.8, sharp: true })),
  'c-rainbow': cloth('#e4572e', box('#e2382c', 0, 0, 48, 14) + splat(3, '#f39a1f', 4, 1, 16, 7, { lean: 12, skip: 0 }).replace('<path', '<path transform="translate(0 -9)"') + box('#f1cb2b', 0, 16, 48, 9) + splat(5, '#2f9d48', 5, 1, 14, 6, { lean: 12, skip: 0 }) + box('#2f9d48', 0, 25, 48, 10) + splat(8, '#2467b5', 5, 1, 14, 6, { lean: 12, skip: 0 }).replace('<path', '<path transform="translate(0 10)"') + box('#2467b5', 0, 35, 48, 13)),
  'c-chameleon': cloth('#7a7542', splat(6, '#cc6a26', 5, 6, 10, 3, { rag: 0.8 }) + splat(15, '#4d4626', 4, 5, 8, 3, { rag: 0.8 }) + splat(22, '#9a9a5a', 4, 4, 5, 2.500, { rag: 0.8 })),
  'c-barracuda': cloth('#667f3b', flat('#555a4e', 'M0 4h18l4 13-8 9H0zM27 24l21-6v24H30z') + dots('#93b84c', 1.900, [[12, 12], [20, 21], [31, 14], [28, 33], [16, 37], [38, 18]]) + dots('#c98a34', 1.500, [[17, 16], [33, 21], [21, 31], [31, 40], [8, 18]]) + dots('#3c4a2a', 2, [[26, 17], [15, 28], [24, 40], [35, 12]])),
  'c-festival': cloth('#c3c2a4', ringed(24, 26, 9) + fishy(13, 15, -25, '#36576a') + fishy(33, 18, 200, '#36576a') + fishy(21, 32, 15, '#36576a') + fishy(30, 40, 170, '#5a7f8e')),
  'c-dododo': cloth('#a49a68', bar('#2f2a20', 'M9 9v13M9 14l5 4M27 11v14M27 17l7 4M17 26v16M17 32l7 5M31 29v14M31 35l6 4', 3.200) + bar('#5f5a36', 'M15 9l1 3M18.500 8l1 3M36 10l1 3M39.500 11l-1 3M24 25l1 3M28 40l-2-3M13 30v8M21 20l3-3', 2.400)),
  'c-rock': cloth('#4a4030', splat(5, '#26201a', 4, 4, 14, 12, { rag: 0.25 }) + splat(5, '#b28a3c', 4, 4, 11.500, 9.500, { rag: 0.25 }) + splat(5, '#8d8458', 4, 4, 6, 5, { rag: 0.25 })),
  'c-watersnake': cloth('#d8dcc8', [9, 17, 25, 33, 41].map((y, j) => [0, 1, 2, 3, 4, 5, 6].map(i => flat(j % 2 ? '#8ea63c' : '#54584c', `M${i * 8 - (j % 2 ? 4 : 0)} ${y}l4-3 4 3-4 3z`)).join('')).join('') + line('#2f332c', 'M0 13h48M0 29h48', 1)),
  'c-night-desert': cloth('#4d5044', splat(7, '#33352d', 3, 3, 17, 11) + splat(15, '#8d9140', 3, 3, 9, 4.500) + `<path d="${[6, 10, 14, 18, 22, 26, 30, 34, 38, 42].map(v => `M${v} 0v48M0 ${v}h48`).join('')}" stroke="#23251f" stroke-width=".7" opacity=".7"/>`),
  'c-swamp': cloth('#6f6136', splat(6, '#3b2f1c', 4, 5, 10, 5) + splat(14, '#a69a5a', 4, 5, 7, 3.500) + splat(23, '#8c6a34', 4, 4, 6, 3)), 'c-flower': cloth('#dd9c98', splat(5, '#f4d9d3', 4, 4, 9, 4.500, { rag: 0.2 }) + splat(12, '#c27f7f', 4, 4, 8, 4, { rag: 0.2 }) + splat(21, '#fbeee8', 4, 3, 5, 2.800, { rag: 0.2 })),
  'c-anubis': cloth('#d8852e', splat(4, '#f2b066', 4, 5, 10, 6, { rag: 0.65 }) + splat(13, '#a9560f', 4, 4, 10, 6, { rag: 0.65 }) + splat(20, '#5b3a14', 3, 3, 5, 3, { rag: 0.65 })),
  // face paints
  'f-no-paint': face('#e2b48c', ''), 'f-black': face('#34373f', ''), 'f-green': face('#5f7f50', ''), 'f-brown': face('#6b5340', ''),
  'f-woodland': face('#e2b48c', splat(5, '#6d7340', 3, 3, 17, 7, { lean: 60 }) + splat(12, '#3a3331', 3, 3, 14, 5, { lean: 60 })), 'f-water': face('#e2b48c', splat(4, '#3f5f69', 3, 4, 17, 5.500, { lean: 70 }) + splat(15, '#6b909a', 2, 3, 10, 3, { lean: 70 })),
  'f-desert': face('#e2b48c', splat(6, '#7a4a22', 3, 3, 17, 6, { lean: 60 }) + splat(14, '#94743a', 2, 3, 13, 5, { lean: 60 })), 'f-snow': face('#eef0f2', splat(5, '#e2b48c', 3, 3, 13, 6) + splat(16, '#5c6340', 2, 3, 11, 4)),
  'f-splitter': face('#e2b48c', flat('#23252b', 'M24 0l3 14 6-13zM41 8L30 16l11 3zM7 25l12 2-10 8zM41 29l-13 3 8 10zM7 10l9 5-9 2zM20 46l3-9 4 9z')),
  'f-soviet-union': face('#c8322f', ''), 'f-united-kingdom': face('#263f86', bar('#fff', 'M2 2l44 44M46 2L2 46', 7) + bar('#c8252a', 'M2 2l44 44M46 2L2 46', 2.200) + bar('#fff', 'M24 0v48M0 27h48', 10) + bar('#c8252a', 'M24 0v48M0 27h48', 5.500)),
  'f-france': face('#fff', bands(['#27428f', '#f4f5f7', '#cf3136'], 1)), 'f-germany': face('#fff', bands(['#1d1f24', '#cf2f2c', '#e3b13a'])), 'f-italy': face('#fff', bands(['#2c8a4b', '#f4f5f7', '#cf3136'], 1)), 'f-spain': face('#fff', bands(['#b8242a', '#f0c02e', '#f0c02e', '#b8242a'])),
  'f-sweden': face('#2a56b5', bar('#f0cf2e', 'M18 0v48M0 27h48', 6)), 'f-japan': face('#f3f3f1', dots('#b3202c', 9.500, [[24, 25]])), 'f-united-states': face('#f4f5f7', [4, 12, 20, 28, 36, 44].map(y => box('#b3262b', 0, y, 48, 4)).join('') + box('#2b3f90', 0, 0, 24, 20) + dots('#ffffff', 1.100, [[12, 7], [17, 7], [22, 7], [10, 12], [15, 12], [20, 12], [12, 17], [17, 17], [22, 17]])),
  'f-kabuki': face('#fbf8f3', line('#e0522a', 'M21 18c-4-6-9-8-13-8M27 18c4-6 9-8 13-8M24 8v8M13 27c0 5 3 8 6 10M35 27c0 5-3 8-6 10', 3.200) + line('#565a63', 'M20 14c-3-5-7-6-11-7M28 14c3-5 7-6 11-7', 2)), 'f-zombie': face('#f0f0ec', flat('#3f4247', 'M9 17c3-3 11-2 12 2s-2 9-6 9-8-6-6-11zM39 17c-3-3-11-2-12 2s2 9 6 9 8-6 6-11zM24 27l3 6h-6z') + line('#3f4247', 'M15 39h18M18 36.500v5M22 36.500v6M26 36.500v6M30 36.500v5', 1.800), false),
  'f-oyama': face('#fdfbf8', dots('#f0b6ab', 4, [[13, 17], [35, 17]]), false) + line('#d8432c', 'M11 19q6-4 11 1M37 19q-6-4-11 1', 2.800) + dots(INK, 1.300, [[17, 20.500], [31, 20.500]]) + flat('#d8432c', 'M19 36q5-4 10 0-5 5-10 0z'), 'f-mask': face('#f0cfb4', flat('#c9c3b8', 'M4 0h40v26c-3-1-4-7-4-11-6 1-12-1-16-5-3 5-8 7-15 7-1 4-1 7-3 9z') + line('#8f8a80', 'M24 3c-3 6-8 9-14 11M27 3c2 5 7 9 12 11M18 2c-2 4-5 7-9 9', 1.200)),
  'f-infinity': face('#e2b48c', '', false) + bar('#26221f', 'M15 9l-3 6M13 11.500h23M9 27.500h30M11 19.500h26M16 11.500v16M21.500 11.500v16M27 11.500v16M32.500 11.500v16', 2.300) + line('#26221f', 'M14 32l-2 5M21 32v5M27.500 32l1 5M34 32l3 5', 2.400),
  'f-glasses': face('#e2b48c', '') + '<g fill="none" stroke="#16181d" stroke-width="2"><circle cx="16.500" cy="22" r="5.500"/><circle cx="31.500" cy="22" r="5.500"/><path d="M22 21.500h4"/></g>', 'f-sunglasses': face('#e2b48c', '') + flat('#1d2027', 'M8 17h32v3c-1 6-4 8-8 8s-6-3-7-7h-2c-1 4-3 7-7 7s-7-2-8-8z') + flat('#6d7686', 'M12 19h5l-4 6c-1-1-2-4-1-6zM28 19h5l-4 6c-1-1-2-4-1-6z'),
};
function ringed(x, y, R) { return `<g fill="none" stroke="#8f8d62" stroke-width="2.200"><circle cx="${x}" cy="${y}" r="${R}"/><circle cx="${x + 14}" cy="${y - 13}" r="7"/><circle cx="${x - 13}" cy="${y + 14}" r="7"/></g>`; }
export default SWATCHES;
