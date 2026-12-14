// /genshin-impact/reactions (ported from genshin-reactions.js "THE CHART PAGE"): the wheel (rx.tsx), the
// Lunar / Stellar swaps, each family's cards, who's who, the "everyone pays in" demo, the Polestar Field
// slider, every reaction on one board, and what Elemental Mastery is worth. Rows and cards put their reaction
// on the page's wheel, then glide up to it. Facts + sources: docs/genshin-reactions-research.md (old repo).
import { useRef, useState, type CSSProperties } from 'react';
import { glide } from './core';
import { More } from './parts';
import { ElRow, Faces, MODE_ICON, Nums, RxBox, els, fmt, type People, type RxData } from './rx';
import { GiMain } from './skeleton';

/* EVERYONE PAYS IN: example hits for four contributors, blended 60 / 30 / 5 / 5. */
const W = [0.6, 0.3, 0.05, 0.05];
const HIT = [20000, 12000, 6000, 3000];
const NAME = ['Best hit', '2nd', '3rd', '4th'];
// EM: what your Elemental Mastery adds to each family (the game's formulas).
const EM: Record<string, (m: number) => number> = {
  lunar: m => (6 * m) / (m + 2000),
  trans: m => (16 * m) / (m + 2000),
  amp: m => (2.78 * m) / (m + 1400),
  add: m => (5 * m) / (m + 1200),
};
const EM_FAM = [['lunar', 'Lunar & Stellar'], ['trans', 'Transformative'], ['add', 'Aggravate & Spread'], ['amp', 'Vaporize & Melt']];
/** A range input's fill (.gi-range reads --p). */
const fill = (v: number, min: number, max: number) => ({ '--p': ((v - min) / (max - min)) * 100 + '%' }) as CSSProperties;
// aria-selected: the old page only wrote it on a tray once it had been used (`set`), the picked tab aside.
const tab = (on: boolean, set = true) => ({ className: 'gi-tab' + (on ? ' active' : ''), 'aria-selected': on || set ? on : undefined });

export function Reactions() {
  const [d, setD] = useState<[RxData, People] | null>(null);
  const [n, setN] = useState(2);
  const [hitsN, setHits] = useState(0);
  const [em, setEm] = useState(300);
  const [lv, setLv] = useState('90');
  const [famKey, setFamKey] = useState<string | null>(null); // null = All, never picked
  const [lvSet, setLvSet] = useState(false);
  const pickLv = (v: string) => { setLv(v); setLvSet(true); };
  const show = useRef<(id: string) => void>(() => {});
  const go = (id: string) => {
    show.current(id);
    glide(document.getElementById('wheel')!);
  };
  const D = d && d[0];
  const map = (d && d[1]) || {};
  const byId = D ? Object.fromEntries(D.reactions.map(r => [r.id, r])) : {};
  const fam = D ? Object.fromEntries(D.families.map(f => [f.key, f])) : {};
  let sum = 0;
  const bars = HIT.map((h, i) => {
    const on = i < n;
    const add = on ? h * W[i] : 0;
    sum += add;
    return (
      <li key={i} className={on ? '' : 'is-off'}><span className="rx-sh-k">{NAME[i]}<small>× {W[i] * 100}%</small></span>
        <span className="rx-sh-bar"><i style={{ width: (h / HIT[0]) * 100 + '%' }} /><b style={{ width: (add / HIT[0]) * 100 + '%' }} /></span>
        <span className="rx-sh-v">{on ? '+' + fmt(add) : '—'}</span></li>
    );
  });
  const famCards = (key: string) => D!.reactions.filter(r => r.fam === key).map(r => (
    <article key={r.id} className="gi-box rx-fc">
      <header><span className="rx-fc-els"><ElRow list={els(r)} /></span><span className="gi-label">Since {r.since}</span></header>
      <h3>{r.name}</h3>
      <p className="rx-fc-desc">{r.desc}</p>
      <Nums r={r} />
      <p className="rx-fc-tip"><b>Good to know</b>{r.tip}</p>
      <footer><span className="gi-label">Changed by</span><Faces names={r.by} map={map} /></footer>
      <button type="button" className="gi-key rx-fc-go" data-go={r.id} onClick={() => go(r.id)}>Show on the wheel<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
    </article>
  ));
  const lead = (r: { nums: [string, string][] }) => (r.nums[0] ? r.nums[0] : ['', '']);
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee rx">
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css) on the element-emblem namecard. Icon = the nav's
               reactions icon (seelie.me's traces, composited Pyro / Hydro / Electro). Facts from genshin-reactions.json. */}
          <header className="gi-tb">
            <img className="gi-tb-art rx-tb-art" src="/images/genshin/namecard/guides.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/reactions.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Elemental{' '}
                  <em>reactions</em>
                </h1>
                <p className="gi-tb-desc">When two elements meet, they react. What every pair does, and how characters from Nod-Krai and Snezhnaya change the result.</p>
                <ul className="gi-tb-facts" id="rxFacts">
                  {!D ? GK1 : <><li><b>{D.reactions.length}</b>reactions</li><li><b>{D.reactions.filter(r => r.swap).length}</b>Lunar &amp; Stellar</li><li><b>{D.families.length}</b>families</li><li>Checked for <b>{D.version}</b></li></>}
                </ul>
              </div>
            </div>
          </header>
          {/* THE WHEEL (genshin-reactions.js "THE WHEEL", same engine as the Lobby's): pick two elements; the
               Classic / Lunar / Stellar tray = who's in your party, which is what swaps a reaction. ?r=<id> in the address. */}
          <section className="gi-sec rx-first" id="wheel" aria-labelledby="rxWheelT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rxWheelT">
                  The reaction{' '}
                  <em>wheel.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Tap one element, then another, and Klee tells you what they make! The Classic / Lunar / Stellar buttons show what changes when certain characters are in your team.</span>
              </p>
            </div>
            <RxBox className="gi-rx rx-big" id="rxWheel" kind="page" wait={GK2} go={show} onData={setD} />
          </section>
          {/* THE SWAPS: the one idea people miss. Same elements, a different reaction, because of who's in the party. */}
          <section className="gi-sec" id="swaps" aria-labelledby="rxSwapT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rxSwapT">
                  Same elements,{' '}
                  <em>new reaction.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Left is what you normally get. Right is what you get instead when one of those characters is in your team. Tap a row to see it on the wheel!</span>
              </p>
            </div>
            <div className="rx-swaps" id="rxSwap">
              {!D ? GK3 : D.reactions.filter(r => r.swap).map(r => (
                <button key={r.id} type="button" className={'gi-box gi-card rx-sw is-' + r.fam} data-go={r.id} onClick={() => go(r.id)}>
                  <span className="rx-sw-els"><ElRow list={els(r)} /></span>
                  <span className="rx-sw-from"><small>Normally</small><b>{byId[r.swap!].name}</b></span>
                  <span className="rx-sw-arrow" aria-hidden="true"><i />{MODE_ICON[r.fam]}<i /></span>
                  <span className="rx-sw-to"><small>{r.fam === 'lunar' ? 'Lunar' : 'Stellar'} · since {r.since}</small><b>{r.name}</b></span>
                  <Faces names={r.by} map={map} />
                </button>
              ))}
            </div>
            <p className="rx-swap-note">None of those characters in your team? Every reaction works the normal way.</p>
          </section>
          {/* LUNAR (Nod-Krai): who turns it on, how the damage is shared, Moonsign, the rules, the three reactions. */}
          <section className="gi-sec" id="lunar" aria-labelledby="rxLunarT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rxLunarT">
                  Lunar{' '}
                  <em>reactions.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Lunar reactions are Hydro reactions with a twist! Step 1: who you need. Step 2: how the damage works. Step 3: how to make it stronger. Step 4: the rules.</span>
              </p>
            </div>
            {/* 1. Who: on the Nod-Krai namecard (nation/nodkrai.webp), like the Lobby's Nations band. */}
            <div className="gi-box rx-band rx-band--lunar">
              <div className="rx-band-copy">
                <p className="gi-eyebrow">Step 1 · Who you need</p>
                <h3>Put one of these characters in your team</h3>
                <p>
                  While one of them is in your team of four, Hydro's reactions turn into Lunar ones for{' '}
                  <b>everyone</b>
                  {' '}in the team. Columbina changes all three; the others change one each (the cards at the bottom show which). In the game they carry a{' '}
                  <b>Moon Wheel</b>
                  {' '}instead of a Vision.
                </p>
                <p>
                  The characters under{' '}
                  <b>Only count for Moonsign</b>
                  {' '}don't change any reaction themselves, but they help in step 3.
                </p>
              </div>
              <div className="rx-band-who">
                <span className="gi-label">Change the reactions</span>
                {' '}
                <div id="rxMoonOn">
                  {!D ? GK4 : <Faces names={D.moonsign.enable} map={map} />}
                </div>
                {' '}
                <span className="gi-label">Only count for Moonsign</span>
                {' '}
                <div id="rxMoonLv">
                  {!D ? GK5 : <Faces names={D.moonsign.level} map={map} />}
                </div>
              </div>
            </div>
            {/* 2. Everyone pays in: the 60 / 30 / 5 / 5 blend, with example numbers (genshin-reactions.js "share"). */}
            <div className="gi-box rx-share" id="rxShare">
              <div className="rx-share-copy">
                <p className="gi-eyebrow">Step 2 · How the damage works</p>
                <h3>Your whole team adds to the hit</h3>
                <p>
                  A normal reaction uses the stats of whoever set it off. A Lunar one doesn't: the game works out a hit for{' '}
                  <b>every character who put Hydro or Electro on the enemy</b>
                  , each with their own stats, then adds them up like this:
                </p>
                <p className="rx-share-f">
                  <b>60%</b>
                  {' '}of the best{' '}
                  <span>+</span>
                  {' '}
                  <b>30%</b>
                  {' '}of the 2nd{' '}
                  <span>+</span>
                  {' '}
                  <b>5%</b>
                  {' '}
                  <span>+</span>
                  {' '}
                  <b>5%</b>
                </p>
                <p>
                  <b>What it means for you:</b>
                  {' '}give your support Elemental Mastery and crit too. With two characters, the second one's hit is about a third of the total. Lunar-Crystallize and Stellar Swirl add up the same way.
                </p>
              </div>
              <div className="rx-share-demo">
                <p className="rx-sh-ask">Try it: how many of your characters put an element on the enemy?</p>
                <div className="gi-tray gi-tray--sm" role="tablist" aria-label="Characters who applied an element">
                  <button type="button" {...tab(n === 1)} data-n="1" role="tab" onClick={() => setN(1)}>1 character</button>
                  {' '}
                  <button type="button" {...tab(n === 2)} data-n="2" role="tab" onClick={() => setN(2)}>2</button>
                  {' '}
                  <button type="button" {...tab(n === 3)} data-n="3" role="tab" onClick={() => setN(3)}>3</button>
                  {' '}
                  <button type="button" {...tab(n === 4)} data-n="4" role="tab" onClick={() => setN(4)}>4</button>
                </div>
                <ol className="rx-sh" id="rxShareBars">
                  {bars}
                </ol>
                <div className="rx-sh-sum">
                  <span className="gi-label">The strike lands for</span>
                  <b id="rxShareSum">{fmt(sum)}</b>
                  <small id="rxShareVs">{Math.round((sum / HIT[0]) * 100) + '% of the best hit'}</small>
                </div>
                <p className="rx-sh-note">Made-up example numbers. Grey bar = that character's own hit; red = the part of it that counts.</p>
              </div>
            </div>
            {/* 3. Moonsign: Team Bonus screen, from the wiki's Team Bonuses page. */}
            <div className="rx-moon">
              <div className="gi-box rx-moon-lv">
                <p className="gi-eyebrow">Step 3 · Make it stronger</p>
                <h3>More Nod-Krai characters, stronger team</h3>
                <p>
                  Every Nod-Krai character in your team (and Zibai) adds 1 to your team's{' '}
                  <b>Moonsign</b>
                  {' '}level. You can see it on the Team Bonus screen, next to Elemental Resonance.
                </p>
                <ol className="rx-levels">
                  <li>
                    <span className="rx-lv-n">1</span>
                    <div>
                      <b>Nascent Gleam</b>
                      <p>Some of these characters' talent effects only work from this level.</p>
                    </div>
                  </li>
                  <li>
                    <span className="rx-lv-n">2+</span>
                    <div>
                      <b>Ascendant Gleam</b>
                      <p>
                        Those talent effects get stronger, and your{' '}
                        <b>other</b>
                        {' '}characters start boosting Lunar damage (the box on the right).
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
              <div className="gi-box rx-moon-buff">
                <span className="gi-label">With 2+ Moonsign: a bonus from everyone else</span>
                {' '}
                <p>
                  When a character who is{' '}
                  <b>not</b>
                  {' '}from Nod-Krai uses their Elemental Skill or Burst, your team's Lunar damage goes up for 20 seconds. How much depends on their element and one of their stats (below), up to{' '}
                  <b>36%</b>
                  . Two of these bonuses don't add together.
                </p>
                <ul className="rx-buffs">
                  <li>
                    <span className="rx-buff-els">
                      <img src="/images/genshin/element/pyro.webp" alt="Pyro" />
                      <img src="/images/genshin/element/electro.webp" alt="Electro" />
                      <img src="/images/genshin/element/cryo.webp" alt="Cryo" />
                    </span>
                    <b>0.9% per 100 ATK</b>
                    <small>Max at 4,000 ATK</small>
                  </li>
                  <li>
                    <span className="rx-buff-els">
                      <img src="/images/genshin/element/hydro.webp" alt="Hydro" />
                    </span>
                    <b>0.6% per 1,000 HP</b>
                    <small>Max at 60,000 HP</small>
                  </li>
                  <li>
                    <span className="rx-buff-els">
                      <img src="/images/genshin/element/geo.webp" alt="Geo" />
                    </span>
                    <b>1% per 100 DEF</b>
                    <small>Max at 3,600 DEF</small>
                  </li>
                  <li>
                    <span className="rx-buff-els">
                      <img src="/images/genshin/element/anemo.webp" alt="Anemo" />
                      <img src="/images/genshin/element/dendro.webp" alt="Dendro" />
                    </span>
                    <b>2.25% per 100 EM</b>
                    <small>Max at 1,600 EM</small>
                  </li>
                </ul>
              </div>
            </div>
            {/* 4. The rules every Lunar (and Stellar) hit follows. */}
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Step 4: four rules every Lunar hit follows. Klee's tip: build Elemental Mastery and crit, not damage % goblets!</span>
              </p>
            </div>
            <ul className="rx-rules" aria-label="Lunar damage rules">
              <li className="gi-box">
                <b>It can crit</b>
                <p>It uses your character's Crit Rate and Crit DMG. Normal Bloom or Overloaded never crit.</p>
              </li>
              <li className="gi-box">
                <b>Enemy DEF doesn't matter</b>
                <p>Only the enemy's resistance does, so anything that lowers resistance (like Viridescent Venerer) still helps.</p>
              </li>
              <li className="gi-box">
                <b>Damage % bonuses do nothing</b>
                <p>Elemental DMG goblets and buffs like Furina's or Yelan's don't help. Elemental Mastery and Lunar bonuses do.</p>
              </li>
              <li className="gi-box">
                <b>It needs Hydro</b>
                <p>All three are Hydro reactions, so a team with no Hydro gets no Lunar reactions at all.</p>
              </li>
            </ul>
            {/* 5. The three reactions (genshin-reactions.js famCards). */}
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>The three Lunar reactions! “Hit strength 3×” means it hits three times as hard as a 1× reaction, and it grows with your level.</span>
              </p>
            </div>
            <div className="rx-fcs" id="rxLunarCards">
              {!D ? GK7 : famCards('lunar')}
            </div>
          </section>
          {/* STELLAR GLIMMER (Snezhnaya): the same idea for Cryo, 6.7 / 7.0. */}
          <section className="gi-sec" id="stellar" aria-labelledby="rxStellarT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rxStellarT">
                  Stellar{' '}
                  <em>Glimmer.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Stellar is like Lunar, but for Cryo! Put the right character in your team and two of Cryo's reactions change.</span>
              </p>
            </div>
            <div className="gi-box rx-band rx-band--stellar">
              <div className="rx-band-copy">
                <p className="gi-eyebrow">Who you need</p>
                <h3>Put one of these characters in your team</h3>
                <p>
                  While one of them is in your team of four, Cryo's reactions turn into Stellar ones for{' '}
                  <b>everyone</b>
                  {' '}in the team. The Cryo Traveler does it too; Vesna only changes Swirl. In the game they carry a{' '}
                  <b>Stellar Linchpin</b>
                  , a gem that works like a Vision.
                </p>
              </div>
              <div className="rx-band-who">
                <span className="gi-label">Change the reactions</span>
                {' '}
                <div id="rxStarOn">
                  {!D ? GK8 : <Faces names={D.stellar.enable} map={map} />}
                </div>
              </div>
            </div>
            {/* Polestar Field: the field counts Cryo / Electro hits every 4 s (wiki's table; genshin-reactions.js "prism"). */}
            <div className="rx-stellar-two">
              <div className="gi-box rx-prism">
                <p className="gi-eyebrow">Stellar-Conduct · The field</p>
                <h3>Hit enemies inside the field</h3>
                <p>Stellar-Conduct (Electro + Cryo) leaves a field on the ground. Every 4 seconds it counts your Cryo and Electro hits inside it (up to 12) and gets stronger for the next 4 seconds. Drag the slider to see how much.</p>
                {' '}
                <label className="rx-prism-l" htmlFor="rxPrismHits">
                  <span className="gi-label">Hits in the last 4 s</span>
                  <output id="rxPrismN">{hitsN}</output>
                </label>
                {' '}
                <input type="range" className="gi-range" id="rxPrismHits" min="0" max="12" step="1" value={hitsN} style={fill(hitsN, 0, 12)} onChange={e => setHits(+e.target.value)} />
                {' '}
                <div className="rx-prism-out">
                  <div className="gi-stat">
                    <b id="rxPrismDmg">{'+' + (hitsN ? 28 + Math.min(hitsN, 12) : 20) + '%'}</b>
                    <small>Cryo & Electro DMG</small>
                  </div>
                  <div className="gi-stat">
                    <b id="rxPrismCoef">{(hitsN ? 1.4 + 0.05 * Math.min(hitsN, 12) : 1).toFixed(2) + '×'}</b>
                    <small>Stellar-Conduct damage</small>
                  </div>
                  <div className="gi-stat">
                    <b>−40%</b>
                    <small>Enemy Physical RES</small>
                  </div>
                </div>
              </div>
              {/* Stellar Swirl's Vortex, drawn as three steps. */}
              <div className="gi-box rx-vortex">
                <p className="gi-eyebrow">Stellar Swirl · The Vortex</p>
                <h3>Swirl three times for a bigger blast</h3>
                <ol className="rx-vx">
                  <li>
                    <span className="rx-vx-orb rx-vx-orb--1" aria-hidden="true" />
                    <div>
                      <b>1st Stellar Swirl</b>
                      <p>A hit of Anemo damage, plus a small Vortex (Lv. 1) that explodes into Cryo around it a moment later.</p>
                    </div>
                  </li>
                  <li>
                    <span className="rx-vx-orb rx-vx-orb--2" aria-hidden="true" />
                    <div>
                      <b>3rd Swirl</b>
                      <p>The Vortex grows to Lv. 2: a bigger blast that hits harder (3× instead of 2×).</p>
                    </div>
                  </li>
                  <li>
                    <span className="rx-vx-orb rx-vx-orb--3" aria-hidden="true" />
                    <div>
                      <b>3 more Swirls</b>
                      <p>It explodes right away, and your next jump within 5 seconds goes higher.</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
            <div className="rx-fcs rx-fcs--two" id="rxStellarCards">
              {!D ? GK9 : famCards('stellar')}
            </div>
          </section>
          {/* EVERY REACTION: the board, filtered by family (genshin-reactions.js "board"). */}
          <section className="gi-sec" id="all" aria-labelledby="rxAllT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rxAllT">
                  Every{' '}
                  <em>reaction.</em>
                </h2>
                <p className="mch-sec-sub" id="rxFamLine">
                  {!D ? GK10 : famKey ? fam[famKey].line : 'Every reaction in the game, from the classics to Nod-Krai and Snezhnaya. Tap one to see it on the wheel.'}
                </p>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Tap a button to show one kind. Hit strength = how hard it hits: bigger number, bigger hit, and it grows with your character's level.</span>
              </p>
            </div>
            <div className="gi-tray gi-tray--sm rx-fams" id="rxFams" role="tablist" aria-label="Family">
              {!D ? GK11 : <>
                <button type="button" {...tab(!famKey)} data-fam="" role="tab" onClick={() => setFamKey('')}>All</button>
                {D.families.map(f => <button key={f.key} type="button" {...tab(famKey === f.key, famKey !== null)} data-fam={f.key} role="tab" onClick={() => setFamKey(f.key)}>{MODE_ICON[f.key] || null}{f.name}</button>)}
              </>}
            </div>
            <div className="gi-box rx-board" id="rxBoard">
              {!D ? GK12 : D.reactions.filter(r => !famKey || r.fam === famKey).map(r => (
                <button key={r.id} type="button" className="rx-row" data-go={r.id} onClick={() => go(r.id)}>
                  <span className="rx-row-els"><ElRow list={els(r)} /></span>
                  <span className="rx-row-name"><b>{MODE_ICON[r.fam] || null}{r.name}</b><small>{fam[r.fam].name}{r.on ? ' · after ' + D.reactions.find(x => x.id === r.on)!.name : ''}</small></span>
                  <span className="rx-row-desc">{r.desc}</span>
                  <span className="rx-row-num"><small>{lead(r)[0]}</small><b>{lead(r)[1]}</b></span>
                </button>
              ))}
            </div>
          </section>
          {/* MASTERY: the game's EM formulas + each reaction's base hit at a level (genshin-reactions.js "emCalc"). */}
          <section className="gi-sec" id="mastery" aria-labelledby="rxEmT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rxEmT">
                  What your EM is{' '}
                  <em>worth.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Set the slider to your character's Elemental Mastery. Left: the bonus each kind of reaction gets. Right: how hard each reaction hits.</span>
              </p>
            </div>
            <div className="rx-em">
              <div className="gi-box rx-em-in">
                <label className="rx-prism-l" htmlFor="rxEm">
                  <span className="gi-label">Elemental Mastery</span>
                  <output id="rxEmN">
                    {!D ? GK13 : em}
                  </output>
                </label>
                {' '}
                <input type="range" className="gi-range" id="rxEm" min="0" max="1500" step="10" value={em} style={fill(em, 0, 1500)} onChange={e => setEm(+e.target.value)} />
                {' '}
                <ul className="rx-em-bars" id="rxEmBars">
                  {!D ? GK14 : EM_FAM.map(([k, name]) => <li key={k}><span>{name}</span><span className="rx-em-bar"><i style={{ width: (EM[k](em) / EM.trans(1500)) * 100 + '%' }} /></span><b>+{Math.round(EM[k](em) * 100)}%</b></li>)}
                </ul>
                <p className="rx-em-note">Lunar and Stellar reactions get a smaller bonus from EM than Overloaded or Bloom, but they can crit, which makes up for it.</p>
              </div>
              <div className="gi-box rx-em-out">
                <div className="rx-em-head">
                  <span className="gi-label">How hard each one hits</span>
                  {' '}
                  <div className="gi-tray gi-tray--sm" id="rxEmLv" role="tablist" aria-label="Character level">
                    <button type="button" {...tab(lv === '80', lvSet)} data-lv="80" role="tab" onClick={() => pickLv('80')}>Lv. 80</button>
                    {' '}
                    <button type="button" {...tab(lv === '90', lvSet)} data-lv="90" role="tab" onClick={() => pickLv('90')}>Lv. 90</button>
                    {' '}
                    <button type="button" {...tab(lv === '95', lvSet)} data-lv="95" role="tab" onClick={() => pickLv('95')}>95</button>
                    {' '}
                    <button type="button" {...tab(lv === '100', lvSet)} data-lv="100" role="tab" onClick={() => pickLv('100')}>100</button>
                  </div>
                </div>
                <ul className="rx-em-hits" id="rxEmHits">
                  {!D ? GK15 : D.reactions.filter(r => r.dmg && !r.direct).map(r => {
                    const L = D.levels[lv];
                    let v: string;
                    if (r.dmg === 'amp') v = r.amp.map(a => '×' + (a * (1 + EM.amp(em))).toFixed(2)).join(' / ');
                    else if (r.dmg === 'add') v = '+' + fmt(r.coef * L * (1 + EM.add(em)));
                    else if (r.id === 'stellar-swirl') v = [0.75, 2, 3].map(c => fmt(c * L * (1 + EM.lunar(em)))).join(' / ');
                    else v = fmt(r.coef * L * (1 + EM[r.dmg!](em)));
                    return <li key={r.id} className={'is-' + r.fam}><span>{MODE_ICON[r.fam] || null}{r.name}</span><b>{v}</b></li>;
                  })}
                </ul>
                <p className="rx-em-note">One character, before enemy resistance, crit and other bonuses. Vaporize and Melt show how much they multiply the hit; Aggravate and Spread the damage they add; Stellar Swirl its first hit / Lv. 1 / Lv. 2 Vortex. Lunar-Bloom and Stellar-Conduct only deal damage through characters' attacks, so they aren't here.</p>
              </div>
            </div>
          </section>
          {/* DID YOU KNOW: static, from the wiki (checked Oct 26 2026). */}
          <section className="gi-sec" aria-labelledby="rxTipsT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rxTipsT">
                  Did you{' '}
                  <em>know?</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee found these out by blowing lots of things up. For science!</span>
              </p>
            </div>
            <div className="gi-tips">
              <ul className="gi-box">
                <li>
                  <b>Aino, Jahoda and Illuga don't change any reaction</b>
                  <p>They count for Moonsign (step 3), but only the characters in step 1 change reactions.</p>
                </li>
                <li>
                  <b>Verdant Dew never expires</b>
                  <p>Up to 3, kept through team swaps, teleports, the daily reset and closing the game.</p>
                </li>
                <li>
                  <b>Moondrifts count as Geo constructs</b>
                  <p>With two Geo characters, Geo Resonance's +15% DMG and Geo resistance cut work from them, even without a shield.</p>
                </li>
                <li>
                  <b>Only the biggest hit's crit counts</b>
                  <p>An added-up Lunar hit counts as a crit (for Favonius weapons and the like) only if the biggest hit in it crit.</p>
                </li>
                <li>
                  <b>One thundercloud at a time</b>
                  <p>Trigger Lunar-Charged far from the cloud and a new one forms there; the old one vanishes.</p>
                </li>
                <li>
                  <b>Lunar-Bloom's cores are normal Bloom</b>
                  <p>The Dendro Cores it leaves deal normal Bloom damage. Only characters' attacks deal Lunar-Bloom damage.</p>
                </li>
              </ul>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026; was "Questions, answered." in .gi-faq): the short FAQ (.gi-qa--short,
               genshin.css "KLEE PIECES") + the shared feedback box (11layout.js). */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="rxFaqT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="rxFaqT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee has tried every reaction (some by accident)! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why do I still get Electro-Charged with Ineffa?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Ineffa (or Flins, or Columbina) has to be in your active team of four. The change only works while they’re in it, not just because you own them.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/reactions.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Is Lunar-Charged just a stronger Electro-Charged?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Not exactly. It strikes every 2 seconds instead of every second, but each strike hits harder (3× against 2×), can crit, and adds up the hits of everyone who put Hydro or Electro on the enemy. Damage % bonuses don’t help it, so build Elemental Mastery and crit.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/banners.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Does Furina boost Lunar damage?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. Her buff is a damage % bonus, and Lunar damage ignores those. She still puts Hydro on enemies, her own attacks still get the buff, and her stats count if she’s one of the characters whose hits are added up.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/discover.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">What if I only have one Nod-Krai character?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>One gives Nascent Gleam, which some of their own talent effects need. Two or more give Ascendant Gleam: stronger talent effects, plus a Lunar damage bonus whenever your other characters use their Skill or Burst.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Can a team have Lunar and Stellar reactions?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes. They change different pairs (Lunar changes Hydro’s, Stellar changes Cryo’s), so a team with both kinds of characters gets both. Hydro and Cryo together still just Freeze.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/enemies.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why does Lunar-Bloom show no damage?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Because the reaction itself deals none. It makes Dendro Cores (normal Bloom damage) and Verdant Dew. Lunar-Bloom damage only comes from some characters’ attacks, like Lauma’s and Nefer’s, and many of them spend the Dew.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/reactions">
            <a className="gi-box gi-card" href="/genshin-impact/characters">
              <div>
                <b>All characters</b>
                <p>Every playable character, by nation or newest first.</p>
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
                <p>Every enemy's resistances, so you know what to react with.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">The Lunar and Stellar damage formulas come from community testing that the wiki cites; HoYoverse hasn't published them. Base hits use the character level multipliers from the wiki and leave out enemy RES, crit, Elevation and every talent or artifact bonus.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Reactions, formulas and character lists: the Genshin Impact Wiki (Fandom, CC BY-SA) and the in-game tutorials. Portraits: Project Amber (gi.yatta.moe).</p>
        </div>
      </GiMain>
    </div>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>21</b>
    reactions
  </li>
  <li data-gk="" inert>
    <b>5</b>
    Lunar & Stellar
  </li>
  <li data-gk="" inert>
    <b>6</b>
    families
  </li>
  <li data-gk="" inert>
    Checked for{' '}
    <b>7.1</b>
  </li>
</>
);
const GK2 = (
<>
  <div className="rx-wheel-col" data-gk="" inert>
    <div className="gi-tray gi-tray--sm rx-mode" role="tablist">
      <button type="button" className="gi-tab active" role="tab" data-mode="classic" aria-selected="true">Classic</button>
      {' '}
      <button type="button" className="gi-tab" role="tab" data-mode="lunar" aria-selected="false">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        Lunar
      </button>
      {' '}
      <button type="button" className="gi-tab" role="tab" data-mode="stellar" aria-selected="false">
        <svg className="rx-star" viewBox="0 0 12 12" aria-hidden="true" />
        Stellar
      </button>
    </div>
    {' '}
    <svg className="gi-wheel" viewBox="0 0 400 400" role="group" data-mode="classic" />
    {' '}
    <p className="rx-mode-note">Classic = no Lunar or Stellar character in your team: every reaction works the normal way.</p>
  </div>
  <div className="gi-box rx-card" aria-live="polite" data-gk="" inert>
    <p className="rx-kind">Amplifying</p>
    <h3 className="rx-name">Vaporize</h3>
    <p className="rx-eq">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Pyro
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Hydro
    </p>
    <p className="rx-desc">Hydro meets Pyro and the hit that caused it gets bigger: 2× when you hit a Pyro enemy with Hydro, 1.5× when you hit a Hydro enemy with Pyro.</p>
    <div className="rx-extra">
      <dl className="rx-nums">
        <div>
          <dt>Hydro on Pyro</dt>
          <dd>2×</dd>
        </div>
        <div>
          <dt>Pyro on Hydro</dt>
          <dd>1.5×</dd>
        </div>
        <div>
          <dt>Can crit</dt>
          <dd>Yes, with the hit</dd>
        </div>
      </dl>
    </div>
    <div className="rx-list">
      <button type="button" data-id="vaporize" className="is-on">Vaporize</button>
      <button type="button" data-id="melt">Melt</button>
      <button type="button" data-id="overloaded">Overloaded</button>
      <button type="button" data-id="superconduct">Superconduct</button>
      <button type="button" data-id="electro-charged">Electro-Charged</button>
      <button type="button" data-id="frozen">Frozen</button>
      <button type="button" data-id="swirl">Swirl</button>
      <button type="button" data-id="crystallize">Crystallize</button>
      <button type="button" data-id="bloom">Bloom</button>
      <button type="button" data-id="burning">Burning</button>
      <button type="button" data-id="quicken">Quicken</button>
      <button type="button" data-id="aggravate">Aggravate</button>
      <button type="button" data-id="spread">Spread</button>
      <button type="button" data-id="hyperbloom">Hyperbloom</button>
      <button type="button" data-id="burgeon">Burgeon</button>
      <button type="button" data-id="shatter">Shatter</button>
      <button type="button" data-id="lunar-charged" className="is-lunar">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        Lunar-Charged
      </button>
      <button type="button" data-id="lunar-bloom" className="is-lunar">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        Lunar-Bloom
      </button>
      <button type="button" data-id="lunar-crystallize" className="is-lunar">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        Lunar-Crystallize
      </button>
      <button type="button" data-id="stellar-conduct" className="is-stellar">
        <svg className="rx-star" viewBox="0 0 12 12" aria-hidden="true" />
        Stellar-Conduct
      </button>
      <button type="button" data-id="stellar-swirl" className="is-stellar">
        <svg className="rx-star" viewBox="0 0 12 12" aria-hidden="true" />
        Stellar Swirl
      </button>
    </div>
  </div>
</>
);
const GK3 = (
<>
  <button type="button" className="gi-box gi-card rx-sw is-lunar" data-go="lunar-charged" data-gk="" inert>
    <span className="rx-sw-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-sw-from">
      <small>Normally</small>
      <b>Electro-Charged</b>
    </span>
    {' '}
    <span className="rx-sw-arrow" aria-hidden="true">
      <i />
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <i />
    </span>
    {' '}
    <span className="rx-sw-to">
      <small>Lunar · since 5.8</small>
      <b>Lunar-Charged</b>
    </span>
    {' '}
    <div className="rx-faces">
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Ineffa</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Flins</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Columbina</figcaption>
      </figure>
    </div>
  </button>
  <button type="button" className="gi-box gi-card rx-sw is-lunar" data-go="lunar-bloom" data-gk="" inert>
    <span className="rx-sw-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-sw-from">
      <small>Normally</small>
      <b>Bloom</b>
    </span>
    {' '}
    <span className="rx-sw-arrow" aria-hidden="true">
      <i />
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <i />
    </span>
    {' '}
    <span className="rx-sw-to">
      <small>Lunar · since Luna I (6.0)</small>
      <b>Lunar-Bloom</b>
    </span>
    {' '}
    <div className="rx-faces">
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Lauma</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Nefer</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Columbina</figcaption>
      </figure>
    </div>
  </button>
  <button type="button" className="gi-box gi-card rx-sw is-lunar" data-go="lunar-crystallize" data-gk="" inert>
    <span className="rx-sw-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-sw-from">
      <small>Normally</small>
      <b>Crystallize</b>
    </span>
    {' '}
    <span className="rx-sw-arrow" aria-hidden="true">
      <i />
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <i />
    </span>
    {' '}
    <span className="rx-sw-to">
      <small>Lunar · since Luna IV (6.3)</small>
      <b>Lunar-Crystallize</b>
    </span>
    {' '}
    <div className="rx-faces">
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Zibai</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Linnea</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Columbina</figcaption>
      </figure>
    </div>
  </button>
  <button type="button" className="gi-box gi-card rx-sw is-stellar" data-go="stellar-conduct" data-gk="" inert>
    <span className="rx-sw-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-sw-from">
      <small>Normally</small>
      <b>Superconduct</b>
    </span>
    {' '}
    <span className="rx-sw-arrow" aria-hidden="true">
      <i />
      <svg className="rx-star" viewBox="0 0 12 12" aria-hidden="true" />
      <i />
    </span>
    {' '}
    <span className="rx-sw-to">
      <small>Stellar · since Luna VIII (6.7)</small>
      <b>Stellar-Conduct</b>
    </span>
    {' '}
    <div className="rx-faces">
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Sandrone</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Odette</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Traveler (Cryo)</figcaption>
      </figure>
    </div>
  </button>
  <button type="button" className="gi-box gi-card rx-sw is-stellar" data-go="stellar-swirl" data-gk="" inert>
    <span className="rx-sw-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-sw-from">
      <small>Normally</small>
      <b>Swirl</b>
    </span>
    {' '}
    <span className="rx-sw-arrow" aria-hidden="true">
      <i />
      <svg className="rx-star" viewBox="0 0 12 12" aria-hidden="true" />
      <i />
    </span>
    {' '}
    <span className="rx-sw-to">
      <small>Stellar · since 7.0</small>
      <b>Stellar Swirl</b>
    </span>
    {' '}
    <div className="rx-faces">
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Sandrone</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Odette</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Traveler (Cryo)</figcaption>
      </figure>
      <figure className="rx-face">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <figcaption>Vesna</figcaption>
      </figure>
    </div>
  </button>
</>
);
const GK4 = (
<>
  <div className="rx-faces" data-gk="" inert>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Ineffa</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Flins</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Lauma</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Nefer</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Zibai</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Linnea</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Columbina</figcaption>
    </figure>
  </div>
</>
);
const GK5 = (
<>
  <div className="rx-faces" data-gk="" inert>
    <figure className="rx-face">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Aino</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Jahoda</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Illuga</figcaption>
    </figure>
  </div>
</>
);
const GK6 = (
<>
  <li className="" data-gk="" inert>
    <span className="rx-sh-k">
      Best hit
      <small>× 60%</small>
    </span>
    {' '}
    <span className="rx-sh-bar">
      <i style={{ width: "100%" }} />
      <b style={{ width: "60%" }} />
    </span>
    {' '}
    <span className="rx-sh-v">+12,000</span>
  </li>
  <li className="" data-gk="" inert>
    <span className="rx-sh-k">
      2nd
      <small>× 30%</small>
    </span>
    {' '}
    <span className="rx-sh-bar">
      <i style={{ width: "60%" }} />
      <b style={{ width: "18%" }} />
    </span>
    {' '}
    <span className="rx-sh-v">+3,600</span>
  </li>
  <li className="is-off" data-gk="" inert>
    <span className="rx-sh-k">
      3rd
      <small>× 5%</small>
    </span>
    {' '}
    <span className="rx-sh-bar">
      <i style={{ width: "30%" }} />
      <b style={{ width: "0%" }} />
    </span>
    {' '}
    <span className="rx-sh-v">—</span>
  </li>
  <li className="is-off" data-gk="" inert>
    <span className="rx-sh-k">
      4th
      <small>× 5%</small>
    </span>
    {' '}
    <span className="rx-sh-bar">
      <i style={{ width: "15%" }} />
      <b style={{ width: "0%" }} />
    </span>
    {' '}
    <span className="rx-sh-v">—</span>
  </li>
</>
);
const GK7 = (
<>
  <article className="gi-box rx-fc" data-gk="" inert>
    <header>
      <span className="rx-fc-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span aria-hidden="true">+</span>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      <span className="gi-label">Since 5.8</span>
    </header>
    <h3>Lunar-Charged</h3>
    <p className="rx-fc-desc">A thundercloud appears and, every 2 seconds, strikes every nearby enemy with both Electro and Hydro on it. The strike adds up the hits of everyone who put those elements on, and it can crit.</p>
    <dl className="rx-nums">
      <div>
        <dt>Hit strength</dt>
        <dd>3×</dd>
      </div>
      <div>
        <dt>Strikes</dt>
        <dd>Every 2 s</dd>
      </div>
    </dl>
  </article>
  <article className="gi-box rx-fc" data-gk="" inert>
    <header>
      <span className="rx-fc-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span aria-hidden="true">+</span>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      <span className="gi-label">Since Luna I (6.0)</span>
    </header>
    <h3>Lunar-Bloom</h3>
    <p className="rx-fc-desc">Dendro Cores still appear like normal Bloom, and your team also collects Verdant Dew. The reaction itself deals no damage: some characters' attacks deal Lunar-Bloom damage, often by spending the Dew.</p>
    <dl className="rx-nums">
      <div>
        <dt>Damage</dt>
        <dd>From characters' attacks</dd>
      </div>
    </dl>
  </article>
  <article className="gi-box rx-fc" data-gk="" inert>
    <header>
      <span className="rx-fc-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span aria-hidden="true">+</span>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      <span className="gi-label">Since Luna IV (6.3)</span>
    </header>
    <h3>Lunar-Crystallize</h3>
    <p className="rx-fc-desc">Three Moondrifts appear around the enemy. Every third time you trigger it, they fire Moondrift Harmony: a shot that chases enemies for Geo damage, adding up the hits of everyone who put an element on. It can crit.</p>
    <dl className="rx-nums">
      <div>
        <dt>Hit strength</dt>
      </div>
      <div>
        <dt>Moondrifts</dt>
      </div>
    </dl>
  </article>
</>
);
const GK8 = (
<>
  <div className="rx-faces" data-gk="" inert>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Sandrone</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Odette</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Vesna</figcaption>
    </figure>
    <figure className="rx-face">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <figcaption>Traveler (Cryo)</figcaption>
    </figure>
  </div>
</>
);
const GK9 = (
<>
  <article className="gi-box rx-fc" data-gk="" inert>
    <header>
      <span className="rx-fc-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span aria-hidden="true">+</span>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      <span className="gi-label">Since Luna VIII (6.7)</span>
    </header>
    <h3>Stellar-Conduct</h3>
    <p className="rx-fc-desc">A Starlight Prism turns the area into a Polestar Field for 7 seconds: more Cryo and Electro damage, and enemies' Physical RES drops 40%. Every 4 seconds the field counts your Cryo and Electro hits and gets stronger. The reaction itself deals no damage: it comes from characters' attacks.</p>
    <dl className="rx-nums">
      <div>
        <dt>Field</dt>
        <dd>7 s</dd>
      </div>
      <div>
        <dt>Cryo / Electro DMG</dt>
        <dd>+20% to +40%</dd>
      </div>
      <div>
        <dt>Enemy Physical RES</dt>
        <dd>−40%</dd>
      </div>
      <div>
        <dt>Damage</dt>
      </div>
    </dl>
  </article>
  <article className="gi-box rx-fc" data-gk="" inert>
    <header>
      <span className="rx-fc-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span aria-hidden="true">+</span>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      <span className="gi-label">Since 7.0</span>
    </header>
    <h3>Stellar Swirl</h3>
    <p className="rx-fc-desc">A hit of Anemo damage, then a Stellar Vortex that explodes into Cryo around it. Trigger it three times and the Vortex grows (Lv. 2) and hits harder; three more and it explodes at once.</p>
    <dl className="rx-nums">
      <div>
        <dt>First hit</dt>
        <dd>0.75×, Anemo</dd>
      </div>
      <div>
        <dt>Vortex Lv. 1</dt>
        <dd>2×, Cryo blast</dd>
      </div>
      <div>
        <dt>Vortex Lv. 2</dt>
        <dd>3×</dd>
      </div>
      <div>
        <dt>Can crit</dt>
        <dd>Yes</dd>
      </div>
    </dl>
    <p className="rx-fc-tip">
      <b>Good to know</b>
      When a Vortex explodes, your next jump within 5 seconds goes higher.
    </p>
  </article>
</>
);
const GK10 = (
<>
  <span>Every reaction in the game, from the classics to Nod-Krai and Snezhnaya. Tap one to see it on the wheel.</span>
</>
);
const GK11 = (
<>
  <button type="button" className="gi-tab active" data-fam="" role="tab" aria-selected="true" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-fam="amp" role="tab" data-gk="" inert>Amplifying</button>
  <button type="button" className="gi-tab" data-fam="trans" role="tab" data-gk="" inert>Transformative</button>
  <button type="button" className="gi-tab" data-fam="cat" role="tab" data-gk="" inert>Catalyze</button>
  <button type="button" className="gi-tab" data-fam="status" role="tab" data-gk="" inert>Control & shields</button>
  <button type="button" className="gi-tab" data-fam="lunar" role="tab" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Lunar
  </button>
  <button type="button" className="gi-tab" data-fam="stellar" role="tab" data-gk="" inert>
    <svg className="rx-star" viewBox="0 0 12 12" aria-hidden="true" />
    Stellar Glimmer
  </button>
</>
);
const GK12 = (
<>
  <button type="button" className="rx-row" data-go="vaporize" data-gk="" inert>
    <span className="rx-row-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-row-name">
      <b>Vaporize</b>
      <small>Amplifying</small>
    </span>
    {' '}
    <span className="rx-row-desc">Hydro meets Pyro and the hit that caused it gets bigger: 2× when you hit a Pyro enemy with Hydro, 1.5× when you hit a Hydro enemy with Pyro.</span>
    {' '}
    <span className="rx-row-num">
      <small>Hydro on Pyro</small>
      <b>2×</b>
    </span>
  </button>
  <button type="button" className="rx-row" data-go="melt" data-gk="" inert>
    <span className="rx-row-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-row-name">
      <b>Melt</b>
      <small>Amplifying</small>
    </span>
    {' '}
    <span className="rx-row-desc">Pyro meets Cryo and the hit that caused it gets bigger: 2× when you hit a Cryo enemy with Pyro, 1.5× when you hit a Pyro enemy with Cryo.</span>
    {' '}
    <span className="rx-row-num">
      <small>Pyro on Cryo</small>
      <b>2×</b>
    </span>
  </button>
  <button type="button" className="rx-row" data-go="overloaded" data-gk="" inert>
    <span className="rx-row-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-row-name">
      <b>Overloaded</b>
      <small>Transformative</small>
    </span>
    {' '}
    <span className="rx-row-desc">A Pyro explosion that hits every enemy around the target and knocks them away.</span>
    {' '}
    <span className="rx-row-num">
      <small>Hit strength</small>
      <b>2.75×</b>
    </span>
  </button>
  <button type="button" className="rx-row" data-go="superconduct" data-gk="" inert>
    <span className="rx-row-els">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      <span aria-hidden="true">+</span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    {' '}
    <span className="rx-row-name">
      <b>Superconduct</b>
      <small>Transformative</small>
    </span>
    {' '}
    <span className="rx-row-desc">Cryo damage in an area that makes enemies take more Physical damage: their Physical RES drops 40% for 12 seconds.</span>
    {' '}
    <span className="rx-row-num">
      <small>Hit strength</small>
      <b>1.5×</b>
    </span>
  </button>
  <button type="button" className="rx-row" data-go="electro-charged" data-gk="" inert></button>
</>
);
const GK13 = (
<>
  <span>300</span>
</>
);
const GK14 = (
<>
  <li data-gk="" inert>
    <span>Lunar & Stellar</span>
    <span className="rx-em-bar">
      <i style={{ width: "11.413043478260871%" }} />
    </span>
    <b>+78%</b>
  </li>
  <li data-gk="" inert>
    <span>Transformative</span>
    <span className="rx-em-bar">
      <i style={{ width: "30.434782608695656%" }} />
    </span>
    <b>+209%</b>
  </li>
  <li data-gk="" inert>
    <span>Aggravate & Spread</span>
    <span className="rx-em-bar">
      <i style={{ width: "14.583333333333334%" }} />
    </span>
    <b>+100%</b>
  </li>
  <li data-gk="" inert>
    <span>Vaporize & Melt</span>
    <span className="rx-em-bar">
      <i style={{ width: "7.154411764705883%" }} />
    </span>
    <b>+49%</b>
  </li>
</>
);
const GK15 = (
<>
  <li className="is-amp" data-gk="" inert>
    <span>Vaporize</span>
    <b>×2.98 / ×2.24</b>
  </li>
  <li className="is-amp" data-gk="" inert>
    <span>Melt</span>
    <b>×2.98 / ×2.24</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Overloaded</span>
    <b>12,283</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Superconduct</span>
    <b>6,700</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Electro-Charged</span>
    <b>8,933</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Swirl</span>
    <b>2,680</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Bloom</span>
    <b>8,933</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Burning</span>
    <b>1,117</b>
  </li>
  <li className="is-cat" data-gk="" inert>
    <span>Aggravate</span>
    <b>+3,328</b>
  </li>
  <li className="is-cat" data-gk="" inert>
    <span>Spread</span>
    <b>+3,617</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Hyperbloom</span>
    <b>13,399</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Burgeon</span>
    <b>13,399</b>
  </li>
  <li className="is-trans" data-gk="" inert>
    <span>Shatter</span>
    <b>13,399</b>
  </li>
  <li className="is-lunar" data-gk="" inert>
    <span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Lunar-Charged
    </span>
    <b>7,738</b>
  </li>
  <li className="is-lunar" data-gk="" inert>
    <span>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Lunar-Crystallize
    </span>
    <b>4,127</b>
  </li>
  <li className="is-stellar" data-gk="" inert>
    <span>
      <svg className="rx-star" viewBox="0 0 12 12" aria-hidden="true" />
      Stellar Swirl
    </span>
    <b>1,934 / 5,158 / 7,738</b>
  </li>
</>
);
