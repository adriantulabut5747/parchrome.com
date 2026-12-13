// The CoC card bar's like and share keys, as the Clash Royale decks use them.
// Likes: Firestore layoutLikes/<doc>, one counts map keyed by CR.key (same rule as the CoC cards); this browser's own likes
// in localStorage. Share: phones = the share sheet; a computer = the CoC cards' panel (copy link + 4 apps).
import { useEffect, useRef, useState } from 'react';
import * as CR from './core';

// Lucide flame (ISC)
const FLAME = <svg viewBox="0 0 24 24" className="crd-flame" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>;

export interface Likes { counts: Record<string, number>; liked: Set<string>; busy: Set<string>; toggle: (k: string, el: HTMLElement) => void }

export function useLikes(doc: string, _ready?: boolean): Likes {
  const LIKED = 'parchrome_liked_' + doc;
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const docP = useRef<Promise<any> | null>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  useEffect(() => {
    try { setLiked(new Set(JSON.parse(localStorage.getItem(LIKED) || '[]'))); } catch { /* none */ }
    const p = (docP.current = CR.firestore().then(db => db.collection('layoutLikes').doc(doc)));
    p.catch(() => {});
    let on = true;
    p.then(d => d.get())
      .then(snap => { if (on) setCounts(c => ({ ...((snap.exists && snap.data().counts) || {}), ...c })); })
      .catch(() => {});
    return () => { on = false; };
  }, [doc]); // eslint-disable-line react-hooks/exhaustive-deps

  const save = (s: Set<string>) => { try { localStorage.setItem(LIKED, JSON.stringify([...s])); } catch { /* private mode */ } };
  const toggle = (k: string, el: HTMLElement) => {
    const on = !liked.has(k);
    const delta = on ? 1 : -1;
    const next = new Set(liked);
    if (on) next.add(k); else next.delete(k);
    setLiked(next);
    save(next);
    setCounts(c => ({ ...c, [k]: Math.max(0, (c[k] || 0) + delta) }));
    if (on) { el.classList.remove('just-liked'); void el.offsetWidth; el.classList.add('just-liked'); }
    setBusy(b => new Set(b).add(k));
    (docP.current || Promise.reject(new Error('no store')))
      .then(d => d.set({ counts: { [k]: (window as any).firebase.firestore.FieldValue.increment(delta) } }, { merge: true })) // eslint-disable-line @typescript-eslint/no-explicit-any
      .catch(() => {
        // write failed: put it back
        setLiked(l => { const b = new Set(l); if (on) b.delete(k); else b.add(k); save(b); return b; });
        setCounts(c => ({ ...c, [k]: Math.max(0, (c[k] || 0) - delta) }));
      })
      .finally(() => setBusy(b => { const n = new Set(b); n.delete(k); return n; }));
  };
  return { counts, liked, busy, toggle };
}

/** The flame: this browser's like + everyone's count. */
export function LikeKey({ likes, k }: { likes: Likes; k: string }) {
  const n = likes.counts[k] || 0;
  const on = likes.liked.has(k);
  return (
    <button type="button" className={'crd-key crd-like' + (on ? ' is-liked' : '')} data-act="like" data-key={k} aria-pressed={on} disabled={likes.busy.has(k)}
      title={(on ? 'Unlike this deck' : 'Like this deck') + (n > 0 ? ` (${CR.num(n)})` : '')} onClick={e => likes.toggle(k, e.currentTarget)}>
      {FLAME}<span>{n > 0 ? CR.num(n) : ''}</span>
    </button>
  );
}

export function useShare() {
  const [at, setAt] = useState<string | null>(null); // the deck the panel sits in (it stays there, shut, after closing)
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState({ url: '', title: '' });
  const [said, setSaid] = useState('Copy link');
  const close = () => setOpen(false);
  useEffect(() => {
    if (!open) return;
    const click = (e: MouseEvent) => !(e.target as Element).closest?.('.crd-sp, [data-act=share]') && close();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('click', click);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key); };
  }, [open]);
  return {
    at, open, link, said, setSaid, close,
    isOpen: (k: string) => open && at === k,
    /** a new list: the panel goes with the old cards */
    reset: () => { setAt(null); setOpen(false); },
    toggle: (k: string, url: string, title: string) => {
      if (CR.touch() && navigator.share) return void navigator.share({ title, url }).catch(() => {});
      if (open && at === k) return close();
      setLink({ url, title });
      setSaid('Copy link');
      setAt(k);
      setOpen(true);
    },
  };
}

const brand = (n: string, d: string) => <svg viewBox="0 0 24 24" className={'crd-brand crd-brand--' + n} aria-hidden="true"><path d={d} /></svg>;
const FB = 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z';
const X = 'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z';
const REDDIT = 'M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z';
const WA = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';

/** The panel under a deck's share key on a computer. */
export function SharePanel({ share }: { share: ReturnType<typeof useShare> }) {
  const u = encodeURIComponent(share.link.url);
  const t = encodeURIComponent(share.link.title);
  return (
    <div className="crd-sp" hidden={!share.open} role="menu" data-link={share.link.url}
      onClick={e => {
        const c = (e.target as Element).closest('[data-to=copy]');
        if (!c) return share.close();
        e.stopPropagation();
        navigator.clipboard?.writeText(share.link.url).then(() => share.setSaid('Link copied'), () => share.setSaid('Copy failed'));
      }}>
      <button type="button" role="menuitem" data-to="copy"><svg viewBox="0 0 24 24" className="crd-ico" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg><span>{share.said}</span></button><hr />
      <a role="menuitem" target="_blank" rel="noopener noreferrer" data-to="facebook" href={'https://www.facebook.com/sharer/sharer.php?u=' + u}>{brand('facebook', FB)}Facebook</a>
      <a role="menuitem" target="_blank" rel="noopener noreferrer" data-to="x" href={'https://x.com/intent/post?url=' + u + '&text=' + t}>{brand('x', X)}X</a>
      <a role="menuitem" target="_blank" rel="noopener noreferrer" data-to="reddit" href={'https://www.reddit.com/submit?url=' + u + '&title=' + t}>{brand('reddit', REDDIT)}Reddit</a>
      <a role="menuitem" target="_blank" rel="noopener noreferrer" data-to="whatsapp" href={'https://wa.me/?text=' + encodeURIComponent(share.link.title + ' ' + share.link.url)}>{brand('whatsapp', WA)}WhatsApp</a>
    </div>
  );
}
