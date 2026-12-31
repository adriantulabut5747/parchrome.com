// The three hub pages, Archive, Resources and Tools (the address says which), and some of the tool pages.
import { gameNav } from '~/shell/nav';
import { withBase } from '~/shell/paths';
import { Icon, ModList, Section, to, useHub } from '~/sections/aaa';
import { GAMES, HK, LOBBY } from './data';
import { HkPage, useWhich } from './HkPage';
import { HK_MODS, HK_MOD_SOURCES, HK_PACKS } from './mods-hk';
import { SS_MODS, SS_MOD_SOURCES, SS_PACKS } from './mods-ss';

const HUBS = {
  Archive: 'Everything to look up: bosses, charms, tools, wishes and endings.',
  Resources: 'What you need around the game: mods, save files, fixes, controls and quick answers, for both games.',
  Tools: 'The map, what your save still misses, where to go next, how many hits a boss takes, and a wheel of challenges.',
} as const;
/** The pages of a hub as pictures. Four, seven or ten of them: the first one goes across. */
export function Tools() {
  const name = useHub(), tabs = useWhich(), [which] = tabs, both = name === 'Archive', skip = LOBBY[which].skip;
  const pages = gameNav[HK]?.groups?.find(g => g.name === name)?.pages.filter(p => p.link && !p.soon && !(both && skip.includes(p.link))) ?? [];
  const pic = (link: string) => { const id = link.split('/').pop(); return withBase(`/aaa/hollow-knight/banners/${id}${both && which === 'ss' && !LOBBY.hk.skip.includes(link) ? '-ss' : ''}.webp`); };
  return (
    <HkPage tabs={both ? tabs : undefined} title={name} intro={HUBS[name]} noButtons noSpoilers>
      <Section id="all" title={both ? GAMES.find(g => g[0] === which)![1] : name === 'Tools' ? 'Made for your own game' : 'Around the game'}>
        <ul className={'hk-doors' + ['', ' has-lead', ' has-two'][pages.length % 3]} key={which}>{pages.map(p => <li key={p.link}><a {...to(p.link!)}><i><img src={pic(p.link!)} alt="" loading="lazy" decoding="async" /></i><span><b>{p.name}</b><small>{p.sub}</small></span><Icon n="go" /></a></li>)}</ul>
      </Section>
    </HkPage>
  );
}

export function Mods() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} checked={hk ? '2026-12-25' : '2026-12-30'} title="Mods" intro={hk ? 'The best mods for the first game, free on Windows, Mac and Linux: five to start with, four ready sets, and the rest by what they change.' : 'The best mods for Silksong, all free: five to start with, four ready sets, and the rest by what they change.'} sources={hk ? HK_MOD_SOURCES : SS_MOD_SOURCES} noButtons noSpoilers>
      {hk ? <ModList key="hk" game="hk" mods={HK_MODS} packs={HK_PACKS} rules={<><b>Copy your save first.</b> The parts these mods stand on are made for game version 1.5.78. If your game is newer, pick that older version in Steam: right-click the game, Properties, Betas.</>} how={null} />
        : <ModList key="ss" game="ss" mods={SS_MODS} packs={SS_PACKS} rules={<><b>Copy your save first.</b> Sea of Sorrow came out on December 11, 2026. Mods from before that day may not know its places, and we say so where that is the case.</>} how={null} />}
    </HkPage>
  );
}
