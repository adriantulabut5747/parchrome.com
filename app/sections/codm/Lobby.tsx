// /call-of-duty-mobile/: the CODM lobby. The hero (battle pass clock, store buttons, popular builds), then the
// sections, rebuilt Nov 14 2026 on the Valorant lobby's recipe: The Armory, Meta builds, Time to kill, This
// season, Field Kit, World Championship, Official videos.
// Sources (no hand-typed numbers; a source that fails hides its part):
//   /codm-weapons.json      every gun + its wiki stats (daily)
//   /codm-weapons-log.json  the wiki's stat changes, day by day
//   /codm-guns.json         our builds; `attachments` = read off a real Gunsmith screenshot
//   /codm-season.json       what's in the season (hand-written each season)
//   /codm-feed.json         the app stores, esports (Liquipedia) and the official channel's videos
//   ggseason.com            the season's number and dates (./season.ts, read once per visit)
import { useCallback, useEffect, useState } from 'react';
import type { Gun as Build } from './Attachments';
import { Armory, Builds, CLASSES, close, firstOf, TimeToKill, type Arm } from './LobbyGuns';
import { LobbyHero, type Feed } from './LobbyHero';
import { Championship, FieldKit, ThisSeason, Videos } from './LobbyMore';
import type { SeasonFile } from './Season';
import { liveSeason, type SeasonEvent } from './seasonData';
import { withIds, type Change, type Gun } from './ttk';
import { json } from './util';

interface Data { guns: Gun[]; builds: Build[]; log: { changes?: Change[] } | null }

export function Lobby() {
  // undefined = still loading; a file that fails reads as empty
  const [data, setData] = useState<Data>();
  const [builds, setBuilds] = useState<{ builds: Build[]; wiki: Gun[] }>();
  const [feed, setFeed] = useState<Feed | null>();
  const [seasonFile, setSeasonFile] = useState<SeasonFile | null>();
  const [season, setSeason] = useState<SeasonEvent | null>();
  const [arm, setArm] = useState<Arm>({ cls: 'ar', id: 'ak117', mode: 'mp' });

  useEffect(() => {
    let live = true;
    const ok = <T,>(set: (x: T) => void) => (x: T) => { if (live) set(x); };
    const weapons = json<{ guns?: Array<Omit<Gun, 'id'>> }>('/codm-weapons.json');
    const guns = json<Build[]>('/codm-guns.json');
    Promise.all([weapons, guns, json<{ changes?: Change[] }>('/codm-weapons-log.json')]).then(ok(([w, b, log]) => {
      const list = withIds(w?.guns || []).filter(g => CLASSES.some(c => c.cls === g.cls));
      // the first gun shown is the AK117; without one, the fastest assault rifle
      if (list.length) setArm(a => (list.some(g => g.id === a.id) ? a : { ...a, id: firstOf(list, a.cls).id }));
      setData({ guns: list, builds: b || [], log });
    }));
    Promise.all([guns, weapons]).then(ok(([b, w]) => setBuilds({ builds: b || [], wiki: withIds(w?.guns || []) })));
    json<Feed>('/codm-feed.json').then(ok(setFeed));
    json<SeasonFile>('/codm-season.json').then(ok(setSeasonFile));
    liveSeason().then(ok(setSeason));
    return () => { live = false; };
  }, []);

  // a tile in Time to kill's arsenal opens that class in The Armory
  const openClass = useCallback((cls: string) => {
    if (!data) return;
    setArm(a => ({ ...a, cls, id: firstOf(data.guns, cls).id }));
    document.getElementById('armory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [data]);

  const guns = data ? data.guns : null;
  const fastest = guns?.map(g => [g, close(g)] as const).filter(([, t]) => t.ms != null && t.shots! > 1).sort((a, b) => a[1].ms! - b[1].ms!)[0];
  const seasonBoth = seasonFile !== undefined && season !== undefined;
  return (
    <>
      <LobbyHero feed={feed ?? null} />
      <Armory guns={guns} builds={data?.builds || []} arm={arm} setArm={setArm} />
      <Builds builds={builds ? builds.builds : null} wiki={builds ? builds.wiki : null} />
      <TimeToKill guns={guns} log={data?.log ?? null} onClass={openClass} />
      <ThisSeason data={seasonBoth ? seasonFile : undefined} s={seasonBoth ? season : undefined} />
      <FieldKit fastest={fastest ? { name: fastest[0].name, ms: fastest[1].ms! } : null} s={season} />
      <Championship feed={feed} last={feed !== undefined && !feed?.videos?.length} />
      <Videos feed={feed} />
    </>
  );
}
