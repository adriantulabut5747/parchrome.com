// Draws the Mobile Legends menu pictures into public/icons/ml, blue like the game's own menus (Adrian, Dec 23 2026: the
// gold set didn't look like the game). A group (Lobby, Meta, Database, Tools) is a white picture on a blue hexagon, like
// the game's Events and Starlight; a page is cut in pieces that each have their own blue, dark left to bright right, like
// its bottom menu. public/ is not committed, so run it again after a fresh import-old. Usage: node scripts/ml-icons.mjs
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
const OUT = new URL('../public/icons/ml/', import.meta.url); mkdirSync(OUT, { recursive: true });
const at = (t, s) => `<g transform="${t}">${s}</g>`;
const fade = (id, stops, line) => `<linearGradient id="${id}" ${line}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;

// Pages. h is the bright core, m and l the pieces round it, d the far one.
const TONES = { h: ['#58a8ff', '#c9ebff'], m: ['#2f74dc', '#6cbcff'], l: ['#2857a8', '#4088e2'], d: ['#234c8c', '#3168b8'] };
const BLUES = Object.entries(TONES).map(([k, [a, b]]) => fade(k, [[0, a], [1, b]], 'x1="0" y1=".7" x2="1" y2=".2"')).join('');
const p = (t, ...d) => d.map(x => `<path fill="url(#${t})" fill-rule="evenodd" d="${x}"/>`).join('');
const pt = (r, a, y) => [24 + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)].map(n => +n.toFixed(2)).join(' ');
const arc = (t, a, b, R, r, y = 24) => p(t, `M${pt(R, a, y)}A${R} ${R} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(R, b, y)}L${pt(r, b, y)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${pt(r, a, y)}z`);
const sword = (blade, guard, grip) => p(blade, 'M19 29V7L29-5v34z') + p(guard, 'M11 32h26v5.500H11z') + p(grip, 'M20.500 40.500h7V50h-7z');
const PAGES = {
  stats: p('d', 'M3 33l10-6v18H3z') + p('l', 'M18 23l10-6v28H18z') + p('h', 'M33 11 45 3v15l-12 8z') + p('m', 'M33 29.500l12-8V45H33z'),
  tier: p('m', 'M24 0v15.500L16.500 12z') + p('h', 'M24 0v15.500l7.500-3.500z') + p('l', 'M14.500 15.500 24 20v12.500L8.500 25z') + p('m', 'M33.500 15.500 24 20v12.500L39.500 25z') + p('d', 'M6.500 28.500 24 37v11L1.500 37z') + p('l', 'M41.500 28.500 24 37v11l22.500-11z'),
  counter: '<mask id="k"><path fill="#fff" d="M-9-9h66v66H-9z"/><path transform="rotate(-45 24 24)" d="M16-1 32-14v43h8v11.500h-9.500V55h-13V40.500H8V29h8z"/></mask>'
    + `<g mask="url(#k)">${at('translate(48 0) scale(-1 1) rotate(-45 24 24)', sword('l', 'l', 'd'))}</g>` + at('rotate(-45 24 24)', sword('h', 'm', 'l')),
  draft: p('l', 'M23 1 1 24l9 9.500 3.600-3.600L8 24 23 8.200z') + p('d', 'M12.500 36 24 47.500 47 24l-6-6-3.600 3.600L40 24 24 40.300l-7.900-7.900z') + p('m', 'M26 1l10 10-3.600 3.600L26 8.200z') + p('h', 'M12 23l5-4.500 6.500 6.500L42 5.500l5 4.500-23.300 25z'),
  builds: p('l', 'M16 5 2 10v17l8 12v-8.500h6z') + p('m', 'M32 5l14 5v17l-8 12v-8.500h-6z') + p('h', 'M24-1l5 8.500v20l-5 3.500-5-3.500v-20z') + p('m', 'M13 33.500h7l4 2.500 4-2.500h7l-3 5.500H16z') + p('l', 'M21 41.500h6L24 49z'),
  m8: p('l', 'M0 2l9 7 1.500 9 9.500 10-1.500 4C6 28 0 18 0 2z') + p('m', 'M48 2l-9 7-1.500 9-9.500 10 1.500 4C42 28 48 18 48 2z') + p('m', 'M12 3h24v4.500H12z') + p('h', 'M12.500 10.500h23L34 18l-10 9.500L14 18z', 'M24 30.500l4.500 4.500-4.500 4.500-4.500-4.500z') + p('l', 'M8 47.500l9-8 7 4 7-4 9 8z'),
  heroes: p('d', 'M8.500 18 1 4v17l7.500 9z') + p('l', 'M39.500 18 47 4v17l-7.500 9z') + p('m', 'M22.700 2 12 10.500V34l7 11 1.500-14-5-3.500V23l7.200 3.500z') + p('h', 'M25.300 2 36 10.500V34l-7 11-1.500-14 5-3.500V23l-7.200 3.500z'),
  items: p('h', 'M8 1h20.500v8.500H8z') + p('m', 'M11 13h15v10.500L18.500 36H11z') + p('l', 'M29 25l13 7.500c2 1.200 3 2.300 3 3.500H22.300z') + p('d', 'M8.500 39.500H45V47H8.500z'),
  emblems: p('l', 'M22.500 0 5 7.500V26l17.500 21v-8.500L11.500 24V12l11-4.500z') + p('m', 'M25.500 0 43 7.500V26L25.500 47v-8.500l11-14.500V12l-11-4.500z') + p('h', 'M24 11.500l8 10.500-8 11.500L16 22z'),
  spells: arc('l', 105, 262, 24, 18.500) + arc('m', -75, 82, 24, 18.500) + p('h', 'M29 5 12.500 27H22l-4 17L36 20.500h-9.500z'),
  ranks: p('h', 'M24 0l8 9.500-8 9.500-8-9.500z') + p('l', 'M4 13.500l18.500 12V35L4 22.500z') + p('m', 'M44 13.500l-18.500 12V35L44 22.500z') + p('d', 'M4 26l18.500 12v9.500L4 35z') + p('l', 'M44 26l-18.500 12v9.500L44 35z'),
  skins: p('l', 'M12 4 0 11l4.500 13.500 7-3.500z') + p('m', 'M36 4l12 7-4.500 13.500-7-3.500z') + p('m', 'M15 4l7.500 9.500v17L11 27.500l3.500-6z') + p('h', 'M33 4l-7.500 9.500v17L37 27.500l-3.500-6z') + p('d', 'M11 31l11.500 3v13L11 41z') + p('l', 'M37 31l-11.500 3v13L37 41z'),
  rank: p('d', 'M1 36h13v11H1z') + p('l', 'M17.500 28h13v19h-13z') + p('m', 'M34 20h13v27H34z') + p('h', 'M1 26.500 18 12l6 5L34.500 7.500 30 3h17v15l-5-4.500L24 28.500l-6-5L1 33z'),
  winrate: p('l', 'M13 2 2 13l11 11z') + p('m', 'M13 2l11 11-11 11z', 'M35 24 24 35l11 11z') + p('h', 'M35 24l11 11-11 11z', 'M37 1h8.500L11 47H2.500z'),
  stars: p('m', 'M24 0v36.500L10.500 44l2.200-15.500L5 17l13-2.200z') + p('h', 'M24 0v36.500L37.500 44l-2.200-15.500L43 17l-13-2.200z') + p('d', 'M0 24l7 1.500 3 5.500-1 6z') + p('l', 'M48 24l-7 1.500-3 5.500 1 6z', 'M24 40l4.500 4L24 48l-4.500-4z'),
  maker: p('m', 'M2 3h10v11H2z') + p('h', 'M15.500 3H46l-5 11H15.500z') + p('l', 'M2 18h10v11H2z', 'M15.500 18h6.500v11h-6.500z') + p('d', 'M2 33h10v11H2z', 'M15.500 33h9v11h-9z') + p('h', 'M26 18l21 12.500-9.500 3L33 44z'),
  roulette: ['l', 'm', 'm', 'l', 'd', 'l'].map((t, i) => arc(t, -54 + i * 60, -6 + i * 60, 24, 14.500)).join('') + p('h', 'M24 14l10 10-10 10-10-10z', 'M17-1h14l-7 11z'),
  timer: p('h', 'M18 0h12v5.500H18z') + arc('l', 100, 260, 20, 13.500, 28) + arc('m', -80, 80, 20, 13.500, 28) + p('l', 'M39 5l5.500 5.500-3.500 3.500-5.500-5.500z') + p('h', 'M21.500 17.500h5V27l5.500 5-3.500 3.500-7-6.500z'),
  names: p('l', 'M13 5H2v38h11v-6H8V11h5z') + p('m', 'M35 5h11v38H35v-6h5V11h-5z') + p('h', 'M20.500 8h7L36 40h-6.500l-1.700-6.500h-7.600L18.500 40H12zM24 16l-2.500 12h5z'),
  planner: p('d', 'M1 8l13-5v35L1 43z') + p('l', 'M17 3l13 5v14l-13 8z', 'M17 33.500 27.500 27l2.500 3v13l-13-5z') + p('m', 'M33 8l14-5v13L33 22z', 'M33 34l14-7v11l-14 5z') + p('h', 'M40 9a9 9 0 0 1 9 9c0 6-9 14-9 14s-9-8-9-14a9 9 0 0 1 9-9zM40 14.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z'),
  codes: p('m', 'M2 9h27v30H2v-9a6 6 0 0 0 0-12zM18.500 16.500 13 24l5.500 7.500L24 24z') + p('h', 'M32.500 9H46v9a6 6 0 0 0 0 12v9H32.500z'),
};

// Groups. w is the white of the picture, v its shaded half; the dark line keeps it off the plate.
const PLATE = `<defs>${fade('a', [[0, '#3f93f5'], [1, '#123f93']], 'x1="0" y1="0" x2=".4" y2="1"')}${fade('b', [[0, '#1c55b4'], [1, '#2b7ce6']], 'x1="0" y1="0" x2="0" y2="1"')}`
  + fade('w', [[0, '#fff'], [0.55, '#e3f2ff'], [1, '#8cc6ff']], 'gradientUnits="userSpaceOnUse" x1="14" y1="2" x2="30" y2="46"') + fade('v', [[0, '#cfe6ff'], [1, '#6aaef7']], 'gradientUnits="userSpaceOnUse" x1="14" y1="2" x2="30" y2="46"')
  + '</defs><path fill="url(#a)" d="M24 1.500 44 13v22L24 46.500 4 35V13z"/><path fill="url(#b)" d="M24 5.500 40.500 15v18L24 42.500 7.500 33V15z"/>';
const on = (...parts) => PLATE + parts.map(([, d]) => `<path fill="none" stroke="#113a86" stroke-width="3.500" stroke-linejoin="round" d="${d}"/>`).join('') + parts.map(([t, d]) => p(t, d)).join('');
const turn = 'rotate(42 24 24) translate(-.5 2)';
const GROUPS = {
  'g-lobby': on(['w', 'M24 5l6.500 9.500L24 28l-6.500-13.500z'], ['w', 'M1 15l9 4.500v8L24 35.500V44L5 32z'], ['v', 'M47 15l-9 4.500v8L24 35.500V44l19-12z']),
  'g-meta': on(['w', 'M3 14l11 7.500L24 8l10 13.500L45 14l-4.500 18.500h-33zM24 19.500l-3.500 4.700 3.500 4.700 3.500-4.700z'], ['v', 'M9 35.500h30V41H9z']),
  'g-data': on(['w', 'M2 11.500C10 8.500 18 10.500 22.700 15.500V38C18 33.500 10 32 2 34.500z'], ['v', 'M46 11.500C38 8.500 30 10.500 25.300 15.500V38C30 33.500 38 32 46 34.500zM40 9.800V23l-3-2.700-3 3.700V10z'], ['v', 'M2 37.500C10 35 18 36.500 24 41.500 30 36.500 38 35 46 37.500V41C38 38.500 30 40 24 45 18 40 10 38.500 2 41z']),
  'g-tools': on(['v', 'M20 18.500h8V44h-8z'], ['w', 'M8 5h24l9 9v1.500h-7l-3.500 3.500H8z']).replace(PLATE, `${PLATE}<g transform="${turn}">`) + '</g>',
};

for (const f of readdirSync(OUT)) rmSync(new URL(f, OUT)); // only this script writes here
const all = { ...GROUPS, ...Object.fromEntries(Object.entries(PAGES).map(([k, s]) => [k, `<defs>${BLUES}</defs>${s}`])) };
for (const [k, s] of Object.entries(all)) writeFileSync(new URL(k + '.svg', OUT), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">${s}</svg>`);
console.log(Object.keys(all).length, 'icons');
