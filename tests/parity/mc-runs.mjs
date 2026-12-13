// Minecraft's gesture runs for run.mjs: each one does the same things on today's page and on the
// new one and returns what the page showed after each step (run.mjs compares the two).

const STEP = 150;

/** A frozen clock, so "updated N days ago" and anything dated agree on both sites. */
export const mcSetup = async page => {
  await page.clock.setFixedTime(new Date('2026-12-12T04:00:00Z'));
};

export function mcRuns({ fullSig, pix }) {
  const tap = (page, sel) => page.$eval(sel, el => el.click());
  // as a drag would: the native setter, then the input event
  const slide = (page, sel, v) => page.$eval(sel, (el, v) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, String(v));
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, v);
  const go = async (page, base, path, wait = 1000) => {
    await mcSetup(page);
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(wait);
  };
  const steps = async (page, list) => {
    const out = {};
    for (const [name, act] of list) {
      await act();
      await page.waitForTimeout(STEP);
      out[name] = await fullSig(page);
    }
    return out;
  };

  return {
    mcAnvil: async (page, base) => {
      await go(page, base, '/minecraft/tools/anvil');
      const t = sel => () => tap(page, sel);
      return steps(page, [
        ['start', async () => {}],
        ['level', t('[data-lv="sharpness"][data-n="2"]')],
        ['drop', t('[data-ench="mending"]')],
        ['add', t('[data-ench="sweeping_edge"]')],
        ['blocked', t('[data-ench="smite"]')],
        ['uses', () => slide(page, '#anvUses', 4)],
        ['tooMuch', () => slide(page, '#anvUses', 6)],
        ['creative', t('#anvSurv')],
        ['rename', t('#anvRename')],
        ['survivalAgain', t('#anvSurv')],
        ['boots', t('[data-type="boots"]')],
        ['every', t('#anvMax')],
        ['eleventh', t('[data-ench="thorns"]')],
        ['books', t('[data-type="book"]')],
        ['clear', t('#anvClear')],
        ['one', t('[data-ench="power"]')],
        ['two', t('[data-ench="lure"]')],
      ]);
    },
  };
}
