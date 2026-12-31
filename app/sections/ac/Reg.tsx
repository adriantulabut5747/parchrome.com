// One region of a level planner, with its tick and the level or power it asks for.
import { withBase } from '~/shell/paths';
import { Icon, useTicks } from '~/sections/aaa';

export function Reg({ id, name, what, note, need, unit, mine, top, wait, pic }: { id: string; name: string; what: string; note?: string; /** 0 = any. */ need: number; /** "level" */ unit: string; /** Yours. */ mine: number; top?: boolean; wait?: boolean; pic?: string }) {
  const t = useTicks(), done = t.has(id);
  return (
    <li className="ac-reg" data-top={top || undefined} data-wait={wait || undefined} data-done={done || undefined}>
      {pic && <img src={withBase(pic)} alt="" loading="lazy" decoding="async" />}
      <button type="button" className="aa-tick" aria-pressed={done} aria-label={`Finished: ${name}`} onClick={() => t.toggle(id)}><Icon n="check" /></button>
      <div><h3>{name}{top && <small>Go here next</small>}</h3><p>{what}</p>{note && <p className="ac-reg-n">{note}</p>}</div>
      <span><b>{need || 'Any'}</b><small>{wait && need ? `${need - mine} above you` : unit}</small></span>
    </li>
  );
}
