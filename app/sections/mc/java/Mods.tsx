// /minecraft/java/mods: the mod packs and single mods in app/data/mc/modpacks.json, Modrinth's most downloaded, and how
// to play a pack.
import { useState } from 'react';
import { favicon } from '../hub/parts';
import { TAGS } from './find';
import { JavaPage } from './JavaPage';
import { Card, Cards, Find, Rows, Section, Seg, Steps, Top, siteOf, to, useFind, useList, type Row } from './parts';

interface Pack { name: string; by?: string; desc: string; img: string; tags: string[]; href: string }
interface Data { modpacks: Pack[]; mods: (Row & { group: string })[]; launchers: { name: string; site: string; desc: string; href: string }[] }

function SingleMods({ mods }: { mods: Data['mods'] }) {
  const [pick, setPick] = useState('');
  const groups = Object.entries(TAGS.mods);
  return (
    <Section title="Single mods" note="Add one to your own game instead of a whole pack.">
      <Seg className="mr-tags" label="Filter mods" items={[['', 'All'], ...groups]} value={pick} pick={setPick} />
      {groups.filter(([k]) => !pick || k === pick).map(([k, label]) => (
        <div key={k} className="mr-part">
          {!pick && <h3>{label}</h3>}
          <Rows rows={mods.filter(m => m.group === k)} />
        </div>
      ))}
    </Section>
  );
}

export function Mods() {
  const data = useList<Data>('modpacks');
  const tags = TAGS.modpacks;
  const find = useFind(data && data.modpacks, p => [p.name, p.by, p.desc, siteOf(p.href), ...p.tags.map(t => tags[t])].join(' '), p => p.tags);
  return (
    <JavaPage title="Mod Packs" art="/minecrafticons/modpackbanner.jpg" line="Whole sets of mods that already work together. Pick one, press Install, play.">
      <Find find={find} what="mod packs" tags={Object.entries(tags)} />
      <Cards list={data} what="mod packs" find={find}>
        {find.found.map(p => (
          <Card key={p.name} href={p.href} img={p.img} name={p.name} by={p.by} site={siteOf(p.href)} desc={p.desc} meta={p.tags.map(t => tags[t]).join(' · ')} />
        ))}
      </Cards>
      {data && <SingleMods mods={data.mods} />}
      <Top kinds={[['modpack', 'Mod packs'], ['mod', 'Mods']]} />
      <Section title="Play a mod pack">
        <Steps steps={[
          ['Get a launcher', <>It sets up the mods and the right version for you: the <a {...to('https://www.curseforge.com/download/app')}>CurseForge App</a> for packs on CurseForge, the <a {...to('https://modrinth.com/app')}>Modrinth App</a> for the others.</>],
          ['Install the pack', 'Search its name inside the launcher and press Install.'],
          ['Give it memory', 'Big packs need more than the game does. Raise it in the launcher settings; the pack’s page says how much.'],
        ]} />
        {data && <div className="mr-gap"><Rows rows={data.launchers.map(l => ({ name: l.name, desc: l.desc, href: l.href, icon: favicon(l.site, 128) }))} /></div>}
      </Section>
    </JavaPage>
  );
}
