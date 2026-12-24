// /minecraft/java/resource-packs: every pack in app/data/mc/packs.json by kind, Modrinth's most
// downloaded, and how to add one.
import { TAGS } from './find';
import { JavaPage } from './JavaPage';
import { Card, Find, None, Section, Steps, Top, useFind, useList } from './parts';

interface Pack { name: string; by?: string; desc: string; img: string; cat: string; source: string; href: string }
interface Data { categories: { key: string; sub: string }[]; packs: Pack[] }

function PackList() {
  const data = useList<Data>('packs');
  const label = TAGS.packs;
  const find = useFind(data && data.packs, p => [p.name, p.by, p.desc, p.source, label[p.cat]].join(' '), p => [p.cat]);
  return (
    <>
      <Find find={find} what="resource packs" tags={Object.entries(label)} />
      {data === false ? <p className="mr-none">The resource packs did not load. Refresh the page to try again.</p>
        : !data ? <div className="mr-cards" aria-busy="true">{Array.from({ length: 12 }, (_, i) => <span key={i} className="mr-card is-wait" />)}</div>
          : !find.found.length ? <None what="resource packs" find={find} />
            : data.categories.map(c => {
              const packs = find.found.filter(p => p.cat === c.key);
              return packs.length > 0 && (
                <section key={c.key} className="mr-group" aria-label={label[c.key]}>
                  <header className="mr-head">
                    <div><h2>{label[c.key]}</h2><p>{c.sub}</p></div>
                  </header>
                  <div className="mr-cards">
                    {packs.map(p => <Card key={p.name} href={p.href} img={p.img} name={p.name} by={p.by} site={p.source} desc={p.desc} />)}
                  </div>
                </section>
              );
            })}
    </>
  );
}

export function ResourcePacks() {
  return (
    <JavaPage title="Resource Packs" art="/minecrafticons/warden.jfif" line="Change how the game looks and sounds, from one lantern to every block.">
      <PackList />
      {/* language packs (locale) and add-ons for mods (modded) are listed there too: not what this page is about */}
      <Top kinds={[['resourcepack', 'Resource packs']]} skip={['locale', 'modded']} />
      <Section title="Add a resource pack">
        <Steps steps={[
          ['Download the .zip', 'Keep it zipped. The game reads it as it is.'],
          ['Drop it in the folder', 'Options, Resource Packs, then Open Pack Folder. Put the .zip in there.'],
          ['Turn it on', 'Back in the game, click the pack to move it to Selected and press Done.'],
          ['Put small packs on top', 'The pack higher in the list wins, so a new lantern goes above a full pack.'],
        ]} />
      </Section>
    </JavaPage>
  );
}
