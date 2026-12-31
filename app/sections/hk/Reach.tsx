// "What can I reach now?" on the map: tick what you have, or read it from your save, and what is out of reach goes faint.
// The ticks are the same everywhere, and what each place asks is in open.json, as in Where to Go Next.
import { useMemo, useRef, useState } from 'react';
import { Icon, Key, useStored, useTicks } from '~/sections/aaa';
import type { Which } from './data';
import { Art } from './HkPage';
import { act, KINDS, PINS } from './mapData';
import { pinArt } from './more';
import { GATES, GOALS, isOpen, SIMPLE, STEPS, type Needs } from './open';
import needs from './open.json';

export const NEEDS: Needs = { ...(needs as Needs), ...STEPS };
export const NAMES: Record<string, string> = { act2: 'Act 2', act3: 'Act 3', 'dream-nail-2': 'Awoken Dream Nail' };
/** The kinds of places that are worth a trip. */
export const PLACES: Record<Which, typeof PINS.hk> = { hk: PINS.hk.filter(p => GOALS.hk.includes(p.kind)), ss: PINS.ss.filter(p => GOALS.ss.includes(p.kind)) };

/** What the visitor has. A place of an act that is ticked says they got there. */
export function useHas(w: Which) {
  const t = useTicks(), [key, setKey] = useStored<boolean | null>('pc-hk-simple', null), hk = w === 'hk';
  const third = !hk && ((t.has('ss-boss-silk') && t.has('ss-wish-silk-soul')) || PLACES.ss.some(p => act(p) === 'Act 3' && t.has(p.id))), second = !hk && (third || t.has('act-2') || t.has('ss-boss-last-judge') || t.has('ss-boss-phantom') || PLACES.ss.some(p => act(p) === 'Act 2' && t.has(p.id)));
  const has = (id: string) => (id === 'act2' ? second : id === 'act3' ? third : id === 'simple' ? key ?? SIMPLE.some(t.has) : t.has(id));
  return { t, has, second, third, setKey, /** All that decides which places are open. */ own: GATES[w].map(g => +!!has(g.id)).join('') + second + third };
}

export function useReach(w: Which) {
  const { t, has, own, setKey } = useHas(w), [on, set] = useStored('pc-hk-reach', false), pick = useRef<HTMLInputElement>(null), [said, say] = useState('');
  const away = useMemo(() => {
    if (!on) return undefined;
    const shut = new Set(PLACES[w].filter(p => !isOpen(NEEDS[p.id].n, has)).map(p => p.id));
    // benches, stations, shops and the like have no row of their own: they are open once anything in their area is
    const area = new Map<unknown, boolean>(); for (const p of PLACES[w]) area.set(p.also, area.get(p.also) || !shut.has(p.id));
    for (const p of PINS[w]) if (!NEEDS[p.id] && (area.get(p.also) === false || (p.needs === 'Tram Pass.' && !has('tram')))) shut.add(p.id);
    return shut;
  }, [on, w, own]); // eslint-disable-line react-hooks/exhaustive-deps
  const load = async (file?: File) => {
    if (!file) return;
    try {
      const [{ readSave }, { check }] = await Promise.all([import('./saveReader'), import('./check')]), save = readSave(new Uint8Array(await file.arrayBuffer()));
      if (save.game !== w) say(w === 'hk' ? 'This is a Silksong save. Switch the map to Silksong first.' : 'This is a Hollow Knight save. Switch the map to Hollow Knight first.');
      else { const { done } = check(save); t.add(done); set(true); say(`${done.length} things ticked from your save.`); }
    } catch { say('This file is not a save from this game. Pick user1.dat, user2.dat, user3.dat or user4.dat.'); }
    if (pick.current) pick.current.value = '';
  };
  const art = (id: string) => { const p = PINS[w].find(x => x.id === id); return p && (pinArt(p) ?? KINDS[w].find(k => k.id === p.kind)?.icon?.match(/([^/]+)\.webp$/)?.[1]); };
  const ui = (
    <div className="hk-reach">
      <p>Tick what you have. Places you can’t get to yet go faint on the map.</p>
      <Key icon="check" pressed={on} onClick={() => set(!on)}>Fade what I can’t reach</Key>
      <ul>{GATES[w].map(g => { const p = PINS[w].find(x => x.id === g.id), a = g.art ?? art(g.id), have = !!has(g.id), act = g.id.startsWith('act'); return (
        <li key={g.id}><button type="button" aria-pressed={have} onClick={() => { if (g.id === 'simple') setKey(!have); else if (act) { if (g.id === 'act2') t.toggle('act-2'); else (have ? t.remove : t.add)(['ss-boss-silk', 'ss-wish-silk-soul']); } else t.toggle(g.id); if (!on) set(true); }}>
          {a ? <Art id={a} className="" /> : <i>{g.id === 'act2' ? 'II' : g.id === 'act3' ? 'III' : ''}</i>}<span>{g.name ?? NAMES[g.id] ?? p?.name ?? g.id}</span><Icon n="check" /></button></li>); })}</ul>
      <h3>Or let your save do it</h3>
      <p>On PC, pick your save file. It is read on this device and never uploaded.</p>
      <input ref={pick} type="file" accept=".dat" hidden onChange={e => load(e.target.files?.[0])} /><Key icon="file" onClick={() => pick.current!.click()}>Pick my save file</Key>
      <p role="status">{said}</p>
    </div>
  );
  return { away, ui };
}
