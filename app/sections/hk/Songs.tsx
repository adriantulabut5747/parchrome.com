// Silksong's music puzzles in the order of the story: the five old bells, the three melodies with the solved pillars, the lift; then the bells of the reef.
import { Icon, Key, PuzzleCard, Section, useTicks, VideoAt, Watch } from '~/sections/aaa';
import { Art, HkPage } from './HkPage';
import { BELLS, REEF_BELLS, REEF_CLIP, SONGS, SONG_SOURCES, type Song } from './more';
import { PILLARS, type Piece } from './pillars';
import { Spot, wayOf, pinOf } from './Spot';

const HIGH = 68, STEP = HIGH + 5; // a piece, and a piece with its brass rail
const Notes = ({ p, y }: { p: Piece; y: number }) => (
  <g transform={`translate(6 ${y})`}>
    <rect width="100" height={HIGH} fill="url(#hk-glass)" />
    <path d={[...p.stems.map(([x, a, b]) => `M${x} ${a}V${b}`), ...p.beams.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`)].join('')} />
    {p.notes.map(([x, n]) => <ellipse key={x + ',' + n} cx={x} cy={n} rx="4.6" ry="3.8" transform={`rotate(-22 ${x} ${n})`} />)}
    {p.rings?.map(([x, n]) => <ellipse key={x + ',' + n} className="is-ring" cx={x} cy={n} rx="3.9" ry="3.2" transform={`rotate(-22 ${x} ${n})`} />)}
  </g>
);
/** Marks a thing on the device: the key keeps its size when its words change. */
function Mark({ id, name, todo = 'Mark as done', done = 'Done' }: { id: string; name: string; todo?: string; done?: string }) {
  const t = useTicks(), on = t.has(id);
  return <Key className="hk-mark" pressed={on} icon={on ? 'check' : undefined} label={`${on ? done : todo}: ${name}`} onClick={() => t.toggle(id)}>{on ? done : todo}</Key>;
}
const Pillars = () => (
  <div className="aa-box hk-pillars" id="pillars">
    <h3>The solved pillars</h3><p>This is how all four must look. Go to a pillar, hit the wheel beside its top piece until it shows the same notes as here, then do the piece below it. The first pillar here is the one on the far left of the room.</p>
    <svg className="hk-defs" aria-hidden="true"><defs>
      <linearGradient id="hk-glass"><stop stopColor="#0b1615" /><stop offset=".5" stopColor="#1f3b39" /><stop offset="1" stopColor="#0b1615" /></linearGradient>
      <linearGradient id="hk-post"><stop stopColor="#33240f" /><stop offset=".45" stopColor="#9a7443" /><stop offset="1" stopColor="#2a1d0c" /></linearGradient>
      <linearGradient id="hk-brass" x2="0" y2="1"><stop stopColor="#b08a52" /><stop offset=".45" stopColor="#6b4f2c" /><stop offset="1" stopColor="#33240f" /></linearGradient>
    </defs></svg>
    <ul>{PILLARS.map(([name, pieces], n) => <li key={name}>
      <svg viewBox={`0 0 112 ${STEP * 4 + 5}`} role="img" aria-label={`${name} pillar, solved`}>
        {pieces.map((p, i) => <Notes key={i} p={p} y={5 + STEP * i} />)}
        {[0, 106].map(x => <rect key={x} x={x} width="6" height={STEP * 4 + 5} fill="url(#hk-post)" />)}
        {[0, 1, 2, 3, 4].map(i => <rect key={i} y={STEP * i} width="112" height="5" fill="url(#hk-brass)" />)}
      </svg><b>{name}</b><Mark id={`pillar-${n + 1}`} name={`${name} pillar`} />
    </li>)}</ul>
    <small>Drawn from pictures of the solved room. In the last pillar the lowest note on the left stands behind a fence, so we left it out.</small>
  </div>
);

const ART: Record<string, string> = { 'song-gate': 'item-ss-silver-bell', 'song-three': 'ss-needolin' };
const Card = ({ id }: { id: string }) => { const n = SONGS.findIndex(x => x.id === id), { pin, step, more, ...p }: Song = SONGS[n]; return (
  <PuzzleCard {...p} n={n + 1} steps={p.steps?.map((s, i) => (i === step && pin && Array.isArray(s) ? [s[0], <>{s[1]}<Spot id={pin} /></>] as const : s))}
    pic={<>{!p.video && <span className="hk-glyph">{['song-vault', 'song-core', 'song-hall'].map(x => <Art key={x} id={x} />)}</span>}{pin && step == null && <Spot id={pin} name="The closest bench" solo />}</>}
    keys={<><Mark id={id} name={p.title} />{id === 'song-gate' ? <Key href="/hollow-knight/tools/bosses?game=silksong#ss-boss-last-judge" end="go">Last Judge guide</Key> : more && <Watch clip={more[1]}>{more[0]}</Watch>}{id === 'song-core' && <Key href="#pillars">See the solution</Key>}</>} />); };

function All() {
  const t = useTicks(), next = SONGS.find(s => !t.has(s.id)), rung = t.count(BELLS.map(b => 'bell-' + b[1]));
  return (
    <>
      <section className="aa-box hk-prize hk-path hk-songpath">
        <h3>What the songs are for</h3>
        <p>The Citadel is locked. Ring five bells and you get in. Inside you learn three short melodies. Play them at the great lift, and it takes you up to the last boss of Act 2. Go from 1 to 5, and mark each one when you have it.</p>
        <ol>{SONGS.map((s, i) => <li key={s.id} className={t.has(s.id) ? 'is-in' : s === next ? 'is-next' : ''}><a href={'#' + s.id}><span><Art id={ART[s.id] ?? s.id} /></span><b>{i + 1}</b><em>{s.title}</em>{t.has(s.id) && <Icon n="check" />}</a></li>)}</ol>
      </section>
      <Section id="gate" title="Get into the Citadel" sub="The end of Act 1. The gate stays shut until all five bells have rung.">
        <div className="hk-songs"><Card id="song-gate" />
          <div className="aa-box hk-rings"><h3>Where the five bells are</h3><p>Take them in any order. You have rung <b>{rung} of 5</b>.</p>
            <ul>{BELLS.map(([name, id, way]) => <li key={id} className={t.has('bell-' + id) ? 'is-in' : ''}><Spot id={id} art="item-ss-silver-bell" name={wayOf(pinOf(id)).area} /><h4>{name}</h4><p>{way}</p><Mark id={'bell-' + id} name={name} todo="Mark as rung" done="Rung" /></li>)}</ul></div>
        </div>
      </Section>
      <Section id="songs" title="Learn the three melodies" sub="All three are inside the Citadel, in Act 2. Any order works. This one goes from easy to hard.">
        <div className="hk-songs"><Card id="song-vault" /><Card id="song-core" /><Pillars /><Card id="song-hall" /></div>
      </Section>
      <Section id="lift" title="Play them at the lift" sub="The last step. Behind it waits the end of Act 2."><div className="hk-songs"><Card id="song-three" /></div></Section>
      <Section id="reef" title="Extra: the bells of the reef" sub="A side puzzle on Sharpshoal Reef, in Sea of Sorrow. It has nothing to do with the songs above. Hit four bells in this order, each as often as it says.">
        <div className="hk-reef">
          <ol className="hk-bells">{REEF_BELLS.map(([line, n, where], i) => <li key={line} className="aa-box"><span><Art id="item-ss-silver-bell" /><b>{n}×</b></span><div><strong>Bell {i + 1}: hit it {['once', 'twice', 'three times'][n - 1]}</strong><p>{where}</p><small>The riddle says: “{line}”</small></div></li>)}</ol>
          <div><VideoAt {...REEF_CLIP} /><p><b>What you get:</b> a telescope appears at the last bell. Look through it and you see Scourer’s Fort, the next place to go.</p><Mark id="reef-bells" name="The bells of the reef" /></div>
        </div>
      </Section>
    </>
  );
}
// the marks are kept per game, and the frame around them says which one
export const Songs = () => <HkPage only="ss" title="Songs and bells" intro="Every bell, every melody and the solved pillar puzzle, in the order you need them." sources={SONG_SOURCES} checked="2026-12-31" noButtons noSpoilers><All /></HkPage>;
