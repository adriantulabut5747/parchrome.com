// The three hub pages, Archive, Resources and Tools (the address says which), and some of the tool pages.
import { gameNav } from '~/shell/nav';
import { withBase } from '~/shell/paths';
import { Icon, ModList, Section, to, useHub } from '~/sections/aaa';
import { GAMES, HK, LOBBY } from './data';
import { HkPage, useWhich } from './HkPage';
import { HK_MODS, HK_MOD_SOURCES, HK_PACKS } from './mods-hk';
import { MODS, MOD_SOURCES } from './toolData';

const HUBS = {
  Archive: 'Everything to look up: the map, bosses, charms, tools, wishes and endings.',
  Resources: 'What you need around the game: mods, save files and fixes, for both games.',
  Tools: 'Pick your own save and see what is left. It is read on your device and never uploaded.',
} as const;
/** The pages of a hub as pictures. Four, seven or ten of them: the first one goes across. */
export function Tools() {
  const name = useHub(), tabs = useWhich(), [which] = tabs, both = name === 'Archive', skip = LOBBY[which].skip;
  const pages = gameNav[HK]?.groups?.find(g => g.name === name)?.pages.filter(p => p.link && !p.soon && !(both && skip.includes(p.link))) ?? [];
  const pic = (link: string) => { const id = link.split('/').pop(); return withBase(`/aaa/hollow-knight/banners/${id}${both && which === 'ss' && !LOBBY.hk.skip.includes(link) ? '-ss' : ''}.webp`); };
  return (
    <HkPage tabs={both ? tabs : undefined} title={name} intro={HUBS[name]} noButtons noSpoilers>
      <Section id="all" title={both ? GAMES.find(g => g[0] === which)![1] : name === 'Tools' ? 'Check your save' : 'Around the game'}>
        <ul className={'hk-doors' + (pages.length % 3 === 1 ? ' has-lead' : '')} key={which}>{pages.map(p => <li key={p.link}><a {...to(p.link!)}><i><img src={pic(p.link!)} alt="" loading="lazy" decoding="async" /></i><span><b>{p.name}</b><small>{p.sub}</small></span><Icon n="go" /></a></li>)}</ul>
      </Section>
    </HkPage>
  );
}

export function Mods() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title="Mods" intro={hk ? 'Mods for the first game on PC, from the official list, and four packs that work together.' : 'Silksong mods for PC, what each one needs and where to get it.'} sources={hk ? HK_MOD_SOURCES : MOD_SOURCES} noButtons noSpoilers>
      <Section id="mods" title={hk ? 'Packs and mods' : 'The mods'} sub={hk ? 'All of them are free, on Windows, Mac and Linux.' : 'All of them run on BepInEx 5, on Windows.'}>
        {hk ? <ModList key="hk" game="hk" mods={HK_MODS} packs={HK_PACKS} rules={<><b>Copy your save first.</b> The parts these mods stand on are made for game version 1.5.78. If your game is newer, pick that older version in Steam: right-click the game, Properties, Betas.</>} />
          : <ModList key="ss" game="ss" mods={MODS} rules={<><b>Back up your save first.</b> None of these pages says it works with Sea of Sorrow yet, so read the newest comments on a mod before you install it.</>} />}
      </Section>
    </HkPage>
  );
}
