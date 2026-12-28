// Silksong's music puzzles: the five old bells, the three parts of the Citadel's song with the solved pillars, and the bells of the reef.
import { Icon, Key, mapLink, PuzzleCard, Section, to, VideoAt, Watch } from '~/sections/aaa';
import { HK } from './data';
import { Art, HkPage } from './HkPage';
import { BELLS, REEF_BELLS, REEF_CLIP, SONGS, SONG_SOURCES } from './more';
import { PILLARS, type Piece } from './pillars';

const HIGH = 68, STEP = HIGH + 5; // a piece, and a piece with its brass rail
const Notes = ({ p, y }: { p: Piece; y: number }) => (
  <g transform={`translate(6 ${y})`}>
    <rect width="100" height={HIGH} fill="url(#hk-glass)" />
    <path d={[...p.stems.map(([x, a, b]) => `M${x} ${a}V${b}`), ...p.beams.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`)].join('')} />
    {p.notes.map(([x, n]) => <ellipse key={x + ',' + n} cx={x} cy={n} rx="4.6" ry="3.8" transform={`rotate(-22 ${x} ${n})`} />)}
    {p.rings?.map(([x, n]) => <ellipse key={x + ',' + n} className="is-ring" cx={x} cy={n} rx="3.9" ry="3.2" transform={`rotate(-22 ${x} ${n})`} />)}
  </g>
);
const Pillars = () => (
  <div className="aa-box hk-pillars" id="pillars">
    <h3>The answer: how all four must look</h3><p>Hit a wheel until its piece looks like ours. The first pillar is the one on the far left of the room.</p>
    <svg className="hk-defs" aria-hidden="true"><defs>
      <linearGradient id="hk-glass"><stop stopColor="#0b1615" /><stop offset=".5" stopColor="#1f3b39" /><stop offset="1" stopColor="#0b1615" /></linearGradient>
      <linearGradient id="hk-post"><stop stopColor="#33240f" /><stop offset=".45" stopColor="#9a7443" /><stop offset="1" stopColor="#2a1d0c" /></linearGradient>
      <linearGradient id="hk-brass" x2="0" y2="1"><stop stopColor="#b08a52" /><stop offset=".45" stopColor="#6b4f2c" /><stop offset="1" stopColor="#33240f" /></linearGradient>
    </defs></svg>
    <ul>{PILLARS.map(([name, pieces]) => <li key={name}>
      <svg viewBox={`0 0 112 ${STEP * 4 + 5}`} role="img" aria-label={`${name} pillar, solved`}>
        {pieces.map((p, i) => <Notes key={i} p={p} y={5 + STEP * i} />)}
        {[0, 106].map(x => <rect key={x} x={x} width="6" height={STEP * 4 + 5} fill="url(#hk-post)" />)}
        {[0, 1, 2, 3, 4].map(i => <rect key={i} y={STEP * i} width="112" height="5" fill="url(#hk-brass)" />)}
      </svg><b>{name}</b>
    </li>)}</ul>
    <small>Drawn from pictures of the solved room. In the last pillar the lowest note on the left stands behind a fence, so we left it out.</small>
  </div>
);

export const Songs = () => (
  <HkPage only="ss" title="Songs and bells" intro="The three parts of the Citadel’s song, the pillar puzzle and every bell, answer first." sources={SONG_SOURCES} checked="2026-12-28" noButtons noSpoilers>
    <Section id="songs" title="The song of the Citadel" sub="First the gate, then the three parts in any order, then the lift. Most people take them like this." act={<Key small href="#pillars">The four pillars</Key>}>
      <div className="hk-songs">{SONGS.map(({ pin, more, ...p }, i) => [
        <PuzzleCard key={p.id} {...p} n={i + 1} tick
          steps={p.id === 'song-gate' ? BELLS.map(([name, id, way]) => [<a className="aa-link" aria-label={`${name} on the map`} {...to(mapLink(HK, id))}><Icon n="pin" />{name}</a>, way] as const) : p.steps}
          pic={p.video ? undefined : <span className="hk-glyph">{['song-vault', 'song-core', 'song-hall'].map(x => <Art key={x} id={x} />)}</span>}
          keys={p.id === 'song-gate' ? <Key small href="/hollow-knight/tools/bosses?game=silksong#ss-boss-last-judge">Last Judge guide</Key> : pin && <><Key small icon="pin" href={mapLink(HK, pin[0])}>{pin[1]}</Key>{more && <Watch clip={more[1]}>{more[0]}</Watch>}</>} />,
        p.id === 'song-core' && <Pillars key="pillars" />,
      ])}</div>
    </Section>
    <Section id="reef" title="The bells of the reef" sub="From Sea of Sorrow, on Sharpshoal Reef. Read the riddle first, then hit the four bells in this order. The bold lines are the riddle’s own words.">
      <div className="hk-reef">
        <ol className="hk-bells">{REEF_BELLS.map(([line, n, where]) => <li key={line} className="aa-box"><span><Art id="item-ss-silver-bell" /><b>{n}×</b></span><div><strong>{line}</strong><p>{where}</p></div></li>)}</ol>
        <div><VideoAt {...REEF_CLIP} /><p>A telescope appears at the last bell. Look through it and you see Scourer’s Fort, the next place to go.</p></div>
      </div>
    </Section>
  </HkPage>
);
