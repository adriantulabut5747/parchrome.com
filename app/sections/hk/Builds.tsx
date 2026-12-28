// Charms and builds: the game's own charm screen. A set you wear, its notches, and all 40 charms under it. For Silksong
// the sets on their crests, and every tool by the colour of its slot. Words in charms.ts, places from the map.
import { Icon, Key, Section, useStored } from '~/sections/aaa';
import { CHARM_BUILDS, CHARMS, TOOL_BUILDS, TOOLS } from './charms';
import { Art, HkPage, useWhich } from './HkPage';
import { act, late, MAP_SOURCES, PINS } from './mapData';
import { Wall, type Thing } from './Wall';

const notches = (n: number) => `${n} ${n === 1 ? 'notch' : 'notches'}`, cost = (list: readonly number[]) => list.reduce((s, n) => s + CHARMS[n - 1][0], 0);
const CHARM: Thing[] = CHARMS.map(([n, does, kind], i) => {
  const id = `charm-${i + 1}`, pin = i === 35 ? 'white-king' : id, p = PINS.hk.find(x => x.id === pin)!;
  return { id, pin, name: i === 35 ? 'Kingsoul' : p.name, group: kind, tags: [notches(n)], text: does, needs: p.needs, where: i === 35 ? 'Two halves: one from the White Lady in Queen’s Gardens, one at the end of the White Palace.' : p.how, href: i === 35 ? ['The other half', '/hollow-knight/map?pin=white-queen'] : undefined };
});
const TOOL: Thing[] = PINS.ss.filter(p => p.kind === 'tool').map(p => { const [group, text] = TOOLS[p.id.slice(8)]; return { id: p.id, name: p.name, group, text, tags: [act(p)], hush: late(p), where: p.how, needs: p.needs }; });
const COLORS = ['Red', 'Blue', 'Yellow']; TOOL.sort((a, b) => COLORS.indexOf(a.group) - COLORS.indexOf(b.group));

/** What you wear: tap a ready set, or put charms on one by one. */
function YourSet({ worn, own, wear, setOwn }: { worn: readonly number[]; own: number; wear: (list: readonly number[]) => void; setOwn: (n: number) => void }) {
  const used = cost(worn), over = used > own, same = CHARM_BUILDS.find(b => b[2].length === worn.length && b[2].every(n => worn.includes(n)));
  return (
    <div className="aa-box hk-set">
      <div className="hk-sets" role="group" aria-label="Ready sets">{CHARM_BUILDS.map(b => <Key key={b[0]} small pressed={b === same} onClick={() => { wear(b[2]); setOwn(Math.max(own, cost(b[2]))); }}>{b[0]}<small>{cost(b[2])}</small></Key>)}</div>
      <p className="hk-set-say">{same ? same[1] : worn.length ? 'Your own set. It is kept on this device.' : 'Nothing on yet. Take a ready set, or tap a charm below.'}</p>
      <ul className="hk-on">{worn.map(n => <li key={n}><button type="button" onClick={() => wear(worn.filter(x => x !== n))} aria-label={`Take off ${CHARM[n - 1].name}`} title="Take it off"><Art id={`charm-${n}`} /><span>{CHARM[n - 1].name}</span></button></li>)}</ul>
      <div className="hk-notch">
        <span className="hk-dots" role="img" aria-label={`${used} of ${own} notches used`}>{Array.from({ length: Math.max(own, used) }, (_, i) => <i key={i} className={i < used ? (i < own ? 'is-used' : 'is-over') : ''} />)}</span>
        <b>{used} of {own}</b>
        <span className="hk-own"><button type="button" disabled={own <= 3} onClick={() => setOwn(own - 1)} aria-label="One notch less"><Icon n="minus" /></button>Your notches<button type="button" disabled={own >= 11} onClick={() => setOwn(own + 1)} aria-label="One notch more"><Icon n="plus" /></button></span>
      </div>
      {over && <p className="hk-over" role="status"><b>Overcharmed.</b> You wear more than your notches hold, so every hit costs you double.</p>}
    </div>
  );
}
function CharmScreen() {
  const [worn, wear] = useStored<readonly number[]>('pc-hk-charms', CHARM_BUILDS[0][2]), [own, setOwn] = useStored('pc-hk-notches', 3);
  return (
    <>
      <YourSet worn={worn} own={own} wear={wear} setOwn={setOwn} />
      <Wall things={CHARM} what="charms" done="Have it" round worn={worn.map(n => `charm-${n}`)} extra={c => {
        const n = +c.id.slice(6), on = worn.includes(n), full = !on && cost(worn) >= own; // the game lets the last charm go over, as long as one notch is free
        return <Key red={!on} disabled={full} icon={on ? 'minus' : 'plus'} onClick={() => wear(on ? worn.filter(x => x !== n) : [...worn, n])}>{on ? 'Take it off' : full ? 'No notch free' : 'Wear it'}</Key>;
      }} />
    </>
  );
}
const ToolSets = () => (
  <ul className="hk-crests">{TOOL_BUILDS.map(([name, crest, say, list]) => <li key={name} className="aa-box">
    <div className="hk-crest"><Art id={crest === 'Any crest' ? 'ss-tool-magma-bell' : 'crest-' + crest.split(' ')[0].toLowerCase()} /><small>{crest}</small></div>
    <div><h3>{name}</h3><p>{say}</p><ul>{list.map(n => { const c = TOOL.find(x => x.name === n)!; return <li key={n}><a href={'#' + c.id} onClick={e => { if (location.hash === '#' + c.id) { e.preventDefault(); dispatchEvent(new Event('hashchange')); } }}><Art id={c.id} />{n}</a></li>; })}</ul></div>
  </li>)}</ul>
);
export function Builds() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title={hk ? 'Charms and builds' : 'Tools and builds'} intro={hk ? 'All 40 charms, what they do and where they are. Put a set together and see if it fits.' : 'Every tool, what it does and where it is, and sets that fit a crest.'} sources={[...MAP_SOURCES, ...BUILD_SOURCES[which]]} noButtons noSpoilers={hk}>
      {hk ? <Section id="charms" title="Your charms" sub="You start with 3 notches and end with 11. A set takes a second to try here.">{<CharmScreen />}</Section> : <>
        <Section id="builds" title="Sets that work" sub="Your crest decides how many tools of each color fit. Leave out what has no slot yet. Tap a tool to see where it is."><ToolSets /></Section>
        <Section id="all" title="All tools" sub="Red ones attack, blue ones protect you or help your silk, yellow ones are for the road."><Wall things={TOOL} what="tools" done="Have it" round /></Section>
      </>}
    </HkPage>
  );
}
const BUILD_SOURCES = {
  hk: [['Pindrop: charm costs', 'https://pindrop.gg/hollow-knight/charms'], ['Indie Game Culture: charms', 'https://indiegameculture.com/guides/hollow-knight-charms-guide'], ['Game Rant: charm sets', 'https://gamerant.com/hollow-knight-best-charm-combo-builds/']],
  ss: [['Silksong Wiki: what each tool does', 'https://silksongwiki.com/database/tools/'], ['The Escapist: best crests', 'https://www.escapistmagazine.com/best-crests-hollow-knight-silksong/'], ['Game8: crests', 'https://game8.co/games/Hollow-Knight-Silksong/archives/549953'], ['PCGamesN: tools', 'https://www.pcgamesn.com/hollow-knight-silksong/tools']],
} as const;
