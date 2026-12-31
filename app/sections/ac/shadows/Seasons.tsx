// The Season Planner: set the season on the wheel and see what is open now and how long the rest takes.
import { Key, Section, Seg, Tips, useStored, type Clip } from '~/sections/aaa';
import { AcPage } from '../core';
import { EVENTS, hoursTo, SEASONS, VIDEO, type Season } from './finds';
import { Rows, type Row } from './Rows';
import './shadows.css';

const FULL = [['0', 'Just started'], ['0.5', 'Half full'], ['0.9', 'Nearly full']] as const, day = '2026-12-30';
const span = (h: number) => (h < 1 ? 'less than an hour' : `about ${Math.round(h) === 1 ? 'an hour' : `${Math.round(h)} hours`}`);
/** What only comes with a season. */
const BRINGS = Object.fromEntries(SEASONS.map(s => [s, [...EVENTS.filter(e => e.seasons.includes(s) && e.kind !== 'Winter Raider').map(e => e.name), ...(s === 'Winter' ? ['the five Winter Raiders one by one'] : [])].join(', ')]));
/** A quarter of the ring, clockwise from the top. */
const arc = (i: number, from: number, to: number) => { const p = (t: number) => { const a = ((i + t) / 4) * 2 * Math.PI - Math.PI / 2; return `${(100 + 78 * Math.cos(a)).toFixed(2)} ${(100 + 78 * Math.sin(a)).toFixed(2)}`; }; return `M${p(from)}A78 78 0 0 1 ${p(to)}`; };
export function Seasons() {
  const [raw, save] = useStored('pc-aaa-ac-sh-season', 'Spring.0'), [hero, setHero] = useStored('pc-aaa-ac-sh-hero', '');
  const [a, ...b] = raw.split('.'), now = (SEASONS as readonly string[]).includes(a) ? (a as Season) : 'Spring', full = FULL.find(f => f[0] === b.join('.'))?.[0] ?? '0', at = SEASONS.indexOf(now), then = SEASONS[(at + 1) % 4];
  const list: Row[] = EVENTS.filter(e => !hero || e.hero === hero).map(e => ({ e, h: hoursTo(now, +full, e.seasons) })).sort((x, y) => x.h - y.h).map(({ e, h }) => ({
    id: e.id, name: e.name, group: h ? `In ${span(h)}` : 'Open now', sub: [e.region, e.time && `only at ${e.time.toLowerCase()}`].filter(Boolean).join(', '), k: `${e.kind} ${e.hero} ${e.seasons.join(' ')}`,
    at: e.at == null ? undefined : { ...VIDEO.animal, at: e.at, title: e.name } satisfies Clip, what: e.what,
    facts: [['Where', e.where], ['Season', e.seasons.length ? e.seasons.join(' or ') : 'Any'], ...(e.time ? [['Time', e.time] as const] : []), [e.kind === 'Legendary animal' ? 'Only' : 'Better with', e.hero]],
  }));
  return (
    <AcPage game="shadows" checked={day} title="Season Planner" art={1} at="50% 55%" noButtons noSpoilers intro="Set your season. See what is open right now, and how long you play until the rest is."
      sources={[['Ubisoft, update 1.1.8', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/QjNpr1eaoM8NtmzqGt4Gb/ac-shadows-title-update-118-release-notes'], ['PowerPyx, how to change seasons', 'https://www.powerpyx.com/assassins-creed-shadows-how-to-change-seasons/'], ['PowerPyx, all legendary animals', 'https://www.powerpyx.com/assassins-creed-shadows-all-legendary-sumi-e-locations/'], ['Game8, the Yokai', 'https://game8.co/games/Assassins-Creed-Shadows/archives/505236'], ['Game8, the Winter Raiders', 'https://game8.co/games/Assassins-Creed-Shadows/archives/513747'], ['Pictures: Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Assassin%27s_Creed:_Shadows'], ['Maps and photos of the animals: Gamepressure', 'https://www.gamepressure.com/assassins-creed-shadows/all-secrets-and-collectibles/z611893']]}>
      <Section id="now" title="What season is it in your game?" sub="The circle on the world map shows the season and how far along it is.">
        <div className="aa-box ac-year">
          <div className="ac-wheel" role="group" aria-label="Season">
            <svg viewBox="0 0 200 200" aria-hidden="true">{SEASONS.map((s, i) => <path key={s} data-s={s} data-on={s === now || undefined} d={arc(i, 0.025, 0.975)} />)}{+full > 0 && <path className="is-full" data-s={now} d={arc(at, 0.025, +full)} />}</svg>
            {SEASONS.map(s => <button key={s} type="button" data-s={s} aria-pressed={s === now} onClick={() => save(`${s}.0`)}>{s}</button>)}
            <p aria-live="polite"><b>{now}</b>{then} in {span((1 - +full) * 3)}</p>
          </div>
          <div className="ac-year-set">
            <label>How full is the circle?</label><Seg label="How full the circle is" items={FULL} value={full} pick={v => save(`${now}.${v}`)} />
            <label>Who do you play?</label><Seg label="Hero" items={[['', 'Both'], ['Naoe', 'Naoe'], ['Yasuke', 'Yasuke']]} value={hero} pick={setHero} />
            <div className="ac-year-next"><Key icon="play" onClick={() => save(`${then}.0`)}>It is {then.toLowerCase()} now</Key><p>A season takes up to three hours of play, in two halves. Time in menus doesn’t count.</p></div>
          </div>
          <dl className="ac-wheel ac-year-list">{SEASONS.map((_, i) => SEASONS[(at + i) % 4]).map((s, i) => <div key={s} data-s={s}><dt><b>{s}</b>{i ? `in ${span((i - +full) * 3)}` : 'now'}</dt><dd>{BRINGS[s]}</dd></div>)}</dl>
        </div>
      </Section>
      <Section id="open" title={`What you can do in ${now.toLowerCase()}`} sub="Kofun, castles, kata, Kuji-kiri and contracts are open all year, so they are not in this list."><Rows key={hero} list={list} what="things to do" tick="Done" lines={now === 'Winter' ? {} : { [`In ${span(hoursTo(now, +full, ['Winter']))}`]: 'Outside winter all five Winter Raiders sit together in Sandanbeki Cave. In winter you fight them one by one.' }} /></Section>
      <Section id="how" title="Hold a season, or move on"><Tips tips={[
        ['Move on', 'When the circle is full, press “Change season” on the world map. Fast travel or finishing a quest does it too.'],
        ['Hold it', 'A season never changes by itself. Don’t fast travel and don’t hand in a quest until you are done.'],
        ['What comes back', 'A new season gives you your scouts, three new contracts in each region and full chests with resources. It also ends your Wanted level.'],
        ['What comes back too', 'Guards return to every castle. Finish a castle before you move on.'],
        ['Change hero any time', 'Old guides say this skips a season. Since update 1.1.8 it doesn’t.'],
        ['No animal there?', 'It shows up about one time in three. Ride 200 meters away and come back.'],
      ]} /></Section>
    </AcPage>
  );
}
