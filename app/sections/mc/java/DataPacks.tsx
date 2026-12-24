// /minecraft/java/data-packs: the packs in app/data/mc/datapacks.json, small Vanilla Tweaks picks, how to add one and the four
// commands that run them.
import { useState } from 'react';
import { useCmdModal, type Cmd } from '../hub/parts';
import { CmdRows } from './Commands';
import { TAGS } from './find';
import { JavaPage } from './JavaPage';
import { Card, Cards, EXT, Find, Rows, Section, Seg, Steps, to, useFind, useList, type Row } from './parts';

interface Pack { name: string; by?: string; desc: string; img: string; tags: string[]; href: string }
interface Data { datapacks: Pack[]; picks: Row[] }

const WHERE = [['new', 'New world'], ['old', 'Existing world'], ['server', 'Server']] as const;
const HOW: Record<(typeof WHERE)[number][0], React.ComponentProps<typeof Steps>['steps']> = {
  new: [
    ['Open the pack list', 'Create New World, the More tab, then Data Packs.'],
    ['Drop the .zip in', 'Drag it onto the window, still zipped, then click it to move it to Selected.'],
    ['Create the world', 'Press Done, then Create. Terrain packs shape it from the first chunk.'],
  ],
  old: [
    ['Back it up', 'Singleplayer, pick the world, Edit, then Make Backup. What a pack builds stays when the pack goes.'],
    ['Drop the .zip in', 'In the same menu press Open World Folder and put it in datapacks, still zipped.'],
    ['Load it', <>Join the world and type <code>/reload</code>. Terrain packs need you to leave and join again, and only change land you haven’t seen.</>],
  ],
  server: [
    ['Find the world folder', 'It has the name after level-name in server.properties, usually world.'],
    ['Upload the .zip', 'Put it in world/datapacks with your host’s file manager or FTP.'],
    ['Load it', <>Run <code>/reload</code> from the console. Players install nothing.</>],
  ],
};

const icon = (n: string) => `/minecrafticons/items/${n}.png`; // CmdRows puts the site's folder in front
const CMDS: Cmd[] = [
  { name: 'List your packs', note: 'Every pack in this world, on or off.', cmd: '/datapack list', icon: icon('knowledge_book') },
  { name: 'Load changes', note: 'Reads new packs and edited files.', cmd: '/reload', icon: icon('repeating_command_block') },
  { name: 'Turn a pack off', note: 'Put your own file name in the quotes.', cmd: '/datapack disable "file/Terralith.zip"', icon: icon('barrier') },
  { name: 'Turn a pack on', note: 'Loads it last, so it wins when two packs clash.', cmd: '/datapack enable "file/Terralith.zip" last', icon: icon('command_block') },
];

function Add() {
  const [where, setWhere] = useState<(typeof WHERE)[number][0]>('new');
  const { show, modal } = useCmdModal();
  return (
    <>
      <Section title="Add a data pack" acts={<Seg label="Where" items={WHERE} value={where} pick={setWhere} />}>
        <Steps steps={HOW[where]} />
      </Section>
      <Section title="Pack commands" note="They need cheats on, or operator rights on a server.">
        <CmdRows cmds={CMDS} show={show} />
      </Section>
      {modal}
    </>
  );
}

export function DataPacks() {
  const data = useList<Data>('datapacks');
  const tags = TAGS.datapacks;
  const find = useFind(data && data.datapacks, p => [p.name, p.by, p.desc, ...p.tags.map(t => tags[t])].join(' '), p => p.tags);
  return (
    <JavaPage title="Data Packs" art="/minecrafticons/minecarftearth.jpg" line="New land, structures and bosses, with no mods to install.">
      <Find find={find} what="data packs" tags={Object.entries(tags)} />
      <Cards list={data} what="data packs" find={find} more={['Modrinth', 'https://modrinth.com/datapacks?s=downloads']}>
        {find.found.map(p => <Card key={p.name} href={p.href} img={p.img} name={p.name} by={p.by} site="Modrinth" desc={p.desc} meta={p.tags.map(t => tags[t]).join(' · ')} />)}
      </Cards>
      {data && (
        <Section title="Small tweaks" note="From Vanilla Tweaks: tick the ones you want there and download one .zip."
          acts={<a className="mr-key is-small" {...to('https://vanillatweaks.net/picker/datapacks/')}>Open the picker{EXT}</a>}>
          <Rows rows={data.picks} />
        </Section>
      )}
      <Add />
    </JavaPage>
  );
}
