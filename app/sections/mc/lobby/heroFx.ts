// @ts-nocheck
/* The lobby banner's live layer, the old mc-lobby-hero.js drawing code as it was:
     particles over the Nether photo in #mlFx (the portal's purple pixels, lava embers, soul-fire flecks,
     drifting crimson spores, soft light pulses), placed in the photo's own fractions so they stay on the
     portal and the lava at any width; the mouse parallax that shifts the photo and the canvas as one;
     and the gold burst where the Piglin catches an ingot.
   startHeroFx(hero) starts it and gives { burst, piglinOnScreen, stop }. The Piglin's lines and the barter
   box are React (Lobby.tsx); fly() is the ingot's and the page's arc across the screen.
   Plain JavaScript like the other kept engines, so not type-checked. */
/* eslint-disable */
import { u } from '../core';

export function startHeroFx(hero) {
  var REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PHONE = matchMedia('(max-width: 970px)');
  var art = hero.querySelector('.ml-art'), img = hero.querySelector('.ml-art-img'), cv = hero.querySelector('#mlFx');
  var gone = false, offs = [];
  function on(t, ev, f, o) { t.addEventListener(ev, f, o); offs.push(function () { t.removeEventListener(ev, f, o); }); }
  // Where things sit in the 1920x1080 photo (fractions). The phone photo is the middle 900px of it.
  var REGIONS = {
    portal: [0.655, 0.12, 0.79, 0.55],
    lava: [0.0, 0.05, 0.16, 1.0],
    soul: [0.865, 0.66, 0.985, 0.86],
    piglin: [0.49, 0.66] // where the ingot lands: the piglin's hands
  };
  var box = { ox: 0, oy: 0, dw: 1, dh: 1 };
  function measure() {
    var W = art.clientWidth, H = art.clientHeight, iw = img.naturalWidth || 1920, ih = img.naturalHeight || 1080;
    var s = Math.max(W / iw, H / ih), pos = getComputedStyle(img).objectPosition.split(' ');
    box.dw = iw * s; box.dh = ih * s;
    box.ox = (W - box.dw) * (parseFloat(pos[0]) / 100);
    box.oy = (H - box.dh) * (parseFloat(pos[1]) / 100);
    box.phone = /nether-phone/.test(img.currentSrc || '');
  }
  function pt(fx, fy) {
    if (box.phone) fx = (fx * 1200 - 300) / 900;
    return [box.ox + fx * box.dw, box.oy + fy * box.dh];
  }
  function rect(r) { var a = pt(r[0], r[1]), b = pt(r[2], r[3]); return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] }; }

  var ctx = cv.getContext('2d'), dpr = 1, W = 0, H = 0, parts = [], spores = [], running = false, last = 0, T = 0;
  var R = Math.random;
  var PURPLE = ['#b14cff', '#8f2bea', '#d77dff', '#6c1cb8', '#f2b0ff'];
  var EMBER = ['#ffb340', '#ff7a1a', '#ffd36b', '#ff5a14'];
  var SOUL = ['#7ff3ff', '#3fd6f0', '#c4fdff'];
  var GOLD = ['#fff3a0', '#fcd24a', '#e8a524', '#b8760f'];
  function size() {
    dpr = PHONE.matches ? 1 : Math.min(window.devicePixelRatio || 1, 2); // phones: 1x (soft glows, a quarter of the pixels)
    W = art.clientWidth; H = art.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    measure();
  }
  function px() { return Math.max(1.4, box.dw / 640); }
  function add(p) { parts.push(p); }
  function spawn(dt) {
    var k = PHONE.matches ? 0.5 : 1, u = px();
    var P = rect(REGIONS.portal), L = rect(REGIONS.lava), S = rect(REGIONS.soul);
    for (var n = Math.random() < dt * 46 * k ? 1 + (R() < 0.4) : 0; n > 0; n--) {
      var inward = R() < 0.4, x = P.x + R() * P.w, y = P.y + R() * P.h, cx = P.x + P.w / 2, cy = P.y + P.h / 2;
      if (inward) { x = cx + (R() - 0.5) * P.w * 2.2; y = cy + (R() - 0.5) * P.h * 1.5; }
      var life = 1.4 + R() * 2;
      add({ x: x, y: y, vx: inward ? (cx - x) / life : (R() - 0.65) * 40 * u, vy: inward ? (cy - y) / life : (R() - 0.5) * 26 * u,
        s: (1.5 + R() * 2.5) * u, c: PURPLE[(R() * 5) | 0], life: life, t: 0, g: 0, glow: 1 });
    }
    if (L.w > 4 && R() < dt * 16 * k) add({ x: L.x + R() * L.w, y: L.y + L.h * (0.3 + R() * 0.7), vx: (R() - 0.3) * 10 * u, vy: -(26 + R() * 46) * u,
      s: (1.2 + R() * 2) * u, c: EMBER[(R() * 4) | 0], life: 2 + R() * 2.5, t: 0, g: 0, sway: R() * 6, glow: 1 });
    if (S.x < W && R() < dt * 12 * k) add({ x: S.x + R() * S.w, y: S.y + S.h * (0.2 + R() * 0.6), vx: (R() - 0.5) * 8 * u, vy: -(22 + R() * 30) * u,
      s: (1 + R() * 1.6) * u, c: SOUL[(R() * 3) | 0], life: 0.8 + R() * 1.2, t: 0, g: 0, sway: R() * 6, glow: 1 });
  }
  function seedSpores() {
    spores = [];
    var n = PHONE.matches ? 14 : 30;
    for (var i = 0; i < n; i++) spores.push({ x: R() * W, y: R() * H, vx: (R() - 0.5) * 8, vy: -4 - R() * 9, s: 1 + R() * 2, a: 0.25 + R() * 0.45, ph: R() * 6 });
  }
  function glow(x, y, r, color, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace('A', a)); g.addColorStop(1, color.replace('A', 0));
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  var scrolled = 0;
  function frame(now) {
    if (!running || gone) return;
    if (PHONE.matches && (now - last < 31 || now - scrolled < 120)) { requestAnimationFrame(frame); return; } // phones: 30 fps, and still while the page moves
    var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; T += dt;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    var P = rect(REGIONS.portal), L = rect(REGIONS.lava), S = rect(REGIONS.soul);
    glow(P.x + P.w / 2, P.y + P.h / 2, P.w * 1.15, 'rgba(160,60,255,A)', (0.16 + Math.sin(T * 1.4) * 0.05).toFixed(3));
    if (L.w > 4) glow(L.x + L.w * 0.6, L.y + L.h * 0.5, L.w * 1.6, 'rgba(255,120,30,A)', (0.09 + Math.sin(T * 3.1) * 0.02 + Math.sin(T * 7.3) * 0.015).toFixed(3));
    if (S.x < W) glow(S.x + S.w / 2, S.y + S.h * 0.6, S.w * 0.8, 'rgba(80,220,255,A)', (0.1 + Math.sin(T * 5.2) * 0.03).toFixed(3));
    spawn(dt);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.t += dt;
      if (p.t >= p.life) { parts.splice(i, 1); continue; }
      p.vy += (p.g || 0) * dt;
      p.x += (p.vx + (p.sway ? Math.sin(p.t * 3 + p.sway) * 12 : 0)) * dt; p.y += p.vy * dt;
      var f = p.t / p.life, a = f < 0.15 ? f / 0.15 : 1 - (f - 0.15) / 0.85, s = p.s * (1 - f * 0.5);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      if (p.glow) { ctx.globalAlpha = a * 0.25; ctx.fillRect(p.x - s * 1.5, p.y - s * 1.5, s * 3, s * 3); }
    }
    ctx.globalCompositeOperation = 'source-over';
    for (var j = 0; j < spores.length; j++) {
      var o = spores[j];
      o.x += (o.vx + Math.sin(T * 0.7 + o.ph) * 6) * dt; o.y += o.vy * dt;
      if (o.y < -6) { o.y = H + 6; o.x = R() * W; }
      if (o.x < -6) o.x = W + 6; else if (o.x > W + 6) o.x = -6;
      ctx.globalAlpha = o.a * (0.6 + Math.sin(T * 1.7 + o.ph) * 0.4);
      ctx.fillStyle = '#d4483f';
      ctx.fillRect(o.x, o.y, o.s, o.s);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  function play(on) {
    if (on === running || REDUCE || gone) return;
    running = on;
    if (on) { last = performance.now(); requestAnimationFrame(frame); }
  }
  function burst(x, y) {
    if (REDUCE) return;
    var u = px();
    for (var i = 0; i < 22; i++) {
      var a = R() * Math.PI * 2, v = (40 + R() * 90) * u;
      add({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60 * u, g: 260 * u, s: (1.6 + R() * 2.2) * u, c: GOLD[(R() * 4) | 0], life: 0.7 + R() * 0.6, t: 0, glow: 1 });
    }
  }
  var io = null, rz = 0;
  function startFx() {
    if (gone) return;
    size(); seedSpores();
    if (window.IntersectionObserver) { io = new IntersectionObserver(function (e) { play(e[0].isIntersecting && !document.hidden); }); io.observe(hero); }
    else play(true);
    on(window, 'scroll', function () { scrolled = performance.now(); }, { passive: true });
    on(document, 'visibilitychange', function () { play(!document.hidden && hero.getBoundingClientRect().bottom > 0); });
    var lastW = innerWidth;
    on(window, 'resize', function () {
      if (PHONE.matches && innerWidth === lastW) return; // the address bar sliding, not a real resize
      lastW = innerWidth;
      clearTimeout(rz); rz = setTimeout(function () { size(); seedSpores(); }, 150);
    });
  }
  if (img.complete && img.naturalWidth) startFx(); else on(img, 'load', startFx, { once: true });
  on(img, 'load', function () { if (W) measure(); });

  // the mouse leans the scene a little (the photo and the canvas move as one)
  if (!REDUCE && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, moving = false;
    var lean = function () {
      if (gone) return;
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      art.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0)';
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) requestAnimationFrame(lean); else moving = false;
    };
    on(hero, 'pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * -14; ty = ((e.clientY - r.top) / r.height - 0.5) * -10;
      if (!moving) { moving = true; requestAnimationFrame(lean); }
    });
    on(hero, 'pointerleave', function () { tx = ty = 0; if (!moving) { moving = true; requestAnimationFrame(lean); } });
  }

  function piglinOnScreen() {
    var p = pt(REGIONS.piglin[0], REGIONS.piglin[1]), r = art.getBoundingClientRect(), x = r.left + p[0], y = r.top + p[1];
    return y > 40 && y < innerHeight - 20 && x > 0 && x < innerWidth ? [x, y, p] : null;
  }
  function stop() {
    gone = true; running = false;
    if (io) io.disconnect();
    clearTimeout(rz);
    offs.forEach(function (f) { f(); });
  }
  return { burst: burst, piglinOnScreen: piglinOnScreen, stop: stop };
}

/** A picture flying in an arc from one point to another (the ingot, then the page it buys). */
export function fly(src, from, to, ms) {
  return new Promise(function (done) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return done();
    var el = document.body.appendChild(document.createElement('img'));
    el.className = 'ml-fly'; el.src = u(src); el.alt = ''; el.setAttribute('aria-hidden', 'true');
    var frames = [], lift = Math.min(220, Math.abs(to[0] - from[0]) * 0.35 + 60);
    for (var i = 0; i <= 14; i++) {
      var f = i / 14, x = from[0] + (to[0] - from[0]) * f, y = from[1] + (to[1] - from[1]) * f - Math.sin(f * Math.PI) * lift;
      frames.push({ transform: 'translate(' + x + 'px,' + y + 'px) rotate(' + f * 540 + 'deg) scale(' + (1 - f * 0.25) + ')' });
    }
    var a = el.animate(frames, { duration: ms, easing: 'cubic-bezier(.35,.1,.45,1)' });
    a.onfinish = function () { el.remove(); done(); };
  });
}
