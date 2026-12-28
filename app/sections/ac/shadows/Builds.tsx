// Builds: pick the hero and how you fight. The set, where each piece comes from (ticks shared with Legendary Gear), the skills and the video.
import { Icon, Section, Steps, to, useStored, useTicks, VideoAt } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { AcPage } from '../core';
import { BUILDS } from './sets';

const HEROES = [['Naoe', 5, 'Shinobi. Quick, quiet, dies fast'], ['Yasuke', 2, 'Samurai. Slow, loud, hard to kill']] as const;
export function Builds() {
  const [id, save] = useStored('pc-aaa-ac-sh-build', BUILDS[0].id), t = useTicks(), b = BUILDS.find(x => x.id === id) ?? BUILDS[0], have = t.count(b.pieces.map(p => p.gear.id));
  return (
    <AcPage game="shadows" checked="2026-12-28" title="Builds" art={6} at="50% 40%" noButtons noSpoilers intro="Six tested sets for Naoe and Yasuke: what to wear, what to learn, how to fight, and where every piece is."
      sources={BUILDS.filter((x, i) => BUILDS.findIndex(y => y.href === x.href) === i).map(x => [`${x.by}, ${x.name}`, x.href] as const)}>
      <Section id="pick" title="How do you want to play?">
        <div className="ac-heroes">{HEROES.map(([hero, pic, line]) => (
          <div key={hero} className="aa-box" data-on={b.hero === hero || undefined}>
            <img src={withBase(`/aaa/home/shadows/${pic}.webp`)} alt="" decoding="async" /><div><h3>{hero}</h3><p>{line}</p></div>
            <ul>{BUILDS.filter(x => x.hero === hero).map(x => <li key={x.id}><button type="button" aria-pressed={x.id === b.id} onClick={() => save(x.id)}><b>{x.style}</b><small>{x.name}</small></button></li>)}</ul>
          </div>))}</div>
      </Section>
      <Section id="set" title={b.name} sub={b.why}>
        <div className="ac-build" aria-live="polite">
          <div>
            <p className="ac-build-n"><b>You have {have} of {b.pieces.length}</b><span>{b.stage}</span></p>
            <ul className="ac-pieces">{b.pieces.map(({ slot, gear: g, engrave }) => { const on = t.has(g.id); return (
              <li key={g.id} data-done={on || undefined}><button type="button" className="aa-tick" aria-pressed={on} aria-label={`Got it: ${g.name}`} onClick={() => t.toggle(g.id)}><Icon n="check" /></button>
                <div><small>{slot}</small><h3>{g.name}</h3><p>{g.perk}</p>{engrave && <p className="ac-engrave"><b>Engrave</b> {engrave}</p>}</div>
                <a {...to(`/assassins-creed/shadows/legendary-gear#${g.id}`)}>{g.kind === 'quest' || g.kind === 'chest' ? g.region || 'Main story' : g.from}<Icon n="go" /></a></li>); })}</ul>
          </div>
          <div className="ac-build-side">
            {b.clip && <div className="aa-box"><VideoAt key={b.id} {...b.clip} /></div>}
            <div className="aa-box ac-skills"><h3>What to learn</h3><dl>{b.skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
            <div className="aa-box ac-skills"><h3>How to fight</h3><Steps steps={b.fight} /></div>
          </div>
        </div>
      </Section>
    </AcPage>
  );
}
