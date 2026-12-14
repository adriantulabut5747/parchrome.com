// @ts-nocheck -- coc__index.8.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
BAG.on(document, 'DOMContentLoaded', () => {
    const clanTagItem = document.getElementById('clan-tag');
    const copyMsg = document.getElementById('copy-msg');

    if (clanTagItem) {
      BAG.on(clanTagItem, 'click', () => {
        navigator.clipboard.writeText(clanTagItem.textContent.trim())
          .then(() => {
            if (copyMsg) {
              copyMsg.style.display = 'block';
              BAG.timeout(() => { copyMsg.style.display = 'none'; }, 1500);
            }
          })
          .catch(err => console.error('Failed to copy:', err));
      });
    }
  });
}
