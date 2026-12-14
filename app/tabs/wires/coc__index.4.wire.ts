// @ts-nocheck -- coc__index.4.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';
import { feedbackFirestore } from '~/shell/feedback';

export default function wire(BAG: Bag) {
// Picker: hovering or focusing a Town Hall row swaps the preview to that
    // TH's featured base (>=1200px; below that the preview is hidden). A click
    // on a row still opens that TH's layouts.
    // PICK = the featured base id per TH -- the base whose sharp copy is in
    // clashofclans/home/pick/thNN.webp. Change both together.
    (function () {
      var view = document.querySelector('.pk-view');
      var cards = [].slice.call(document.querySelectorAll('.th-pick .th-card:not(.th-card--soon)'));
      if (!view || !cards.length) return;
      var PICK = { 18: 25, 17: 4, 16: 3, 15: 5, 14: 6, 13: 3, 12: 3, 11: 2, 10: 4, 9: 4 };
      var shots = view.querySelector('.pk-shots');
      var $ = function (id) { return document.getElementById(id); };
      var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      var thOf = function (c) { return (c.getAttribute('href').match(/town-hall-(\d+)/) || [])[1]; };
      var big = function (c) { return '/clashofclans/home/pick/th' + thOf(c) + '.webp?v=20261027b'; }; // bump ?v when a pick/thNN.webp is replaced
      // Sharp copies load lazily: TH18's up front, the rest the first time
      // the mouse reaches the rail. Phones never load them (display:none).
      var imgs = cards.map(function (c, i) {
        var im = document.createElement('img');
        im.alt = '';
        im.decoding = 'async';
        if (i === 0) { im.loading = 'lazy'; im.src = big(c); }
        shots.appendChild(im);
        return im;
      });
      BAG.on(document.querySelector('.th-pick .layouts-list'), 'mouseenter', function () {
        imgs.forEach(function (im, i) { if (!im.src) im.src = big(cards[i]); });
      }, { once: true });

      // Each TH's JSON once (the browser has it cached from the counts above).
      var data = {};
      function base(n) {
        if (!data[n]) {
          data[n] = fetch('/th' + n + '-layouts.json').then(function (r) { return r.json(); }).then(function (d) {
            return (d.bases || []).filter(function (b) { return b.id === PICK[n]; })[0] || null;
          }).catch(function () { return null; });
        }
        return data[n];
      }

      // FLAME LIKE. Same Firestore doc, key and localStorage as the TH
      // layouts pages (initLayoutLikes in th-layouts.js): layoutLikes/
      // thNN-layouts, counts["thNN-<id>"]. Firebase loads only when the
      // preview is on screen (>=1200px), so phones never download it.
      var like = $('pkLike'), likeN = $('pkLikeN');
      var desk = window.matchMedia('(min-width: 1200px)');
      var fbP = null, counts = {}, likeTh = null;
      function fb() {
        if (!fbP) {
          fbP = feedbackFirestore(); // the feedback project's Firestore (~/shell/feedback)
        }
        return fbP;
      }
      var docOf = function (n) { return 'th' + n + '-layouts'; };
      var keyOf = function (n) { return 'th' + n + '-' + PICK[n]; };
      function likedSet(n) {
        try { return new Set(JSON.parse(localStorage.getItem('parchrome_liked_' + docOf(n)) || '[]')); } catch (e) { return new Set(); }
      }
      function saveLiked(n, set) {
        try { localStorage.setItem('parchrome_liked_' + docOf(n), JSON.stringify(Array.from(set))); } catch (e) {}
      }
      function paint(n) {
        var on = likedSet(n).has(keyOf(n));
        var c = counts[n] || 0;
        like.classList.toggle('is-liked', on);
        like.setAttribute('aria-pressed', String(on));
        likeN.textContent = c.toLocaleString('en-US');
        likeN.hidden = c <= 0;
        var label = (on ? 'Unlike this base' : 'Like this base') + (c > 0 ? ' (' + c + (c === 1 ? ' like)' : ' likes)') : '');
        like.setAttribute('aria-label', label);
        like.title = label;
      }
      function showLike(n) {
        likeTh = n;
        paint(n);
        if (!desk.matches || counts[n] != null) return;
        fb().then(function (db) { return db.collection('layoutLikes').doc(docOf(n)).get(); }).then(function (snap) {
          counts[n] = ((snap.exists && snap.data().counts) || {})[keyOf(n)] || 0;
          if (likeTh === n) paint(n);
        }).catch(function () {});
      }
      BAG.on(like, 'animationend', function () { like.classList.remove('just-liked'); });
      BAG.on(like, 'click', function () {
        var n = likeTh, key = keyOf(n), set = likedSet(n);
        var was = set.has(key), delta = was ? -1 : 1;
        // Optimistic, reverted if the write fails -- as on the TH pages.
        like.disabled = true;
        if (was) set.delete(key); else set.add(key);
        saveLiked(n, set);
        counts[n] = Math.max(0, (counts[n] || 0) + delta);
        paint(n);
        if (!was) { like.classList.remove('just-liked'); void like.offsetWidth; like.classList.add('just-liked'); }
        fb().then(function (db) {
          var p = {}; p[key] = firebase.firestore.FieldValue.increment(delta);
          return db.collection('layoutLikes').doc(docOf(n)).set({ counts: p }, { merge: true });
        }).catch(function () {
          if (was) set.add(key); else set.delete(key);
          saveLiked(n, set);
          counts[n] = Math.max(0, (counts[n] || 0) - delta);
          if (likeTh === n) paint(n);
        }).then(function () { like.disabled = false; });
      });

      var cur = -1;
      function show(i) {
        if (cur > -1) { cards[cur].classList.remove('is-on'); imgs[cur].classList.remove('is-on'); }
        cur = i;
        var c = cards[i], n = thOf(c), all = c.getAttribute('href');
        c.classList.add('is-on');
        if (!imgs[i].src) imgs[i].src = big(c); // keyboard focus can arrive before any hover
        imgs[i].classList.add('is-on');
        $('pkIcon').src = c.querySelector('.th-icon').getAttribute('src');
        $('pkTitle').textContent = 'Town Hall ' + n + ' · Base ' + PICK[n];
        $('pkCc').textContent = '';
        $('pkAll').href = all;
        $('pkAll').textContent = 'All TH' + n + ' bases';
        showLike(n);
        // Until the base's own in-game link arrives, "Copy to game" opens the TH page.
        $('pkCopy').href = all;
        base(n).then(function (b) {
          if (cur !== i || !b) return;
          if (b.link) $('pkCopy').href = b.link;
          if (b.cc && b.cc.length) $('pkCc').innerHTML = 'Clan castle: <b>' + esc(b.cc.join(', ')) + '</b>';
        });
      }
      cards.forEach(function (c, i) {
        BAG.on(c, 'mouseenter', function () { show(i); });
        BAG.on(c, 'focus', function () { show(i); });
      });
      show(0);
    })();
}
