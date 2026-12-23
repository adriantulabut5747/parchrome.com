// /genshin-impact/reactions: the element wheel (rx.tsx), every reaction with what it hits for at your level and Elemental
// Mastery, and what Lunar and Stellar characters change. Facts + sources: docs/genshin-reactions-research.md (old repo).
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { charHref, elIcon, glide } from './core';
import { Head, More, Tile } from './parts';
import { ElRow, Faces, MODE_ICON, Nums, RxBox, els, fmt, rxData, type People, type Rx, type RxData } from './rx';
import { GiMain } from './skeleton';

// What Elemental Mastery adds to each family (the game's formulas).
const EM: Record<string, (m: number) => number> = {
  trans: m => (16 * m) / (m + 2000),
  add: m => (5 * m) / (m + 1200),
  lunar: m => (6 * m) / (m + 2000),
  amp: m => (2.78 * m) / (m + 1400),
};
const ADDS = [['trans', 'Most reactions'], ['add', 'Aggravate and Spread'], ['lunar', 'Lunar and Stellar'], ['amp', 'Vaporize and Melt']];
const OFTEN: Record<string, string> = { 'electro-charged': 'every second', burning: 'every 0.25 s', 'lunar-charged': 'every 2 s', 'lunar-crystallize': 'every 3rd time', 'stellar-swirl': 'first hit to full Vortex' };
const EMS = 1500;

/** What a reaction hits for: the number, and a word on it. */
function damage(r: Rx, level: number, em: number): [string, string?] {
  if (!r.dmg) return ['No damage'];
  if (r.direct) return ["From characters' attacks"];
  const up = 1 + EM[r.dmg](em);
  if (r.dmg === 'amp') return [r.amp.map(a => '×' + (a * up).toFixed(2)).join(' or '), 'your hit'];
  if (r.dmg === 'add') return ['+' + fmt(r.coef * level * up), 'on top of the hit'];
  if (r.id === 'stellar-swirl') return [fmt(0.75 * level * up) + ' to ' + fmt(3 * level * up), OFTEN[r.id]];
  return [fmt(r.coef * level * up), OFTEN[r.id] || 'damage'];
}

const Rule = ({ title, children }: { title: string; children: ReactNode }) => <section className="rk-rule"><h3>{title}</h3><div>{children}</div></section>;
const Buff = ({ on, b, max }: { on: string[]; b: string; max: string }) => <li><span>{on.map(e => <img key={e} src={elIcon(e)} alt={e} />)}</span>{b}<small>{max}</small></li>;
const LUNAR = (
  <>
    <Rule title="Build Elemental Mastery and crit"><p>Lunar hits use your character's Crit Rate and Crit DMG. Damage % bonuses do nothing for them: no elemental goblets, no buffs like Furina's or Yelan's.</p></Rule>
    <Rule title="Lower the enemy's resistance"><p>Enemy DEF doesn't matter. Anything that lowers resistance, like Viridescent Venerer, still helps.</p></Rule>
    <Rule title="Your whole team adds to the hit">
      <p>The game works out a hit for everyone who put an element on the enemy, then adds them up. So give your support Elemental Mastery and crit too.</p>
      <ul className="rk-share"><li><b>60%</b>of the best hit</li><li><b>30%</b>of the 2nd</li><li><b>5%</b>3rd</li><li><b>5%</b>4th</li></ul>
    </Rule>
    <Rule title="Bring two Nod-Krai characters">
      <p>Each one (and Zibai) adds 1 to your team's Moonsign level. One turns on some of their talents. Two or more make those talents stronger, and then everyone else can help: when a character who isn't from Nod-Krai uses their Skill or Burst, Lunar damage goes up for 20 seconds, by as much as 36%.</p>
      <ul className="rk-buffs">
        <Buff on={['pyro', 'electro', 'cryo']} b="0.9% per 100 ATK" max="Most at 4,000 ATK" />
        <Buff on={['hydro']} b="0.6% per 1,000 HP" max="Most at 60,000 HP" />
        <Buff on={['geo']} b="1% per 100 DEF" max="Most at 3,600 DEF" />
        <Buff on={['anemo', 'dendro']} b="2.25% per 100 EM" max="Most at 1,600 EM" />
      </ul>
    </Rule>
    <Rule title="Aino, Jahoda and Illuga"><p>They count for Moonsign, but they don't change any reaction themselves.</p></Rule>
  </>
);
const STELLAR = (
  <>
    <Rule title="Stellar-Conduct: fight inside the field"><p>Electro and Cryo leave a field on the ground for 7 seconds. Every 4 seconds it counts your Cryo and Electro hits inside it, up to 12, and gets stronger: +20% Cryo and Electro damage with none, +29% after one hit, +40% after twelve. Stellar-Conduct attacks go up to twice as hard.</p></Rule>
    <Rule title="Stellar Swirl: keep swirling"><p>The first one leaves a small Vortex that explodes into Cryo. The third grows it, so it hits 3× instead of 2×. Three more and it explodes right away.</p></Rule>
    <Rule title="Build Elemental Mastery and crit"><p>Same as Lunar: these hits can crit, enemy DEF doesn't matter, and damage % bonuses do nothing. Stellar Swirl also adds up your team's hits.</p></Rule>
  </>
);
const WAIT_ROWS = Array.from({ length: 8 }, (_, i) => ({ id: 'w' + i, name: 'A reaction', fam: 'trans', pair: ['pyro', 'hydro'], desc: 'What happens when these two elements meet on an enemy, in a line or two of plain words.', nums: [], tip: '', by: [], since: '', amp: [], coef: 1 }) as Rx);

export function Reactions() {
  const [d, setD] = useState<[RxData, People] | null | false>(null);
  const [em, setEm] = useState(300);
  const [lv, setLv] = useState('90');
  const [fam, setFam] = useState('');
  const [side, setSide] = useState('lunar');
  const show = useRef<(id: string) => void>(() => {});
  const go = (id: string) => {
    show.current(id);
    glide(document.getElementById('wheel')!);
  };
  useEffect(() => { rxData().then(setD, () => setD(false)); }, []);
  // A link to a part of the page (the Glossary's words) opens there once everything has its height.
  useEffect(() => {
    if (!d) return;
    const at = location.hash.slice(1), how = at === 'lunar' || at === 'stellar';
    if (how) setSide(at);
    const el = document.getElementById(how ? 'how' : at);
    if (el) glide(el);
  }, [d]);
  const D = d ? d[0] : null, map = d ? d[1] : {}, wait = !D;
  const gk = { 'data-gk': wait ? '' : undefined, inert: wait };
  const name = (id: string) => D?.reactions.find(r => r.id === id)?.name || '';
  const fams = D ? D.families : [{ key: 'trans', name: 'Transformative', line: 'Deal a separate hit of their own, from your level and Elemental Mastery.' }];
  const row = (r: Rx) => {
    const [n, small] = D ? damage(r, D.levels[lv], em) : ['12,283', 'damage'];
    const say = (r.on ? `After ${name(r.on)}. ` : '') + r.desc;
    return (
      <details key={r.id} className="rk-row">
        <summary>
          <span className="rk-els"><ElRow list={els(r)} /></span><b>{r.name}</b><p>{say}</p>
          <span className={'rk-num' + (small ? '' : ' is-none')}>{n}{small ? <small>{small}</small> : null}</span>
          <svg className="rk-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
        </summary>
        <div className="rk-more">
          <p className="rk-say">{say}</p>
          <p>{r.tip}</p>
          <Nums r={r} />
          {r.by?.length ? <Faces names={r.by} map={map} /> : null}
          <button type="button" className="gi-key" onClick={() => go(r.id)}>See it on the wheel</button>
        </div>
      </details>
    );
  };
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee rx rk">
        <div className="gi-frame">
          <Head title="Elemental reactions" art="/images/genshin/namecard/guides.webp">What every pair of elements makes, and how hard it hits.</Head>
          <section className="gi-sec rx-first" id="wheel" aria-labelledby="rkWheelT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="rkWheelT">The reaction{' '}<em>wheel.</em></h2></div></header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
              <p><b>Klee</b><span>Tap one element, then another, and Klee tells you what they make!</span></p>
            </div>
            <RxBox className="gi-rx rx-big" id="rkWheel" kind="page" go={show} wait={
              <><div className="rx-wheel-col" data-gk="" inert><div className="gi-tray gi-tray--sm rx-mode"><span className="gi-tab">Normal</span></div><div style={{ width: '100%', maxWidth: 440, aspectRatio: '1', borderRadius: '50%', background: 'var(--lb-box)' }} /></div>
                <div className="gi-box rx-card" data-gk="" inert><p className="rx-kind">Amplifying</p><h3 className="rx-name">Vaporize</h3><p className="rx-desc">{WAIT_ROWS[0].desc} {WAIT_ROWS[0].desc}</p><p className="rx-desc">{WAIT_ROWS[0].desc}</p></div></>} />
          </section>

          {d === false ? null : <><section className="gi-sec" id="all" aria-labelledby="rkAllT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="rkAllT">Every{' '}<em>reaction.</em></h2><p className="mch-sec-sub">Set your character's level and Elemental Mastery to see what each one hits for.</p></div></header>
            <div className="gi-tray gi-tray--sm rk-fams" role="group" aria-label="Kind of reaction" {...gk}>
              {[{ key: '', name: 'All' }, ...fams].map(f => <button key={f.key} type="button" className={'gi-tab' + (fam === f.key ? ' active' : '')} aria-pressed={fam === f.key} onClick={() => setFam(f.key)}>{MODE_ICON[f.key] || null}{f.key === 'stellar' ? 'Stellar' : f.name}</button>)}
            </div>
            <div className="gi-sheet">
              <div className="rk-you" id="mastery">
                <label>Level<select className="gi-sel" value={lv} onChange={e => setLv(e.target.value)}>{['80', '90', '95', '100'].map(l => <option key={l} value={l}>Level {l}</option>)}</select></label>
                <label>Elemental Mastery<b>{em}</b><input type="range" className="gi-range" min="0" max={EMS} step="10" value={em} style={{ '--p': (em / EMS) * 100 + '%' } as CSSProperties} onChange={e => setEm(+e.target.value)} /></label>
                <dl className="rk-adds">{ADDS.map(([k, label]) => <div key={k}><dt>{label}</dt><dd>+{Math.round(EM[k](em) * 100)}%</dd></div>)}</dl>
              </div>
              <div {...gk}>
                {fams.filter(f => !fam || f.key === fam).map(f => (
                  <section key={f.key} aria-label={f.name}>
                    <header className="rk-fam"><h3>{MODE_ICON[f.key] || null}{f.name}</h3><p>{f.line}</p></header>
                    {(D ? D.reactions.filter(r => r.fam === f.key) : WAIT_ROWS).map(row)}
                  </section>))}
              </div>
            </div>
          </section>

          <section className="gi-sec" id="swaps" aria-labelledby="rkSwapT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="rkSwapT">Lunar and{' '}<em>Stellar.</em></h2><p className="mch-sec-sub">Put one of these characters in your team of four and the reaction changes for everyone in it.</p></div></header>
            <div className="gi-sheet" {...gk}>
              {(D ? D.reactions.filter(r => r.swap) : WAIT_ROWS.slice(0, 5)).map(r => (
                <div key={r.id} className="rk-swap">
                  <span className="rk-els"><ElRow list={els(r)} /></span>
                  <p className="rk-to"><small>{r.swap ? name(r.swap) : 'Normally'} becomes</small>{MODE_ICON[r.fam]}{r.name}</p>
                  <div className="rk-with">{r.by.map(n => {
                    const c = map[n] || map[n.replace(/ \(.*\)$/, '')];
                    return <a key={n} href={charHref(c?.name || n)}><Tile icon={c?.icon || ''} rarity={c?.rarity || 5} name="" />{n}</a>;
                  })}</div>
                </div>))}
            </div>
            <div className="gi-tray rk-pick" id="how" role="group" aria-label="How they work">
              {[['lunar', 'How Lunar works'], ['stellar', 'How Stellar works']].map(([k, label]) => <button key={k} type="button" className={'gi-tab' + (side === k ? ' active' : '')} aria-pressed={side === k} onClick={() => setSide(k)}>{label}</button>)}
            </div>
            <div className="gi-sheet">{side === 'lunar' ? LUNAR : STELLAR}</div>
          </section></>}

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
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Reactions, formulas and character lists: the Genshin Impact Wiki (Fandom, CC BY-SA) and the in-game tutorials. Portraits: Project Amber (gi.yatta.moe).</p>
        </div>
      </GiMain>
    </div>
  );
}
