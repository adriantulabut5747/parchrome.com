// The sum behind the posters of a Triple A lobby: rows that always end full. Tested by tests/aaa-home.test.mjs.

/** How many cards share the row of card `i` out of `n`: at most `most`, and the last rows are one card shorter where it doesn't come out even. */
export function inRow(i: number, n: number, most: number) {
  const rows = Math.ceil(n / most), k = Math.ceil(n / rows);
  return i < n - (rows * k - n) * (k - 1) ? k : k - 1;
}
