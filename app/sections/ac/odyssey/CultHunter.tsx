// The Cult Hunter: set your level, tick who is dead, and see who you can hunt now. Sages and the Ghost keep their names until their
// branch is dead or you ask, the ones from the story and every face too. One kill is one fragment, so the same ticks fill the meter of the spear.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { Key, None, Section, Seg, Spoiler, Tips, useSpoilers, useTicks } from '~/sections/aaa';
import { AcPage } from '../core';
import { BRANCHES, CULT, cultId, SPEAR, spear, stateOf, type Cultist, type State } from './cult';
import { Level, useLevel } from './Level';
import { picsOf, Rows, src, type Pics, type Row } from './Rows';

const yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, LINES = Object.fromEntries(BRANCHES.map(b => [b.name, `They drop the ${b.set}. All of it together: ${b.bonus}.`]));
export function Spear() {
  const t = useTicks(), kills = t.count(CULT.map(c => cultId(c.id))), s = spear(kills); let left = kills;
  return (
    <div className="ac-spear"><p><b>{s.next ? `Spear level ${s.level}` : 'Your spear is finished'}</b><span>{s.next ? `${s.have} of ${s.next.need} fragments for level ${s.next.level}` : 'Every fragment is in it'}</span></p>
      <ol>{SPEAR.map(x => { const has = Math.max(0, Math.min(x.need, left)); left -= x.need; return <li key={x.level} style={{ flexGrow: x.need }} data-done={has === x.need || undefined}><i aria-hidden="true"><u style={{ transform: `scaleX(${has / x.need})` }} /></i><small>{x.level}</small></li>; })}</ol>
      <p>{s.next ? <>Level {s.next.level} gives {s.next.gives}. Bring the fragments to the forge on Andros.</> : <>You have 8 adrenaline slots now.</>}</p>
    </div>
  );
}
/** What stands in place of a name that is still covered. */
const COVER = { sage: ['The Sage', 'Kill the other five of this branch first. Each one gives a clue.'], last: ['The Ghost of Kosmos', 'Shows up when everyone else is dead or out of the cult.'], story: ['Someone from the story', 'The story brings you to this one. You can’t miss it.'], quest: ['Someone from a quest', 'You meet this one in a side quest, and who it is comes as a surprise.'], hunt: ['', ''] } as const;
const Face = ({ c, name, place }: { c: Cultist; name: string; place?: boolean }) => <div className="va-who"><img src={withBase(src(picsOf('who-' + c.id)[0][0]))} alt="" loading="lazy" /><p><b>{name}</b>{place && <>{c.where}. {c.what}</>}</p></div>;
/** The place is open, the face stays covered until you ask. */
function OwnFace({ c }: { c: Cultist }) {
  const [all] = useSpoilers(), [open, show] = useState(false);
  return all || open ? <Face c={c} name={c.way === 'last' ? 'Aspasia' : c.name} /> : <Key small icon="eye" onClick={() => show(true)} label={`Show the face of ${c.name}`}>Show the face</Key>;
}
export function CultHunter() {
  const [level] = useLevel(), t = useTicks(), [names] = useSpoilers(), [ready, setReady] = useState(false);
  const state = (c: Cultist) => stateOf(c, level, t.has), now = CULT.filter(c => state(c) === 'now');
  const hidden = (c: Cultist) => !names && state(c) !== 'dead' && (!!c.secret || c.way === 'last' || state(c) === 'closed');
  const say = (c: Cultist): string => ({ dead: 'Dead', now: `Level ${c.level}, ready for you`, strong: `Level ${c.level}, ${c.level - level} above you`, story: `Level ${c.level}, in the story`, closed: `Level ${c.level}, ${c.way === 'last' ? 'after everyone else' : 'after the other five'}` } as Record<State, string>)[state(c)];
  const row = (c: Cultist): Row => hidden(c)
    ? { id: cultId(c.id), name: COVER[c.way][0], tag: say(c), group: c.branch, what: COVER[c.way][1],
        more: c.way === 'last' ? <Spoiler what="Where to find the last one">{c.where}. {c.what}<Spoiler what="Who it is, the biggest secret of the game"><Face c={c} name="Aspasia" /></Spoiler></Spoiler> : <Spoiler what="Name, face and place"><Face c={c} name={c.name} place /></Spoiler> }
    : { id: cultId(c.id), name: c.name, tag: say(c), group: c.branch, sub: c.where, what: c.what, warn: c.warn, at: c.at && { id: c.at[0], at: c.at[1], by: c.at[2], title: c.name },
        facts: [['Clue', c.clue], ...(c.drop ? [['You get', c.drop] as const] : [])], more: <OwnFace c={c} /> };
  const shown = ready ? now : CULT, pics: Pics = Object.fromEntries(shown.map(c => [cultId(c.id), picsOf((hidden(c) ? 'cover-' : 'cult-') + c.id)]));
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Cult Hunter" art="cult-hunter" at="50% 40%" noButtons intro="Set your level and tick who is dead. You see who you can hunt now, where they are on the map, and what each one gives. Faces and the big secrets stay covered."
      sources={[['PowerPyx, all cultists', 'https://www.powerpyx.com/assassins-creed-odyssey-all-cultist-locations/'], ['IGN, clues and levels', 'https://www.ign.com/wikis/assassins-creed-odyssey/Cult_of_Kosmos_-_Cultist_Locations_and_Spear_Upgrades_Guide'], ['Gamepressure, the cultists', 'https://www.gamepressure.com/assassins-creed-odyssey/who-are-kosmos-cultists/zdb60e'], ['Assassin’s Creed Series, clues and kills', yt('eYOV8u1bkMI')], ['CompletionCore Gaming, every branch', yt('gDNZEwveXqc')], ['Gaming with Abyss, all cultists', yt('j0NPYb7L84I')], ['Assassin’s Creed Wiki, places and pictures', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
      <Section id="you" title="Where are you?"><Level><Spear /></Level></Section>
      <Section id="cult" title="Who is next?" sub="You don’t need the clue to kill someone. It only marks them on your map, and this page does that too.">
        <div className="ac-od-who"><Seg label="Who" items={[['all', 'Everyone'], ['now', `Ready at level ${level} (${now.length})`]] as const} value={ready ? 'now' : 'all'} pick={x => setReady(x === 'now')} /></div>
        {shown.length ? <Rows key={String(ready)} list={shown.map(row)} pics={pics} what="cultists" tick="Dead" lines={LINES} /> : <None clear={() => setReady(false)}>Nobody at your level is left. Level up a bit, or play on.</None>}
      </Section>
      <Section id="how" title="Make it easier"><Tips tips={[
        ['Let them come to you in the story', 'The ones marked “in the story” can’t be missed. Don’t look for them.'],
        ['Weaken a leader first', 'Skylax, Podarkes, Iobates and Kodros lead a region. Burn war supplies and take the nation chest, and they lose their guards.'],
        ['Improve your ship before the sea ones', 'Six of them sail. Hull and arrows first, and shoot fire arrows once a ship is at half health.'],
        ['Their gear grows with you', 'A cultist and the piece they drop follow your level, so killing one late costs you nothing.'],
        ['Leave the Monger’s end quiet', 'Kill him in the cave with Brasidas. It is the only way to save Lagos later.'],
        ['The leader comes last', 'Finish the family story before the last one. Some of the 44 only die there.'],
      ]} /><div className="ac-gap"><Key href="/assassins-creed/odyssey/weapons-and-armor" end="go">All twelve sets, piece by piece</Key></div></Section>
    </AcPage>
  );
}
