// The boss guide. First every boss as a picture, the ones of the story first and largest; a card opens its own guide on the same page
// (#boss-hornet-1). A guide is made to be kept open while you play: how to win, your own hits, each attack with its answer and a key
// for the one that got you, tricks (tricks.ts) and a video.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Cover, Icon, Key, mapLink, matches, None, Search, Section, Seg, to, useSpoilers, useStored, useTicks } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { ALL, ORDER, type Boss } from './bossList';
import { Clips } from './Clips';
import { NAILS, sum, swing, uses } from './damage';
import { HK, type Which } from './data';
import { FOES, ROMAN, useGear } from './gear';
import { BOSS_SOURCES, MAIN } from './guides';
import { HK_GUIDES } from './guides-hk';
import { SS_GUIDES } from './guides-ss';
import { Art, HkPage, useWhich } from './HkPage';
import { BUILDS } from './sets';
import { JUDGE_SOURCES } from './toolData';
import { BASICS, HARD, HARD_WORDS, STUN, TRICK_SOURCES, TRICKS } from './tricks';
import { VIDEOS } from './videos';
import { Shut } from './Wall';

const GUIDES = { ...HK_GUIDES, ...SS_GUIDES };
const long = (w: Which) => (w === 'ss' ? 'silksong' : 'hollow-knight');
const Fig = ({ id, now }: { id: string; now?: boolean }) => <span className="hk-fig"><img src={withBase(`/aaa/hollow-knight/boss/${id}.webp`)} alt="" loading={now ? undefined : 'lazy'} decoding="async" /></span>;
/** One to five marks and the word for it. Nothing where nobody ranked the boss. */
const Hard = ({ id }: { id: string }) => (HARD[id] ? <span className="hk-hard" data-n={HARD[id]}><i aria-hidden="true">{[1, 2, 3, 4, 5].map(n => <u key={n} className={n <= HARD[id] ? 'is-on' : ''} />)}</i>{HARD_WORDS[HARD[id]]}</span> : null);

/** The boss in the address. The Last Judge used to have a part of its own here. */
function useHash() {
  const [id, set] = useState('');
  useEffect(() => { const go = () => set(location.hash.slice(1).replace(/^last-judge$/, 'ss-boss-last-judge')); go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go); }, []);
  return id;
}

/** Your nail, how many hits that makes, and when the boss is stunned. */
function Numbers({ it, w }: { it: Boss; w: Which }) {
  const [s, keep] = useGear(w), foe = FOES[it.id], n = (level: number) => uses(foe.hp, level, sum(swing(w, { ...s, level }, foe.mods?.[level] ?? 1))), stun = STUN[it.id], what = w === 'hk' ? 'nail' : 'needle';
  if (foe.each) return null; // three fights of their own
  return (
    <div className="aa-box hk-nums">
      <div className="hk-nums-n" aria-live="polite"><p><b>{n(s.level)}</b>hits to win</p><small>with your {NAILS[w][s.level]}{s.on.length > 0 && <> and <a {...to(`/hollow-knight/tools/hits?game=${long(w)}#you`)}>what you wear</a></>}</small></div>
      <div><h3 id="hk-lv">Your {what}</h3><ul className="hk-lv" aria-labelledby="hk-lv">{NAILS[w].map((name, i) => <li key={name}><button type="button" aria-pressed={i === s.level} aria-label={`Level ${i + 1}, ${name}`} title={name} onClick={() => keep({ level: i })}><Art id={`${what}-${i}`} /><b>{ROMAN[i]}</b></button></li>)}</ul></div>
      <p className="hk-nums-s">{stun ? <><b>Stunned after {stun[0]} hits</b>or after {stun[1]} in a row without a break. Then heal, or hit on.</> : <><b>All of that in detail</b>What a charm or a spell would save you, part by part.</>}<a className="aa-link" {...to(`/hollow-knight/tools/hits?game=${long(w)}#${it.id}`)}>Hits to kill<Icon n="go" /></a></p>
    </div>
  );
}

type Tries = Record<string, Record<string, number>>;
/** Every attack with its answer. "It got me" counts a lost try, and the bar says which one beats you most and what to do about it. */
function Moves({ it }: { it: Boss }) {
  const { moves } = GUIDES[it.id], [tries, save] = useStored<Tries>('pc-hk-tries', {}), mine = tries[it.id] ?? {}, last = useRef('');
  const lost = Object.values(mine).reduce((a, b) => a + b, 0), worst = [...moves].sort((a, b) => (mine[b[0]] ?? 0) - (mine[a[0]] ?? 0))[0], win = useTicks().has(it.id);
  const count = (name: string, by: 1 | -1) => { last.current = by > 0 ? name : ''; save(all => ({ ...all, [it.id]: { ...all[it.id], [name]: Math.max(0, (all[it.id]?.[name] ?? 0) + by) } })); };
  const drop = last.current || worst[0];
  return (
    <section className="hk-know" aria-labelledby="hk-moves">
      <h3 id="hk-moves">What it does, and what you do</h3>
      <p className="hk-know-p">Did an attack beat you? Tap <b>It got me</b> next to it. The page counts your tries and shows which attack to work on.</p>
      <div className="hk-tries" aria-live="polite">
        <p><b>{lost}</b>{lost === 1 ? 'try' : 'tries'}</p>
        <p>{!lost ? 'None lost yet. Good luck!' : win ? <><b>You beat it.</b> {worst[0]} got you most.</> : <><b>{worst[0]} gets you most, {mine[worst[0]]} of {lost}.</b> {worst[2]}</>}</p>
        <button type="button" disabled={!lost} onClick={() => count(drop, -1)} aria-label={`Take back one try: ${drop}`}>Undo</button>
      </div>
      <ol className="aa-box hk-moves">{moves.map(([n, looks, answer]) => { const k = mine[n] ?? 0; return (
        <li key={n} className={lost > 1 && n === worst[0] && !win ? 'is-worst' : ''}><div><h4>{n}</h4><p>{looks}</p></div><p><Icon n="go" />{answer}</p>
          <button type="button" className="hk-got" onClick={() => count(n, 1)} aria-label={`It got me: ${n}. ${k} so far`}>It got me<b>{k}</b></button></li>); })}</ol>
    </section>
  );
}

const Nav = ({ prev, next, name, end }: { prev?: Boss; next?: Boss; name: (b: Boss) => string; end?: boolean }) => <nav className={'hk-fnav' + (end ? ' is-end' : '')} aria-label={end ? 'Next boss' : 'Bosses'}><a className="aa-key" href="#bosses"><Icon n="go" className="is-back" />All bosses</a><span>{prev && <a href={'#' + prev.id}><small>Before</small>{name(prev)}</a>}{next && <a href={'#' + next.id}><small>Next</small>{name(next)}</a>}</span></nav>;

function Fight({ it, prev, next, shut, show, name }: { it: Boss; prev?: Boss; next?: Boss; shut: boolean; show: () => void; name: (b: Boss) => string }) {
  const g = GUIDES[it.id], videos = VIDEOS[it.id] ?? [], t = useTicks(), [all] = useSpoilers(), w: Which = it.id.startsWith('ss-') ? 'ss' : 'hk', won = t.has(it.id), tricks = TRICKS[it.id];
  const sets = BUILDS[w].filter(b => b.good?.includes(it.id) && (all || it.hush || b.id !== 'shaman')); // that crest is a secret of Act 3
  const facts: (readonly [string, ReactNode])[] = [['Where', it.where], ['You need first', it.needs], ['You get', it.gets]], tips: (readonly [string, ReactNode])[] = [['When to heal', g.heal], ['What to bring', g.bring], [w === 'ss' ? 'Crests that fit' : 'Charm sets that fit', sets.length > 0 && <span className="hk-fits">{sets.map(b => <a key={b.id} {...to(`/hollow-knight/tools/builds?game=${long(w)}#set-${b.id}`)}>{b.name}</a>)}</span>], ['Good to know', g.mind]];
  const Box = ({ title, rows }: { title: string; rows: typeof facts }) => <section className="aa-box hk-facts"><h3>{title}</h3><dl>{rows.filter(x => x[1]).map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl></section>;
  return (
    <>
      <Nav prev={prev} next={next} name={name} />
      {shut ? <div className="aa-box hk-tell is-shut"><Cover /><h3>{it.group === 'Act 3' ? 'Only in Act 3' : 'From the end of the story'}</h3><p>Its name and its place give away part of the story.</p><Key icon="eye" onClick={show}>Show it</Key></div> : (
        <Section id={'guide-' + it.id} title={it.name}>
          <div className="hk-fight">
            <header className="aa-box hk-hero">
              <Fig id={it.id} now />
              <div>
                <p className="hk-tags"><Hard id={it.id} /><span className="aa-tag">{MAIN.includes(it.id) && it.group !== 'Story' ? it.group + ', story' : it.group}</span>{g.hp && <span className="aa-tag">Health: {g.hp}</span>}</p>
                <h3>How to win</h3><p>{g.plan}</p>
                <footer><Key className="hk-tick hk-won" icon="check" pressed={won} onClick={() => t.toggle(it.id)}>{won ? 'Beaten' : 'Mark as beaten'}</Key>{!it.free && <Key icon="pin" href={mapLink(HK, it.id)}>Map</Key>}</footer>
              </div>
            </header>
            <aside>
              {videos.length > 0 && <Clips list={videos.map(([id, by, seconds]) => ({ id, by, seconds, title: `How to beat ${it.name}` }))} />}
              {(g.heal || g.bring || g.mind) && <Box title="Before you go in" rows={tips} />}
              <Box title="Where to find it" rows={facts} />
            </aside>
            <div className="hk-main">
              <Numbers it={it} w={w} />
              <Moves it={it} />
            </div>
            {tricks && <section className="hk-tricks"><h3>{tricks.length > 1 ? 'Tricks that make it easier' : 'A trick that makes it easier'}</h3><ul>{tricks.map(([title, text], i) => <li key={title} className="aa-box"><b>{i + 1}</b><div><h4>{title}</h4><p>{text}</p></div></li>)}</ul></section>}
          </div>
        </Section>
      )}
      {!shut && <Nav end prev={prev} next={next} name={name} />}
    </>
  );
}

/** The cards, or the one guide that is open. Inside the page, since the ticks belong to its game. */
function Book({ which, hash }: { which: Which; hash: string }) {
  const hk = which === 'hk', things = ALL[which], t = useTicks(), [all] = useSpoilers();
  const [shown, show] = useState<readonly string[]>([]), [q, setQ] = useState(''), [group, setGroup] = useState(''), [left, setLeft] = useState(false), top = useRef<HTMLDivElement>(null), last = useRef('');
  const at = things.findIndex(b => b.id === hash), it = things[at], shut = (b: Boss) => !!b.hush && !all && !shown.includes(b.id), name = (b: Boss) => (shut(b) ? 'Hidden' : b.name);
  useEffect(() => { // a guide starts at its top, and the way back ends at its card
    if (it) top.current!.scrollIntoView(); else if (last.current) document.getElementById(last.current)?.scrollIntoView({ block: 'center' });
    last.current = it?.id ?? '';
  }, [it]);
  if (it) return <div className="hk-guide" ref={top}><Fight key={it.id} it={it} prev={things[at - 1]} next={things[at + 1]} shut={shut(it)} show={() => show(s => [...s, it.id])} name={name} /></div>;
  const found = things.filter(b => (!group || b.group === group) && (!left || !t.has(b.id)) && matches((shut(b) ? [b.group] : [b.name, b.group, b.where, b.gets]).join(' '), q));
  const story = MAIN.filter(id => things.some(b => b.id === id)).map(id => things.find(b => b.id === id)!), next = story.find(b => !t.has(b.id)), won = things.filter(b => t.has(b.id)).length;
  return (
    <div className="hk-guide" ref={top}>
      {next && <Section id="next" title={won ? 'Your next fight' : 'Your first big fight'} sub={`The next one in the story you have not marked as beaten. ${won} of ${things.length} bosses beaten so far.`}>
        <div className="aa-box hk-lead">
          {shut(next) ? <><span className="hk-fig"><Cover /></span><div><h3>A boss of {next.group === 'Story' ? 'the end' : next.group}</h3><p>Its name gives away part of the story.</p><footer><Key icon="eye" onClick={() => show(s => [...s, next.id])}>Show it</Key></footer></div></>
            : <><a href={'#' + next.id} tabIndex={-1} aria-hidden="true"><Fig id={next.id} now /></a><div><p className="hk-tags"><Hard id={next.id} /><span className="aa-tag">{next.area}</span></p><h3>{next.name}</h3><p>{GUIDES[next.id].plan}</p><footer><Key red href={'#' + next.id} end="go">How to beat it</Key><Key className="hk-tick hk-won" icon="check" onClick={() => t.toggle(next.id)}>Mark as beaten</Key></footer></div></>}
        </div>
      </Section>}
      <Section id="bosses" title="Which one are you stuck on?" sub={<>Tap a boss to see how to beat it, attack by attack. The marks under a name say how hard it is: {hk ? 'one writer’s ranking' : 'the vote of 4,800 players'}, so your own list may look different.</>} act={<Key small href="#stuck">Tips for every boss</Key>}>
        <div className="hk-wall">
          <div className="aa-tools"><Search what={`${things.length} bosses`} value={q} set={setQ} /><Seg label="Which ones" items={[['', 'All'], ...ORDER[which].map(g => [g, g] as const)]} value={group} pick={setGroup} /><Key pressed={left} onClick={() => setLeft(!left)}>Only what is left<b className="hk-n">{won}/{things.length}</b></Key></div>
          {found.length ? <div className="hk-groups">{ORDER[which].map(g => { const mine = found.filter(b => b.group === g); return mine.length > 0 && <section key={g}><h3>{g}</h3>
            {mine.length > 1 && mine.every(shut) ? <Shut what={`${mine.length} more bosses`} show={() => show(s => [...s, ...mine.map(b => b.id)])} /> : [true, false].map(big => { const some = mine.filter(b => MAIN.includes(b.id) === big); return some.length > 0 && (
              <ul key={String(big)} className={'hk-bosses is-big' + (big ? '' : ' is-mid')}>{some.map(b => { const x = shut(b), done = t.has(b.id); return (
                <li key={b.id} id={b.id} className={'aa-box' + (done ? ' is-done' : '')}>
                  <a href={'#' + b.id}>{x ? <span className="hk-fig"><Cover /></span> : <Fig id={b.id} />}<span><b>{name(b)}</b>{x ? <small>{b.group === 'Act 3' ? 'Only in Act 3' : 'From the end of the story'}</small> : <><Hard id={b.id} /><small>{b.area}</small></>}</span></a>
                  <button type="button" className="aa-tick" aria-pressed={done} aria-label={`Beaten: ${name(b)}`} onClick={() => t.toggle(b.id)}><Icon n="check" /></button>
                </li>); })}</ul>); })}
          </section>; })}</div> : <None clear={() => { setQ(''); setGroup(''); setLeft(false); }}>{left && !q && !group ? 'Nothing left. You beat all of them.' : 'Nothing fits that.'}</None>}
        </div>
      </Section>
      <Section id="stuck" title="Tips that work on every boss" sub="Read these when you lose again and again. They help more than a stronger weapon.">
        <ol className="hk-cards hk-basics">{BASICS[which].map(([art, title, text]) => <li key={title} className="aa-box"><span className="hk-face"><Art id={art} /></span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
      </Section>
    </div>
  );
}

export function Bosses() {
  const tabs = useWhich(), [which, setWhich] = tabs, hk = which === 'hk', hash = useHash();
  useEffect(() => { // a link to a boss of the other game
    const w = (['hk', 'ss'] as const).find(w => ALL[w].some(b => b.id === hash)); if (w && w !== which) setWhich(w);
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps
  const pickGame = (w: Which) => { if (ALL[which].some(b => b.id === hash)) history.replaceState(history.state, '', '#bosses'), dispatchEvent(new HashChangeEvent('hashchange')); setWhich(w); };
  return (
    <HkPage checked="2026-12-31" tabs={[which, pickGame]} title="Bosses" intro={`How to beat all ${ALL[which].length}: every attack and its answer, tricks, a video, and what each one gives you.`} sources={[...BOSS_SOURCES, ...(hk ? [] : JUDGE_SOURCES), ...TRICK_SOURCES[which]]} noButtons noSpoilers={hk}>
      <Book key={which} which={which} hash={hash} />
    </HkPage>
  );
}
