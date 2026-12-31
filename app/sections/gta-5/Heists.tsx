// The heist planner: pick a plan and a crew for each of the five heists and see what everyone takes home. A crew member who
// lived through one heist is better in the next, so the planner keeps all five together (on the device).
import { Fragment, useState } from 'react';
import { Fold, Icon, Key, Sheet, Spoiler, to, useStored, VideoAt, Section } from '~/sections/aaa';
import { Face, Ico } from './bits';
import { clip, goldClip, LOUD } from './clips';
import { GtaPage } from './GtaPage';
import type { Who } from './missionGoals';
import { Goals } from './Missions';
import { STORY_GOLD } from './missionGoals';
import { missionPic, SETUP } from './missionPics';
import { g } from './Place';
import { CREW, HEISTS, levelName, member, work, type Heist, type Job, type Member, type Pick, type Result } from './heistMath';

const SOURCES = [
  ['The game’s own scripts: crew, cuts, skills', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GTA Wiki: The Jewel Store Job', 'https://gta.wiki/w/The_Jewel_Store_Job'], ['GTA Wiki: The Paleto Score', 'https://gta.wiki/w/The_Paleto_Score'], ['GTA Wiki: The Bureau Raid', 'https://gta.wiki/w/The_Bureau_Raid'], ['GTA Wiki: The Big Score', 'https://gta.wiki/w/The_Big_Score_(GTA_V)'], ['GTA BOOM: heists guide', 'https://www.gtaboom.com/GTA_5_Heists_Guide_(Story_Mode)'], ['GTABase: pictures of the missions', 'https://www.gtabase.com/grand-theft-auto-v/missions/'],
] as const;
type Picks = Record<string, Pick>;
const cash = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const best = (h: Heist): Pick => ({ plan: h.plan, crew: h.best });

/** All five in the order of the story: who lived through one is better in the next, who died is gone. */
function runAll(picks: Picks) {
  const used = new Set<string>(), gone = new Map<string, string>(), out: Record<string, { res: Result; pick: Pick; used: Set<string>; gone: Map<string, string> }> = {};
  for (const h of HEISTS) {
    const plan = h.plans.find(p => p.id === picks[h.id]?.plan) ?? h.plans[0], crew = plan.slots.map((s, i) => { const id = picks[h.id]?.crew[i] ?? ''; return id && !gone.has(id) && member(id).job === s.job ? id : ''; });
    const pick = { plan: plan.id, crew }, res = work(h, pick, used);
    out[h.id] = { res, pick, used: new Set(used), gone: new Map(gone) };
    for (const id of crew) if (id) { if (res.dead.includes(id)) { gone.set(id, h.name); used.delete(id); } else used.add(id); }
  }
  return out;
}

const Skills = ({ m }: { m: Member }) => <dl className="g5-skill">{m.skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd aria-label={v + ' of 100'}><i style={{ width: v + '%' }} /></dd></div>)}</dl>;
const Level = ({ n }: { n: number }) => <span className={'g5-lv is-' + Math.min(2, n)}><i /><i /><i />{levelName(n)}</span>;
const JOBS: [Job, string, string][] = [['gunman', 'Gunmen', 'Only needed where bullets fly. A weak one can die, and a dead one costs half of his cut on top.'], ['hacker', 'Hackers', 'Rickie does the job for a fraction of the price.'], ['driver', 'Drivers', 'The one place where a weak pick costs you half of the last heist.']];

/** The mission that each plan plays, for its gold medal goals. */
const GOLD: Record<string, string> = { smart: 'jh2', loud: 'jh2', freighter: 'dh2a', offshore: 'dh2b', one: 'rh2', roof: 'ah3b', fire: 'ah3a', obvious: 'fh2b', subtle: 'fh2a' };

/** The picture of each heist and of each plan. */
const COVER: Record<string, string> = { jewel: 'jh1', dock: 'dh1', paleto: 'rh2', bureau: 'ah1', big: 'fh1' }, SHOT: Record<string, string> = { ...GOLD, loud: 'jh2b' };
const film = (id: string, name: string) => (id === 'loud' ? clip(LOUD, name) : goldClip(GOLD[id], name)!);

/** The page opens on the best crews, so there is something to look at and to change. */
const BEST: Picks = Object.fromEntries(HEISTS.map(x => [x.id, best(x)]));

export function Heists() {
  const [picks, save] = useStored<Picks>('pc-aaa-gta-5-heists', BEST), [at, go] = useState(HEISTS[0].id), [slot, setSlot] = useState(-1);
  const all = runAll(picks), h = HEISTS.find(x => x.id === at)!, { res, pick, used, gone } = all[h.id], plan = h.plans.find(p => p.id === pick.plan)!, n = HEISTS.indexOf(h);
  const set = (p: Pick) => save(v => ({ ...v, [h.id]: p }));
  const choose = (id: string) => { set({ plan: pick.plan, crew: plan.slots.map((_, i) => (i === slot ? id : pick.crew[i] === id ? '' : pick.crew[i])) }); setSlot(-1); };
  const isBest = pick.plan === h.plan && h.best.every((id, i) => pick.crew[i] === id);
  const paid = HEISTS.filter(x => x.pays), full = paid.filter(x => all[x.id].res.ready), sum = (who: string) => full.reduce((s, x) => s + (all[x.id].res.lines.find(l => l.who === who)?.money ?? 0), 0);
  const job = slot >= 0 ? plan.slots[slot]?.job : undefined, options = CREW.filter(c => c.job === job && c.from <= n);
  return (
    <GtaPage pic="heists" at="50% 24%" checked="2026-12-30" title="Heist planner" intro="Pick a plan and a crew, and see to the dollar what Michael, Franklin and Trevor take home." sources={SOURCES} noButtons noSpoilers>
      <Section id="plan" title="Plan it" sub="It opens with the best crews. Tap a name to change it, and see what that costs." act={HEISTS.some(x => { const b = best(x), v = all[x.id].pick; return v.plan !== b.plan || b.crew.some((c, i) => v.crew[i] !== c); }) ? <Key onClick={() => save(BEST)}>Back to the best crews</Key> : undefined}>
        <div className="g5p-jobs" role="group" aria-label="Heist">{HEISTS.map((x, i) => <button key={x.id} type="button" aria-pressed={x.id === at} onClick={() => go(x.id)}><img src={g(missionPic(COVER[x.id]))} alt="" /><b>{i + 1}. {x.short}</b></button>)}</div>
        <div className="g5-plan" key={h.id}>
          <div className="g5-plan-l">
            <header className="g5p-job"><h3>{h.name}</h3><p>{h.line}</p></header>
            {h.plans.length > 1 && <div className="g5-ways g5p-ways" role="group" aria-label="Your plan">{h.plans.map(p => <button key={p.id} type="button" aria-pressed={p.id === pick.plan} onClick={() => set({ plan: p.id, crew: [] })}><img src={g(missionPic(SHOT[p.id]))} alt="" /><b>{p.name}{p.id === h.plan && h.pays && <small className="aa-tag">Pays best</small>}</b><span>{p.line}</span></button>)}</div>}
            {plan.slots.length > 0 && <ul className="g5-slots g5p-slots">{plan.slots.map((s, i) => { const id = pick.crew[i], c = id ? member(id) : null; return (
              <li key={i}><button type="button" onClick={() => setSlot(i)}><Ico n={s.job} /><small>{s.name}</small><b>{c ? c.name : 'Pick one'}</b>{c ? <span><em>{c.cut}%</em><Level n={c.level + (used.has(id) ? 1 : 0)} /></span> : <span>Nobody yet</span>}<Icon n="go" /></button></li>
            ); })}</ul>}
          </div>
          <aside className="aa-box g5-take" aria-live="polite">
            <h3>What everyone gets</h3>
            {!h.pays ? <p className="g5-take-no">Nothing. This heist pays no one.</p> : res.ready ? <>
              <ul className="g5-us">{res.lines.filter(l => l.tone === 'us').map(l => <li key={l.who}><Face who={l.who as Who} /><span>{l.who}</span><b>{cash(l.money)}</b></li>)}</ul>
              <div className="g5-bar" aria-hidden="true">{res.lines.map(l => <i key={l.who} className={'is-' + (l.tone ?? 'them')} style={{ flexGrow: Math.max(l.money / res.take, 0.004) }} />)}</div>
              <ul className="g5-them">{res.lines.filter(l => l.tone !== 'us').map(l => <li key={l.who}><span>{l.who}{l.cut > 0 && <small>{l.cut}%</small>}</span><b>{cash(l.money)}</b></li>)}<li><span>Everything you took</span><b>{cash(res.take)}</b></li></ul>
            </> : <p className="g5-take-no">Pick the whole crew and the numbers show here.</p>}
            {res.notes.length > 0 && (res.ready || !h.pays) && <ul className="g5-notes">{res.notes.map(x => <li key={x.text} className={x.bad ? 'is-bad' : ''}><Icon n={x.bad ? 'warn' : 'info'} /><span>{x.text}</span></li>)}</ul>}
            <div className="g5-best">{h.best.length > 0 && <Key red icon={isBest ? 'check' : undefined} disabled={isBest} onClick={() => set(best(h))}>{isBest ? 'This is the best crew' : 'Use the best crew'}</Key>}<p>{h.why}</p></div>
          </aside>
        </div>
        <div className="g5p-low" key={plan.id}>
          {plan.setups.length > 0 && <div className="aa-box g5-pad"><h3>Do this first</h3><ol className="g5p-setups">{plan.setups.map(([b, t], i) => <li key={b}>{SETUP[b] ? <img src={g(missionPic(SETUP[b]))} alt="" loading="lazy" decoding="async" /> : <span><Ico n="wheel" /></span>}<div><b>{i + 1}. {b}</b><p>{t}</p></div></li>)}</ol></div>}
          <div className="g5p-half">
            <div className="aa-box g5-pad g5-medal"><h3>For the gold medal</h3><Goals m={STORY_GOLD.find(m => m.id === 'gold-' + GOLD[plan.id])!} /><a className="aa-link" {...to('/gta-5/tools/missions')}>Every mission’s goals<Icon n="go" /></a></div>
            <div className="g5p-film"><VideoAt key={plan.id} {...film(plan.id, h.plans.length > 1 ? `${h.name}: ${plan.name}` : h.name)} wide /></div>
          </div>
        </div>
      </Section>

      <Section id="total" title="All together" sub={full.length < paid.length ? `${full.length} of the 4 heists that pay are planned.` : 'With the crews you picked above.'}>
        <dl className="aa-box g5-sum">{(['Michael', 'Franklin', 'Trevor'] as const).map(w => <div key={w}><Face who={w} /><dt>{w}</dt><dd>{cash(sum(w))}</dd></div>)}</dl>
      </Section>

      <Section id="crew" title="The crew" sub="A crew member who lives through a heist does better in the next one, for the same cut.">
        {JOBS.map(([j, name, text]) => (
          <Fragment key={j}><h3 className="g5-h3">{name}</h3><p className="g5-sub">{text}</p>
            <ul className="g5-crew">{CREW.filter(c => c.job === j).map(c => (
              <li key={c.id} className="aa-box"><header><Ico n={j} /><b>{c.name}</b><em>{c.cut}%</em></header><Level n={c.level} /><Skills m={c} /><p>{c.how}</p>{c.map && <a className="aa-link" {...to('/gta-5/map?pin=' + c.map)}><Icon n="pin" />Show on the map</a>}</li>
            ))}</ul></Fragment>
        ))}
      </Section>

      <Section id="ask" title="Good to know" sub="Short answers before you start.">
        <Fold title="Can I play a heist again" sub="Yes, but only for fun." open>From the pause menu you can replay it with another crew. The money and the crew’s experience of your own story stay as they were the first time.</Fold>
        <Fold title="Do I lose Packie or Taliana if I miss them" sub="Yes, so save first." open>Both come from events on the road that happen when you pass. If Packie gets caught, or Taliana’s timer runs out, they are gone. Save, drive by, and load again if it goes wrong.</Fold>
        <Fold title="What should I do with the money" sub="Wait for Lester’s last four jobs." open>Do them after The Big Score, when all three have about $40 million to put into the right stock. <a className="aa-link" {...to('/gta-5/tools/stocks')}>Open the stock market tool<Icon n="go" /></a></Fold>
        <div className="g5-gap"><Spoiler what="Who can still use the money at the end">With the third ending, called The Third Way, all three live and keep what they have. In the other two one of them dies. Trevor’s share is split between the two who are left, and Michael’s goes to his family. <a className="aa-link" {...to('/gta-5/guides/endings')}>Read about the endings<Icon n="go" /></a></Spoiler></div>
      </Section>

      <Sheet open={slot >= 0} close={() => setSlot(-1)} label="Pick a crew member" wide>
        <div className="g5-pick"><h2>{slot >= 0 && plan.slots[slot]?.name}</h2>
          <ul>{options.map(c => { const died = gone.get(c.id), exp = used.has(c.id); return (
            <li key={c.id}><button type="button" className="aa-box" disabled={!!died} aria-pressed={pick.crew[slot] === c.id} onClick={() => choose(c.id)}>
              <header><Ico n={c.job} /><b>{c.name}</b><em>{c.cut}%</em></header><Level n={c.level + (exp ? 1 : 0)} />{died ? <p>Died in {died}.</p> : <><Skills m={c} /><p>{exp ? 'Has done a heist with you, so better than before.' : c.how}</p></>}
            </button></li>
          ); })}</ul></div>
      </Sheet>
    </GtaPage>
  );
}
