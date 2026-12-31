// Your level, kept once for the Cult Hunter, Builds and Level and Money.
import type { ReactNode } from 'react';
import { Key, useStored } from '~/sections/aaa';

export const MAX = 99;
export const useLevel = () => { const [level, save] = useStored('pc-aaa-ac-od-level', 14); return [level, (n: number) => save(Math.min(MAX, Math.max(1, Math.round(n) || 1)))] as const; };
export function Level({ children }: { /** What stands beside it. */ children?: ReactNode }) {
  const [level, set] = useLevel();
  return (
    <div className="aa-box ac-you">
      <div className="ac-you-level"><label htmlFor="level">Your level</label>
        <div><Key icon="minus" label="One less" onClick={() => set(level - 1)}>{null}</Key><input id="level" inputMode="numeric" value={level} onChange={e => set(+e.target.value.replace(/\D/g, '').slice(0, 2))} /><Key icon="plus" label="One more" onClick={() => set(level + 1)}>{null}</Key></div>
        <input type="range" min={1} max={MAX} value={level} aria-label="Your level" onChange={e => set(+e.target.value)} style={{ '--at': `${((level - 1) / (MAX - 1)) * 100}%` } as React.CSSProperties} />
      </div>
      {children}
    </div>
  );
}
