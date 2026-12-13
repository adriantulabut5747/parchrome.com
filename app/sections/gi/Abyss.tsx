// /genshin-impact/abyss (ported from genshin-abyss.js): four arched gates pick a floor (9 to 12), then that
// floor's ley line disorders and three chambers below (AbyssFloor, the same markup as the Endgame page).
// Data: the feed's endgame.abyss + challenges (period, reward). The picked floor stays in the address
// (?floor=12); Floor 9 first.
import { useEffect, useState } from 'react';
import { MONTHS, feed as getFeed, glide, now, type Feed } from './core';
import { AbyssFloor, Cd, More, type Floor } from './parts';
import { GiMain } from './skeleton';

const day = (t: number) => {
  const d = new Date((t + 8 * 3600) * 1000);
  return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate();
};
const lastDay = (t: number) => day(t - 4 * 3600); // modes end at 03:59, which still belongs to the day before
/** "Lv. 95–100": the floor's lowest and highest chamber level. */
function levels(f: Floor) {
  const l = f.chambers.map(c => c.level).filter(Boolean);
  if (!l.length) return '';
  const lo = Math.min(...l), hi = Math.max(...l);
  return lo === hi ? String(lo) : lo + '–' + hi;
}

export function Abyss() {
  const [data, setData] = useState<Feed | null | false>(null); // false = failed
  const [floor, setFloor] = useState(0);
  useEffect(() => {
    getFeed().then(setData, err => { console.error('Abyss failed to load:', err); setData(false); });
  }, []);
  const eg = (data && data.endgame) || {};
  const a = eg.abyss as { floors?: Floor[]; version?: string } | undefined;
  const floors = (a && a.floors) || [];
  const tower = data ? (data.challenges || []).find(c => c.type === 'ActTypeTower' && c.end > now()) : undefined;
  const first = floors.length ? (floors.find(f => f.floor === 9) || floors[0]).floor : 0;
  useEffect(() => {
    if (!floors.length) return;
    const asked = +new URLSearchParams(location.search).get('floor')!;
    setFloor(floors.some(f => f.floor === asked) ? asked : first);
  }, [data]); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (n: number, scroll: boolean) => {
    setFloor(n);
    const url = new URL(location.href);
    if (n === first) url.searchParams.delete('floor');
    else url.searchParams.set('floor', String(n));
    history.replaceState(history.state, '', url);
    if (scroll) glide(document.getElementById('abFloor')!);
  };
  const wait = data === null;
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee ab">
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css); its art is the portal turned navy (genshin-abyss.css).
               Facts filled from the feed. Icon = the Abyss emblem (nav/abyss.webp). */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/endgame/abyss.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/abyss.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Spiral{' '}
                  <em>Abyss</em>
                </h1>
                <p className="gi-tb-desc">This period's floors 9 to 12: pick one for its ley line disorders, star times and every wave of enemies.</p>
                <ul className="gi-tb-facts" id="abFacts">
                  {wait ? GK1 : data ? <>
                    {tower ? <li>Resets in <Cd as="b" srv end={+tower.end} /></li> : null}
                    {tower && tower.primos ? <li><b>{tower.primos.toLocaleString()}</b>Primogems</li> : null}
                    {a && a.version ? <li>Version <b>{a.version}</b></li> : null}
                  </> : null}
                </ul>
              </div>
            </div>
          </header>
          {/* THE GATES: one arched card per floor (genshin-abyss.js). Picking one fills the floor below. */}
          <section className="ab-stage" aria-labelledby="abPickT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="abPickT">
                  Select a{' '}
                  <em>floor</em>
                </h2>
                <p className="mch-sec-sub" id="abSub">
                  {wait ? GK2 : tower && floors.length ? `The Abyssal Moon Spire, ${day(tower.start)} to ${lastDay(tower.end)}${a!.version ? ' (version ' + a!.version + ')' : ''}.` : 'The Abyssal Moon Spire, floors 9 to 12.'}
                </p>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Tap a gate and Klee shows you what's waiting on that floor!</span>
              </p>
            </div>
            <div className="ab-gates" id="abGates" role="tablist" aria-label="Floor">
              {wait ? GK3 : floors.map(f => {
                const lv = levels(f);
                return (
                  <button key={f.floor} type="button" className={'ab-gate' + (f.floor === floor ? ' active' : '')} role="tab" data-floor={f.floor} aria-controls="abFloors" aria-label={'Floor ' + f.floor} aria-selected={f.floor === floor} onClick={() => pick(f.floor, true)}>
                    <span className="ab-gate-in"><span className="ab-gate-art">
                      <img src="/images/genshin/endgame/abyss.webp" alt="" decoding="async" /><span className="ab-gate-n">{f.floor}</span>
                      {lv ? <span className="ab-gate-lv"><b>Lv. {lv}</b><span>Enemy level</span></span> : null}
                    </span></span>
                  </button>
                );
              })}
            </div>
          </section>
          {/* THE FLOOR: GI.abyssFloor (genshin-core.js), the same markup and styles as Endgame's. Every floor
               sits in one grid cell, so switching never moves the page. */}
          <section className="gi-sec ab-floor" id="abFloor" aria-labelledby="abFloorT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="abFloorT">
                  Floor{' '}
                  <em id="abFloorN">{floor || null}</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Claim your star Primogems before the reset. Nothing gets mailed after!</span>
              </p>
            </div>
            <div className="eg-floors" id="abFloors">
              {wait ? GK4 : data === false ? <p className="gi-empty">Couldn't load the floors right now. Try again in a bit.</p>
                : !floors.length ? <p className="gi-box gi-empty">This period's floors aren't listed yet.</p>
                : floors.map(f => <AbyssFloor key={f.floor} f={f} icons={eg.icons || {}} on={f.floor === floor} />)}
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers = the wiki's Spiral Abyss rules (the tips Endgame used to show). */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="abQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="abQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>The Abyss is scary, but Klee knows the rules! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/abyss.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When does the Abyss reset?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>On the 16th of every month at 04:00 server time. Claim your star rewards before then: nothing is mailed after the reset.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/codes.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">How many Primogems does it give?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    Up to{' '}
                    <b>800</b>
                    {' '}each period, for every star on floors 9 to 12.
                  </p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why did I run out of time in the second half?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Both halves share the chamber's timer, so the second half only gets the time the first half leaves behind. Clear the first half fast.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timeline.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Do floors 9 and 10 change too?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Usually only at each X.0 update, so a team for them lasts about a year. Floors 11 and 12 change every version.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/abyss">
            <a className="gi-box gi-card" href="/genshin-impact/all-events">
              <div>
                <b>All events</b>
                <p>Every event this version on one timeline, plus the Theater season.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/enemies">
              <div>
                <b>Enemies</b>
                <p>Enemy resistances, HP by level, drops and attacks.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">Enemy counts are only shown where they're known; "×3" means three of that enemy in that wave. The reset is at 04:00 server time on the 16th.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Period and rewards: ennead.cc. Abyss floors, the Abyss emblem and portal art, and enemy pictures: the Genshin Impact Fandom wiki (CC BY-SA). Refreshed every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    Resets in{' '}
    <b data-end-srv="1794772799">1d 14h</b>
  </li>
  <li data-gk="" inert>
    <b>800</b>
    Primogems
  </li>
  <li data-gk="" inert>
    Version{' '}
    <b>7.1</b>
  </li>
</>
);
const GK2 = (
<>
  <span>The Abyssal Moon Spire, Oct 16 to Nov 15 (version 7.1).</span>
</>
);
const GK3 = (
<>
  <button type="button" className="ab-gate active" role="tab" data-floor="9" aria-selected="true" data-gk="" inert>
    <span className="ab-gate-in">
      <span className="ab-gate-art">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='444'/%3E" alt="" />
        <span className="ab-gate-n">9</span>
        {' '}
        <span className="ab-gate-lv">
          <b>Lv. 72–76</b>
          <span>Enemy level</span>
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="ab-gate" role="tab" data-floor="10" aria-selected="false" data-gk="" inert>
    <span className="ab-gate-in">
      <span className="ab-gate-art">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='444'/%3E" alt="" />
        <span className="ab-gate-n">10</span>
        {' '}
        <span className="ab-gate-lv">
          <b>Lv. 80–85</b>
          <span>Enemy level</span>
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="ab-gate" role="tab" data-floor="11" aria-selected="false" data-gk="" inert>
    <span className="ab-gate-in">
      <span className="ab-gate-art">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='444'/%3E" alt="" />
        <span className="ab-gate-n">11</span>
        {' '}
        <span className="ab-gate-lv">
          <b>Lv. 88–92</b>
          <span>Enemy level</span>
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="ab-gate" role="tab" data-floor="12" aria-selected="false" data-gk="" inert>
    <span className="ab-gate-in">
      <span className="ab-gate-art">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='444'/%3E" alt="" />
        <span className="ab-gate-n">12</span>
        {' '}
        <span className="ab-gate-lv">
          <b>Lv. 95–100</b>
          <span>Enemy level</span>
        </span>
      </span>
    </span>
  </button>
</>
);
const GK4 = (
<>
  <div className="eg-floor is-on" data-floor="9" role="tabpanel" data-gk="" inert>
    <div className="gi-box eg-dis">
      <span className="gi-label">Ley line disorder</span>
      <ul>
        <li>Stellar Swirl DMG dealt by all characters increased by 50%.</li>
      </ul>
    </div>
    <div className="eg-chambers">
      <article className="gi-box eg-ch" data-n="I">
        <header>
          <b>Chamber 1</b>
          <span>Lv. 72</span>
        </header>
        <div className="eg-stars">
          <span className="gi-label">Time left</span>
          <ul>
            <li>
              <span aria-hidden="true">★</span>
              60s
            </li>
            <li>
              <span aria-hidden="true">★★</span>
              180s
            </li>
            <li>
              <span aria-hidden="true">★★★</span>
              300s
            </li>
          </ul>
        </div>
        <div className="eg-half">
          <span className="gi-label">First half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×5</b>
                </span>
                <figcaption>Winged Halberd-Knight</figcaption>
              </figure>
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×10</b>
                </span>
                <figcaption>Winged Soarer Knight</figcaption>
              </figure>
            </div>
          </div>
          <p className="eg-spawn">Initially spawns Winged Halberd-Knight ×1 and Winged Soarer Knight ×2; more spawn as the previous are defeated.</p>
        </div>
        <div className="eg-half">
          <span className="gi-label">Second half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge All-Purpose Storm Landcruiser</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </article>
      <article className="gi-box eg-ch" data-n="II">
        <header>
          <b>Chamber 2</b>
          <span>Lv. 74</span>
        </header>
        <div className="eg-stars">
          <span className="gi-label">Time left</span>
          <ul>
            <li>
              <span aria-hidden="true">★</span>
              60s
            </li>
            <li>
              <span aria-hidden="true">★★</span>
              180s
            </li>
            <li>
              <span aria-hidden="true">★★★</span>
              300s
            </li>
          </ul>
        </div>
        <div className="eg-half">
          <span className="gi-label">First half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×4</b>
                </span>
                <figcaption>Winged Halberd-Knight</figcaption>
              </figure>
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×8</b>
                </span>
                <figcaption>Volkodlak Basher</figcaption>
              </figure>
            </div>
          </div>
          <p className="eg-spawn">Initially spawns Winged Halberd-Knight ×1 and Volkodlak Basher ×2; more spawn as the previous are defeated.</p>
        </div>
        <div className="eg-half">
          <span className="gi-label">Second half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge Fire Support Ground Effect Landcruiser</figcaption>
              </figure>
            </div>
            <i className="eg-then" aria-hidden="true" />
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge Fire Support Ground Effect Landcruiser</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </article>
      <article className="gi-box eg-ch" data-n="III">
        <header>
          <b>Chamber 3</b>
          <span>Lv. 76</span>
        </header>
        <div className="eg-stars">
          <span className="gi-label">Time left</span>
          <ul>
            <li>
              <span aria-hidden="true">★</span>
              180s
            </li>
            <li>
              <span aria-hidden="true">★★</span>
              300s
            </li>
            <li>
              <span aria-hidden="true">★★★</span>
              420s
            </li>
          </ul>
        </div>
        <div className="eg-half">
          <span className="gi-label">First half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×2</b>
                </span>
                <figcaption>Juvenile Tree Segment</figcaption>
              </figure>
            </div>
            <i className="eg-then" aria-hidden="true" />
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×2</b>
                </span>
                <figcaption>Juvenile Tree Segment</figcaption>
              </figure>
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Rugged Elder Leshy</figcaption>
              </figure>
            </div>
          </div>
        </div>
        <div className="eg-half">
          <span className="gi-label">Second half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge Fire Support Ground Effect Landcruiser</figcaption>
              </figure>
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge All-Purpose Storm Landcruiser</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
  <div className="eg-floor" data-floor="10" role="tabpanel" data-gk="" inert />
  <div className="eg-floor" data-floor="11" role="tabpanel" data-gk="" inert />
  <div className="eg-floor" data-floor="12" role="tabpanel" data-gk="" inert />
</>
);
