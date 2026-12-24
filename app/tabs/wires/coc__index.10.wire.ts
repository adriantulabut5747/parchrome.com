// @ts-nocheck -- coc__index.10.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// ── STATE ──
let palScale = 1;
let palPanX = 0, palPanY = 0;
let palIsPanning = false;
let palPanStartX = 0, palPanStartY = 0;
let palStartDist = 0, palLastScale = 1;
 
// ── HELPERS ──
function applyPalTransform() {
  document.getElementById('pal-lb-img').style.transform =
    `translate(${palPanX}px, ${palPanY}px) scale(${palScale})`;
}
 
function clampPalPan() {
  if (palScale <= 1) { palPanX = 0; palPanY = 0; return; }
  const img = document.getElementById('pal-lb-img');
  const maxX = Math.max(0, (img.offsetWidth  * palScale - window.innerWidth)  / 2);
  const maxY = Math.max(0, (img.offsetHeight * palScale - window.innerHeight) / 2);
  palPanX = Math.min(maxX, Math.max(-maxX, palPanX));
  palPanY = Math.min(maxY, Math.max(-maxY, palPanY));
}
 
function palEscHandler(e) { if (e.key === 'Escape') closePalette(); }
 
// ── OPEN ──
function openPalette(el) {
  const src = el.dataset.full || el.querySelector('img')?.src || el.src;
  const lb  = document.getElementById('pal-lightbox');
  const img = document.getElementById('pal-lb-img');
 
  // Reset state
  palScale = 1; palPanX = 0; palPanY = 0; palIsPanning = false;
  img.src = src;
  img.style.transform = 'translate(0px,0px) scale(1)';
  img.style.cursor = 'default';
 
  lb.classList.add('open');
  history.pushState({ modal: true }, '');
  document.getElementById('pal-lb-close').style.display = 'flex';
  BAG.on(document, 'keydown', palEscHandler);
 
  // ── MOUSE WHEEL ZOOM ──
  lb.onwheel = (e) => {
    e.preventDefault();
    const rect = img.getBoundingClientRect();
    const cx = e.clientX - (rect.left + rect.width  / 2);
    const cy = e.clientY - (rect.top  + rect.height / 2);
    const prev = palScale;
    palScale = Math.min(Math.max(1, palScale * (1 - e.deltaY * 0.002)), 6);
    const ratio = palScale / prev;
    palPanX = palPanX * ratio + cx * (ratio - 1);
    palPanY = palPanY * ratio + cy * (ratio - 1);
    clampPalPan();
    applyPalTransform();
    img.style.cursor = palScale > 1 ? 'grab' : 'default';
  };
 
  // ── MOUSE DRAG ──
  img.onmousedown = (e) => {
    if (palScale <= 1) return;
    e.preventDefault();
    palIsPanning = true;
    palPanStartX = e.clientX - palPanX;
    palPanStartY = e.clientY - palPanY;
    img.style.cursor = 'grabbing';
  };
  window.onmousemove = (e) => {
    if (!palIsPanning) return;
    palPanX = e.clientX - palPanStartX;
    palPanY = e.clientY - palPanStartY;
    clampPalPan();
    applyPalTransform();
  };
  window.onmouseup = () => {
    if (!palIsPanning) return;
    palIsPanning = false;
    img.style.cursor = palScale > 1 ? 'grab' : 'default';
  };
 
  // ── TOUCH PINCH + PAN ──
  img.ontouchstart = (e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      palStartDist = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
      palLastScale = palScale;
    } else if (e.touches.length === 1 && palScale > 1) {
      palIsPanning = true;
      palPanStartX = e.touches[0].clientX - palPanX;
      palPanStartY = e.touches[0].clientY - palPanY;
    }
  };
  img.ontouchmove = (e) => {
    e.preventDefault();
    if (e.touches.length === 2) {
      const newDist = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
      const prev = palScale;
      palScale = Math.min(Math.max(1, palLastScale * (newDist / palStartDist)), 6);
      const ratio = palScale / prev;
      const rect  = img.getBoundingClientRect();
      const cx = ((e.touches[0].clientX + e.touches[1].clientX) / 2) - (rect.left + rect.width  / 2);
      const cy = ((e.touches[0].clientY + e.touches[1].clientY) / 2) - (rect.top  + rect.height / 2);
      palPanX = palPanX * ratio + cx * (ratio - 1);
      palPanY = palPanY * ratio + cy * (ratio - 1);
      clampPalPan();
      applyPalTransform();
    } else if (e.touches.length === 1 && palIsPanning) {
      palPanX = e.touches[0].clientX - palPanStartX;
      palPanY = e.touches[0].clientY - palPanStartY;
      clampPalPan();
      applyPalTransform();
    }
  };
  img.ontouchend = (e) => {
    if (e.touches.length < 2) palIsPanning = false;
    if (palScale <= 1) { palScale = 1; palPanX = 0; palPanY = 0; }
    else clampPalPan();
    applyPalTransform();
  };
 
  // Backdrop click closes, image click doesn't bubble up
  img.onclick   = (e) => e.stopPropagation();
  lb.onclick    = (e) => { if (e.target === lb) closePalette(); };
}
 
// ── CLOSE ──
function closePalette() {
  const lb = document.getElementById('pal-lightbox');
  if (!lb.classList.contains('open')) return;
  lb.classList.remove('open');
  document.getElementById('pal-lb-close').style.display = 'none';
  palScale = 1; palPanX = 0; palPanY = 0; palIsPanning = false;
  window.onmousemove = null;
  window.onmouseup   = null;
  document.removeEventListener('keydown', palEscHandler);
  if (history.state?.modal) history.back();
}


BAG.on(window, 'popstate', () => {
  const lb = document.getElementById('pal-lightbox');
  if (lb?.classList.contains('open')) {
    lb.classList.remove('open');
    document.getElementById('pal-lb-close').style.display = 'none';
    palScale = 1; palPanX = 0; palPanY = 0; palIsPanning = false;
    window.onmousemove = null;
    window.onmouseup = null;
    document.removeEventListener('keydown', palEscHandler);
  }
});
  Object.assign(window, { applyPalTransform, clampPalPan, palEscHandler, openPalette, closePalette });
}
