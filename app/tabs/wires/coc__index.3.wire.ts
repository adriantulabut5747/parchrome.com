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

/* LIVE CLOCKS: the six desktop tiles (Dec 21 2026). One tick a second off the same
             schedule as the ticker (window.cocEvent). data-days marks the events with a
             start and an end (Raid, Clan Games, CWL) and how long they run; the rest are
             always on and only reset. The tiles are re-sorted in the DOM, not with CSS
             order, so a screen reader reads them in the order they show. */
          (function () {
            var box = document.getElementById('chClocks');
            if (!box) return;
            var DAY = 864e5;
            var tiles = [].map.call(box.querySelectorAll('[data-clock]'), function (li) {
              return { li: li, id: li.dataset.clock, days: +li.dataset.days || 0, arc: li.querySelector('.ch-clock-arc'),
                time: li.querySelector('.ch-clock-time'), step: li.querySelector('.ch-clock-step'), when: li.querySelector('.ch-clock-when'), off: '' };
            });
            var seen = true;
            function pad(n) { return (n < 10 ? '0' : '') + n; }
            function set(el, t) { if (el.textContent !== t) el.textContent = t; }
            function left(ms) {
              var s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = pad(Math.floor((s % 86400) / 3600)), m = pad(Math.floor((s % 3600) / 60));
              return d ? d + 'd ' + h + 'h ' + m + 'm' : h + ':' + m + ':' + pad(s % 60);
            }
            function step(t, r, now, live) {
              var n = Math.floor((now - r.from) / DAY) + 1;
              if (t.id === 'trader') return 'Every day';
              if (t.id === 'legend') return 'Week ' + Math.min(4, Math.ceil(n / 7)) + ' of 4';
              if (t.id === 'season') return 'Day ' + n + ' of ' + Math.round((r.target - r.from) / DAY);
              return live ? 'Day ' + Math.min(n, t.days) + ' of ' + t.days : 'Starts in';
            }
            function when(t, r, ms, live) {
              // Resets land on the hour in UTC, so ":00" is dropped unless the reader's zone is offset ("4:30 PM").
              var hour = r.target.toLocaleString([], r.target.getMinutes() ? { hour: 'numeric', minute: '2-digit' } : { hour: 'numeric' });
              if (t.id === 'trader') return 'Daily at ' + hour;
              var upcoming = t.days > 0 && !live;
              // Upcoming: the line above already says "Starts in", so this one is when + how long ("Tue 4 PM · 6 days").
              var verb = upcoming ? '' : t.id === 'legend' ? 'Resets ' : t.id === 'season' ? 'New pass ' : 'Ends ';
              // Within the week the weekday and hour say it; further out, the date does ("Dec 28").
              return verb + (ms < 6 * DAY ? r.target.toLocaleString([], { weekday: 'short' }) + ' ' + hour
                : r.target.toLocaleString([], { month: 'short', day: 'numeric' })) + (upcoming ? ' · ' + t.days + ' days' : '');
            }
            function tick() {
              if (!seen || document.hidden) return;
              var now = new Date();
              var rows = tiles.map(function (t) {
                var r = window.cocEvent(t.id, now), ms = r.target - now, windowed = t.days > 0, live = windowed && r.active;
                var p = windowed && !live ? 0 : Math.max(1.5, Math.min(100, ((now - r.from) / (r.target - r.from)) * 100));
                set(t.time, left(ms));
                set(t.step, step(t, r, now, live));
                set(t.when, when(t, r, ms, live));
                var off = (100 - p).toFixed(1);
                if (t.off !== off) { t.off = off; t.arc.style.strokeDashoffset = off; }
                t.li.classList.toggle('is-live', live);
                t.li.classList.toggle('is-running', !windowed);
                t.li.classList.toggle('is-near', ms < DAY);
                return { t: t, windowed: windowed, live: live, ms: ms };
              });
              // Time-limited events first (live, then soonest), the always-on clocks after.
              rows.sort(function (a, b) { return (b.windowed - a.windowed) || (b.live - a.live) || (a.ms - b.ms); });
              if (rows.some(function (row, i) { return box.children[i] !== row.t.li; }))
                rows.forEach(function (row) { box.appendChild(row.t.li); });
            }
            BAG.on(document, 'DOMContentLoaded', function () {
              if (!window.cocEvent) return;
              tick();
              BAG.interval(tick, 1000);
              if ('IntersectionObserver' in window) BAG.observer(IntersectionObserver, function (es) {
                seen = es[0].isIntersecting;
                tick();
              }).observe(box);
            });
          })();
}
