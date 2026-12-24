// One name written other ways: PARKOUR as PARCORE, P4RC0RE, PA CORE. Rules, no AI: it answers while you type and costs nothing.

/** What sounds the same, the best first. Each number is how odd it looks. */
const SOUNDS: [RegExp, string[], number][] = [
  [/our\b/, ['ore', 'or'], 1], [/ight/, ['ite', 'yte'], 1], [/ph/, ['f'], 1], [/\bf(?=[aeiou])/, ['ph'], 1], [/\bsh/, ['x', 'sch'], 4], [/ian\b/, ['yan', 'ien'], 1], [/([aeiou])ce\b/, ['$1ze', '$1se'], 1], [/a([cdklmnrtvz])e\b/, ['ay$1e'], 1], [/cks\b|ks\b/, ['x'], 1], [/ck/, ['k', 'q'], 1],
  [/(^|[^c])k(?=[aourl]|\b)/, ['$1c'], 1], [/c(?=[aourltk])(?!k)|c\b/, ['k'], 1], [/qu/, ['kw'], 2], [/x\b/, ['ks', 'xx'], 2], [/([aeiou])s\b/, ['$1z'], 1], [/([^aeious])s\b/, ['$1z'], 1], [/ss/, ['zz', 'z'], 2],
  [/er\b/, ['a', 'ur', 'r'], 1], [/or\b/, ['ore', 'ur'], 1], [/ow\b/, ['o', 'oh', 'ou'], 1], [/([^aeiou])y\b/, ['$1i', '$1ie', '$1ey'], 1], [/ey\b/, ['i', 'y'], 1], [/([^aeiou])i\b/, ['$1y', '$1ee'], 1], [/ie\b/, ['y', 'i'], 1],
  [/([^aeiou])a\b/, ['$1ah'], 2], [/ia\b/, ['ya', 'iah', 'eea'], 1], [/([^aeiou])o\b/, ['$1oh', '$1ow'], 2], [/([aeiou][bdgklmnprtvz])e\b/, ['$1'], 3], [/le\b/, ['el', 'l'], 1], [/([^aeiou])el\b/, ['$1le', '$1l'], 2],
  [/([^aeiou\s])y(?=[^aeiou\s])/, ['$1i', '$1ai'], 2], [/([^aeiou\s])i(?=[^aeiou\sg])/, ['$1y'], 1], [/ee/, ['ea', 'ii'], 2], [/ea/, ['ee'], 1], [/oo/, ['u', 'ew'], 1], [/ou/, ['oo', 'ow'], 2], [/ai/, ['ay', 'ei'], 1], [/ay/, ['ai', 'ey'], 1], [/ie(?=[^\s])/, ['ee'], 2],
  [/an\b/, ['en', 'ann'], 2], [/en\b/, ['in', 'yn'], 2], [/on\b/, ['en', 'un'], 2], [/om\b/, ['um', 'omm'], 2], [/dge/, ['j'], 2], [/g(?=[ei])/, ['j'], 3], [/\bkn/, ['n'], 2], [/\bwh/, ['w'], 1], [/\bwr/, ['r'], 2], [/th\b/, ['ff'], 3], [/tion/, ['shun'], 1],
  [/([bdglmnprt])\1/, ['$1'], 2], [/([aeiou])([bdgklmnprtv])(?=[aeiou])/, ['$1$2$2'], 3], [/([aeiou])([dglmnprt])\b/, ['$1$2$2'], 3], [/v/, ['vv'], 3], [/k(?=[aou]|\b)/, ['q'], 3], [/s(?=[aeiou])/, ['z'], 3],
];
const DIGIT: Record<string, string> = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7', b: '8', g: '9' }, LETTER: Record<string, string> = { 4: 'a', 3: 'e', 1: 'i', 0: 'o', 5: 's', 7: 't', 8: 'b', 9: 'g' };
/** A number read out loud: late is L8, tonight is 2night. */
const READ: [RegExp, string][] = [[/(ate|eat|ait|eight)\b/, '8'], [/\bfor(e|ce)?|four/, '4'], [/\bto+|\btwo/, '2'], [/\bone|\bwon/, '1']];
/** What the rules must not make out of a clean name ("Count" with its o gone). The game would refuse it too. */
const RUDE = /f[uo]c?k|fuq|phu[ck]|phall|cunt|kunt|shit|shyt|b[iy]tch|d[iy]c?k(?!e)|cock|puss[yi]|pen[iy]s|vagin|\banal\b|\banus|\bcum\b|cumm|\btitt?(s|y|ies)?\b|\bkkk\b|\b[ck]oon|\b[ck]o[ck]\b|\bpee\b|\bass\b|asshol|\brap(e|ist)|slut|whore|\bhoes?\b|n[iy]gg|\bn[iy]g(a|er|uh)?\b|negr|fag|\bgay\b|\bhomo\b|\bjews?\b|nazi|hitler|\bputa|\bpuki|\btite\b|\bgago\b/;

const RULES = SOUNDS.map(([re, to, odd]) => ({ all: new RegExp(re.source, 'g'), at: new RegExp(re.source, 'y'), to, odd }));
const uniq = (l: string[]) => [...new Set(l)], VOWEL = 'aeiouy';
/** One change in one place: every rule, wherever it fits. */
const change = (w: string) => RULES.flatMap(({ all, at, to, odd }) => [...w.matchAll(all)].flatMap(m => to.map((t, k) => { at.lastIndex = m.index; return { odd: odd + k * 0.5, s: w.replace(at, t) }; })));
/** By turns from each list, so the best of every kind comes first. */
const turns = (...l: string[][]) => uniq(Array.from({ length: Math.max(0, ...l.map(x => x.length)) }, (_, i) => l.flatMap(x => x.slice(i, i + 1))).flat());

/** The same sound, by one change or two. Two that both look right come before one. */
const sound = (w: string) => {
  const one = change(w), two = one.flatMap(a => change(a.s).map(b => ({ s: b.s, odd: a.odd + b.odd - 1.5 }))), lone = new Set(one.map(x => x.s));
  return uniq([...one, ...two.filter(x => !lone.has(x.s))].sort((a, b) => a.odd - b.odd).map(x => x.s)).filter(s => s !== w && !/([a-z])\1\1/.test(s)).slice(0, 48);
};
/** Where a word falls in two: PAR|KOUR, SKY|LARK. The most even place first. */
const cuts = (w: string) => {
  const out: number[] = [];
  for (let i = 2; i <= w.length - 2; i++) if (/[aeiouy]/.test(w.slice(0, i)) && /^([^aeiouy]|bl|br|ch|cl|cr|dr|fl|fr|gl|gr|ph|pl|pr|sh|sk|sl|sm|sn|sp|st|sw|th|tr|tw)[aeiouy]/.test(w.slice(i)) && !/^[^aeiouy]+e$/.test(w.slice(i)) && !/^(ch|sh|th|ph|ck|gh|wh)$/.test(w.slice(i - 1, i + 1))) out.push(i);
  return out.sort((a, b) => Math.abs(a - w.length / 2) - Math.abs(b - w.length / 2));
};
const parts = (w: string): [string, string][] => { const s = w.split(' '); return s.length > 1 ? [[s[0], s.slice(1).join(' ')]] : cuts(w).map(i => [w.slice(0, i), w.slice(i)]); };
const split = (w: string) => { const p = parts(w), two = w.includes(' '); return p.flatMap(([a, b]) => [...(!two && /[aeiouy][^aeiouy]$/.test(a) && a.length > 2 ? [a.slice(0, -1) + ' ' + b] : []), two ? a + '|' + b : a + ' ' + b, a + '×' + b, b + (two ? ' ' : '|') + a]).concat(w.length < 6 ? [...w].join(' ') : []); };
const digits = (w: string) => {
  const by = (set: string) => [...w].map((c, i) => (set.includes(c) && !(c === 'e' && i === w.length - 1) ? DIGIT[c] : c)).join(''), some = ['ao', 'aeio', 'a', 'o', 'e', 'i', 'aeiost', 's', 'aos', 'st', 'b', 'g'].map(by).concat([...w].map(c => (VOWEL.includes(c) ? DIGIT[c] ?? c : c)).join('')), n = (s: string) => s.replace(/\D/g, '').length;
  return [...READ.filter(([re]) => re.test(w)).map(([re, d]) => w.replace(re, d)), ...some.filter(s => n(s) && n(s) <= Math.max(2, w.length / 2)).sort((a, b) => Math.abs(n(a) - 2) - Math.abs(n(b) - 2))];
};
const short = (w: string) => {
  const p = parts(w), stem = /^[^aeiouy ]*[aeiouy]+[^aeiouy ]{1,3}/.exec(w)?.[0] ?? '', bare = w.replace(/(\S)[aeiouy]+/g, '$1').replace(/([a-z])\1/g, '$1');
  return [bare, ...p.flatMap(([a, b]) => [a, b]), ...(stem ? [stem + 'o', stem + 'z', stem + 'y'] : []), ...[...w.matchAll(/([a-z])[aeiouy]+(?=[a-z])/g)].reverse().map(m => w.slice(0, m.index + 1) + w.slice(m.index + m[0].length)), ...(w.includes(' ') ? p.flatMap(([a, b]) => [a[0] + ' ' + b, a + ' ' + b[0]]) : [])].filter(s => s.length > 2 && s.length < w.length);
};
const FRONT = ['not ', 'its|', 'im|', 'sir ', 'real|', 'lil ', 'just ', 'the ', 'only ', 'dr '], BACK = [' jr', 'x', ' kun', 'zz', ' tv', ' sama', 'ism', ' gg', ' pro', ' yt'];
const long = (w: string) => { const last = [...w].map((c, i) => (VOWEL.includes(c) ? i : -1)).filter(i => i > 0).pop(); return turns(FRONT.map(f => f + w), [w + w.at(-1), ...(last ? [w.slice(0, last) + w[last] + w.slice(last)] : []), '×' + w + '×', ...BACK.map(b => w + b)]).filter(s => !/([a-z])\1\1/.test(s)); };

export type Kind = 'mix' | 'sound' | 'digits' | 'short' | 'split' | 'long';
export const KINDS: [Kind, string][] = [['mix', 'Mix'], ['sound', 'Sound'], ['digits', 'Numbers'], ['short', 'Shorter'], ['split', 'Split'], ['long', 'Longer']];

/** Every twist on a name, the best first, written big or small as it was typed. Signs around it stay. */
export function twists(text: string, kind: Kind): string[] {
  const m = /^([^a-z]*)([a-z](?:.*[a-z])?)([^a-z]*)$/i.exec(text.trim().normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC')); if (!m) return [];
  const [, head, core, tail] = m, w = core.toLowerCase().replace(/([a-z])([01345789]{1,2})(?=[a-z])/g, (_, a: string, d: string) => a + [...d].map(c => LETTER[c]).join('')).replace(/ +/g, ' '), big = !/[a-z]/.test(core) && core.length > 1, small = !/[A-Z]/.test(core);
  const same = sound(w), best = same.slice(0, 5), of = {
    sound: () => same, digits: () => turns(...[best[0], w, ...best.slice(1)].filter(Boolean).map(digits)), short: () => turns(short(w), ...best.slice(0, 2).map(short)),
    split: () => turns(...[best[0], w, ...best.slice(1, 3)].filter(Boolean).map(split)), long: () => long(w),
  }, list = kind === 'mix' ? turns(of.sound(), of.digits(), of.split(), of.short(), of.long()) : of[kind]();
  const dress = (s: string) => (big ? s.toUpperCase().replace(/^(ITS|IM|REAL)\|/, c => c.toLowerCase()) : small ? s : s.replace(/(^|[ ×|])[a-z]/g, c => c.toUpperCase())).replaceAll('×', small ? 'X' : 'x').replaceAll('|', '');
  /** Read as a person would, its digits as letters, with and without its spaces. */
  const clean = (s: string) => { const r = s.replace(/[01345789]/g, c => LETTER[c]).replace(/[×|]/g, ' '); return !RUDE.test(r) && !RUDE.test(r.replaceAll(' ', '')); };
  return uniq(list.filter(s => s !== w && s.length > 1 && s.length <= Math.max(16, w.length + 2) && clean(s)).map(s => head + dress(s) + tail)).filter(s => s !== text.trim());
}
