// The map page: one map for each game, the game's own, with every place on it. The map is the whole page (Adrian, Dec 31 2026:
// "the map is what players came for, but it's so small"); the list, the tips and the sources open in a drawer.
import { useMemo } from 'react';
import { Checked, Game, GameMap, Hush, Seg, Sources, SpoilerSwitch, Tips, useSpoilers, type MapPin } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { SERIES } from '~/shell/series';
import { closeAllOverlays, overlayOpen } from '~/shell/useBackClose';
import { useWhich } from './HkPage';
import { HK, type Which } from './data';
import { KINDS, late, MAP_SOURCES, PINS, REAL, SHEETS } from './mapData';
import { useReach } from './Reach';

const INTRO = {
  hk: 'Every bench, grub, charm, mask shard, boss, relic and lore tablet. Tick what you have, and it stays ticked on this device.',
  ss: 'Every bench, flea, tool, mask shard, boss and wish. Tick what you have, and it stays ticked on this device.',
};
/** Spoilers off: a late place keeps its pin and its tick, but not its name, and the way there opens with a tap. */
const LATER: Record<string, string> = { boss: 'A later boss', ability: 'A later ability', crest: 'A later crest', tool: 'A later tool', key: 'A later key', shop: 'A later face', wish: 'A later wish' };
const LATE_AREAS = ['Verdania', 'The Cradle', 'The Abyss'];
export const veil = (p: MapPin): MapPin => (late(p) ? { ...p, name: LATER[p.kind] ?? p.name, also: '', shot: undefined, pic: undefined, how: <Hush key={p.id}><b>{p.name}.</b> {p.how}</Hush>, needs: undefined, gets: p.gets && <Hush key={p.id}>{p.gets}</Hush> } : p);

export function useSheets(which: Which) {
  const [open] = useSpoilers();
  return useMemo(() => (open || which === 'hk' ? SHEETS[which] : SHEETS[which].map(s => ({ ...s, names: s.names?.filter(n => !LATE_AREAS.includes(n[0])) }))), [open, which]);
}

/** A phone opens the map as high as the page and not as the whole picture, a thin band there. Where it opens: the middle of the first areas. */
const OPENS: Record<string, { x: number; y: number }> = { hk: { x: 0.45, y: 0.5 }, wp: { x: 0.5, y: 0.5 }, 'hk-real': { x: 0.45, y: 0.5 }, 'wp-real': { x: 0.5, y: 0.5 }, ss: { x: 0.36, y: 0.5 }, 'ss-sea': { x: 0.5, y: 0.5 } };
const GAMES = SERIES[HK].games, idOf = (w: Which) => (w === 'ss' ? 'silksong' : 'hollow-knight');

/** The ticks belong to the game, so the provider stands around all that reads them. */
export const HkMap = () => <Game.Provider value={HK}><Whole /></Game.Provider>;
function Whole() {
  const [which, pick] = useWhich(), [open] = useSpoilers(), ss = which === 'ss', reach = useReach(which);
  const pins = useMemo(() => (open ? PINS[which] : PINS[which].map(veil)), [open, which]);
  const own = useSheets(which), sheets = useMemo(() => { const all = ss ? own : [...own, ...REAL]; return typeof innerWidth === 'number' && innerWidth <= 700 ? all.map(s => ({ ...s, fill: OPENS[s.id] })) : all; }, [own, ss]);
  const swap = (id: string) => { const go = () => pick(id === 'silksong' ? 'ss' : 'hk'); if (overlayOpen()) closeAllOverlays().then(go); else go(); }; // an open place takes its own history step along first
  return (
    <div className="coc-content">
      <div className={`aa hk is-${which}`}>
        <GameMap key={which} sheets={sheets} kinds={KINDS[which]} pins={pins} page={{
          reach,
          title: ss ? 'Silksong map' : 'Hollow Knight map',
          bar: <Seg label="Game" className="hk-games" items={GAMES.map(g => [g.id, <><img src={withBase(g.pic)} alt="" width="26" height="26" /><span>{g.name}</span></>] as const)} value={idOf(which)} pick={swap} />,
          foot: ss && <SpoilerSwitch />,
          about: <>
            <p>{INTRO[which]}{ss && ' Late places keep their names to themselves until you turn spoilers on.'}</p>
            <h3>Read it like this</h3>
            <Tips tips={[
              ['Start at the bench', 'Each place tells you the way from the closest bench, room by room.'],
              ['Check what it needs', 'If you miss an ability it names, leave the place and come back later.'],
              ['Show one kind', ss ? 'Pick only fleas or only mask shards when you clean up an area.' : 'Pick only grubs or only mask shards when you clean up an area.'],
              ...(ss ? [] : [['See the real rooms', 'Real rooms shows every room as it looks in the game. Zoom in as far as you like. A dotted line leads from a door to the room behind it.'] as const]),
              ['Let your save tick it', 'Save Check reads your own save file and ticks what you already have.'],
            ]} />
            <Sources list={MAP_SOURCES} />
            <Checked date="2026-12-28" />
          </>,
        }} />
      </div>
    </div>
  );
}
