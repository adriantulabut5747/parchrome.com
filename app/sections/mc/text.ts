// Minecraft text components: the preview runs and every output syntax, shared by the Tellraw, Book,
// Sign and MOTD tools (the editor is RichText.tsx).
// Syntax by version (field names checked against the 26.3 game files):
//   snbt   1.21.5+     {text:"Hi",color:"red",click_event:{action:"run_command",command:"/say"},
//                      hover_event:{action:"show_text",value:"Tip"}}
//   json   1.16-1.21.4 {"text":"Hi","clickEvent":{"action":"run_command","value":"/say"},
//                      "hoverEvent":{"action":"show_text","contents":"Tip"}}
//   json13 1.13-1.15   hoverEvent "value" instead of "contents", no hex colours
import * as F from './font';

export type CompType = 'text' | 'selector' | 'score' | 'keybind';
export interface Comp {
  type: CompType; text: string; selector: string; name: string; objective: string; key: string;
  /** 'red' | '#rrggbb' | '' */
  color: string; bold: boolean; italic: boolean; underlined: boolean; strikethrough: boolean; obfuscated: boolean;
  click: { action: string; value: string } | null; hover: string;
}
export type StyleKey = 'bold' | 'italic' | 'underlined' | 'strikethrough' | 'obfuscated';
export interface CompRun extends F.Run { comp: Comp }

export const NAMES = ['black', 'dark_blue', 'dark_green', 'dark_aqua', 'dark_red', 'dark_purple', 'gold', 'gray', 'dark_gray', 'blue', 'green', 'aqua', 'red', 'light_purple', 'yellow', 'white'];
export const STY: [StyleKey, string][] = [['bold', 'B'], ['italic', 'I'], ['underlined', 'U'], ['strikethrough', 'S'], ['obfuscated', '?']];
export const CLICKS: Record<string, string> = { run_command: 'Run a command', suggest_command: 'Put a command in chat', open_url: 'Open a link', copy_to_clipboard: 'Copy text', change_page: 'Turn to page' };
export const KEYS: Record<string, string> = { 'key.jump': 'Space', 'key.sneak': 'Shift', 'key.sprint': 'Ctrl', 'key.inventory': 'E', 'key.attack': 'Left click', 'key.use': 'Right click', 'key.drop': 'Q', 'key.chat': 'T', 'key.forward': 'W', 'key.back': 'S', 'key.left': 'A', 'key.right': 'D', 'key.swapOffhand': 'F', 'key.playerlist': 'Tab' };

export const blank = (type: CompType = 'text'): Comp => ({ type, text: '', selector: '@p', name: '@s', objective: '', key: 'key.jump', color: '', bold: false, italic: false, underlined: false, strikethrough: false, obfuscated: false, click: null, hover: '' });
/** A text part with some fields set. */
export const part = (text: string, extra: Partial<Comp> = {}): Comp => ({ ...blank('text'), text, ...extra });

export function hexOf(c: string, fallback?: string) {
  if (!c) return fallback || 'ffffff';
  if (c[0] === '#') return c.slice(1).toLowerCase();
  return F.NAMED[c] || fallback || 'ffffff';
}
/** What the component shows in game (selectors and scores get a stand-in). */
export function shown(c: Comp) {
  if (c.type === 'selector') return c.selector === '@a' ? 'Steve, Alex' : 'Steve';
  if (c.type === 'score') return '42';
  if (c.type === 'keybind') return KEYS[c.key] || c.key;
  return c.text;
}
export const runs = (list: Comp[], base?: string): CompRun[] => list.map(c => ({ text: shown(c), color: hexOf(c.color, base), bold: c.bold, italic: c.italic, underlined: c.underlined, strikethrough: c.strikethrough, obfuscated: c.obfuscated, comp: c }));
export function nearestName(hex: string) {
  const n = parseInt(hex, 16);
  let best = 'white', bd = Infinity;
  for (const k of NAMES) {
    const m = parseInt(F.NAMED[k], 16), d = (((n >> 16) & 255) - ((m >> 16) & 255)) ** 2 + (((n >> 8) & 255) - ((m >> 8) & 255)) ** 2 + ((n & 255) - (m & 255)) ** 2;
    if (d < bd) { bd = d; best = k; }
  }
  return best;
}
export const q = (s: unknown) => JSON.stringify(String(s));
export function slash(cmd: string) { cmd = String(cmd || '').trim(); return cmd && cmd[0] !== '/' ? '/' + cmd : cmd; }

// ---- 1.21.5+ SNBT ----
function snbtOne(c: Comp) {
  const o: string[] = [];
  if (c.type === 'selector') o.push('selector:' + q(c.selector || '@p'));
  else if (c.type === 'score') o.push('score:{name:' + q(c.name || '@s') + ',objective:' + q(c.objective || 'x') + '}');
  else if (c.type === 'keybind') o.push('keybind:' + q(c.key));
  else o.push('text:' + q(c.text));
  if (c.color) o.push('color:' + q(c.color));
  for (const [k] of STY) if (c[k]) o.push(k + ':true');
  if (c.click && c.click.value !== '') {
    const a = c.click.action, v = c.click.value;
    if (a === 'open_url') o.push('click_event:{action:"open_url",url:' + q(v) + '}');
    else if (a === 'change_page') o.push('click_event:{action:"change_page",page:' + (parseInt(v, 10) || 1) + '}');
    else if (a === 'copy_to_clipboard') o.push('click_event:{action:"copy_to_clipboard",value:' + q(v) + '}');
    else o.push('click_event:{action:"' + a + '",command:' + q(v) + '}');
  }
  if (c.hover) o.push('hover_event:{action:"show_text",value:' + q(c.hover) + '}');
  // a plain unstyled text component can be just the string
  if (o.length === 1 && c.type === 'text') return q(c.text);
  return '{' + o.join(',') + '}';
}
export function snbt(list: Comp[]) {
  if (!list.length) return '""';
  if (list.length === 1) return snbtOne(list[0]);
  return '[""' + list.map(c => ',' + snbtOne(c)).join('') + ']';
}
// ---- JSON (1.13-1.21.4) ----
function jsonOne(c: Comp, old?: boolean) {
  const o: Record<string, unknown> = {};
  if (c.type === 'selector') o.selector = c.selector || '@p';
  else if (c.type === 'score') o.score = { name: c.name || '@s', objective: c.objective || 'x' };
  else if (c.type === 'keybind') o.keybind = c.key;
  else o.text = c.text;
  if (c.color) o.color = old && c.color[0] === '#' ? nearestName(c.color.slice(1)) : c.color;
  for (const [k] of STY) if (c[k]) o[k] = true;
  if (c.click && c.click.value !== '') {
    let v = c.click.value;
    if (c.click.action === 'run_command' || c.click.action === 'suggest_command') v = slash(v);
    o.clickEvent = { action: c.click.action, value: String(v) };
  }
  if (c.hover) o.hoverEvent = old ? { action: 'show_text', value: c.hover } : { action: 'show_text', contents: c.hover };
  return o;
}
export function json(list: Comp[], old?: boolean) {
  if (!list.length) return '""';
  if (list.length === 1) return JSON.stringify(jsonOne(list[0], old));
  return JSON.stringify([''].concat(list.map(c => jsonOne(c, old)) as never[]));
}
// ---- Bedrock rawtext: colours as § codes, no clicks or hovers ----
function codeOf(c: Comp) {
  if (!c.color) return '';
  const name = c.color[0] === '#' ? nearestName(c.color.slice(1)) : c.color;
  const k = Object.keys(F.CODES).find(x => F.CODES[x][0] === name);
  return k ? '§' + k : '';
}
export function legacy(list: Comp[], mark = '§') {
  return list.map(c => {
    let s = codeOf(c).replace('§', mark);
    if (c.bold) s += mark + 'l';
    if (c.italic) s += mark + 'o';
    if (c.underlined) s += mark + 'n';
    if (c.strikethrough) s += mark + 'm';
    if (c.obfuscated) s += mark + 'k';
    return s + (c.type === 'text' ? c.text : shown(c)) + (s ? mark + 'r' : '');
  }).join('');
}
export function rawtext(list: Comp[]) {
  const out: unknown[] = [];
  for (const c of list) {
    const pre = codeOf(c) + (c.bold ? '§l' : '') + (c.italic ? '§o' : '') + (c.obfuscated ? '§k' : '');
    if (pre) out.push({ text: pre });
    if (c.type === 'selector') out.push({ selector: c.selector || '@p' });
    else if (c.type === 'score') out.push({ score: { name: c.name || '@s', objective: c.objective || 'x' } });
    else out.push({ text: c.type === 'keybind' ? shown(c) : c.text });
    if (pre) out.push({ text: '§r' });
  }
  return JSON.stringify({ rawtext: out });
}
