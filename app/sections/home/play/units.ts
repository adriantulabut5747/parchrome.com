// Clash of Clans' troops and spells by the number a Copy Army link uses (public/coc-army-data.json, the Army Maker's list).
import { useEffect, useState } from 'react';
import { json, u } from '../../codm/util';

export interface Unit { id: number; name: string; space: number; img: string; pic: string }
type Raw = Omit<Unit, 'pic'>;
export interface Units { troop: Record<number, Unit>; spell: Record<number, Unit> }
let units: Units | undefined;

/** undefined until it's in (and if it fails: the names still show). */
export function useUnits() {
  const [got, setGot] = useState(units);
  useEffect(() => {
    if (units) return;
    let on = true;
    json<{ imageDir: string; troops: Raw[]; sieges: Raw[]; spells: Raw[]; eventTroops: Raw[] }>('/coc-army-data.json').then(d => {
      if (!d) return;
      const by = (list: Raw[]) => Object.fromEntries(list.map(x => [x.id, { ...x, pic: u(d.imageDir + x.img) }]));
      units = { troop: by([...d.eventTroops, ...d.sieges.map(s => ({ ...s, space: 0 })), ...d.troops]), spell: by(d.spells) };
      if (on) setGot(units);
    });
    return () => { on = false; };
  }, []);
  return got;
}
