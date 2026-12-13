// /minecraft/java/mods: curated modpacks with a search and tag chips, single mods, launchers,
// essential mods, Modrinth's top 10 (modpacks or mods, live) and how to play a modpack.
import { Items, Launchers, LinkRow, ModrinthTop, PackGrid, SingleMods } from './Modpacks';
import { JavaPage } from './JavaPage';

const SRC = '/mc-modpacks.json';

export function Mods() {
  return (
    <JavaPage sub="Modpacks." sora>
      <div className="mch-ch mch-ch--surface" id="ch-modpacks" role="region" aria-label="Modpacks">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-modpacks" aria-labelledby="mc-modpacks-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-modpacks-t">
                  Curated{' '}
                  <em>modpacks.</em>
                </h3>
                <p className="mch-sec-sub">A modpack is a whole set of mods tuned to work together. Install one through a launcher and play.</p>
              </div>
            </header>
            <PackGrid src={SRC} label="Search modpacks" placeholder="Dungeons, Create, zombies" chipsLabel="Filter modpacks" noun="modpacks" />
          </section>
          <section className="mch-sec" id="mc-singlemods" aria-labelledby="mc-singlemods-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-singlemods-t">
                  Single{' '}
                  <em>mods.</em>
                </h3>
                <p className="mch-sec-sub">Add one to your own game instead of a whole pack.</p>
              </div>
            </header>
            <SingleMods src={SRC} />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--play" id="ch-modsetup" role="region" aria-label="Mod launchers">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-launchers" aria-labelledby="mc-launchers-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-launchers-t">
                  Mod{' '}
                  <em>launchers.</em>
                </h3>
                <p className="mch-sec-sub">A launcher installs the mod loader, the right Minecraft version and the pack for you.</p>
              </div>
            </header>
            <Launchers src={SRC} />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--solid mch-ch--cont" id="ch-modguide" role="region" aria-label="Essential mods and install">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-essentials" aria-labelledby="mc-essentials-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-essentials-t">
                  Essential{' '}
                  <em>mods.</em>
                </h3>
                <p className="mch-sec-sub">Performance fixes and the libraries other mods ask for.</p>
              </div>
            </header>
            <Items src={SRC} id="essGrid" list="essentials" />
          </section>
          <section className="mch-sec" id="mc-modrinth" aria-labelledby="mc-modrinth-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-modrinth-t">
                  Most downloaded on{' '}
                  <em>Modrinth.</em>
                </h3>
                <p className="mch-sec-sub">The ten most downloaded of all time, pulled from Modrinth when you open the page.</p>
              </div>
              <span className="mch-sec-meta">
                <i className="mch-live" aria-hidden="true" />
                Live
              </span>
            </header>
            <ModrinthTop tableLabel="Most downloaded on Modrinth" tabs={[{ id: 'tab-mr-packs', label: 'Modpacks', type: 'modpack' }, { id: 'tab-mr-mods', label: 'Mods', type: 'mod' }]} head={
              <div className="mch-st-head" role="row">
                <span role="columnheader">#</span>
                <span role="columnheader">Project</span>
                <span role="columnheader" className="mch-st-mode">Loaders</span>
                <span role="columnheader">Downloads</span>
                <span role="columnheader" className="mch-st-when">Updated</span>
              </div>
            } />
          </section>
          <section className="mch-sec" id="mc-install" aria-labelledby="mc-install-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-install-t">
                  Play a{' '}
                  <em>modpack.</em>
                </h3>
                <p className="mch-sec-sub">Three steps with a launcher. No files to move by hand.</p>
              </div>
            </header>
            <ol className="mch-steps">
              <li>
                <b>Get a launcher</b>
                <p>The CurseForge App or the Modrinth App, depending on where the pack is listed.</p>
              </li>
              <li>
                <b>Install the pack</b>
                <p>Search for it inside the launcher and press Install. It sets up the loader and the Minecraft version the pack needs.</p>
              </li>
              <li>
                <b>Give it memory</b>
                <p>Big packs need more RAM than vanilla. Raise it in the launcher settings; the pack page usually says how much.</p>
              </li>
            </ol>
            <LinkRow src={SRC} label="Where to find more mods" />
          </section>
        </div>
      </div>
    </JavaPage>
  );
}
