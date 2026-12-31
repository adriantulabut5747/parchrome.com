// Dress CJ: a tap on a part of him shows every piece the six shops have for it, with its picture, price and points. What he wears is added up and kept.
import { useMemo, useState } from 'react';
import { Icon, Key, useStored } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { best, type Kind, KINDS, type Piece, PIECES, SHOPS } from './clothes';

const src = (p: Piece) => withBase(`/aaa/gta-san-andreas/wear/${p.id}.webp`), SHOP = Object.fromEntries(SHOPS.map(([id, name]) => [id, name])), BY = new Map(PIECES.map(p => [p.id, p])), usd = (n: number) => '$' + n.toLocaleString('en-US');
const SETS = [['The most sex appeal', best('looks')], ['Good for little money', best('looks', 200)], ['The most respect', best('respect')]] as const;
type Worn = Partial<Record<Kind, string>>;

export function Dress() {
  const [worn, wear] = useStored<Worn>('pc-gta-sa-wear', SETS[1][1]), [kind, setKind] = useState<Kind>('top');
  const on = KINDS.flatMap(([k]) => BY.get(worn[k] ?? '') ?? []), sum = (k: 'looks' | 'respect' | 'price') => on.reduce((n, p) => n + p[k], 0);
  const list = useMemo(() => PIECES.filter(p => p.kind === kind).sort((a, b) => b.looks - a.looks || b.respect - a.respect || a.price - b.price), [kind]), title = KINDS.find(k => k[0] === kind)![1];
  const pick = (p: Piece) => wear(w => { const { [p.kind]: was, ...rest } = w; return was === p.id ? rest : { ...rest, [p.kind]: p.id }; });
  return (
    <div className="sa-dress">
      <div className="aa-box">
        <ul className="sa-slots">{KINDS.map(([k, name]) => { const p = BY.get(worn[k] ?? ''); return <li key={k} data-k={k}><button type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{p ? <img src={src(p)} alt={p.name} decoding="async" /> : <i>Nothing</i>}<b>{name}</b></button></li>; })}</ul>
        <dl aria-live="polite"><div><dt>Sex appeal</dt><dd>+{sum('looks')}</dd></div><div><dt>Respect</dt><dd>+{sum('respect')}</dd></div><div><dt>All of it</dt><dd>{usd(sum('price'))}</dd></div></dl>
        <div className="sa-sets">{SETS.map(([name, w]) => <Key key={name} small pressed={KINDS.every(([k]) => worn[k] === w[k])} onClick={() => wear(w)}>{name}</Key>)}</div>
      </div>
      <div><h3>{title}<small>{list.length} to buy, the most sex appeal first</small></h3>
        <ul className="sa-wear" data-k={kind}>{list.map(p => { const has = worn[p.kind] === p.id; return <li key={p.id}><button type="button" className="aa-box" aria-pressed={has} aria-label={`Wear: ${p.name}, ${SHOP[p.shop]}, ${usd(p.price)}`} onClick={() => pick(p)}>
          <img src={src(p)} alt="" loading="lazy" decoding="async" />{has && <Icon n="check" />}<b>{p.name}</b><small>{SHOP[p.shop]}</small><span><em>+{p.looks}</em>{p.respect > 0 && <i>+{p.respect} respect</i>}</span><strong>{usd(p.price)}</strong></button></li>; })}</ul></div>
    </div>
  );
}
