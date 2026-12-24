// /minecraft/java/shaders: the shaders in app/data/mc/shaders.json. Those on Modrinth get their live downloads and the PC their
// author says they need (one request for all). Then how to install one.
import { useEffect, useState } from 'react';
import { compact } from '../hub/parts';
import { TAGS } from './find';
import { JavaPage } from './JavaPage';
import { Card, Cards, Find, Section, Steps, to, useFind, useList } from './parts';

interface Shader { name: string; by?: string; desc: string; img: string; tags: string[]; href: string; modrinth?: string; source?: string }
interface Data { shaders: Shader[] }
interface Project { slug: string; downloads: number; categories?: string[]; additional_categories?: string[] }

// Modrinth's performance categories for shaders, lightest first.
const PC: [key: string, label: string][] = [['potato', 'Any PC'], ['low', 'Low-end PC'], ['medium', 'Mid-range PC'], ['high', 'High-end PC'], ['screenshot', 'For screenshots']];
// Authors often tick a range; their main categories say which PC the shader is built for, so those win.
const tier = (p: Project) => PC.find(([k]) => p.categories?.includes(k)) || PC.find(([k]) => p.additional_categories?.includes(k));

function ShaderList() {
  const data = useList<Data>('shaders');
  const [live, setLive] = useState<Record<string, Project>>({});
  useEffect(() => {
    if (!data) return;
    let on = true;
    fetch('https://api.modrinth.com/v2/projects?ids=' + encodeURIComponent(JSON.stringify(data.shaders.map(s => s.modrinth).filter(Boolean))))
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((list: Project[]) => on && setLive(Object.fromEntries(list.map(p => [p.slug, p]))), () => {}); // no answer: the cards go without
    return () => { on = false; };
  }, [data]);
  const tags = TAGS.shaders;
  const of = (s: Shader) => (s.modrinth ? live[s.modrinth] : undefined);
  const pc = (s: Shader) => { const p = of(s); return p && tier(p); };
  const find = useFind(data && data.shaders, s => [s.name, s.by, s.desc, pc(s)?.[1], s.source || 'Modrinth', ...s.tags.map(t => tags[t])].join(' '), s => s.tags);
  return (
    <>
      <Find find={find} what="shaders" tags={Object.entries(tags)} />
      <Cards list={data} what="shaders" find={find} more={['Modrinth', 'https://modrinth.com/shaders?s=downloads']}>
        {find.found.map(s => {
          const p = of(s), need = pc(s);
          return <Card key={s.name} href={s.href} img={s.img} name={s.name} by={s.by} site={s.source || 'Modrinth'} desc={s.desc}
            badge={need && <span className="mr-badge">{need[1]}</span>}
            meta={p ? <><span className="mr-wide">{s.tags.map(t => tags[t] + ' · ')}</span>{compact.format(p.downloads)} downloads</> : s.tags.map(t => tags[t]).join(' · ')} />;
        })}
      </Cards>
    </>
  );
}

export function Shaders() {
  return (
    <JavaPage title="Shaders" art="/minecrafticons/shadersbanner.jpg" line="Real light, shadows and water. The label on each picture is the PC it needs.">
      <ShaderList />
      <Section title="Install a shader">
        <Steps steps={[
          ['Get Iris', <>Run the <a {...to('https://www.irisshaders.dev/download')}>Iris installer</a> and start the game with its profile. Want no mod loader? <a {...to('https://optifine.net/downloads')}>OptiFine</a> works too, but slower.</>],
          ['Add the shader', 'Options, Video Settings, Shader Packs, then Open Shader Pack Folder. Drop the .zip in, still zipped.'],
          ['Turn it on', 'Pick it in the same list and press Apply. If the game slows down, lower the shader’s own settings there.'],
        ]} />
      </Section>
    </JavaPage>
  );
}
