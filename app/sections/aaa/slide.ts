// The sums behind the lobby of a Triple A game: where each picture of the gallery stands, and rows of cards that end full.
// Tested by tests/aaa-home.test.mjs.

const GAP = 18; // px between two pictures

/** `d` places, the short way round a ring of `n`: from -n/2 up to n/2. */
export const around = (d: number, n: number) => ((((d + n / 2) % n) + n) % n) - n / 2;

/** A picture `o` places from the middle: how far it stands (in its own widths, plus px), its size and how clear it is.
 *  Two neighbours keep the same gap at every moment of a move, so they never touch. */
export const spot = (o: number) => {
  const a = Math.abs(o), near = Math.min(a, 1), side = Math.sign(o);
  return { w: side * (near * 0.92 + (a - near) * 0.84), px: side * a * GAP, scale: 1 - 0.16 * near, clear: 1 - 0.3 * near };
};
export const look = (o: number) => {
  const s = spot(o);
  return { transform: `translate3d(calc(${(s.w * 100).toFixed(2)}% + ${s.px.toFixed(1)}px), 0, 0) scale(${s.scale.toFixed(4)})`, opacity: s.clear.toFixed(3) };
};
/** The px a finger moves for one place, with a picture `width` px wide. */
export const stride = (width: number) => width * 0.92 + GAP;

/** Styles for a grid of `n` cards, each at least `min` px wide, whose last row is always full: the number of columns with few
 *  empty places is picked, and the last card takes them. With `first` the first one does, up to three places wide. */
export function fullRows(grid: string, n: number, min: number, gap: number, first: boolean) {
  let css = '';
  for (let most = 2; most <= 9; most++) {
    let cols = most, worst = Infinity;
    for (let c = most; c >= Math.max(2, Math.ceil(most * 0.62)); c--) {
      const empty = (c - (n % c)) % c, bad = first && empty < 3 ? 0 : empty > 1 ? 1 + empty : empty / 9;
      if (bad < worst) { worst = bad; cols = c; }
    }
    css += `@container tga-row (min-width: ${most === 2 ? 0 : most * (min + gap) - gap}px) { ${grid} { --cols: ${cols}; --span: ${1 + ((cols - (n % cols)) % cols)}; } }\n`;
  }
  return css;
}

/** Styles for the wall of `n` achievements: two to a row on a narrow page, up to twelve on a wide one; with two or three the
 *  picture stands beside the name, which keeps the wall short. The rarest take two places each, as many of them as it takes to
 *  fill the last row, and never more than the first row holds. */
export function wall(grid: string, n: number, min: number, gap: number) {
  const rule = (from: number, to: number, cols: number) => `@container tga-row (min-width: ${from}px)${to < Infinity ? ` and (max-width: ${to - 0.02}px)` : ''} { ${grid} { --cols: ${cols};${cols < 4 ? ' --dir: row; --say: left; --cup: 46px;' : ''} } ${grid} > :nth-child(-n + ${(cols - (n % cols)) % cols}) { grid-column: span 2;${cols < 4 ? '' : ' justify-content: center; padding-inline: 18px; font-size: 15px; --dir: row; --say: left; --cup: 72px; --num: 19px;'} } }\n`;
  const at = (most: number) => most * (min + gap) - gap;
  let css = rule(0, at(5), 2);
  for (let most = 5; most <= 12; most++) {
    let cols = most;
    while (cols > 2 && ((cols - (n % cols)) % cols) * 2 > cols) cols--;
    css += rule(at(most), most === 12 ? Infinity : at(most + 1), cols);
  }
  return css;
}
