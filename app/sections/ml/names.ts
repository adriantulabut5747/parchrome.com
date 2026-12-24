// Names for the game: letters in other shapes, frames round them, and how long a name counts.
const AZ = 'abcdefghijklmnopqrstuvwxyz', set = (low: string, high = low, digits = '') => { const m = new Map<string, string>(); [...low].forEach((c, i) => m.set(AZ[i], c)); [...high].forEach((c, i) => m.set(AZ[i].toUpperCase(), c)); [...digits].forEach((c, i) => m.set(String(i), c)); return (s: string) => [...s].map(c => m.get(c) ?? c).join(''); };
const from = (a: number, A: number, zero = 0, not: Record<string, string> = {}) => { const run = (n: number, k: number) => Array.from({ length: k }, (_, i) => String.fromCodePoint(n + i)).join(''), f = set(run(a, 26), run(A, 26), zero ? run(zero, 10) : ''); return (s: string) => [...s].map(c => not[c] ?? f(c)).join(''); };

export interface Style { name: string; f: (s: string) => string; heavy?: boolean }
/** The light ones are single signs. The heavy ones are made for formulas: each letter counts as two, and old phones may show a box. */
export const STYLES: Style[] = [
  { name: 'Plain', f: s => s },
  { name: 'Small capitals', f: set('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ') },
  { name: 'Wide', f: from(0xff41, 0xff21, 0xff10) },
  { name: 'Tiny', f: set('ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ', 'ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾᑫᴿˢᵀᵁⱽᵂˣʸᶻ', '⁰¹²³⁴⁵⁶⁷⁸⁹') },
  { name: 'Mixed', f: set('αвcdєfgнιjкℓмησρqяѕтυνωχуz', 'ΛBCDΣFGHIJKLMПӨPQЯƧTЦVЩXΨZ') },
  { name: 'Struck', f: set('₳฿₵ĐɆ₣₲ⱧłJ₭Ⱡ₥₦Ø₱QⱤ₴₮ɄV₩ӾɎⱫ') },
  { name: 'Carved', f: set('ᗩᗷᑕᗪᕮᖴᘜᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ') },
  { name: 'Brushed', f: set('卂乃匚ᗪ乇千Ꮆ卄丨ﾌҜㄥ爪几ㄖ卩Ɋ尺丂ㄒㄩᐯ山乂ㄚ乙') },
  { name: 'Ringed', f: from(0x24d0, 0x24b6, 0, { 0: '⓪', 1: '①', 2: '②', 3: '③', 4: '④', 5: '⑤', 6: '⑥', 7: '⑦', 8: '⑧', 9: '⑨' }) },
  { name: 'Upside down', f: s => [...set('ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz', '∀qƆpƎℲפHIſʞ˥WNOԀQɹS┴∩ΛMX⅄Z')(s)].reverse().join('') },
  { name: 'Bold', heavy: true, f: from(0x1d5ee, 0x1d5d4, 0x1d7ec) },
  { name: 'Slanted', heavy: true, f: from(0x1d656, 0x1d63c) },
  { name: 'Script', heavy: true, f: from(0x1d4ea, 0x1d4d0) },
  { name: 'Gothic', heavy: true, f: from(0x1d586, 0x1d56c) },
  { name: 'Double line', heavy: true, f: from(0x1d552, 0x1d538, 0x1d7d8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }) },
  { name: 'Typewriter', heavy: true, f: from(0x1d68a, 0x1d670, 0x1d7f6) },
];
/** What goes in front of a name and behind it. */
export const FRAMES: [front: string, back: string][] = [['', ''], ['亗', ''], ['乂', '乂'], ['', 'ツ'], ['★', '★'], ['『', '』'], ['꧁', '꧂'], ['彡', '彡'], ['•', '•'], ['✦', '✦'], ['༒', '༒'], ['☬', '☬'], ['「', '」'], ['【', '】'], ['《', '》'], ['×', '×'], ['丶', ''], ['么', ''], ['〆', ''], ['メ', 'メ'], ['ø', 'ø'], ['♛', ''], ['♡', '♡'], ['◥', '◤'], ['═', '═'], ['', '亗'], ['', '✿'], ['', '么']];
export const SIGNS = [...'亗乂ツ么★☆✦✧✩✪•·丶彡ミメ〆々☬༒࿐♛♕♚♔♜♞♡❥✿❀☾☽♪♫♬†‡✠个父又刃王神龍鬼影夜死「」『』【】《》〖〗꧁꧂◥◤◢◣▲▼◆◇■□●○◎▪═─│┃╰╯╭╮≋∞෴ღஐ'].filter((c, i, l) => l.indexOf(c) === i);
export const GAPS: [key: string, name: string, sign: string][] = [['space', 'Space', ' '], ['none', 'Joined', ''], ['dot', 'Dot', '・'], ['line', 'Line', '_'], ['blank', 'Blank', '\u3164']];
/** Looks like nothing. Behind a name someone else has, it makes a new one. */
export const BLANK = '\u3164';

/** The squad is not in here: the game puts its short name in front by itself. */
export interface Look { style: number; frame: number; gap: string; taken: boolean }
export const make = (text: string, { style, frame, gap, taken }: Look) => {
  const [a, b] = FRAMES[frame] ?? FRAMES[0], body = STYLES[style].f(text.trim()).replace(/ +/g, GAPS.find(g => g[0] === gap)?.[2] ?? ' ');
  return a + body + b + (taken ? BLANK : '');
};
/** Counted as phones count: a heavy letter is two. */
export const size = (s: string) => s.length;
/** Moonton says no number. Players write of 12 to 16, so up to 12 is safe and over 16 is not. */
export const fits = (n: number): 'yes' | 'maybe' | 'no' => (n <= 12 ? 'yes' : n <= 16 ? 'maybe' : 'no');

export const BIO_MAX = 100;
/** A bio with colour marks: one colour for all of it, or the next colour for each word. Each mark takes 8 of the 100 signs. */
export const bio = (text: string, colours: string[], each: boolean) => {
  const t = text.trim(); if (!t || !colours.length) return t;
  return each ? t.split(/\s+/).map((w, i) => `[${colours[i % colours.length].slice(1).toUpperCase()}]${w}`).join(' ') : `[${colours[0].slice(1).toUpperCase()}]${t}`;
};

/** Written by hand, 12 letters at most, so each has room for a frame. */
export const IDEAS: Record<string, string[]> = {
  Jungle: ['Lord Thief', 'No Retri', 'Buff Tax', 'Ten Stacks', 'Late Smite', 'Turtle Mom', 'Crab First', 'Red Or Feed', 'Dive Later', 'My Jungle', 'One Cable', 'Gank Bot'],
  Gold: ['Missed Cs', 'Peel Please', 'Farm First', 'Late Boss', 'Last Hit', 'No Flicker', 'Solo Gold', 'Item Six', 'Red Aim', 'Glass Aim', 'Far Away', 'Protect Me'],
  Mid: ['Wave Then Go', 'Mid Is Gone', 'Mana Diff', 'Bush Mage', 'One Combo', 'Rotate Pls', 'No Vision', 'Cold Orb', 'Page Nine', 'Burst Only', 'Quiet Mage', 'Star Guide'],
  EXP: ['Side Lane', 'Split Again', 'One V Three', 'Still Alive', 'Free Tower', 'Level Four', 'No Map', 'Iron Side', 'Wall Of Exp', 'Long Lane', 'Come To Me', 'War Axe'],
  Roam: ['Bush Check', 'Hook City', 'Zero Gold', 'I Saw That', 'Set Ready', 'Tank Diff', 'Follow Me', 'Warm Shield', 'Map Eyes', 'Wide Wall', 'Dire Healer', 'Go In Now'],
  Funny: ['Lag Again', 'Mom Called', 'One Percent', 'Rice First', 'Low Batt', 'Sleepy Epic', 'Auto Play', 'Wrong Skill', 'Last Game', 'Report Me', 'Ping Is Red', 'Brb Food'],
  Cute: ['Mochi', 'Boba Time', 'Soft Paws', 'Tiny Tank', 'Peach Tea', 'Nap Queen', 'Honey Bun', 'Little Star', 'Baby Lord', 'Cocoa', 'Sugar Mage', 'Moon Bunny'],
  Dark: ['Nightfall', 'Ash Crown', 'Hollow', 'Grimwake', 'Black Lotus', 'Eclipse', 'Cold Grave', 'Umbra', 'Last Omen', 'Nocturne', 'Dusk Blade', 'Silent King'],
};
