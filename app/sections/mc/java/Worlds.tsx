// /minecraft/java/worlds: our own world in a ruined portal, every world from /mc-worlds.json with a
// search and tag chips, an animated "install a world" walkthrough and questions.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CopyBtn } from '../parts';
import { Chips, Empty, Fail, ModCard, SearchBar, dots, useJson } from '../hub/parts';
import { Mcf, useSwirl } from '../hub/Mcf';
import { guessOs, pathFor, startInstall } from './worldInstall';
import { JavaPage } from './JavaPage';

const NETHER: [string, number, number] = ['/images/minecraft/lobby/nether.webp', 1920, 1080];

interface World { id: number; name: string; by?: string; url: string; img: string; desc: string; src: string; version?: string; players?: string; schematic?: boolean; tags: string[] }
interface Data { tags: Record<string, string>; worlds: World[] }

/** A portal showing one world, no list: the swirl runs round it while it is on screen. */
function Solo({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useSwirl(box);
  return <div className="wp-solo" ref={box}>{children}</div>;
}

const host = (url: string) => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } };

/** Every world: search, tag chips (counts follow the search, an empty chip greys out), the cards. */
function WorldList() {
  const data = useJson<Data>('/mc-worlds.json');
  const [q, setQ] = useState('');
  const [active, setActive] = useState('all');
  const [target, setTarget] = useState('');
  const worlds = data ? data.worlds : [];
  const tags = data ? data.tags : {};
  const needle = q.trim().toLowerCase();
  const hitQ = worlds.map(w => !needle || [w.name, w.by, w.desc, w.src, w.version, w.schematic ? 'schematic' : '', ...w.tags.map(t => tags[t])].join(' ').toLowerCase().includes(needle));
  const n = (t: string) => worlds.filter((w, i) => hitQ[i] && (t === 'all' || w.tags.includes(t))).length;
  const shown = n(active);
  // shared links (#world-12) land on the card and mark it
  useEffect(() => {
    if (!data) return;
    const id = location.hash.slice(1);
    if (/^world-\d+$/.test(id) && data.worlds.some(w => 'world-' + w.id === id)) setTarget(id);
  }, [data]);
  useEffect(() => { if (target) document.getElementById(target)?.scrollIntoView({ block: 'center' }); }, [target]);
  return (
    <>
      <SearchBar id="worldFind" label="Search worlds" placeholder="Parkour, castle, MrBeast" value={q} onChange={setQ} countId="worldCount"
        count={!data ? '' : shown === worlds.length ? worlds.length + ' worlds' : shown + ' of ' + worlds.length + ' worlds'} />
      <Chips id="worldChips" label="Filter worlds" active={active} onPick={setActive}
        chips={!data ? [] : ['all', ...Object.keys(tags)].map(t => ({ key: t, label: t === 'all' ? 'All' : tags[t], n: n(t), disabled: !n(t) && t !== active }))} />
      <div className="mch-mods mch-mods--grid mch-mods--cards" id="worldGrid" style={{ '--cols': '5' } as React.CSSProperties}>
        {data === false ? <Fail what="world list" /> : worlds.map((w, i) => {
          const meta = [...(w.players ? [w.players + ' players'] : []), ...(w.schematic ? ['Schematic'] : []), ...w.tags.map(t => tags[t])];
          return (
            <ModCard key={w.id} className={'mwl-card' + (target === 'world-' + w.id ? ' is-target' : '')} id={'world-' + w.id} href={w.url} img={w.img}
              rank={(i < 9 ? '0' : '') + (i + 1)} name={w.name} by={w.by} desc={w.desc} tags={dots(meta)}
              site={'https://www.google.com/s2/favicons?domain=' + host(w.url) + '&sz=64'} source={w.src}
              media={w.version ? <span className="mwl-ver"><small>Java</small>{w.version}</span> : undefined}
              hidden={!(hitQ[i] && (active === 'all' || w.tags.includes(active)))} />
          );
        })}
      </div>
      <Empty id="world" noun="worlds" q={q} hidden={!data || shown > 0} onReset={() => { setQ(''); setActive('all'); }} />
    </>
  );
}

/** "Install a world": the computer buttons, the walkthrough (the old engine, in worldInstall.ts)
 *  and the four steps; step 2 carries the saves address for the computer picked. */
function Install() {
  const box = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof startInstall> | null>(null);
  const [path, setPath] = useState('');
  useEffect(() => {
    const first = guessOs();
    setPath(pathFor(first));
    const e = startInstall(box.current!, first);
    engine.current = e;
    return () => e.stop();
  }, []);
  const pick = (k: 'win' | 'mac' | 'linux') => { setPath(pathFor(k)); engine.current?.setOs(k); };
  return (
    <div className="mwi" id="worldInstall" data-os="win" ref={box}>
      <div className="mch-seg mwi-os" role="group" aria-label="Your computer">
        <button type="button" data-os="win" aria-pressed="true" onClick={() => pick('win')}>Windows</button>
        {' '}
        <button type="button" data-os="mac" aria-pressed="false" onClick={() => pick('mac')}>macOS</button>
        {' '}
        <button type="button" data-os="linux" aria-pressed="false" onClick={() => pick('linux')}>Linux</button>
      </div>
      <div className="mwi-body">
        <figure className="mwi-fig">
          <div className="mwi-stage" id="mwiStage" aria-hidden="true" data-mode="win">
            <div className="mwi-desk">
              <div className="mwi-win" id="mwiWin">
                <div className="mwi-bar">
                  <span className="mwi-lights">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="mwi-title" id="mwiTitle" />
                  <span className="mwi-ctl">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="mwi-addr">
                  <span className="mwi-arrows">‹ ›</span>
                  <span className="mwi-path" id="mwiPath" />
                </div>
                <div className="mwi-head">
                  <span>Name</span>
                  <span>Type</span>
                  <span>Size</span>
                </div>
                <div className="mwi-rows" id="mwiRows" />
              </div>
              <div className="mwi-mini">
                <div className="mwi-bar">
                  <span className="mwi-lights">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="mwi-title">Downloads</span>
                  <span className="mwi-ctl">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="mwi-rows">
                  <div className="mwi-row is-sel" id="mwiSrc">
                    <span className="mwi-n">
                      <svg viewBox="0 0 24 24">
                        <path d="M2 6.5A1.5 1.5 0 0 1 3.5 5h5l2 2h10A1.5 1.5 0 0 1 22 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" fill="#e8b84a" />
                        <path d="M2 9h20v9.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" fill="#f5cd62" />
                      </svg>
                      <b>Hardcore Parcore</b>
                    </span>
                  </div>
                </div>
              </div>
              <div className="mwi-menu" id="mwiMenu" />
              <div className="mwi-ghost" id="mwiGhost">
                <svg viewBox="0 0 24 24">
                  <path d="M2 6.5A1.5 1.5 0 0 1 3.5 5h5l2 2h10A1.5 1.5 0 0 1 22 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" fill="#e8b84a" />
                  <path d="M2 9h20v9.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" fill="#f5cd62" />
                </svg>
                Hardcore Parcore
              </div>
              <div className="mwi-tip" id="mwiTip" />
            </div>
            <canvas className="mwi-mc" id="mwiMc" />
            {' '}
            <svg className="mwi-cursor" id="mwiCursor" viewBox="0 0 16 24">
              <path d="M1.5 1.5v17.5l4.4-4.2 3 6.9 3-1.3-3-6.8h6z" fill="#fff" stroke="#000" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
          </div>
          <figcaption className="mwi-cap">
            Shown:{' '}
            <a href="/minecraft/java/hcpc">Hardcore Parcore</a>
            , our own hardcore world. 3,000 days, still on its first life.
          </figcaption>
        </figure>
        <ol className="mwi-steps">
          <li className="mwi-step is-on" aria-current="step">
            <button type="button">
              <span className="mwi-num">1</span>
              <b>Unzip the download</b>
            </button>
            {' '}
            <p>
              <span data-for="win">Right-click the .zip and pick Extract All.</span>
              <span data-for="mac">Double-click the .zip.</span>
              <span data-for="linux">Right-click the .zip and pick Extract Here.</span>
              {' '}Open the folder you get: if level.dat is inside, that folder is the world. If you only see another folder, that one is.
            </p>
          </li>
          <li className="mwi-step">
            <button type="button">
              <span className="mwi-num">2</span>
              <b>Move it into saves</b>
            </button>
            {' '}
            <p>
              <span data-for="win">Press Win + R, paste this path and press Enter.</span>
              <span data-for="mac">In Finder, press Shift + Cmd + G, paste this path and press Return.</span>
              <span data-for="linux">In Files, press Ctrl + L, paste this path and press Enter.</span>
              {' '}Then drag the world folder in.
            </p>
            <div className="mch-seedrow mwi-pathrow">
              <code className="mch-seedval" id="mwiPathCode">{path}</code>
              <div className="mch-seedacts">
                <CopyBtn id="mwiPathCopy" text={path} />
              </div>
            </div>
          </li>
          <li className="mwi-step">
            <button type="button">
              <span className="mwi-num">3</span>
              <b>Match the version</b>
            </button>
            {' '}
            <p>The version is on the world's card. In the Minecraft Launcher, open Installations, then New installation, and pick it. Parkour, puzzle and minigame maps run on commands that often break in a newer release.</p>
          </li>
          <li className="mwi-step">
            <button type="button">
              <span className="mwi-num">4</span>
              <b>Back up, then play</b>
            </button>
            {' '}
            <p>Opening an older world in a newer game upgrades it for good. When Minecraft asks, pick Create Backup and Load. The copy goes to .minecraft/backups.</p>
          </li>
        </ol>
      </div>
    </div>
  );
}

export function Worlds() {
  return (
    <JavaPage sub="Worlds." bg={NETHER}>
      <div className="mch-ch wl-feat" id="ch-feat">
        <div className="mch-frame wl-feat-body" role="region" aria-label="Featured world">
          <section className="mch-sec" id="mc-featured" aria-labelledby="mc-featured-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h2 className="mch-sec-title" id="mc-featured-t">
                  Featured{' '}
                  <em>world.</em>
                </h2>
                <div className="ml-guide">
                  <img className="ml-guide-face" src="/images/minecraft/piglin/face.webp" alt="" width="40" height="40" decoding="async" />
                  <p>
                    <b>Piglin</b>
                    3,000 days of Hardcore and not one death. I'd almost step into the Overworld for this one. Almost.
                  </p>
                </div>
              </div>
            </header>
            <Solo>
              <div className="wl-stage">
                <div className="wp-gate">
                  <a className="wp-portal" href="/minecraft/java/hcpc" tabIndex={-1} aria-hidden="true">
                    <canvas className="wp-swirl" />
                    <span className="wp-world">
                      <img className="wp-bg" src="/minecrafticons/minecraft-hcpc/hcpc3-compresso.jpg" alt="" decoding="async" />
                      <img className="wp-img" src="/minecrafticons/minecraft-hcpc/hcpc3-compresso.jpg" alt="" decoding="async" />
                    </span>
                    <Mcf className="wp-rank" data-mc="Featured" data-c="ffaa00" data-s="3">Featured</Mcf>
                  </a>
                  {' '}
                  <i className="wp-cry" style={{ left: "calc(3*var(--B))", top: "0" }} />
                  <i className="wp-cry" style={{ right: "calc(5*var(--B))", top: "0" }} />
                  <i className="wp-cry" style={{ left: "0", top: "calc(4*var(--B))" }} />
                  <i className="wp-cry" style={{ right: "0", top: "calc(2*var(--B))" }} />
                  <i className="wp-cry" style={{ left: "calc(2*var(--B))", bottom: "0" }} />
                  <i className="wp-cry" style={{ right: "calc(3*var(--B))", bottom: "0" }} />
                  <i className="wp-cry" style={{ right: "0", bottom: "0" }} />
                  {' '}
                  <span className="wp-px" aria-hidden="true">
                    <i className="wp-p" style={{ "--x": "6%", "--y": "18%", "--dx": "14px", "--dy": "-46px", "--d": "3.2s", "--t": "0s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "12%", "--y": "72%", "--dx": "22px", "--dy": "-60px", "--d": "4.1s", "--t": "-1.3s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "20%", "--y": "40%", "--dx": "-18px", "--dy": "-52px", "--d": "3.6s", "--t": "-2.2s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "30%", "--y": "84%", "--dx": "10px", "--dy": "-70px", "--d": "4.6s", "--t": "-0.4s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "44%", "--y": "22%", "--dx": "-12px", "--dy": "-40px", "--d": "3.0s", "--t": "-1.8s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "55%", "--y": "66%", "--dx": "16px", "--dy": "-58px", "--d": "4.3s", "--t": "-3.1s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "66%", "--y": "30%", "--dx": "-20px", "--dy": "-64px", "--d": "3.8s", "--t": "-0.9s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "76%", "--y": "78%", "--dx": "12px", "--dy": "-48px", "--d": "3.4s", "--t": "-2.6s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "86%", "--y": "46%", "--dx": "-14px", "--dy": "-56px", "--d": "4.0s", "--t": "-1.5s" } as React.CSSProperties} />
                    <i className="wp-p" style={{ "--x": "94%", "--y": "14%", "--dx": "8px", "--dy": "-44px", "--d": "3.3s", "--t": "-3.4s" } as React.CSSProperties} />
                  </span>
                </div>
              </div>
              <div className="wp-plate">
                <Mcf className="wp-name" data-mc="Hardcore Parcore" data-s="3">Hardcore Parcore</Mcf>
                {' '}
                <p className="wp-desc">In Hardcore, dying deletes the world for good. This one is still standing. Walk through everything 3,000 days built.</p>
                <ul className="wp-facts">
                  <li>
                    <img src="/minecrafticons/gui/heart_full.png" alt="" />
                    Hardcore
                  </li>
                  <li>
                    <img src="/minecrafticons/items/clock.png" alt="" />
                    <b>3,000</b>
                    {' '}days
                  </li>
                  <li>
                    <img src="/minecrafticons/items/totem_of_undying.png" alt="" />
                    <b>0</b>
                    {' '}deaths
                  </li>
                  <li>
                    <img src="/minecrafticons/items/filled_map.png" alt="" />
                    Java{' '}
                    <b>1.21.6</b>
                  </li>
                </ul>
                {' '}
                <a className="ml-btn ml-btn--red wp-play" href="/minecraft/java/hcpc">
                  Enter Parcrop Village
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </Solo>
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--surface" id="ch-worlds" role="region" aria-label="Worlds">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-library" aria-labelledby="mc-library-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-library-t">
                  Every{' '}
                  <em>world.</em>
                </h3>
                <div className="ml-guide">
                  <img className="ml-guide-face" src="/images/minecraft/piglin/face.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                  <p>
                    <b>Piglin</b>
                    Search by name or creator, or pick what you want to play. The badge is the version it was built for. None of them are gold. I checked.
                  </p>
                </div>
              </div>
            </header>
            <WorldList />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--play" id="ch-worldhelp" role="region" aria-label="Install a world">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-install" aria-labelledby="mc-install-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-install-t">
                  Install a{' '}
                  <em>world.</em>
                </h3>
                <div className="ml-guide">
                  <img className="ml-guide-face" src="/images/minecraft/piglin/face.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                  <p>
                    <b>Piglin</b>
                    Four steps on Java. Pick your computer. Easier than bartering, and you keep your gold.
                  </p>
                </div>
              </div>
            </header>
            <Install />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--surface mch-ch--solid" id="ch-worldfaq" role="region" aria-label="World questions">
        <div className="mch-frame">
          <section className="mch-sec ml-qa" id="mc-faq" aria-labelledby="mc-faq-t">
            <div className="ml-qa-side">
              <header className="mch-sec-head">
                <div className="mch-sec-text">
                  <h3 className="mch-sec-title" id="mc-faq-t">
                    World{' '}
                    <em>questions.</em>
                  </h3>
                  <div className="ml-guide">
                    <img className="ml-guide-face" src="/images/minecraft/piglin/face.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    <p>
                      <b>Piglin</b>
                      Ask away. Answers are free. Yours isn't here? Drop it in the box.
                    </p>
                  </div>
                </div>
              </header>
              <div data-feedback="" />
            </div>
            <div className="qa-list">
              <details className="qa-item" name="qa">
                <summary>
                  <span className="qa-ico">
                    <img src="/minecrafticons/items/recovery_compass.png" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="qa-q">My world doesn't show up in the list.</span>
                  <i className="qa-tog" aria-hidden="true" />
                </summary>
                <div className="qa-a">
                  <p>
                    The folder in saves has to hold{' '}
                    <b>level.dat</b>
                    {' '}directly. Open the folder you moved: if all you see is one more folder, move that inner folder into{' '}
                    <b>saves</b>
                    {' '}instead.
                  </p>
                </div>
              </details>
              <details className="qa-item" name="qa">
                <summary>
                  <span className="qa-ico">
                    <img src="/minecrafticons/items/bundle.png" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="qa-q">The download is a .rar, not a .zip.</span>
                  <i className="qa-tog" aria-hidden="true" />
                </summary>
                <div className="qa-a">
                  <p>
                    Windows 11 opens .rar files on its own. On older Windows use{' '}
                    <b>7-Zip</b>
                    , on a Mac{' '}
                    <b>The Unarchiver</b>
                    , on Linux your archive manager. The folder inside works the same way.
                  </p>
                </div>
              </details>
              <details className="qa-item" name="qa">
                <summary>
                  <span className="qa-ico">
                    <img src="/minecrafticons/items/clock.png" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="qa-q">It says "Incompatible version" or won't open.</span>
                  <i className="qa-tog" aria-hidden="true" />
                </summary>
                <div className="qa-a">
                  <p>
                    The world was saved in a newer version than your game. Install that version from the Launcher's{' '}
                    <b>Installations</b>
                    {' '}tab and open it there.
                  </p>
                </div>
              </details>
              <details className="qa-item" name="qa">
                <summary>
                  <span className="qa-ico">
                    <img src="/minecrafticons/items/structure_block.png" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="qa-q">What does "Schematic" on a card mean?</span>
                  <i className="qa-tog" aria-hidden="true" />
                </summary>
                <div className="qa-a">
                  <p>
                    That download is a build, not a world. Paste it into your own world with{' '}
                    <b>WorldEdit</b>
                    {' '}or{' '}
                    <b>Litematica</b>
                    {' '}instead of putting it in saves.
                  </p>
                </div>
              </details>
              <details className="qa-item" name="qa">
                <summary>
                  <span className="qa-ico">
                    <img src="/minecrafticons/items/player_head.png" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="qa-q">Can I play these with friends?</span>
                  <i className="qa-tog" aria-hidden="true" />
                </summary>
                <div className="qa-a">
                  <p>
                    For people on your network, open the world and use{' '}
                    <b>Open to LAN</b>
                    {' '}in the pause menu. For anyone else, run it on a server: put the world folder next to the server and set{' '}
                    <b>level-name</b>
                    {' '}in server.properties to the folder's name.
                  </p>
                </div>
              </details>
              <details className="qa-item" name="qa">
                <summary>
                  <span className="qa-ico">
                    <img src="/minecrafticons/blocks/bedrock.png" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="qa-q">Do these work on Bedrock?</span>
                  <i className="qa-tog" aria-hidden="true" />
                </summary>
                <div className="qa-a">
                  <p>They are Java worlds. Some creators also publish a Bedrock version, like Mosslorn, Stonehill Castle and Zaxestas: check the download page.</p>
                </div>
              </details>
            </div>
          </section>
        </div>
      </div>
    </JavaPage>
  );
}
