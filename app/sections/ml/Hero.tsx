// One hero, in the order a player asks: what to build, a video that shows it all, what the skills do, how to chain them,
// who to pick the hero with and against, and last the skins. The words and pictures come from hero.server.ts.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { ban, BEST, few, H, LANES, pick, win } from './data';
import type { HeroGuide, Video } from './hero.server';
import { Face, Head, heroLink, LaneIco, Tabs, toolLink } from './parts';
import { SkinLook } from './SkinLook';
import type { Skin } from './skin';
import { Lanes, plus, Top } from './tools';
import { useBackUp } from './useBackUp';
import { useLook } from './useLook';
import './hero.css';

// Moonton's own lines run long; these say what the spell is for
const SPELL: Record<number, string> = {
  20020: 'Heavy damage to one jungle monster. Every jungler takes it.', 20030: 'Much faster basic attacks for five seconds.', 20040: 'Run half again as fast for six seconds.', 20050: 'A healing circle for you and your team.',
  20060: 'A shield for five seconds.', 20070: 'Turns nearby enemies to stone for a moment.', 20080: 'Removes stuns and slows, and blocks new ones for a moment.', 20100: 'Blinks you a short way.',
  20140: 'A long shot that also pushes close enemies back.', 20150: 'Finishes an enemy who is low on health.', 20190: 'Take less damage and send some of it back.',
};
const WHERE = { fight: 'In a team fight', lane: 'In your lane', jungle: 'In the jungle' };
const JUMP = [['build', 'Build'], ['video', 'Video'], ['skills', 'Skills'], ['combos', 'Combos'], ['matchups', 'Matchups'], ['skins', 'Skins']];
const Pic = ({ src, s }: { src: string; s: number }) => <img className="bd-pic" src={src} alt="" width={s} height={s} loading="lazy" decoding="async" />;
const Sec = ({ id, title, sub, action, children }: { id: string; title: string; sub?: ReactNode; action?: ReactNode; children: ReactNode }) => (
  <section className="mb-sec hx-sec" id={id} aria-labelledby={id + 'T'}><Head id={id + 'T'} title={title} sub={sub} action={action} />{children}</section>
);

/** The game's own words: what it colours is white here, and the numbers that grow with your items step back. */
const Words = ({ text }: { text: string }) => (
  <p className="hx-words">{text.split(/(<font color="\w+">.*?<\/font>)/s).map((t, k) => {
    const m = t.match(/^<font color="\w+">(.*)<\/font>$/s);
    return !m ? t : /^\s*\(/.test(m[1]) ? <i key={k}>{m[1]}</i> : <b key={k}>{m[1]}</b>;
  })}</p>
);

function Build({ i, g }: { i: number; g: HeroGuide }) {
  const { l: lanes, n } = H[i], [at, setAt] = useState(lanes[0]), [k, setK] = useState(0);
  const list = g.builds[at], b = list[k], most = Math.max(...list.map(x => x.wins)), { read } = g;
  const more = [...new Map(list.flatMap(x => x.items).filter(x => !b.items.some(y => y.n === x.n)).map(x => [x.n, x])).values()];
  return (
    <Sec id="build" title="Best build." sub={<>What Mythic players build. New to this lane? Read <a href={withBase(read[at].href)}>{read[at].title}</a>.</>}
      action={lanes.length > 1 && <Tabs label="Lane" items={lanes.map(l => [l, <><LaneIco n={l} /><span>{LANES.find(x => x.k === l)!.name}</span></>])} value={at} on={l => { setAt(l); setK(0); }} />}>
      <div className="bd-pick" role="group" aria-label={`${n} builds`}>
        {list.map((x, j) => (
          <button key={j} type="button" aria-pressed={j === k} onClick={() => setK(j)}>
            <b>{!j ? 'Most used' : x.wins === most ? 'Wins the most' : 'Also played'}</b><span>{x.items.map(y => <Pic key={y.n} src={y.pic} s={34} />)}</span><span className="hx-with">{[x.spell, x.emblem, ...x.talents].map(y => <Pic key={y.pic} src={y.pic} s={22} />)}</span>
            <small><i className="mb-num">{x.wins.toFixed(1)}%</i> wins</small><small><i className="mb-num">{x.picks.toFixed(1)}%</i> use it</small>
          </button>
        ))}
      </div>
      <div className="bd-show mb-box" aria-live="polite">
        <div className="bd-items"><h3>Core items</h3><ol>{b.items.map(x => <li key={x.n}><a href={toolLink('items') + '?item=' + x.slug}><Pic src={x.pic} s={84} /><b>{x.n}</b></a></li>)}</ol></div>
        {more.length > 0 && <div className="bd-more"><h3>Fill the other slots from these, by who you face</h3><ul>{more.map(x => <li key={x.n}><Pic src={x.pic} s={40} />{x.n}</li>)}</ul></div>}
        {g.videos[0] && !g.videos[0].lacks.includes('items') && <p className="hx-rest">Boots and the last items change from match to match. The <a href="#video">video</a> shows a full set.</p>}
        <div className="bd-row"><h3>Battle spell</h3><div><Pic src={b.spell.pic} s={56} /><p><b>{b.spell.n}</b>{SPELL[b.spell.id] ?? b.spell.t}</p></div></div>
        <div className="bd-row"><h3>Emblem</h3><div><Pic src={b.emblem.pic} s={56} /><p><b>{b.emblem.n}</b>{b.emblem.t}</p></div></div>
        <div className="bd-tal"><h3>Talents</h3><ol>{b.talents.map(t => <li key={t.id}><Pic src={t.pic} s={48} /><p><b>{t.n}</b>{t.t}</p></li>)}</ol></div>
        <p className="hx-rest">Want to try other talents? The <a href={toolLink('emblems', i)}>emblems page</a> has them all.</p>
      </div>
    </Sec>
  );
}

const and = (l: string[]) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
const PARTS = ['the passive', 'every skill', 'combos', 'items', 'the emblem', 'the battle spell', 'how to play a match'];
const covers = (v: Video) => PARTS.filter(x => !v.lacks.includes(x));
const short = (v: Video) => (!v.lacks.length ? 'Covers everything' : v.lacks.length < 3 ? `Everything but ${and(v.lacks.map(x => (x === 'every skill' ? 'some skills' : x)))}` : `Covers ${and(covers(v))}`);
const month = (v: Video) => new Date(v.on).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const Thumb = ({ v }: { v: Video }) => <><img src={`https://i.ytimg.com/vi/${v.id}/${v.thumb ?? 'hq720'}.jpg`} alt="" width="1280" height="720" loading="lazy" decoding="async" /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg></>;

/** One big player and the other videos under it. A picked one trades places with the one on top, so nothing shows twice. */
function Videos({ n, list }: { n: string; list: Video[] }) {
  const [order, setOrder] = useState(list), [play, setPlay] = useState(false), frame = useRef<HTMLIFrameElement>(null), v = order[0];
  const mins = (x: Video) => `${Math.round(x.secs / 60)} minutes`, name = `${n} in ${mins(v)}`;
  useEffect(() => { if (play) frame.current?.scrollIntoView({ block: 'nearest' }); }, [play, v.id]);
  const swap = (k: number) => { setOrder(order.map((x, j) => (j === 0 ? order[k] : j === k ? v : x))); setPlay(true); };
  return (
    <Sec id="video" title="Video guides.">
      <div className={'hx-video mb-box' + (play ? ' is-on' : '')}>
        {/* the key makes a new player for each video: changing its address instead would put every pick in the Back button */}
        {play ? <iframe key={v.id} ref={frame} src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={name} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
          : <button type="button" aria-label={`Play ${name}, by ${v.by}`} onClick={() => setPlay(true)}><Thumb v={v} /></button>}
        <div>
          <h3>{name}</h3>
          <p>It goes over {and(covers(v))}.{v.lacks.length ? ` For ${and(v.lacks)}, use this page.` : ''}</p>
          <p>By <a href={v.href} target="_blank" rel="noopener">{v.by}</a> on YouTube, {month(v)}</p>
        </div>
      </div>
      {order.length > 1 && <ul className="hx-more">{order.slice(1).map((x, k) => (
        <li key={k}><button type="button" className="mb-box" onClick={() => swap(k + 1)}><span><Thumb v={x} /></span><span><b>{x.by}</b>{mins(x)}. {short(x)}<small>YouTube, {month(x)}</small></span></button></li>
      ))}</ul>}
    </Sec>
  );
}

const Side = ({ title, tip, list, up }: { title: string; tip: string; list: [number, number][]; up?: boolean }) => (
  <div><h3>{title}</h3><p>{tip}</p>
    <ol className={'cp-list' + (up ? ' is-up' : '')}>{list.map(([h, v]) => <li key={h}><a href={heroLink(h)}><Face i={h} s={48} /><span><b>{H[h].n}</b><small><Lanes i={h} /></small></span><em className="mb-num">{plus(up ? v : -v)}</em></a></li>)}</ol>
  </div>
);

/** The newest skin first, the hero's own look last. It opens on the newest one with a whole painting: a few only have the small card. */
function Skins({ all }: { all: Skin[] }) {
  const [at, setAt] = useState((all.find(x => x.whole) ?? all[0]).id), n = all.length - 1;
  return (
    <Sec id="skins" title="Skins." sub={n > 2 ? `All ${n}, newest first.` : n > 1 ? 'Two so far, newest first.' : 'One so far.'} action={<a className="mb-key" href={toolLink('skins')}>Every hero’s skins</a>}>
      <div className="mb-box"><SkinLook s={all.find(x => x.id === at)!} all={all} go={setAt} /></div>
    </Sec>
  );
}

/** Phones: the keys for the page's parts stay under the top bar. In choice B they show one part at a time. */
function useParts(look?: 'a' | 'b') {
  const [part, setPart] = useState('build');
  useEffect(() => { // a link to a part ("the video shows a full set") opens it
    const read = () => { const k = location.hash.slice(1); if (JUMP.some(j => j[0] === k)) setPart(k); };
    read(); addEventListener('hashchange', read); return () => removeEventListener('hashchange', read);
  }, []);
  useEffect(() => { // as you read on, the key of the part you are in stands up
    if (look !== 'a') return;
    const eye = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) setPart(e.target.id || 'build'); }), { rootMargin: '-30% 0px -69% 0px' });
    document.querySelectorAll('.hx > .tp, .hx-sec').forEach(e => eye.observe(e)); return () => eye.disconnect();
  }, [look]);
  return [part, setPart] as const;
}

export function Hero({ i, g }: { i: number; g: HeroGuide }) {
  const { look, root } = useLook('mb hx'), [part, setPart] = useParts(look), [skill, setSkill] = useState(0), box = useBackUp<HTMLDivElement>(look === 'b' ? part : '');
  const spells = g.skills.flatMap(s => s.list.map((x, k) => ({ s, x, k })));
  const { n, r } = H[i], [weak, strong, assist] = g.tips, has = (k: string) => (k === 'video' ? g.videos.length > 0 : k !== 'skins' || g.skins.length > 1); // a new hero has only its own look
  return (
    <div {...root} data-part={part}>
      <Top title={n} art={n} sub={g.line}>
        <p className="hx-tags"><span>{r.join(', ')}</span><Lanes i={i} /></p>
        <dl className="hx-n">
          <div><dt>Wins</dt><dd className="mb-num">{win(i).toFixed(1)}%</dd></div><div><dt>Picked</dt><dd className="mb-num">{pick(i).toFixed(2)}%</dd></div><div><dt>Banned</dt><dd className="mb-num">{ban(i).toFixed(1)}%</dd></div>
          <div className="hx-of">In Glory and Immortal{few(i, BEST) ? ', from few games' : ''}</div>
        </dl>
        <nav className="mb-tabs hx-jump" aria-label="On this page">{JUMP.map(([k, t]) => has(k) && <a key={k} className="mb-tab" href={'#' + k}>{t}</a>)}</nav>
      </Top>

      {look && <><div ref={box} className="hx-at ph-only" /><nav className="hx-keys ph-only" aria-label="On this page">{JUMP.map(([k, t]) => has(k) && (look === 'a' ? <a key={k} href={'#' + k} aria-current={k === part || undefined}>{t}</a>
        : <button key={k} type="button" aria-pressed={k === part} onClick={() => setPart(k)}>{t}</button>))}</nav></>}
      <Build i={i} g={g} />
      {has('video') && <Videos n={n} list={g.videos} />}

      <Sec id="skills" title="Skills." sub="Numbers are for a skill at level 1.">
        <div className="hx-order mb-box"><h3>Level these first</h3><ol>{g.order.map(s => <li key={s.label}><Pic src={s.pic} s={44} /><p><b>{s.label}</b>{s.n}</p></li>)}</ol></div>
        {look === 'a' && <div className="hx-pick ph-only" role="group" aria-label="Skill">{spells.map(({ s, x, k }, j) => <button key={s.label + k} type="button" aria-pressed={j === skill} aria-label={x.n} onClick={() => setSkill(j)}><Pic src={x.pics[0]} s={44} /><b>{s.label}{x.again ? ' again' : ''}</b></button>)}</div>}
        <ul className="hx-skills mb-box">
          {spells.map(({ s, x, k }, j) => (
            <li key={s.label + k} className={j === skill ? 'is-one' : undefined}><span>{x.pics.map(p => <Pic key={p} src={p} s={x.pics.length > 1 ? 48 : 64} />)}</span><div><h3>{x.n}</h3><small>{[s.label + (x.again ? ', second form' : ''), x.cost].filter(Boolean).join('. ')}</small><Words text={x.words} /></div></li>
          ))}
        </ul>
      </Sec>

      <Sec id="combos" title="Combos.">
        <div className="hx-combos">{g.combos.map(c => (
          <div key={c.where} className="mb-box"><h3>{WHERE[c.where]}</h3><ol>{c.steps.map((s, k) => <li key={k}><Pic src={s.pic} s={52} />{s.label}</li>)}</ol><p>{c.words}</p></div>
        ))}</div>
      </Sec>

      <Sec id="matchups" title="Matchups." sub={`The number is how many more or fewer of 100 matches ${n} wins with that hero in it.`} action={<a className="mb-key" href={toolLink('counter-picks', i)}>All counters</a>}>
        <div className="hx-three"><Side title="Pick it against" tip={strong} list={g.good} up /><Side title="Avoid it against" tip={weak} list={g.bad} /><Side title="Best teammates" tip={assist} list={g.mates} up /></div>
      </Sec>

      {has('skins') && <Skins all={g.skins} />}
      <p className="tl-note tl-note--page">Builds were checked on {new Date(g.taken).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })} and don’t count boots. Build data from <a href="https://arena.rone.dev" target="_blank" rel="noopener">Rone Arena API</a>. Skills, combos and matchups from Moonton. Skins from the <a href="https://mobile-legends.fandom.com/wiki/Skins" target="_blank" rel="noopener">Mobile Legends Wiki</a> (CC BY-SA) through <a href="https://github.com/achedon12/mlbb" target="_blank" rel="noopener">MLBBDex</a>. Pictures and game data © Moonton.</p>
    </div>
  );
}
