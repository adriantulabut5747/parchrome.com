// @ts-nocheck -- coc__index.3.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
/* RAID CLOCK: one tick a second. A unit that changes replays its drop-in
             (FLIP below), so the seconds visibly roll. coc-events.js is deferred and
             runs before DOMContentLoaded, so window.cocEvent exists by then. */
          (function () {
            var box = document.getElementById('chRaid');
            var cells = {};
            box.querySelectorAll('[data-u]').forEach(function (b) { cells[b.dataset.u] = b; });
            var state = document.getElementById('chRaidState');
            var when = document.getElementById('chRaidWhen');
            var bars = box.querySelectorAll('.ch-raid-days i');
            var DAY = 864e5;
            // The drop-in runs through el.animate(): the old remove-class / offsetWidth /
            // add-class restart forced a whole-page style recalc every second (~70 ms on
            // a phone: the scroll hitched once a second).
            var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
            var FLIP = [{ transform: 'translateY(-38%)', opacity: 0, filter: 'blur(2px)' }, { transform: 'none', opacity: 1, filter: 'none' }];
            var seen = true, lastTarget = 0;
            function pad(n) { return (n < 10 ? '0' : '') + n; }
            function set(el, t) { if (el.textContent !== t) el.textContent = t; }
            function tick() {
              if (!seen || document.hidden) return;
              var now = new Date(), r = window.cocEvent('raid', now);
              var s = Math.max(0, Math.floor((r.target - now) / 1000));
              var v = { d: Math.floor(s / 86400), h: pad(Math.floor((s % 86400) / 3600)), m: pad(Math.floor((s % 3600) / 60)), s: pad(s % 60) };
              Object.keys(v).forEach(function (k) {
                var el = cells[k], t = String(v[k]);
                if (el.textContent === t) return;
                el.textContent = t;
                if (!still) el.animate(FLIP, { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
              });
              box.classList.toggle('is-live', r.active);
              set(state, r.active ? 'Raid ends in' : 'Next raid in');
              if (+r.target !== lastTarget) {
                lastTarget = +r.target;
                set(when, (r.active ? 'Ends ' : 'Starts ') +
                  r.target.toLocaleString([], { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
              }
              bars.forEach(function (b, i) {
                var done = r.active ? (now - r.from - i * DAY) / DAY : 0;
                var w = (Math.max(0, Math.min(1, done)) * 100).toFixed(2) + '%';
                if (b.style.width !== w) b.style.width = w;
              });
            }
            BAG.on(document, 'DOMContentLoaded', function () {
              if (!window.cocEvent) return;
              tick();
              BAG.interval(tick, 1000);
              // Off screen nobody sees it: no DOM writes, so scrolling the rest of the page stays still.
              if ('IntersectionObserver' in window) BAG.observer(IntersectionObserver, function (es) {
                seen = es[0].isIntersecting;
                tick();
              }).observe(box);
            });
          })();
}
