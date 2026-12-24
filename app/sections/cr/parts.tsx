// Small pieces every Clash Royale page uses.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { copyDeck, copyLink, src, type Deck } from './core';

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

/** The window a data file covers + how long ago it ended, for the Golden Knight's lines: " on Oct 29–30 (2 weeks ago)". */
export function when(from: string, to: string) {
  const f = new Date(from);
  const t = new Date(to);
  const md = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', o);
  const span =
    md(f, { month: 'short', day: 'numeric' }) === md(t, { month: 'short', day: 'numeric' })
      ? md(t, { month: 'short', day: 'numeric' })
      : f.getMonth() === t.getMonth()
        ? `${md(f, { month: 'short', day: 'numeric' })}–${md(t, { day: 'numeric' })}`
        : `${md(f, { month: 'short', day: 'numeric' })} – ${md(t, { month: 'short', day: 'numeric' })}`;
  // calendar days / weeks (weeks start Monday), not 24-hour blocks: Oct 30 seen on Nov 13 = "2 weeks ago"
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const monday = (d: Date) => new Date(day(d).setDate(d.getDate() - ((d.getDay() + 6) % 7)));
  const now = new Date();
  const days = Math.round((+day(now) - +day(t)) / 864e5);
  const weeks = Math.round((+monday(now) - +monday(t)) / 6048e5);
  const ago = days < 1 ? 'today' : days < 2 ? 'yesterday' : weeks < 1 ? 'this week' : weeks < 2 ? 'last week' : `${weeks} weeks ago`;
  return ` on ${span} (${ago})`;
}

/** The days the numbers cover: "October 29 and 30". */
export function days({ from, to, updated }: { from?: string; to?: string; updated: string }) {
  const a = new Date(from || updated), b = new Date(to || updated), d = (t: Date) => t.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  if (d(a) === d(b)) return d(b);
  return `${d(a)} ${+b - +a < 1.5 * 864e5 ? 'and' : 'to'} ${a.getMonth() === b.getMonth() ? b.getDate() : d(b)}`;
}

/** "Updated Oct 30" */
export const updated = (iso: string) => 'Updated ' + new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

/** The 95% margin of a win rate and its verdict on the deck's top edge (normal approximation). */
export function verdict(winRate: number, games: number) {
  const margin = 196 * Math.sqrt((winRate / 100) * (1 - winRate / 100) / games);
  return { margin, verdict: winRate - margin > 50 ? 'win' : winRate + margin < 50 ? 'loss' : 'flip' };
}
