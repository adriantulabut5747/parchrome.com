// Small helpers shared by the Minecraft pages.
import { withBase } from '~/shell/paths';

/** A picture, file or page address from the site root, with the base path when there is one. */
export const u = (p: string) => withBase(p);

// drawn like the game's own inventory, from its textures: the 26.4 blocks public/minecrafticons lacks, and the ones it
// shows from behind or flat (stairs, gates, wool, furnaces)
const NEW_ICONS = import.meta.glob<string>('./icons/*.png', { eager: true, query: '?no-inline', import: 'default' });
/** An item's inventory picture. */
export const itemPic = (id: string) => NEW_ICONS[`./icons/${id}.png`] ?? u(`/minecrafticons/items/${id}.png`);

/** A JSON file: one download per visit, shared by every page that reads it. Rejects when it fails. */
export function json<T>(url: string): Promise<T> {
  const full = url.startsWith('/') ? u(url) : url;
  const get = window.pcJSON ? window.pcJSON(full) : fetch(full).then(r => (r.ok ? r.json() : Promise.reject(r.status)));
  return get as Promise<T>;
}

export interface Version { id: string; type: string; releaseTime: string }
export interface Manifest { latest: { release: string; snapshot: string }; versions: Version[] }
/** Mojang's version list (piston-meta): the banners' versions and the lobby's release timeline. */
export const manifest = () => json<Manifest>('https://piston-meta.mojang.com/mc/game/version_manifest_v2.json');


/** Copies text. Resolves when it worked, rejects when it didn't. */
export function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  // http:// (local preview) has no async clipboard: fall back to a textarea.
  return new Promise((ok, bad) => {
    const t = document.createElement('textarea');
    t.value = text;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    try { if (document.execCommand('copy')) ok(); else bad(); } catch (e) { bad(e); }
    t.remove();
  });
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const pen = (w: number) => 2 ** w - 1;
/** "diamond_pickaxe" -> "Diamond Pickaxe" */
export const nice = (t: string) => t.replace(/_standby$/, '').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).replace(/ (On A|And|Of) /g, w => w.toLowerCase());
