// /minecraft/java/worlds: every world in app/data/mc/worlds.json, our own Hardcore world as the big first tile, and how to
// put a download into the game.
import { Fragment, useEffect, useState } from 'react';
import { u } from '../core';
import { CopyBtn } from '../parts';
import { TAGS } from './find';
import { JavaPage } from './JavaPage';
import { Card, Cards, Find, Pic, Section, Seg, Steps, useFind, useMarked, useList } from './parts';
import { SAVES, guessOs } from './saves';

interface World { id: number; name: string; by?: string; url: string; img: string; desc: string; src: string; version?: string; players?: string; schematic?: boolean; tags: string[] }
interface Data { worlds: World[] }

const SITE: Record<string, string> = { PMC: 'Planet Minecraft', MinecraftMaps: 'Minecraft Maps', 'Media Fire': 'MediaFire', Hielkemaps: 'Hielke Maps' };

const OURS = (
  <a className="mr-card is-big" href={u('/minecraft/java/hcpc')}>
    <span className="mr-pic"><Pic src={u('/minecrafticons/minecraft-hcpc/hcpc1-compresso.jpg')} /></span>
    <span className="mr-body">
      <h3 className="mr-name">Hardcore Parcore</h3>
      <span className="mr-desc">Our own Hardcore world. 3,000 days, one life, not one death.</span>
      <span><span className="mr-key">Look around</span></span>
    </span>
  </a>
);

function WorldList() {
  const data = useList<Data>('worlds');
  const tags = TAGS.worlds;
  const find = useFind(data && data.worlds,
    w => [w.name, w.by, w.desc, SITE[w.src] || w.src, w.version, w.schematic && 'schematic', ...w.tags.map(t => tags[t])].join(' '), w => w.tags);
  const [marked] = useMarked('world-', !!data);
  return (
    <>
      <Find find={find} what="worlds" tags={Object.entries(tags)} />
      <Cards list={data} what="worlds" find={find} big={find.q || find.tag ? undefined : OURS}>
        {find.found.map(w => (
          <Card key={w.id} id={'world-' + w.id} marked={marked === 'world-' + w.id} href={w.url} img={w.img} name={w.name} by={w.by} site={SITE[w.src] || w.src} desc={w.desc}
            meta={[w.version && 'Java ' + w.version, w.players && w.players !== '1+' && w.players + ' players', w.schematic && 'Schematic', ...w.tags.map(t => tags[t])].filter(Boolean).join(' · ')} />
        ))}
      </Cards>
    </>
  );
}

const OS = [['win', 'Windows'], ['mac', 'macOS'], ['linux', 'Linux']] as const;
const HOW = {
  win: ['Right-click the .zip and pick Extract All.', 'Press Win + R, paste this and press Enter. Drag the world folder in.'],
  mac: ['Double-click the .zip.', 'In Finder press Shift + Cmd + G, paste this and press Return. Drag the world folder in.'],
  linux: ['Right-click the .zip and pick Extract Here.', 'In Files press Ctrl + L, paste this and press Enter. Drag the world folder in.'],
};

function Install() {
  const [os, setOs] = useState<keyof typeof HOW>('win');
  useEffect(() => setOs(guessOs()), []);
  const path = SAVES[os];
  return (
    <Section title="Add a world to your game" acts={<Seg label="Your computer" items={OS} value={os} pick={setOs} />}>
      <Steps steps={[
        ['Unzip the download', <>{HOW[os][0]} The folder with level.dat inside is the world.</>],
        ['Move it into saves', <>{HOW[os][1]}<span className="mr-paste"><code>{path.split(/(?<=[\\/])/).map(s => <Fragment key={s}>{s}<wbr /></Fragment>)}</code><CopyBtn className="mr-key is-small" icon={null} text={path} aria-label="Copy the saves folder path" /></span></>],
        ['Match the version', 'Make an installation in the launcher with the version on the card. Parkour and puzzle maps often break on newer ones.'],
        ['Play a copy', 'Opening an old world in a newer version changes it for good. When the game asks, pick Create Backup and Load.'],
      ]} />
    </Section>
  );
}

export function Worlds() {
  return (
    <JavaPage title="Worlds" art="/minecrafticons/castle.jpg" line="Maps to download and play: parkour, adventures, castles, whole cities.">
      <WorldList />
      <Install />
    </JavaPage>
  );
}
