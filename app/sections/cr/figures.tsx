// The characters the lobby and the tools share: each stands in a window on a ground of their own colour.
import type { ReactNode } from 'react';
import { img } from './core';

const WIN = import.meta.glob<string>('./art/win/*.webp', { eager: true, query: '?url&no-inline', import: 'default' });
/** The ground: its light, then its shade. */
const GROUND: Record<number, [string, string]> = {
  26000003: ['#7a5a34', '#20170d'], 26000004: ['#5a3a74', '#191022'], 26000006: ['#7d3b38', '#220f0f'], 26000009: ['#5e4a63', '#1b161e'], 26000020: ['#566a4e', '#161c14'], 26000021: ['#8a4a30', '#26140e'],
  26000024: ['#7a6230', '#211a0e'], 26000028: ['#54487c', '#191628'], 26000029: ['#8a3f24', '#26110a'], 26000032: ['#7a4d2e', '#20150d'], 26000033: ['#2f6b8f', '#0f1c28'], 26000036: ['#7d6134', '#21190e'],
  26000047: ['#3f6488', '#111b26'], 26000051: ['#83602f', '#231a0d'], 26000055: ['#3f4d75', '#121725'], 26000056: ['#3a6ba0', '#101d2c'], 26000058: ['#3f6f86', '#111e25'], 26000059: ['#7d4659', '#23141b'],
  26000060: ['#3f6b58', '#111d18'], 26000067: ['#7d3b8d', '#210f27'], 26000085: ['#2f6a86', '#0f1d27'], 26000096: ['#5c6a34', '#191d0f'], 26000097: ['#3f6d3a', '#121e10'], 26000101: ['#80522e', '#22160d'],
  26000103: ['#7d3a4b', '#210f14'], 26000107: ['#2f5a8c', '#0f1a2a'], 27000002: ['#3c6790', '#111b27'], 27000008: ['#4a6a7d', '#141d24'], 27000013: ['#4c5a3b', '#161b12'], 28000004: ['#4a6d35', '#141d10'], 28000010: ['#5b3f85', '#170f24'],
};
export const figure = (id: number) => WIN[`./art/win/${id}.webp`] as string | undefined;

/** One character in their window. A card with no cut-out stands there itself, an empty window is a place that waits. */
export function Fig({ id, className = '', children }: { id?: number; className?: string; children?: ReactNode }) {
  const pic = id == null ? undefined : figure(id), [a, b] = (id != null && GROUND[id]) || ['#33405a', '#14171f'];
  return (
    <span className={`ry-fig ${className}${id != null && !pic ? ' is-card' : ''}`} style={{ background: `radial-gradient(75% 60% at 50% 42%, ${a}, ${b})` }}>
      {id != null && <img src={pic ?? img(id)} alt="" width="560" height="550" loading="lazy" decoding="async" />}{children}
    </span>
  );
}
