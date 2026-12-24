// The name where the game shows it: loading screen, match, result and profile. Grounds, frames, badges and colours are cut from real screenshots (art/ingame).
import { memo, useState, type CSSProperties } from 'react';
import builds from '~/data/ml-builds.json';
import { H, ix, type Lane } from './data';
import { badge, Face, Head, splash, Tabs } from './parts';
import './ingame.css';

type Scene = 'load' | 'match' | 'win' | 'profile'; type Who = 'me' | 'team' | 'enemy';
type Row = [items: number[], emblem: number, talents: number[], spell: number];
interface Player { hero: number; name: string; tag?: string; flag: number }
const BUILD = builds.heroes as unknown as Partial<Record<Lane, Row[]>>[];
const art = import.meta.glob<string>('./art/{b,ingame}/*.webp', { eager: true, query: '?url&no-inline', import: 'default' });
const pic = (n: string) => art[`./art/ingame/${n}.webp`], icon = (n: string) => art[`./art/b/${n}.webp`];
const SCENES: [Scene, string][] = [['load', 'Loading'], ['match', 'Match'], ['win', 'Result'], ['profile', 'Profile']], WHO: [Who, string][] = [['me', 'You'], ['team', 'Your team'], ['enemy', 'The enemy']];
const SAYS: Record<Scene, string> = {
  load: 'Your own card is all gold. Others see a white name and a cream squad.',
  match: 'Green for you, blue for your team, red for the enemy. The heroes stay these two.',
  win: 'The game ends a long name with dots here, so put the best part first.',
  profile: 'On your profile the squad gets a line of its own.',
};
/** The nine others, one to a lane, under names of ours. */
const cast = (l: [Lane, string, string, string?][]) => l.map(([lane, hero, name, tag], i) => ({ lane, hero: ix(hero), name, tag, flag: i + 1 }));
const MATES = cast([['Gold', 'Claude', 'Farm First', 'NAP'], ['EXP', 'Esmeralda', 'Still Alive'], ['Mid', 'Kagura', 'Mid Is Gone'], ['Jungle', 'Ling', 'Late Smite', 'NAP'], ['Roam', 'Tigreal', 'Bush Check']]);
const FOES = cast([['EXP', 'Yu Zhong', 'War Axe'], ['Jungle', 'Lancelot', 'Dive Later', 'RICE'], ['Mid', 'Lunox', 'Star Guide'], ['Gold', 'Layla', 'Missed Cs'], ['Roam', 'Franco', 'Hook City', 'RICE']]);
/** Both teams with the player in their hero's lane. Whoever looks stands first in the blue team; a hero is never there twice. */
const teams = (me: Player, who: Who): [Player[], Player[]] => {
  const lane = H[me.hero].l[0], [own, other] = who === 'enemy' ? [FOES, MATES] : [MATES, FOES], spare = own.find(p => p.lane === lane)!;
  const a: Player[] = own.filter(p => p !== spare); a.splice({ me: 0, team: 1, enemy: 4 }[who], 0, me);
  const b = other.map(p => (p.hero === me.hero ? spare : p));
  return who === 'enemy' ? [b, a] : [a, b];
};
const rowOf = (hero: number) => (BUILD[hero][H[hero].l[0]] ?? Object.values(BUILD[hero])[0]!)[0];
/** Boots, then what the hero's builds hold, six at most. */
const bag = (hero: number) => [{ Marksman: 2305, Mage: 2304, Support: 2304 }[H[hero].r[0]] ?? 2302, ...new Set(Object.values(BUILD[hero]).flatMap(l => l.flatMap(r => r[0])))].slice(0, 6);

/** The squad in cream, a space, the name. */
export const Named = ({ name, tag }: { name: string; tag?: string }) => <>{tag && <><em className="ig-tag">{tag}</em>{' '}</>}{name}</>;
const Flag = ({ k }: { k: number }) => <svg className="ig-flag" viewBox="0 0 20 20">{k % 3 === 1 ? <path fill="#f4f4f4" d="M0 0h20v20H0z" /> : <path fill="#1f49b6" d="M0 0h20v20H0z" />}<path fill="#d0273a" d={k % 3 === 1 ? 'M0 0h20v10H0z' : k % 3 ? 'M0 0h20v4H0zM0 16h20v4H0z' : 'M0 10h20v10H0z'} />{k % 3 === 2 && <path fill="#f4f4f4" d="M0 4h20v3H0zM0 13h20v3H0z" />}{k % 3 === 0 && <><path fill="#f4f4f4" d="M0 0l11 10L0 20z" /><circle cx="4.4" cy="10" r="1.9" fill="#f6c93f" /></>}</svg>;

function Loading({ sides }: { sides: [Player[], Player[]] }) {
  return <>
    {sides.map((side, s) => <ul key={s} className={'ig-row is-' + (s ? 'red' : 'blue')}>{side.map((p, k) => { const [, emblem, , spell] = rowOf(p.hero); return (
      <li key={k} className={!s && !k ? 'is-own' : ''}>
        <i><img src={splash(p.hero)} alt="" width="460" height="460" loading="lazy" /></i><Flag k={p.flag} />
        <p><small>{H[p.hero].n}</small><b><Named {...p} /></b><span><u>{[46, 100, 77, 100, 88, 100, 49, 100, 92, 100][s * 5 + k]}%</u><img src={icon('e' + emblem)} alt="" width="40" height="40" /><img src={icon('s' + spell)} alt="" width="40" height="40" /></span></p>
      </li>); })}</ul>)}
    <p className="ig-tip">Tip: Cooldown Reduction is normally capped at 40%, but certain abilities or effects can increase the limit.</p><img className="ig-vs" src={pic('vs')} alt="" width="141" height="122" />
  </>;
}
const Bar = ({ p, kind, at }: { p: Player; kind: Who; at: string }) => <div className={`ig-bar is-${kind} at-${at}`}><b><Named {...p} /></b><i>{at === 'mid' ? 15 : 13}</i><span><u /><u /></span></div>;
function Match({ me, who, sides: [blue, red] }: { me: Player; who: Who; sides: [Player[], Player[]] }) {
  return <div className={'ig-world is-' + who}><img src={pic('match')} alt="" width="1600" height="746" loading="lazy" />
    <Bar p={who === 'enemy' ? blue[0] : me} kind={who === 'team' ? 'team' : 'me'} at="mid" /><Bar p={who === 'enemy' ? me : red[3]} kind="enemy" at="far" /></div>;
}
const SCORES = [[[12, 2, 9, 14820], [4, 5, 14, 11207], [7, 3, 8, 13164], [3, 6, 11, 10388], [1, 4, 21, 8416]], [[2, 7, 6, 9105], [8, 5, 4, 12733], [3, 6, 9, 10021], [1, 5, 13, 8274], [6, 4, 7, 12190]]], MEDALS = [['mvp', 'silver', 'gold', 'silver', 'gold'], ['bronze', 'gold', 'silver', 'bronze', 'gold']];
function Result({ who, sides }: { who: Who; sides: [Player[], Player[]] }) {
  return <>
    <img className="ig-vic" src={pic('vic')} alt="" width="650" height="200" /><p className="ig-sum"><b>27</b><b>20</b></p>
    <div className={'ig-win is-' + who}>{sides.map((side, s) => <ul key={s} className={s ? 'is-red' : 'is-blue'}>
      <li className="ig-cols"><p>{['kills', 'deaths', 'helps'].map(n => <img key={n} src={pic(n)} alt="" width="88" height="84" />)}</p><img src={pic('gold-sum')} alt="" width="84" height="84" /></li>
      {side.map((p, k) => { const [a, b, c, gold] = SCORES[s][k]; return (
        <li key={k} className={!s && !k ? 'is-own' : ''}><span className="ig-face"><Face i={p.hero} s={46} /><Flag k={p.flag} /><small>15</small></span><b><Named {...p} /></b><p>{[a, b, c].map((n, i) => <span key={i}>{n}</span>)}</p><span>{gold}</span>
          <div>{bag(p.hero).map(i => <img key={i} src={icon('i' + i)} alt="" width="40" height="40" loading="lazy" />)}</div><img className="ig-medal" src={pic(MEDALS[s][k])} alt="" width="122" height="122" /></li>); })}
    </ul>)}</div>
  </>;
}
function Profile({ me }: { me: Player }) {
  return <>
    <img className="ig-hero" src={splash(me.hero)} alt="" width="460" height="460" />
    <ul className="ig-menu">{['Profile', 'Album', 'History', 'Battlefield', 'Arcade', 'Live Stream', 'Social', 'Account'].map(n => <li key={n}>{n}</li>)}</ul>
    <div className="ig-prof"><h3>Profile</h3>
      <div><Face i={me.hero} s={76} /><p><b>{me.name}</b><small>ID: 123456789 (1234)</small><span><img src={pic('level')} alt="" width="68" height="52" />113 <Flag k={0} /></span></p></div>
      <p><img src={pic('squad')} alt="" width="100" height="88" />{me.tag ? <Named tag={me.tag} name="Your squad" /> : 'Not in squad'}</p>
      <ul>{[['mythic', 'Current Rank'], ['glory', 'Highest Rank']].map(([b, n]) => <li key={n}><img src={badge(b)} alt="" width="96" height="96" />{n}</li>)}</ul>
      <div className="ig-best">{[me.hero, ...MATES.map(p => p.hero).filter(h => h !== me.hero)].slice(0, 3).map(h => <Face key={h} i={h} s={44} />)}<p><b>119</b>Heroes</p><p><b>235</b>Skins</p></div></div>
  </>;
}

export const InGame = memo(function InGame({ name, tag, hero }: { name: string; tag: string; hero: number }) {
  const [scene, setScene] = useState<Scene>('load'), [who, setWho] = useState<Who>('team'), me = { hero, name, tag, flag: 0 }, sides = teams(me, who);
  return (
    <section className="mb-sec ig-sec" aria-labelledby="igT">
      <Head id="igT" title="See it in the game" sub="Pick a screen, and who is looking at it." />
      <div className="ig mb-box">
        <div className="ig-bars"><Tabs label="Screen" items={SCENES} value={scene} on={setScene} />{scene === 'profile' ? <p>Everyone sees the same here.</p> : <div><b>Seen by</b><Tabs label="Seen by" items={WHO} value={who} on={setWho} /></div>}</div>
        <div className={'ig-scene is-' + scene} role="img" aria-label={`${SCENES.find(s => s[0] === scene)![1]} screen with your name as ${tag ? tag + ' ' : ''}${name}`} style={{ '--bg': `url("${pic('bg')}")` } as CSSProperties}>
          {scene === 'load' ? <Loading sides={sides} /> : scene === 'match' ? <Match me={me} who={who} sides={sides} /> : scene === 'win' ? <Result who={who} sides={sides} /> : <Profile me={me} />}
        </div>
        <p className="ig-say">{SAYS[scene]}</p>
      </div>
    </section>
  );
});
