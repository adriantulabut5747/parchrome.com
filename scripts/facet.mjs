// The little language aaa-icons.mjs draws in, on a 48px grid: "A 24,3 12,8 20,20; B* …" is a tone and the corners of a shape.
// "/" cuts a hole in it, "*" draws it again mirrored, in the tone `other` names.
const n = v => +v.toFixed(2);
export const draw = (text, tones, other = {}) => text.split(';').map(s => s.trim()).filter(Boolean).map(s => {
  const [, tone, twin, rest] = /^([A-Z])(\*?)\s+([\s\S]+)$/.exec(s), rings = rest.split('/').map(r => r.trim().split(/\s+/).map(p => p.split(',').map(Number)));
  if (!tones[tone] || rings.flat().some(p => p.length !== 2 || p.some(v => !(v >= 0 && v <= 48)))) throw new Error('no such tone, or a corner off the grid: ' + s);
  const path = (t, list) => `<path fill="${tones[t]}"${list.length > 1 ? ' fill-rule="evenodd"' : ''} d="${list.map(r => 'M' + r.map(([x, y]) => n(x) + ' ' + n(y)).join('L') + 'z').join('')}"/>`;
  return path(tone, rings) + (twin ? path(other[tone] ?? tone, rings.map(r => r.map(([x, y]) => [48 - x, y]))) : '');
}).join('');
export const file = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">${body}</svg>\n`;
