// @ts-nocheck -- coc__index.3.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
/* LIVE CLOCKS: six tiles on desktop, one line with a switch at 1150px and under (Dec 25 2026). One tick a second off the same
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
                time: li.querySelector('.ch-clock-time'), till: li.querySelector('.ch-clock-till'), step: li.querySelector('.ch-clock-step'), when: li.querySelector('.ch-clock-when'), off: '' };
            });
            var seen = true, next = document.getElementById('chClockNext');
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
                set(t.till, windowed && !live ? 'Starts in' : t.id === 'trader' ? 'Refreshes in' : t.id === 'legend' ? 'Resets in' : 'Ends in');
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
            // The switch: the next timer in the order above, round again after the last.
            BAG.on(next, 'click', function () {
              var on = box.querySelector('.is-shown'), li = on.nextElementSibling || box.firstElementChild;
              on.classList.remove('is-shown');
              li.classList.add('is-shown');
              if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
                li.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
            });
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
