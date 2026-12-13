// /minecraft/java/data-packs: curated data packs with a search and tag chips, Vanilla Tweaks
// picks, where to get packs, Modrinth's top 10 (by downloads or follows, live), how to add one,
// the pack commands, what to know, the tools that write packs, questions and more sites.
import { useTabs } from '../parts';
import { TermRow, useCmdModal, type Cmd } from '../hub/parts';
import { Items, Launchers, LinkRow, ModrinthTop, PackGrid } from './Modpacks';
import { JavaPage } from './JavaPage';

const SRC = '/mc-datapacks.json';

function WhereTabs() {
  const { on, tab } = useTabs<'in-new' | 'in-old' | 'in-srv'>('in-new');
  return (
    <>
      <div className="mch-tabs" role="tablist" aria-label="Where you are adding it">
        <button type="button" {...tab('in-new', 0)} id="tab-in-new" aria-controls="in-new">New world</button>
        {' '}
        <button type="button" {...tab('in-old', 1)} id="tab-in-old" aria-controls="in-old">Existing world</button>
        {' '}
        <button type="button" {...tab('in-srv', 2)} id="tab-in-srv" aria-controls="in-srv">Server</button>
      </div>
      <div id="in-new" role="tabpanel" aria-labelledby="tab-in-new" hidden={on !== 'in-new'}>
        <ol className="mch-steps">
          <li>
            <b>Open the pack list</b>
            <p>Create New World, go to the More tab and press Data Packs.</p>
          </li>
          <li>
            <b>Drop the zip in</b>
            <p>Drag the .zip onto the window, then click it to move it from Available to Selected.</p>
          </li>
          <li>
            <b>Create the world</b>
            <p>Press Done, then Create. Terrain packs like Terralith shape the world from the first chunk.</p>
          </li>
        </ol>
      </div>
      <div id="in-old" role="tabpanel" aria-labelledby="tab-in-old" hidden={on !== 'in-old'}>
        <ol className="mch-steps">
          <li>
            <b>Open the world folder</b>
            <p>Singleplayer, select the world, Edit, then Open World Folder.</p>
          </li>
          <li>
            <b>Drop the zip in</b>
            <p>Put the .zip in the datapacks folder inside it.</p>
          </li>
          <li>
            <b>Load it</b>
            <p>
              Join the world and type{' '}
              <code>/reload</code>
              . Terrain packs only change land you haven't explored yet.
            </p>
          </li>
        </ol>
      </div>
      <div id="in-srv" role="tabpanel" aria-labelledby="tab-in-srv" hidden={on !== 'in-srv'}>
        <ol className="mch-steps">
          <li>
            <b>Find the world folder</b>
            <p>It's named after level-name in server.properties, usually world.</p>
          </li>
          <li>
            <b>Upload the zip</b>
            <p>Put the .zip in world/datapacks with your host's file manager or FTP.</p>
          </li>
          <li>
            <b>Reload</b>
            <p>
              Run{' '}
              <code>/reload</code>
              {' '}from the console or as an op. Players don't install anything.
            </p>
          </li>
        </ol>
      </div>
    </>
  );
}

const CMDS: Cmd[] = [
  { name: "List packs", tag: "Every pack, on or off", note: "Every pack, on or off", cmd: "/datapack list", icon: "/minecrafticons/items/knowledge_book.png" },
  { name: "Only running packs", tag: "What's loaded right now", note: "What's loaded right now", cmd: "/datapack list enabled", icon: "/minecrafticons/items/book.png" },
  { name: "Reload", tag: "Loads new packs and file edits", note: "Loads new packs and file edits", cmd: "/reload", icon: "/minecrafticons/items/repeating_command_block.png" },
  { name: "Turn a pack off", tag: "Keeps the file in the folder", note: "Keeps the file in the folder", cmd: "/datapack disable \"file/Terralith.zip\"", icon: "/minecrafticons/items/barrier.png" },
  { name: "Turn on, top priority", tag: "Wins every clash", note: "Wins every clash", cmd: "/datapack enable \"file/Terralith.zip\" last", icon: "/minecrafticons/items/command_block.png" },
  { name: "Turn on, lowest priority", tag: "Loses every clash", note: "Loses every clash", cmd: "/datapack enable \"file/Terralith.zip\" first", icon: "/minecrafticons/items/chain_command_block.png" },
  { name: "Open pack settings", tag: "/function + Tab lists them", note: "/function + Tab lists them", cmd: "/function custom_nether_portals:config", icon: "/minecrafticons/items/comparator.png" },
  { name: "Player switches", tag: "No cheats needed", note: "No cheats needed", cmd: "/trigger TimberToggle", icon: "/minecrafticons/items/name_tag.png" },
];

function DpCommands() {
  const { show, modal } = useCmdModal();
  return (
    <>
      <ul className="mch-term-list mch-term-list--2col">
        {CMDS.map(c => <TermRow key={c.name} c={c} onOpen={show} painted />)}
      </ul>
      {modal}
    </>
  );
}

export function DataPacks() {
  return (
    <JavaPage sub="Data Packs." sora>
      <div className="mch-ch mch-ch--surface" id="ch-datapacks" role="region" aria-label="Data packs">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-datapacks" aria-labelledby="mc-datapacks-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-datapacks-t">
                  Curated{' '}
                  <em>data packs.</em>
                </h3>
                <p className="mch-sec-sub">A data pack is a zip that adds biomes, structures, bosses or new rules to vanilla. No mod loader needed. These are the most downloaded on Modrinth.</p>
              </div>
            </header>
            <PackGrid src={SRC} dataSrc={SRC} label="Search data packs" placeholder="Biomes, villages, dragon" chipsLabel="Filter data packs" noun="data packs" />
          </section>
          <section className="mch-sec" id="mc-vtpicks" aria-labelledby="mc-vtpicks-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-vtpicks-t">
                  Vanilla Tweaks{' '}
                  <em>favourites.</em>
                </h3>
                <p className="mch-sec-sub">Small fixes that keep vanilla feeling like vanilla. Tick the ones you want and download one zip.</p>
              </div>
            </header>
            <Items src={SRC} id="pickGrid" list="picks" />
            <div className="mch-panel-foot">
              <a className="art-all" href="https://vanillatweaks.net/picker/datapacks/" target="_blank" rel="noopener">
                Open the Vanilla Tweaks picker
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" />
                </svg>
              </a>
            </div>
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--play" id="ch-dpsetup" role="region" aria-label="Where to get data packs">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-dpsources" aria-labelledby="mc-dpsources-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-dpsources-t">
                  Where to{' '}
                  <em>get them.</em>
                </h3>
                <p className="mch-sec-sub">Four sites cover almost every data pack worth playing.</p>
              </div>
            </header>
            <Launchers src={SRC} />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--surface mch-ch--solid" id="ch-dpguide" role="region" aria-label="Using data packs">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-modrinth" aria-labelledby="mc-modrinth-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-modrinth-t">
                  Top 10 on{' '}
                  <em>Modrinth.</em>
                </h3>
                <p className="mch-sec-sub">Pulled live from Modrinth when you open the page. A few are add-ons for mods, so check the pack page first.</p>
              </div>
              <span className="mch-sec-meta">
                <i className="mch-live" aria-hidden="true" />
                Live
              </span>
            </header>
            <ModrinthTop tableLabel="Top data packs on Modrinth" tabs={[{ id: 'tab-mr-dl', label: 'Most downloaded', type: 'datapack', index: 'downloads' }, { id: 'tab-mr-fol', label: 'Most followed', type: 'datapack', index: 'follows' }]} head={
              <div className="mch-st-head" role="row">
                <span role="columnheader">#</span>
                <span role="columnheader">Pack</span>
                <span role="columnheader" className="mch-st-mode">Type</span>
                <span role="columnheader">Count</span>
                <span role="columnheader" className="mch-st-when">Updated</span>
              </div>
            } />
          </section>
          <section className="mch-sec" id="mc-install" aria-labelledby="mc-install-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-install-t">
                  Add a{' '}
                  <em>data pack.</em>
                </h3>
                <p className="mch-sec-sub">Keep the download zipped. Minecraft reads the .zip as it is.</p>
              </div>
            </header>
            <WhereTabs />
          </section>
          <section className="mch-sec" id="mc-dpcmds" aria-labelledby="mc-dpcmds-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-dpcmds-t">
                  Pack{' '}
                  <em>commands.</em>
                </h3>
                <p className="mch-sec-sub">Run and control packs without leaving the game. Swap in your own file name.</p>
              </div>
            </header>
            <div className="mch-term">
              <div className="mch-term-bar">
                <span className="mch-term-hint">Tap Copy, paste into chat. Only /trigger works with cheats off</span>
              </div>
              <DpCommands />
            </div>
          </section>
          <section className="mch-sec" id="mc-dpknow" aria-labelledby="mc-dpknow-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-dpknow-t">
                  Before you{' '}
                  <em>play.</em>
                </h3>
                <p className="mch-sec-sub">The rules every pack follows, in one screen.</p>
              </div>
            </header>
            <div className="mch-qref">
              <div className="mch-qref-col">
                <h4 className="mch-qref-h">Running packs</h4>
                <dl>
                  <div>
                    <dt>Cheats or op</dt>
                    <dd>
                      Every{' '}
                      <code>/datapack</code>
                      {' '}command needs them. Singleplayer: Open to LAN, Allow Commands.
                    </dd>
                  </div>
                  <div>
                    <dt>Load order</dt>
                    <dd>
                      Lower in{' '}
                      <code>/datapack list</code>
                      {' '}wins when two packs change the same thing.
                    </dd>
                  </div>
                  <div>
                    <dt>What /reload misses</dt>
                    <dd>New biomes, dimensions and terrain only apply after you leave and rejoin.</dd>
                  </div>
                </dl>
              </div>
              <div className="mch-qref-col">
                <h4 className="mch-qref-h">Your world</h4>
                <dl>
                  <div>
                    <dt>One world at a time</dt>
                    <dd>Each world has its own datapacks folder. New worlds start without them.</dd>
                  </div>
                  <div>
                    <dt>Back up first</dt>
                    <dd>Copy the world before adding terrain or structure packs. Generated chunks can't be undone.</dd>
                  </div>
                  <div>
                    <dt>Removing a pack</dt>
                    <dd>Structures it built and items it gave out stay. Only new behaviour stops.</dd>
                  </div>
                </dl>
              </div>
              <div className="mch-qref-col">
                <h4 className="mch-qref-h">Versions</h4>
                <dl>
                  <div>
                    <dt>Version warnings</dt>
                    <dd>"Made for an older version" warns you, it doesn't block the pack.</dd>
                  </div>
                  <div>
                    <dt>Big updates</dt>
                    <dd>Terrain packs usually break across them. Wait for the pack's own update.</dd>
                  </div>
                  <div>
                    <dt>Experiments</dt>
                    <dd>Mojang's experimental packs can only be switched on when creating a world.</dd>
                  </div>
                </dl>
              </div>
              <div className="mch-qref-col">
                <h4 className="mch-qref-h">Servers & fixes</h4>
                <dl>
                  <div>
                    <dt>Players install nothing</dt>
                    <dd>The pack runs on the server. Joining players need no files.</dd>
                  </div>
                  <div>
                    <dt>Two-zip packs</dt>
                    <dd>
                      Packs with new models also ship a resource pack. Push it with{' '}
                      <code>resource-pack</code>
                      {' '}in server.properties.
                    </dd>
                  </div>
                  <div>
                    <dt>Nothing happens?</dt>
                    <dd>Turn on the output log in the launcher settings. Broken files are named there on load.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
          <section className="mch-sec" id="mc-essentials" aria-labelledby="mc-essentials-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-essentials-t">
                  Make{' '}
                  <em>your own.</em>
                </h3>
                <p className="mch-sec-sub">A data pack is folders of JSON and command files. These do the hard part.</p>
              </div>
            </header>
            <Items src={SRC} id="essGrid" list="essentials" />
          </section>
          <section className="mch-sec" id="mc-dpfaq" aria-labelledby="mc-dpfaq-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-dpfaq-t">
                  Good to{' '}
                  <em>know.</em>
                </h3>
              </div>
            </header>
            <div className="mch-faq">
              <details>
                <summary>Data pack or mod: what's the difference?</summary>
                <p>Data packs run on plain vanilla. No Fabric, no Forge, no launcher, and players joining a server install nothing. Mods can add whole new code and blocks; data packs reshape what the game already has: terrain, structures, loot, recipes and mob behaviour.</p>
              </details>
              <details>
                <summary>Do they work on Bedrock?</summary>
                <p>No. Data packs are Java Edition only. Bedrock has its own add-ons (behaviour packs), and they aren't interchangeable.</p>
              </details>
              <details>
                <summary>Can I add a terrain pack to an old world?</summary>
                <p>Yes, but it only changes chunks you haven't loaded yet, so there will be a hard edge where old land meets new. For packs like Terralith or Tectonic, a fresh world looks far better.</p>
              </details>
              <details>
                <summary>My pack doesn't show up. Why?</summary>
                <p>
                  Open the zip:{' '}
                  <code>pack.mcmeta</code>
                  {' '}must sit at the top, not inside another folder. A zip downloaded from GitHub's green button is often nested one level too deep. Also check the pack supports your Minecraft version.
                </p>
              </details>
              <details>
                <summary>Do data packs work on Realms?</summary>
                <p>Yes. Add them to a singleplayer world, then upload that world to your Realm.</p>
              </details>
            </div>
            <LinkRow src={SRC} label="Where to find more data packs" />
          </section>
        </div>
      </div>
    </JavaPage>
  );
}
