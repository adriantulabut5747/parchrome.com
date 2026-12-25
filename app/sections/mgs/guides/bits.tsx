// Small things the Metal Gear guides share: links inside the text that only show when their page is built, and the lists of sources.
import { Children, type ReactElement, type ReactNode } from 'react';
import { to } from '~/sections/aaa';
import { HOME, onMap, src } from '../core';
import { isLive, isTool } from '../pages';
import { Ico } from '../signs';

/** A link to one of our pages: at="tools/camo". Plain words while that page isn't built. */
export const L = ({ at, children }: { at: string; children: ReactNode }) => {
  const href = at.startsWith('#') ? at : `${HOME}/${at}`, page = href.split(/[?#]/)[0], built = page.startsWith(HOME + '/guides/') ? isLive(page) : isTool(page);
  return built ? <a {...to(href)}>{children}</a> : <>{children}</>;
};
/** A link to one place on the map. */
export const P = ({ id, children }: { id: string; children: ReactNode }) => <a {...to(onMap(id))}>{children}</a>;

/** A list with a painted icon at each point: <Pts i="box heli"><li>One</li><li>Two</li></Pts> */
export function Pts({ i, children }: { i: string; children: ReactNode }) {
  const n = i.split(' ');
  return <ul className="mg-pts">{(Children.toArray(children) as ReactElement<{ children: ReactNode }>[]).map((li, x) => <li key={x}><Ico n={n[x]} /><div>{li.props.children}</div></li>)}</ul>;
}

const PP = 'https://www.powerpyx.com/', G8 = 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/', GP = 'https://www.gamepressure.com/mgs5thephantompain/', GB = 'https://gamingbolt.com/', GN = 'https://www.gosunoob.com/metal-gear-solid-5/';
/** The pages we read, by a short name, so a guide only names them. */
const READ = {
  gr20: ['GamesRadar: 20 tips for The Phantom Pain', 'https://www.gamesradar.com/metal-gear-solid-5-tips/'],
  kotaku: ['Kotaku: tips for The Phantom Pain', 'https://kotaku.com/tips-for-playing-metal-gear-solid-v-1728007969'],
  gosu: ['Gosu Noob: tips and tricks', GN + 'mgsv-tips-tricks/'],
  twin: ['Twinfinite: tips for beginners', 'https://twinfinite.net/pc/metal-gear-solid-v-tpp-guide-beginner-tips-for-survival/'],
  twin8: ['Twinfinite: 8 hidden features', 'https://twinfinite.net/ps4/8-hidden-features-mgs-v-doesnt-tell-you-about/'],
  vg13: ['VideoGamer: 13 tips', 'https://www.videogamer.com/guides/metal-gear-solid-5-the-phantom-pain-guide-13-tips-you-need-to-know'],
  sneak: ['Push Square: sneaking to success', 'https://www.pushsquare.com/news/2015/09/guide_sneaking_to_success_in_metal_gear_solid_v_the_phantom_pain_on_ps4'],
  pcg: ['PC Gamer: tips, tricks and secrets', 'https://www.pcgamer.com/metal-gear-solid-5-cheats-tips-tricks-secrets/'],
  prima: ['Prima Games: guide without spoilers', 'https://primagames.com/gaming/metal-gear-solid-v-the-phantom-pain-spoiler-free-guide'],
  trusted: ['Trusted Reviews: tips', 'https://www.trustedreviews.com/opinions/metal-gear-solid-5-tips-guide'],
  gpStart: ['Gamepressure: starting tips', GP + 'mgs-v-starting-tips/ze7b0e'],
  gpStealth: ['Gamepressure: stealth', GP + 'stealth/z07b16'],
  gpSide: ['Gamepressure: Side Ops', GP + 'side-ops/z69a57'],
  gpTruth: ['Gamepressure: how to open Mission 46', GP + 'unlocking-mission-46-truth-the-man-who-sold-the-world/z37fae'],
  gpQuiet: ['Gamepressure: Mission 45', GP + 'unlocking-mission-45-a-quiet-exit/z67fa8'],
  gpBuddy: ['Gamepressure: buddies', GP + 'buddies/z47cee'],
  gpKeys: ['Gamepressure: controls', GP + 'controls/zb7b0b'],
  adapt: ['SegmentNext: how enemies respond', 'https://segmentnext.com/mgsv-phantom-pain-enemies-response-system-defense-vehicles-guide/'],
  revenge: ['Metal Gear Wiki: Revenge System', 'https://metalgear.fandom.com/wiki/Revenge_System_(enemy_preparedness)'],
  dynamic: ['Gamer Guides: guards that adapt', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/the-basics-6/gameplay-9/dynamic-difficulty'],
  travel: ['Attack of the Fanboy: fast travel', 'https://attackofthefanboy.com/guides/metal-gear-solid-v-the-phantom-pain-guide-how-to-fast-travel/'],
  tgSide: ['TheGamer: best Side Ops', 'https://www.thegamer.com/metal-gear-solid-5-best-side-ops-guide/'],
  gbSide: ['GamingBolt: Side Ops', GB + '?p=242217'],
  smith: ['PowerPyx: weapon customization', PP + 'guide/metal-gear-solid-v-the-phantom-pain-how-to-unlock-weapon-customization.html'],
  smith2: ['Twinfinite: weapon customization', 'https://twinfinite.net/pc/metal-gear-solid-v-guide-how-to-unlock-weapon-customization/'],
  quiet: ['Gosu Noob: Quiet', GN + 'quiet-buddy-mgsv-the-phantom-pain/'],
  quietBack: ['Game Informer: how to get a missing buddy back', 'https://www.gameinformer.com/b/features/archive/2015/11/10/how-to-get-your-missing-buddy-back-in-metal-gear-solid-v.aspx'],
  bond: ['SegmentNext: buddy bond', 'https://segmentnext.com/mgs-v-phantom-pain-max-bonding-guide-quiet-d-dog-d-horse/'],
  bothBuddies: ['Push Square: buddies', 'https://www.pushsquare.com/news/2015/09/guide_metal_gear_solid_v_buddies_and_how_to_get_the_best_out_of_them'],
  vKeys: ['Gosu Noob: every button', GN + 'mgsv-ps4-controls-and-pc-keyboard-commands/'],
  vStats: ['Steam: achievement numbers for The Phantom Pain', 'https://steamcommunity.com/stats/287700/achievements'],
  vStory: ['TV Tropes: story recap', 'https://tvtropes.org/pmwiki/pmwiki.php/Recap/MetalGearSolidVThePhantomPain'],
  gzStory: ['Twinfinite: what happens in Ground Zeroes', 'https://twinfinite.net/?p=137469'],
  series: ['Push Square: how to get started', 'https://www.pushsquare.com/guides/metal-gear-solid-series-how-to-get-started-and-all-games-ranked'],
  order: ['Popverse: release and story order', 'https://www.thepopverse.com/gaming-metal-gear-solid-how-to-play-release-order-chronological-order/'],
  order2: ['Digital Trends: every game in order', 'https://www.digitaltrends.com/gaming/all-metal-gear-games-in-order-by-release-date-and-chronologically/'],
  vol2: ['PlayStation Blog: Master Collection Vol. 2', 'https://blog.playstation.com/2026/02/12/metal-gear-solid-master-collection-vol-2-launches-aug-27-2026-on-ps5/'],
  dTips: ['GamesRadar: tips for beginners', 'https://www.gamesradar.com/games/metal-gear/metal-gear-solid-delta-beginner-tips'],
  dHidden: ['GamingBolt: 15 hidden tricks', GB + 'metal-gear-solid-delta-15-hidden-mechanics-and-tricks-you-probably-missed'],
  d15: ['GamingBolt: 15 tips', GB + '?p=626537'],
  dBegin: ['Game8: tips for beginners', G8 + '537837'],
  dAol: ['Inverse: 11 tips', 'https://www.aol.com/11-tips-getting-started-metal-070100489.html'],
  dLevels: ['Game8: difficulties', G8 + '544488'],
  dLevels2: ['altema: difficulties (Japanese)', 'https://altema.jp/mgs3r/nanido'],
  dPlus: ['Game8: New Game+', G8 + '546152'],
  dPlus2: ['Sportskeeda: New Game+', 'https://www.sportskeeda.com/esports/is-new-game-plus-metal-gear-solid-delta'],
  dQuestion: ['GamesRadar: the first question', 'https://www.gamesradar.com/games/metal-gear/metal-gear-solid-delta-game-what-to-pick-question'],
  dCure: ['Game8: how to cure wounds', G8 + '545728'],
  dCure2: ['Sportskeeda: how to heal', 'https://www.sportskeeda.com/esports/how-heal-metal-gear-solid-delta'],
  dCamo: ['Game8: camo index', G8 + '545676'],
  dCamo2: ['Gamer Guides: how camouflage works', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/guide/getting-started/introduction/how-camouflage-works'],
  dMiss: ['Game8: what you can miss', G8 + '546113'],
  dCqc: ['Sportskeeda: CQC and questioning', 'https://www.sportskeeda.com/esports/how-perform-cqc-interrogate-enemies-metal-gear-solid-delta'],
  dSupp: ['Sportskeeda: suppressors', 'https://www.sportskeeda.com/esports/how-use-suppressors-metal-gear-solid-delta'],
  dNoKill: ['Game8: no kill run', G8 + '546214'],
  dNoKill2: ['Sportskeeda: no kill run', 'https://sportskeeda.com/esports/how-get-peace-walker-trophy-metal-gear-solid-delta'],
  dFox: ['Game8: FOXHOUND rank', G8 + '546552'],
  dFox2: ['Gameranx: FOXHOUND rank', 'https://gameranx.com/features/id/550427/'],
  dTrophies: ['PowerPyx: trophy guide', PP + 'metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'],
  dKeys: ['Game8: controls', G8 + '544489'],
  shack46: ['Shacknews: secret Mission 46', 'https://www.shacknews.com/article/91134/how-to-unlock-metal-gear-solid-5-the-phantom-pains-secret-mission-46'],
  twin46: ['Twinfinite: Missions 45 and 46', 'https://twinfinite.net/ps4/metal-gear-solid-v-guide-how-to-get-missions-45-and-46/'],
  m45: ['Gamer Guides: A Quiet Exit', 'https://gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/missions/chapter-2-main-missions/m45-a-quiet-exit'],
  dStats: ['Steam: achievement numbers for Snake Eater Delta', 'https://steamcommunity.com/stats/2417610/achievements'],
  dStats2: ['Exophase: Steam players it tracks', 'https://www.exophase.com/game/metal-gear-solid-d-snake-eater-steam/achievements/'],
  dStory: ['Konami: the story of Snake Eater', 'https://eu-support.konami.com/hc/en-gb/articles/9731056113303'],
  dStory2: ['Twinfinite: the story of Big Boss', 'https://twinfinite.net/features/metal-gear-solid-big-boss-story-and-history-part-1-snake-eater/2/'],
  dSaves: ['Sportskeeda: how to save', 'https://www.sportskeeda.com/esports/how-save-metal-gear-solid-delta'],
} as const;
export const read = (...names: (keyof typeof READ)[]) => src(...names.map(n => READ[n]));
