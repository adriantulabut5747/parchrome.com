// Small helpers shared by the Minecraft pages.
import { withBase } from '~/shell/paths';

/** A picture, file or page address from the site root, with the base path when there is one. */
export const u = (p: string) => withBase(p);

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

/** Whole days since a time, as the banners count them. */
export const daysSince = (iso: string) => Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);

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
export const nice = (t: string) => t.replace(/_standby$/, '').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
