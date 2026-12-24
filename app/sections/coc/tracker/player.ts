// /coc/player/<TAG>: one player. The game gives the player as they are now; ClashKing gives wars, older battles and past
// clans, each on its own: if it fails, only its sections say so.
import type { Bag } from '~/tabs/bag';
import { api, clanHref, esc, file, GROUPS, indexArmy, num, roleName, thIcon, type Any } from './core';
import { battlesOf, clansOf, warsOf } from './data';
import { builderVillage, homeVillage, shots, type Battle, type Unit, type War } from './maths';
import { trackerPage, when, type Tools, type View } from './page';
import { ago, avg, badge, bigHall, chart, clan, day, down, facts, hall, hitRow, K, loot, many, meter, mmss, none, pic, player, result, score, sec, side, split, stars, sum, tile, toTab, tray } from './parts';

const NAMES: Record<string, string> = { heroes: 'Heroes', equipment: 'Equipment', pets: 'Pets', troops: 'Troops', spells: 'Spells', sieges: 'Siege machines' };
const KIND: Record<string, string> = { random: 'War', cwl: 'War League', friendly: 'Friendly' };
const NO_KING = 'ClashKing, which keeps this history, couldn&rsquo;t be reached.';

export const playerPage = (root: HTMLElement, tag: string | null, BAG: Bag) => trackerPage(root, 'player', tag, BAG, load);

async function load(tag: string, { st, part, width }: Tools): Promise<View> {
  const [p, army, caps] = await Promise.all([
    api('type=player&tag=' + tag),
    file('/coc-army-data.json'),
    file('/coc-max-levels.json').catch(() => null), // without it: no progress, and "max" is the game's own
  ]);
  const th: number = p.townHallLevel, bh: number = p.builderHallLevel || 0;
  const home = homeVillage(p, indexArmy(army), caps), base = builderVillage(p, caps);
  const heroes = home.groups.heroes || [];
  const wars = part(() => warsOf(tag)), clans = part(() => clansOf(tag));
  const battles = part(async () => {
    const [list] = await Promise.all([battlesOf(tag), (window as Any).ArmySheet?.load().catch(() => {})]); // it reads the army links
    return list;
  });
  if (p.clan) clans.go(); // the card says how long they've been in this one
  const ach = (name: string): number | null => p.achievements?.find((a: Any) => a.name === name)?.value ?? null;
  const pct = ([a, b]: [number, number]) => Math.floor((a / b) * 100); // so 99.6% never reads as finished
  Object.assign(st, { b: 'all', w: 'all', hits: 'a', a: '0', d: '0' });

  const time = (min: number) => { const d = Math.floor(min / 1440); return d ? [num(d), d === 1 ? 'day' : 'days'] : [String(Math.max(1, Math.floor(min / 60))), min < 120 ? 'hour' : 'hours']; };
  const figures = () => {
    const won = ach('Conqueror'), given = ach('Friend in Need'), here = clans.v?.find(c => c.tag === p.clan?.tag);
    return facts([
      ['War stars', num(p.warStars)],
      ['Best trophies', num(p.bestTrophies)],
      ['Attacks won', num(won ?? p.attackWins)],
      ['Capital Gold', num(p.clanCapitalContributions)],
      ['Donated', num(given ?? p.donations)],
      p.clan ? ['Time in clan', here ? time(here.minutes).join(' ') : clans.state === 'wait' ? '<i class="pt-sk"></i>' : 'Not known'] : ['Won this season', num(p.attackWins)],
    ]);
  };

  /* ---- battles ---- */
  const armyRow = (code: string) => {
    const a = code && (window as Any).ArmySheet?.parse(code);
    if (!a) return '';
    const dir: string = army.imageDir;
    const unit = (n: number, u: Any, where = '') => `<span class="tk-tile" title="${esc((n > 1 ? n + ' × ' : '') + u.name + where)}">${u.img ? pic(dir + u.img, 38, (n > 1 ? n + ' ' : '') + u.name) : '<span class="tk-noimg">?</span>'}${n > 1 ? `<em aria-hidden="true">${n}</em>` : ''}</span>`;
    const row = (l: Any[], where = '') => l.map(x => unit(x.n, x.u, where)).join('');
    return `<div class="tk-army">${[a.heroes.map((h: Any) => unit(1, h.hero)).join(''), row([...a.troops, ...a.sieges]), row(a.spells), row([...a.ccTroops, ...a.ccSieges, ...a.ccSpells], ' (clan castle)')].filter(Boolean).join('<hr>')}</div>`;
  };
  const battle = (b: Battle, army = true) => {
    const who = b.foe ? (b.attack ? '' : '<i>Raided by </i>') + player(b.foe) : b.legend ? 'Legend League' : 'Multiplayer battle';
    return `<li><div class="tk-bat-r">${stars(b.stars, !b.attack)}<b class="tk-num">${b.pct}%</b><span>${mmss(b.secs)}</span></div>
      <div class="tk-bat-o">${b.foe ? hall(b.foe.th, 40) : pic(b.legend ? '/clashofclans/coctools/legend-league.png' : '/clashofclans/coctools/sword.webp', 40)}<p><b>${who}</b><span>${b.attack ? 'Attack' : 'Defense'}, <time datetime="${new Date(b.at).toISOString()}">${ago(b.at)}</time></span></p></div>
      ${army ? armyRow(b.code) : ''}<div class="tk-bat-l">${loot(b.loot)}${army && b.code ? `<a class="tk-use" target="_blank" rel="noopener" href="https://link.clashofclans.com/en?action=CopyArmy&amp;army=${esc(b.code)}">Copy army</a>` : ''}</div></li>`;
  };
  const list = (l: Battle[], army = true) => `<ul class="tk-bats tk-box${army ? '" data-long>' : ' is-short">'}${l.map(b => battle(b, army)).join('')}</ul>`;
  const NO_BATTLES = none('No battles to show. The game only keeps a player&rsquo;s last 50, and older ones are kept only for players ClashKing follows.');
  // A top player has over a thousand: 20 at once, the next as the reader nears the end (page.ts fill).
  let picked: Battle[] = [];
  const battlesTab = () => [sec('Battles', 'The game keeps the last 50. Older attacks come from ClashKing.', when(battles, all => {
    if (!all.length) return NO_BATTLES;
    const of: Record<string, Battle[]> = { all, a: all.filter(b => b.attack && !b.legend), d: all.filter(b => !b.attack && !b.legend), l: all.filter(b => b.legend) };
    const l = picked = of[st.b];
    const atk = l.filter(b => b.attack), def = st.b === 'd';
    return `<div class="tk-filter">${tray('b', st.b, 'Which battles', [['all', 'All', all.length], ['a', 'Attacks', of.a.length], ['d', 'Defenses', of.d.length], ['l', 'Legend League', of.l.length]])}<p>${def ? `<b class="tk-num">${avg(l, b => b.stars).toFixed(1)}</b> stars lost a raid` : `Looted ${loot([0, 1, 2].map(i => sum(atk, b => b.loot[i])))}`}</p></div>
      ${st.b === 'all' ? '' : split(l, def)}${list(l.slice(0, 20))}`;
  }, 'The battles couldn&rsquo;t be loaded.', 8))];

  /* ---- wars ---- */
  const since = (l: War[]) => day(l[l.length - 1].at);
  const war = (w: War) => `<li class="tk-war tk-box"><header>${badge(w.foe, 44)}<p><b>${clan(w.foe)}</b><span>${KIND[w.kind] || 'War'}, ${w.size}&nbsp;v&nbsp;${w.size}, ${day(w.at)}</span></p>${score(...w.score)}${result(w.result)}</header>
    <div><section><h3>Attacked</h3><ul>${w.attacks.map(a => hitRow(a)).join('') || '<li class="is-none">No attack used</li>'}</ul></section><section><h3>Defended</h3><ul>${w.defenses.map(a => hitRow(a, true)).join('') || '<li class="is-none">Never attacked</li>'}</ul></section></div></li>`;
  const NO_WARS = none('ClashKing hasn&rsquo;t recorded any wars for this player yet.');
  const warsTab = () => [sec('Wars', wars.v?.length ? `Every war attack and defense since ${since(wars.v)}, recorded by ClashKing.` : '', when(wars, all => {
    if (!all.length) return NO_WARS;
    const of = (k: string) => all.filter(w => k === 'all' || w.kind === k), l = of(st.w), a = l.flatMap(w => w.attacks), d = l.flatMap(w => w.defenses);
    return `<div class="tk-filter">${tray('w', st.w, 'Which wars', [['all', 'All', all.length], ['cwl', 'War League', of('cwl').length], ['random', 'Regular', of('random').length], ['friendly', 'Friendly', of('friendly').length]])}<p><b class="tk-num">${avg(a, h => h.stars).toFixed(2)}</b> stars an attack, <b class="tk-num">${avg(d, h => h.stars).toFixed(2)}</b> given up</p></div>
      <div class="tk-duo"><div><h3>Attacks</h3>${split(a)}</div><div><h3>Defenses</h3>${split(d, true)}</div></div><ul class="tk-wars">${l.map(war).join('')}</ul>`;
  }, NO_KING, 8))];
  /** The last war attacks or defenses, a column of stars each. */
  const record = () => sec('War record', wars.v?.length ? 'Each block is a star. Pick a column for the details.' : '', when(wars, all => {
    const def = st.hits === 'd', w = width(), l = shots(all, def ? 'defenses' : 'attacks').slice(0, w > 800 ? 30 : w > 460 ? 20 : 12), n = l.length;
    const swap = tray('hits', st.hits, 'Attacks or defenses', [['a', 'Attacks'], ['d', 'Defenses']]);
    if (!all.length) return NO_WARS;
    if (!n) return swap + none(def ? 'Nobody has attacked this player in a recorded war yet.' : 'No attacks in a recorded war yet.');
    const on = Math.min(+st[st.hits], n - 1), h = l[on], three = l.filter(x => x.stars === 3).length, last = n === 1 ? 'the only one' : `the last ${n}`;
    return `${swap}<p class="tk-say">${def ? `<b>${n - three} of ${last}</b> held below three stars. Fewer blocks is better here.` : `<b>${three} of ${last}</b> took three stars.`}</p>
      ${chart(st.hits, on, l.map(x => ({ at: x.war.at, label: `${many(x.stars, 'star')}, ${x.pct}%, ${def ? 'by' : 'on'} ${x.name}, ${day(x.war.at)}`, bar: [3, 2, 1].map(s => `<i class="${x.stars >= s ? 'on' : ''}"></i>`).join('') })),
        `<div>${hall(h.th, 44)}<p><b>${player(h)}</b><span>Town Hall ${h.th}, from ${clan(h.war.foe)}, ${day(h.war.at)}</span></p><p class="tk-hit">${stars(h.stars, def)}<b class="tk-num">${h.pct}%</b></p><p class="tk-secs"><span>Time</span><b class="tk-num">${mmss(h.secs)}</b></p></div>`, def ? 'is-def' : '')}`;
  }, NO_KING, 3), wars.v?.length ? toTab('war', wars.v.length > 1 ? `All ${wars.v.length} wars` : 'The war') : '', 'is-chart');

  /* ---- the village ---- */
  const names = (l: Unit[], px = 52) => `<ul class="tk-tiles">${l.map(u => `<li>${tile(u, px)}<span>${esc(u.name)}</span></li>`).join('')}</ul>`;
  const maxed = heroes.filter(h => h.level >= h.cap).length;
  const heroRow = () => (heroes.length ? sec('Heroes', `${maxed === heroes.length ? 'All' : maxed || 'None'}${maxed === heroes.length ? '' : ' of ' + heroes.length} at the Town Hall ${th} maximum.`, `<ul class="tk-heroes">${heroes.map(h =>
    `<li class="tk-box">${pic(h.img, 48)}<p><b>${h.name}</b><span>Level ${h.level}${h.level >= h.cap ? ', <em>max</em>' : ' of ' + h.cap}</span>${h.gear!.length ? `<span>${h.gear!.map(e => esc(e.name)).join(', ')}</span>` : ''}</p>${h.gear!.map(e => tile(e, 44)).join('')}</li>`).join('')}</ul>`, toTab('army', 'Whole army')) : '');
  /** Levels left and what to do first: in the card, or on a phone in the Overview. */
  const n = home.behind.length, levels = home.total[1] - home.total[0];
  const say = levels ? `${pct(home.total)}% done, ${many(levels, 'level')} left.` : `Everything is at the Town Hall ${th} maximum.`;
  const todo = home.total[1] ? `<ul class="tk-prog">${GROUPS.filter(g => home.done[g]).sort((a, b) => home.done[a][0] / home.done[a][1] - home.done[b][0] / home.done[b][1]).map(g => {
    const [a, b] = home.done[g];
    return `<li><p><b>${NAMES[g]}</b><span>${a < b ? num(b - a) + ' left' : 'All done'}</span><strong class="tk-num${a < b ? '' : ' is-max'}">${a < b ? pct([a, b]) + '%' : 'Max'}</strong></p>${meter(a, b)}</li>`;
  }).join('')}</ul>${home.rushed == null ? '' : `<div class="tk-next"><h3>${n ? 'Upgrade these first' : 'Not rushed'}</h3><p>${n ? `${many(n, 'unit is', 'units are')} still below the Town Hall ${th - 1} maximum. That makes this village ${home.rushed}% rushed.` : `Everything is at or above the Town Hall ${th - 1} maximum.`}</p>${n ? `<ul>${home.behind.slice(0, 4).map(u => `<li>${tile(u, 40)}<span>${esc(u.name)}<i>${u.level ? u.prev - u.level + ' behind' : 'Not unlocked'}</i></span></li>`).join('')}</ul>` : ''}</div>`}` : '';
  const armyTab = () => {
    const eq = home.groups.equipment || [];
    return [
      heroes.length ? sec('Heroes and equipment', 'Gold levels are at the most this Town Hall allows.', `<ul class="tk-gears">${heroes.map(h => {
        const on = h.gear!.map(e => e.name), rest = eq.filter(e => e.hero === h.hero && !on.includes(e.name)).sort((a, b) => b.level - a.level);
        return `<li class="tk-box"><header>${pic(h.img, 44)}<h3>${h.name}</h3><strong class="tk-num">${h.level}<i>/${h.cap}</i></strong></header>${meter(h.level, h.cap)}${on.length ? `<h4>Wearing</h4><p>${h.gear!.map(e => tile(e, 46)).join('')}</p>` : ''}${rest.length ? `<h4>Also owns</h4><p>${rest.map(e => tile(e, 38)).join('')}</p>` : ''}</li>`;
      }).join('')}</ul>`) : '',
      ...['pets', 'troops', 'spells', 'sieges'].map(g => {
        const l = home.groups[g] || [];
        return l.length ? sec(NAMES[g], `${l.filter(u => u.level >= u.cap).length} of ${l.length} at max.`, names(l)) : '';
      }),
    ].filter(Boolean);
  };
  const builderTab = () => [
    sec('Builder Base', '', `<div class="tk-bb tk-box"><b class="tk-plate"><i>BH</i>${bh}</b><dl><div><dt>${esc(p.builderBaseLeague?.name || 'Trophies')}</dt><dd class="tk-num">${num(p.builderBaseTrophies)}</dd></div><div><dt>Best trophies</dt><dd class="tk-num">${num(p.bestBuilderBaseTrophies)}</dd></div>${ach('Un-Build It') == null ? '' : `<div><dt>Halls destroyed</dt><dd class="tk-num">${num(ach('Un-Build It')!)}</dd></div>`}</dl>${base.total[1] ? `<div class="tk-bb-done"><p><b>Levels done</b><strong class="tk-num">${pct(base.total)}%</strong></p>${meter(...base.total)}<span>${base.total[0] < base.total[1] ? `${num(base.total[1] - base.total[0])} levels left for Builder Hall ${bh}` : `Everything is at max for Builder Hall ${bh}`}</span></div>` : ''}</div>`),
    base.units.length ? sec('Machines and troops', `${base.units.filter(u => u.level >= u.cap).length} of ${base.units.length} at max.`, names(base.units)) : '',
  ].filter(Boolean);

  /* ---- achievements and clans ---- */
  const achTab = () => {
    // "Keep Your Account Safe!" is listed twice by the game
    const all: Any[] = (p.achievements || []).filter((a: Any, i: number, l: Any[]) => l.findIndex(b => b.name === a.name && b.village === a.village) === i);
    const open = all.filter(a => a.stars < 3 && a.value < a.target), done = all.filter(a => !open.includes(a)).sort((a, b) => b.value - a.value);
    const says = (s: string) => esc(s).replace(/\d{4,}/g, n => num(+n));
    return [
      open.length ? sec('Still to finish', `${many(open.length, 'achievement')} with stars left to earn.`, `<ul class="tk-ach">${open.map(a => `<li class="tk-box">${stars(a.stars)}<div><b>${esc(a.name)}</b><p>${says(a.info)}</p>${meter(a.value, a.target)}<span class="tk-num">${num(a.value)} / ${num(a.target)}</span></div></li>`).join('')}</ul>`) : '',
      done.length ? sec('Finished', `${done.length} of ${many(all.length, 'achievement')}.`, `<ul class="tk-done">${done.map(a => `<li title="${esc(a.info)}">${stars(a.stars)}<b>${esc(a.name)}</b><span class="tk-num">${K(a.value)}</span></li>`).join('')}</ul>`) : '',
    ].filter(Boolean);
  };
  const clansTab = () => [sec('Every clan so far', 'Time spent in each, as seen by ClashKing.', when(clans, all => {
    if (!all.length) return none('ClashKing hasn&rsquo;t seen this player in a clan yet.');
    const long = all.filter((c, i) => !i || c.minutes >= 1440), [top, ...rest] = long, short = all.length - long.length;
    const here = p.clan?.tag === top.tag;
    return `<div class="tk-home tk-box">${here ? badge(p.clan, 56) : ''}<p>${clan(top, 'tk-link')}<span>${here ? 'The clan now' : 'The longest stay'}${top.visits > 1 ? `, ${many(top.visits, 'visit')}` : ''}</span></p><strong class="tk-num">${time(top.minutes)[0]}<i> ${time(top.minutes)[1]}</i></strong></div>
      <ol class="tk-clans tk-down" ${down(rest.length)}>${rest.map((c, i) => `<li><b class="tk-num">${i + 2}</b><div><p>${clan(c)}<span>${many(c.visits, 'visit')}</span><strong class="tk-num">${time(c.minutes)[0]}<i> ${time(c.minutes)[1]}</i></strong></p>${meter(c.minutes, rest[0].minutes, false)}</div></li>`).join('')}</ol>${short ? `<p class="tk-foot">And ${many(short, 'more clan')} for less than a day.</p>` : ''}`;
  }, NO_KING, 8))];

  const tier = p.leagueTier || p.league;
  return {
    name: p.name,
    title: `${p.name} (TH${th})`,
    recent: { name: p.name, th, icon: thIcon(th) },
    kicker: ['Player', tier && tier.name !== 'Unranked' ? tier.name : ''],
    line: [p.clan ? `${roleName(p.role) || 'Member'} of <a class="tk-link" href="${clanHref(p.clan.tag)}">${esc(p.clan.name)}</a>` : 'Not in a clan'],
    scene: 'th' + Math.min(19, Math.max(8, th)), // TH8's is the plain village, right for the halls below it too
    picture: bigHall(th),
    about: [`Town Hall ${th}`, `Experience level ${num(p.expLevel)}`],
    figures,
    side: () => (todo ? side('Upgrades', say, todo) : ''),
    tabs: ([['over', 'Overview'], ['bat', 'Battles'], ['war', 'Wars'], ['army', 'Army'], ['ach', 'Achievements'], ['cl', 'Clans'], ['bb', 'Builder Base']] as [string, string][]).filter(t => bh || t[0] !== 'bb'),
    hashes: { builder: 'bb' },
    more: n => picked.slice(n, n + 20).map(b => battle(b)).join(''),
    panel: tab => ({
      over: () => [heroRow(), record(), todo ? sec('Upgrades', say, todo, '', 'is-low') : '', sec('Last battles', '', when(battles, l => (l.length ? list(l.slice(0, 4), false) : NO_BATTLES), 'The battles couldn&rsquo;t be loaded.', 4), battles.v?.length ? toTab('bat', 'All battles') : '')].filter(Boolean),
      bat: battlesTab, war: warsTab, army: armyTab, ach: achTab, cl: clansTab, bb: builderTab,
    })[tab]!(),
  };
}
