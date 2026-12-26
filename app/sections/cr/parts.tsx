// Small pieces every Clash Royale page uses.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { copyDeck, copyLink, src, type Card, type Deck } from './core';
import { Icon } from './icons';
import { BALANCE } from './season';

/** A card picture with its rarity rim (and evo / hero glow). */
export function CardImg({ id, evo, alt = '', w, h, lazy = true, async: dec = true }: { id: number; evo?: number; alt?: string; w: number; h: number; lazy?: boolean; async?: boolean }) {
  return <img {...src(id, evo)} alt={alt} width={w} height={h} loading={lazy ? 'lazy' : undefined} decoding={dec ? 'async' : undefined} />;
}

/** The key after a long list. The styles cut the list on phones while the key is there; a computer never sees it. */
export function Rest({ children }: { children: ReactNode }) {
  const [all, setAll] = useState(false);
  return all ? null : <button type="button" className="ry-key ry-rest" onClick={() => setAll(true)}>{children}</button>;
}

/** "Link copied" / "Copy failed" for 1.6 s on a key, then its own label again. */
export function useSaid(): [string | null, (s: string) => void] {
  const [said, setSaid] = useState<string | null>(null);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  return [said, (s: string) => { setSaid(s); clearTimeout(t.current); t.current = setTimeout(() => setSaid(null), 1600); }];
}

/** A Copy deck key: phones open the game, a computer copies the link (and says so on the key). */
export function CopyKey({ deck, tower, className, children, id, copyKey, title = 'Open this deck in Clash Royale', act, dataKey, label }: {
  deck: Deck; tower?: number; className: string; children: ReactNode; id?: string; copyKey?: string; title?: string | null; act?: string; dataKey?: string; label?: string;
}) {
  const [said, say] = useSaid();
  return (
    <a
      className={className}
      id={id}
      data-act={act}
      data-key={dataKey}
      data-copy={copyKey}
      data-said={said ? '' : undefined}
      aria-label={said ? undefined : label}
      href={copyLink(deck, tower)}
      rel="noopener"
      title={title ?? undefined}
      onClick={e => { e.preventDefault(); copyDeck(deck, tower, say); }}
    >
      {said ?? children}
    </a>
  );
}

const AGO = new Intl.RelativeTimeFormat('en-US');
/** "updated 2 hours ago": how fresh the numbers are, for the end of a sentence. */
export function updated(f: { updated: string }) {
  const h = (Date.now() - Date.parse(f.updated)) / 36e5;
  const [n, unit] = h < 1 ? [h * 60, 'minute' as const] : h < 48 ? [h, 'hour' as const] : h < 336 ? [h / 24, 'day' as const] : [h / 168, 'week' as const];
  return 'updated ' + AGO.format(-Math.max(1, Math.floor(n)), unit).replaceAll(' ', '\u00a0');
}

/** The same, and an honest word when the cards have changed since: "updated 3 weeks ago, before the December 8 balance changes". */
export const counted = (f: { to?: string; updated: string }) =>
  updated(f) + (Date.parse(f.to || f.updated) < Date.parse(BALANCE.day) ? `, before the ${BALANCE.date.replace(' ', '\u00a0')} balance changes` : '');

/** The 95% margin of a win rate and its verdict on the deck's top edge (normal approximation). */
export function verdict(winRate: number, games: number) {
  const margin = 196 * Math.sqrt((winRate / 100) * (1 - winRate / 100) / games);
  return { margin, verdict: winRate - margin > 50 ? 'win' : winRate + margin < 50 ? 'loss' : 'flip' };
}

/** Two points off even is a deck or a card that wins or loses for real, not by luck. */
export const tone = (w: number) => (w >= 52 ? 'is-up' : w <= 48 ? 'is-down' : undefined);

/** Raised key = picked, the rest are sunken. */
export const Tabs = <T extends string>({ label, items, value, on, className = '' }: { label: string; items: readonly (readonly [T, ReactNode])[]; value: T; on: (v: T) => void; className?: string }) => (
  <div className={'ry-tabs ' + className} role="group" aria-label={label}>{items.map(([k, t]) => <button key={k} type="button" aria-pressed={k === value} onClick={() => on(k)}>{t}</button>)}</div>
);

/** "Evo Knight", "Hero Giant", "Zap". */
export const cardName = (byId: Map<number, Card>, id: number, evo?: number) => (evo === 1 ? 'Evo ' : evo === 2 ? 'Hero ' : '') + (byId.get(id)?.name || 'Card');

/** The notes under a list of numbers, folded away. */
export const How = ({ title = 'How this is counted', line, children }: { title?: string; line: string; children: ReactNode }) => (
  <details className="rd-how ry-box">
    <summary><span><b>{title}</b>{line}</span><Icon d="down" /></summary>
    <ul>{children}</ul>
  </details>
);
