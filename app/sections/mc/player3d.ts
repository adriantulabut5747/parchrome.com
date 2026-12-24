// The 3D player of Armor Colour, the Skin Editor and Skin Lookup: skinview3d from jsDelivr, loaded once, standing still for
// people who asked for less motion and while it is off the screen.
import { reducedMotion } from './core';

export interface Pose3d { paused: boolean; speed: number }
export interface Viewer {
  loadSkin(src: HTMLCanvasElement | string, o: object): Promise<void> | void; loadCape(src: string | null): Promise<void> | void;
  setSize(w: number, h: number): void; dispose(): void; render(): void; zoom: number; fov: number; renderPaused: boolean; animation: Pose3d | null; controls: { enableZoom: boolean };
  playerObject: { rotation: { y: number }; backEquipment: string | null; skin: Record<string, { outerLayer: { visible: boolean } }> };
}
type Lib = { SkinViewer: new (o: object) => Viewer } & Record<string, new () => Pose3d>;
declare global { interface Window { skinview3d?: Lib } }

let lib: Promise<Lib> | undefined;
const load = () => (lib ??= new Promise((ok, bad) => {
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/skinview3d@3.1.0/bundles/skinview3d.bundle.js';
  s.onload = () => ok(window.skinview3d!);
  s.onerror = () => { lib = undefined; bad(new Error('no viewer')); };
  document.head.append(s);
}));
export const pose3d = (name: string, speed = 1): Pose3d => Object.assign(new window.skinview3d![name](), { speed, paused: reducedMotion() });

/** A player in `cv`, as big as its box. `up` runs once it stands there, `failed` when it can't. Returns the clean-up. */
export function player3d(cv: HTMLCanvasElement, zoom: number, up: (v: Viewer) => void, failed: () => void) {
  const box = cv.parentElement!;
  let v: Viewer | undefined, gone = false, ro: ResizeObserver | undefined, io: IntersectionObserver | undefined;
  load().then(sv => {
    if (gone) return;
    v = new sv.SkinViewer({ canvas: cv, width: box.clientWidth, height: box.clientHeight });
    v.zoom = zoom; v.fov = 40; v.controls.enableZoom = false;
    v.animation = pose3d('IdleAnimation');
    v.playerObject.rotation.y = -0.45;
    cv.style.touchAction = 'pan-y'; // the viewer's own setting traps a phone's scrolling on the player
    up(v);
    (ro = new ResizeObserver(() => v!.setSize(box.clientWidth, box.clientHeight))).observe(box);
    (io = new IntersectionObserver(([e]) => { v!.renderPaused = !e.isIntersecting; })).observe(box);
    setTimeout(() => { if (!gone && v!.renderPaused) v!.render(); }, 400); // its first picture is the slow one: not in the middle of a scroll
  }).catch(() => { if (!gone) failed(); });
  return () => { gone = true; ro?.disconnect(); io?.disconnect(); v?.dispose(); };
}
