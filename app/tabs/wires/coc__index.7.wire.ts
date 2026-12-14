// @ts-nocheck -- coc__index.7.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// Layout counts on the Town Hall cards: a count wrapped in
// [data-count-from] is read from that TH's JSON (the number of bases in it, or
// armies with data-count-noun="army"),
// so adding or removing a base updates it here too. The typed number is the
// fallback if the file can't be read. Town Halls still on the old design have
// no JSON yet and keep their typed number.
(function () {
  if (!window.fetch) return;
  document.querySelectorAll('[data-count-from]').forEach(function (el) {
    fetch(el.getAttribute('data-count-from'))
      .then(function (r) { return r.json(); })
      .then(function (page) {
        var n = (page.bases || page.armies || []).length;
        var noun = el.getAttribute('data-count-noun'); // 'army' -> army / armies
        if (n) el.textContent = n + ' ' + (noun ? (n === 1 ? noun : noun.replace(/y$/, 'ies')) : n === 1 ? 'layout' : 'layouts');
      })
      .catch(function () {});
  });
})();
}
