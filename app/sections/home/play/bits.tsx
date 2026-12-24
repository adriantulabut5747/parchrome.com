// Small pieces the home page's games share.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { copyText } from '../../codm/util';

export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A key that copies text and says so on itself. */
export function Copy({ text, children, className = '' }: { text: string; children: ReactNode; className?: string }) {
  const [said, setSaid] = useState(false), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return <button type="button" className={'hh-key ' + className} onClick={() => copyText(text, () => { setSaid(true); clearTimeout(timer.current); timer.current = setTimeout(() => setSaid(false), 1600); })}><span aria-live="polite">{said ? 'Copied' : children}</span></button>;
}

/** The best score, kept in this browser. `better` says whether a new one beats the old one. */
export function useBest(key: string, better = (a: number, b: number) => a > b) {
  const [best, setBest] = useState(0); // 0: none yet
  useEffect(() => { try { setBest(Number(localStorage.getItem(key)) || 0); } catch { /* private mode */ } }, [key]);
  const tell = (n: number) => {
    if (!n || (best && !better(n, best))) return;
    setBest(n);
    try { localStorage.setItem(key, String(n)); } catch { /* private mode: it lasts for this visit */ }
  };
  return [best, tell] as const;
}

export const Streak = ({ now, best }: { now: number; best: number }) => (
  <p className="hq-streak"><span>In a row <b className="hh-num">{now}</b></span><span>Your best <b className="hh-num">{best}</b></span></p>
);
