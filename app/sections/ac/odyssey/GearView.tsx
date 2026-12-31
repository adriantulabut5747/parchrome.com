// One weapon or armor set in full: the picture with what it does and its numbers, the five pieces of a set, and every step with its map.
import { withBase } from '~/shell/paths';
import { Icon, Section, to, useTicks } from '~/sections/aaa';
import type { Hunt } from '../Trail';
import { KITS } from './full';
import { Ico } from './Ico';
import { picsOf, Rows, src, type Pics, type Row } from './Rows';

const at = '/assassins-creed/odyssey/';
/** A step that belongs to another page: its name there. */
const HOME = [['cult-', 'cult-hunter', 'the Cult Hunter'], ['myth-', 'monsters', 'Monsters'], ['beast-', 'monsters', 'Monsters']] as const;
/** Who drops these is a turn of the story: a covered picture in place of the map. */
const COVERED: Pics = Object.fromEntries(['diona', 'pausanias', 'deimos', 'ghost'].map(x => ['cult-' + x, picsOf('cover-' + x)]));
const rowsOf = (h: Hunt): Row[] => h.legs.map(l => { const home = HOME.find(([start]) => l.id.startsWith(start)); return {
  id: l.id, name: l.name, group: '', sub: l.where, tag: l.power ? `Level ${l.power}` : undefined, what: l.how, at: l.at && { id: l.at[0], at: l.at[1], by: l.at[2], title: l.name },
  more: home && <a {...to(at + home[1] + '#' + l.id)}>Open in {home[2]}<Icon n="go" /></a>, ...KITS[h.id].more?.[l.id] }; });

export function GearView({ h }: { h: Hunt }) {
  const t = useTicks(), k = KITS[h.id], has = (x: { leg: string }) => !!x.leg && t.has(x.leg), rows = rowsOf(h), pics = { ...Object.fromEntries(rows.map(r => [r.id, picsOf(r.id)])), ...COVERED };
  const img = (f: string) => { const [file, alt] = picsOf('kit-' + f)[0]; return <img key={file} src={withBase(src(file))} alt={alt} decoding="async" />; };
  return (
    <>
      <Section id="way" title={h.name} sub={h.when}>
        <div className="aa-box ac-weapon ac-od-kit" data-set={k.pieces && k.pics.length}>
          {k.pics.length > 1 ? <div className="ac-weapon-two">{k.pics.map(img)}</div> : img(k.pics[0])}
          <div className="ac-weapon-t"><h3>What it does</h3><p>{k.does}</p>{h.tip && <p>{h.tip}</p>}
            <table><tbody>{k.stats.map(([name, value]) => <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>)}</tbody></table>
            {k.note && <p className="ac-weapon-note">{k.note}</p>}</div>
        </div>
      </Section>
      {k.pieces && <Section id="pieces" title="The five pieces" sub="What each one gives by itself, and its armor at level 99.">
        <ul className="ac-parts">{k.pieces.map(x => <li key={x.id} className="aa-box" data-done={has(x) || undefined}><Ico id={x.id} /><h3>{x.name}</h3>{x.fx && <p className="ac-od-fx">{x.fx}</p>}<p>{has(x) ? 'You have it' : `Armor ${x.armor.toLocaleString('en-US')}`}</p></li>)}</ul>
      </Section>}
      <Section id="steps" title="How to get it"><Rows key={h.id} list={rows} pics={pics} what="steps" tick="Done" /></Section>
    </>
  );
}
