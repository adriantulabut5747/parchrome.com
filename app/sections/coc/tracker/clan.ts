// /coc/clan/<TAG>: one clan. The game gives the members, the war going on, the war log and the raid weekends; Parchrome's
// own tracker adds what the game forgets: every recorded attack, and who came and went.
import type { Bag } from '~/tabs/bag';
import { api, esc, num, playerHref, roleName, type Any } from './core';
import { historyOf, keepTracked, track, warNow, type History } from './data';
import { apiTime, cwlZones, dayNow, leads, outcome, sides, standings, topAttackers, type Event, type Recorded } from './maths';
import { trackerPage, when, type Tools, type View } from './page';
import { avg, badge, chart, clan, day, down, facts, hall, K, league, many, meter, none, pic, player, RESULT, result, score, sec, side, stars, sum, toTab, tray, until } from './parts';

const JOIN: Record<string, string> = { open: 'Open to', inviteOnly: 'Invite only', closed: 'Closed' };
const NO_HISTORY = 'The recorded history couldn&rsquo;t be loaded.';

export const clanPage = (root: HTMLElement, tag: string | null, BAG: Bag) => trackerPage(root, 'clan', tag, BAG, load);

async function load(tag: string, { st, part, redraw, width, beside }: Tools): Promise<View> {
  const war = warNow(tag, false); // asked for at once and never fails: the Overview opens on it
  const c = await api('type=clan&tag=' + tag);
  const members: Any[] = [...(c.memberList || [])].sort((a, b) => a.clanRank - b.clanRank), byTag = new Map(members.map(m => [m.tag, m]));
  const now = part(() => war), full = part(() => warNow(tag, true));
  const log = part(() => api('type=warlog&tag=' + tag).then(b => (b.items || []) as Any[], e => { if (e.message === 'private') return 'private' as const; throw e; }));
  const raids = part(() => api('type=raids&tag=' + tag).then(b => (b.items || []) as Any[]));
  const history = part(() => historyOf(tag, new Set(byTag.keys())));
  now.go();
  await Promise.race([war, new Promise(r => setTimeout(r, 700))]); // so it rarely lands late and pushes the Overview down
  keepTracked(tag);
  const warLeague: string = c.warLeague && c.warLeague.id !== 48000000 ? c.warLeague.name : ''; // 48000000 = "Unranked"
  const capital = c.clanCapital?.capitalHallLevel ? c.clanCapital : null;
  Object.assign(st, { s: 'r', side: 'us', lead: '0' });

  const figures = () => facts([
    ['Members', `${c.members} of 50`],
    ['Average TH', members.length ? avg(members, m => m.townHallLevel).toFixed(1) : 'None'],
    ['Wars won', c.warLosses == null ? num(c.warWins) : `${num(c.warWins)} of ${num(c.warWins + c.warLosses + c.warTies)}`],
    ['Win streak', num(c.warWinStreak)],
    ['Clan points', num(c.clanPoints)],
    ['Capital Hall', capital ? capital.capitalHallLevel : 'None'],
  ]);

  /* ---- the war going on ---- */
  const apm = (w: Any): number => w.attacksPerMember || 1; // league wars leave it out: one attack each
  /** The two sides and the score; from battle day on, how each attacked and who on our side still can. */
  const versus = (w: Any): string => {
    const [us, them] = sides(w, c.tag), each = apm(w), over = w.state === 'warEnded', most = w.teamSize * each;
    const who = (s: Any, r = '') => `<div class="${r}">${badge(s, 56)}<p><b>${s.tag === c.tag ? esc(s.name) : clan(s)}</b><span>Level ${s.clanLevel}</span></p></div>`;
    if (w.state === 'preparation') return `<div class="tk-versus tk-box"><header>${who(us)}<strong class="is-vs">v</strong>${who(them, 'is-them')}</header></div>`;
    const hits = (s: Any): Any[] => (s.members || []).flatMap((m: Any) => m.attacks || []), a = hits(us), b = hits(them);
    const row = (name: string, x: number, y: number, max: number, text = String as (n: number) => string) =>
      `<li><strong class="tk-num${x > y ? ' is-ahead' : ''}">${text(x)}</strong>${meter(x, max, false)}<span>${name}</span>${meter(y, max, false)}<strong class="tk-num${y > x ? ' is-ahead' : ''}">${text(y)}</strong></li>`;
    const idle = [...(us.members || [])].sort((x, y) => x.mapPosition - y.mapPosition).filter(m => (m.attacks || []).length < each);
    return `<div class="tk-versus tk-box"><header>${who(us)}${score(us.stars, them.stars)}${who(them, 'is-them')}</header><ul>${row('Destruction', us.destructionPercentage, them.destructionPercentage, 100, n => n.toFixed(1) + '%')}${row(`Attacks of ${most}`, a.length, b.length, most)}${row('Three stars', a.filter(x => x.stars === 3).length, b.filter(x => x.stars === 3).length, most)}</ul></div>
      ${idle.length ? `<p class="tk-idle"><b>${over ? 'Missed an attack' : 'Still to attack'} (${idle.length})</b> ${idle.map(m => esc(m.name)).join(', ')}</p>` : ''}`;
  };
  /** One war: the score, then the line-up. Before battle day the two sides face each other; from then on, every attack. */
  const report = (w: Any): string => {
    const [us, them] = sides(w, c.tag), each = apm(w), over = w.state === 'warEnded';
    const order = (l: Any[]) => [...(l || [])].sort((a, b) => a.mapPosition - b.mapPosition), ours = order(us.members), theirs = order(them.members);
    if (w.state === 'preparation')
      return `<ol class="tk-match tk-box">${ours.map((m, i) => {
        const o = theirs[i], g = o ? m.townhallLevel - o.townhallLevel : 0;
        return `<li><b class="tk-num">${i + 1}</b><p>${hall(m.townhallLevel, 36)}<span>${player(m)}Town Hall ${m.townhallLevel}</span></p><em class="is-${g > 0 ? 'w' : g < 0 ? 'l' : 'd'}">${g ? many(Math.abs(g), 'hall') + (g > 0 ? ' up' : ' down') : 'Even'}</em>${o ? `<p class="is-them"><span>${player(o)}Town Hall ${o.townhallLevel}</span>${hall(o.townhallLevel, 36)}</p>` : ''}</li>`;
      }).join('')}</ol>`;
       const mine = st.side !== 'them', list = mine ? ours : theirs, foes = mine ? theirs : ours;
    return `${versus(w)}
      <div class="tk-filter">${tray('side', st.side, 'Line-up', [['us', esc(us.name)], ['them', esc(them.name)]])}</div>
      <ol class="tk-lineup tk-box">${list.map((m, i) => {
        const done = [...(m.attacks || [])].sort((x, y) => x.order - y.order), rest = each - done.length, hit = m.bestOpponentAttack;
        return `<li><b class="tk-num">${i + 1}</b>${hall(m.townhallLevel, 36)}<p>${player(m)}<span>${hit ? `Base lost ${many(hit.stars, 'star')}, ${Math.round(hit.destructionPercentage)}%` : over ? 'Base never hit' : 'Base not hit yet'}</span></p><div>${done
          .map(x => `<span>${stars(x.stars, !mine)}<b class="tk-num">${Math.round(x.destructionPercentage)}%</b><i>on ${foes.findIndex(f => f.tag === x.defenderTag) + 1 || '?'}</i></span>`).join('')}${rest > 0 ? `<em${over ? ' class="is-l"' : ''}>${over ? 'Missed ' + rest : many(rest, 'attack') + ' left'}</em>` : ''}</div></li>`;
      }).join('')}</ol>`;
  };
  const about = (w: Any) => {
    const [us, them] = sides(w, c.tag), size = `${w.teamSize} v ${w.teamSize}, ${apm(w) > 1 ? 'two attacks each' : 'one attack each'}`;
    return w.state === 'preparation' ? `Preparation day, ${size}. The scores appear here when battle day starts.` : w.state === 'inWar' ? `Battle day, ${size}. Ends in ${until(apiTime(w.endTime))}.` : `${{ w: 'Won', l: 'Lost', d: 'Drawn' }[outcome(us, them)]} on ${day(apiTime(w.endTime))}, ${size}.`;
  };
  const titleOf = (w: Any) => 'War against ' + esc(sides(w, c.tag)[1].name);

  /** The Overview's first box: the war being fought, or the last one until the next is found. Nothing when there is none. */
  const warNowBox = () => {
    const n = now.v, w = n?.is === 'war' ? n.war : n?.is === 'cwl' ? n.days.find(x => x?.state === 'inWar') || n.days.find(x => x?.state === 'preparation') : null;
    if (!w) return '';
    return sec(n!.is === 'cwl' ? `League day ${(n as Any).days.indexOf(w) + 1}` : w.state === 'warEnded' ? 'Last war' : 'War now', about(w), versus(w), toTab('war', 'See the war'));
  };
  const PRIVATE = none('This clan keeps its war log private, so its past wars can&rsquo;t be shown.');
  /** How far ahead each war ended, a column each. */
  const lastWars = () => sec('Last wars', log.v && log.v !== 'private' && log.v.length ? 'The number is how many stars apart the two clans finished. Pick a column for the details.' : '', when(log, v => {
    if (v === 'private') return PRIVATE;
    const w = width(), l = leads(v).slice(0, w > 800 ? 24 : w > 460 ? 18 : 12);
    if (!l.length) return none('This clan hasn&rsquo;t finished a war yet.');
    const of = (r: string) => l.filter(x => x.result === r).length, top = Math.max(1, ...l.map(x => x.by)), on = Math.min(+st.lead, l.length - 1), x = l[on];
    return `<p class="tk-say"><b>${of('w') || 'None'} won, ${of('d') || 'none'} drawn, ${of('l') || 'none'} lost</b> in the last ${many(l.length, 'war')}, not counting Clan War League.</p>
      ${chart('lead', on, l.map(y => ({ at: y.at, label: `${RESULT[y.result]} against ${y.foe.name}, ${y.score[0]} to ${y.score[1]}, ${day(y.at)}`, bar: `<span>${y.by}</span><i class="is-${y.result}" style="--n:${(y.by / top).toFixed(2)}"></i>` })),
        `<div>${badge(x.foe, 44)}<p><b>${clan(x.foe)}</b><span>${x.size} v ${x.size}, ${day(x.at)}</span></p><p class="tk-hit">${score(...x.score)}</p><p class="tk-secs">${result(x.result)}</p></div>`, 'is-leads')}`;
  }, 'The past wars couldn&rsquo;t be loaded.', 3), log.v?.length && log.v !== 'private' ? toTab('past', 'All wars') : '', 'is-chart');

  /* ---- recorded wars ---- */
  const see = (w: Recorded, i: number, cls: string, body: string) => (w ? `<li class="${cls}"><button type="button" data-set="see:${i}" data-top aria-label="See every attack against ${esc(sides(w.war, c.tag)[1].name)}">${body}</button></li>` : `<li class="${cls}"><div>${body}</div></li>`);
  /** A recorded war opened from a list takes the tab's place until "Back". */
  const opened = (): string[] | null => {
    const w = st.see && history.v?.wars[+st.see]?.war;
    return w ? [sec(titleOf(w), about(w), report(w), `<button type="button" class="tk-key" data-set="see:" data-top>Back to the list</button>`)] : null;
  };
  const lastLeague = () => {
    const l = (history.v?.wars || []).map((w, i) => ({ w, i })).filter(x => x.w.league && x.w.war.state === 'warEnded');
    if (!l.length) return '';
    const month = (t: number) => new Date(t).toISOString().slice(0, 7), days = l.filter(x => month(x.w.at) === month(l[0].w.at)).reverse();
    const won = days.filter(x => outcome(...sides(x.w.war, c.tag)) === 'w').length;
    return sec('Last War League', `${warLeague ? esc(warLeague) + ', ' : ''}${new Date(l[0].w.at).toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })}. ${many(won, 'win')} in ${many(days.length, 'recorded day')}.`, `<ol class="tk-cwl">${days.map(({ w, i }, n) => {
      const [us, them] = sides(w.war, c.tag), used = sum(us.members as Any[], m => (m.attacks || []).length);
      return see(w, i, 'tk-box', `<span>Day ${n + 1}</span>${badge(them, 38)}<b>${esc(them.name)}</b>${score(us.stars, them.stars)}${result(outcome(us, them))}<small>${used} of ${w.war.teamSize} attacked</small>`);
    }).join('')}</ol>`);
  };
  const trackBox = (h: History, text: string) => {
    if (h.tracked) return '';
    if (st.track === 'go') { // the key was pressed: this redraw starts it
      st.track = 'wait';
      track(tag, true).then(() => { st.track = 'on'; }, () => { st.track = 'bad'; }).then(redraw);
    }
    const says: Record<string, string> = { wait: 'Starting&hellip;', on: 'Tracking has started. The first changes show up here within 15 minutes of happening.', bad: 'That didn&rsquo;t work. Check your connection and try again.' };
    return none(says[st.track] || text, st.track === 'on' || st.track === 'wait' ? '' : '<button type="button" class="tk-key" data-set="track:go">Track this clan</button>');
  };

  const warTab = (): string[] => {
    const back = opened();
    if (back) return back;
    history.go();
    full.go();
    if (full.state !== 'ok') return [sec('War', '', when(full, () => '', ''))];
    const n = full.v!;
    if (n.is === 'war') return [sec(titleOf(n.war), about(n.war), report(n.war)), lastLeague()].filter(Boolean);
    if (n.is !== 'cwl')
      return [sec('No war right now', '', none(n.is === 'none' ? 'This clan isn&rsquo;t in a war at the moment. Its finished wars are under Past wars.' : n.is === 'private' ? 'This clan keeps its war log private, so its war can&rsquo;t be shown. Clan War League is always public and shows here while it&rsquo;s on.' : 'The war couldn&rsquo;t be loaded. Reload the page to try again.')), lastLeague()].filter(Boolean);
    const at = st.day ? +st.day : dayNow(n.days), w = n.days[at], table = standings(n.clans, n.wars), zone = cwlZones(warLeague, table.length), lost = n.wars.filter(x => !x).length;
    return [
      sec('Clan War League', `${warLeague ? esc(warLeague) + '. ' : ''}${w ? 'Day ' + (at + 1) + ' against ' + esc(sides(w, c.tag)[1].name) + '. ' + about(w) : ''}`,
        `<div class="tk-filter"><div class="tk-tray" role="group" aria-label="War day">${n.days.map((x, i) => `<button type="button" data-set="day:${i}" aria-pressed="${i === at}"${x ? '' : ' disabled'}>Day ${i + 1}${x?.state === 'warEnded' ? result(outcome(...sides(x, c.tag))) : x?.state === 'inWar' ? '<em>Now</em>' : ''}</button>`).join('')}</div></div>${w ? report(w) : none('This day hasn&rsquo;t been drawn yet.')}`),
      sec('League table', `Each war won adds 10 stars.${zone.up ? ` The top ${zone.up === 1 ? 'clan goes' : zone.up + ' go'} up` : ''}${zone.up && zone.down ? ', ' : zone.up ? '.' : ''}${zone.down ? `${zone.up ? 'the' : ' The'} last ${zone.down === 1 ? 'one goes' : zone.down + ' go'} down.` : ''}`,
        `<ol class="tk-table tk-box">${table.map((r, i) => `<li class="${r.clan.tag === c.tag ? 'is-us' : ''}"><b class="tk-num${i < zone.up ? ' is-w' : zone.down && i >= table.length - zone.down ? ' is-l' : ''}">${i + 1}</b>${badge(r.clan, 36)}<p>${clan(r.clan)}<span>${r.w} won, ${r.l} lost${r.d ? `, ${r.d} drawn` : ''}</span></p><small>${num(Math.round(r.dest))}%</small><strong class="tk-num">${r.stars}<i> stars</i></strong></li>`).join('')}</ol>${lost ? `<p class="tk-foot">${many(lost, 'war')} couldn&rsquo;t be loaded, so some stars may be missing.</p>` : ''}`),
    ];
  };
  const pastTab = (): string[] => {
    const back = opened();
    if (back) return back;
    history.go();
    const w = c.warWins, l = c.warLosses, d = c.warTies;
    const tally = l == null ? '' : `<div class="tk-wdl tk-box"><span class="is-w"><b class="tk-num">${num(w)}</b>won</span><span><b class="tk-num">${num(d)}</b>drawn</span><span class="is-l"><b class="tk-num">${num(l)}</b>lost</span></div>`;
    return [sec('Past wars', history.v?.wars.length ? 'Open a recorded war to see every attack.' : '', tally + when(log, v => {
      if (v === 'private') return PRIVATE;
      if (!v.length) return none('This clan hasn&rsquo;t finished a war yet.');
      return `<ol class="tk-list">${v.map(x => {
        const end = apiTime(x.endTime), season = !x.result || !x.opponent?.name, rec = season ? -1 : (history.v?.wars || []).findIndex(r => Math.abs(r.at - end) < 36e5 && sides(r.war, c.tag)[1].tag === x.opponent.tag);
        return see(history.v?.wars[rec] as Recorded, rec, '', `${season ? pic('/clashofclans/home/clock-war-league.webp', 34) : badge(x.opponent, 34)}<p><b>${season ? 'Clan War League' : esc(x.opponent.name)}</b><span>${x.teamSize} v ${x.teamSize}, ${day(end)}</span></p>${season ? `<strong class="tk-num">${x.clan.stars}<i> stars</i></strong>` : score(x.clan.stars, x.opponent.stars) + result(outcome(x.clan, x.opponent))}`);
      }).join('')}</ol>`;
    }, 'The past wars couldn&rsquo;t be loaded.', 8))];
  };

  /* ---- members, attackers, raids, activity ---- */
  const member = (m: Any) => `<li>${hall(m.townHallLevel, 36)}<div><p>${player(m)}${m.role === 'member' ? '' : `<em>${roleName(m.role)}</em>`}</p><span>TH${m.townHallLevel}, level ${m.expLevel}</span></div>${st.s === 'd' || st.s === 'v' ? `<strong class="tk-num">${num(st.s === 'd' ? m.donations : m.donationsReceived)}</strong>` : m.donations ? `<small><b class="tk-num">${num(m.donations)}</b> given</small>` : ''}${league(m.leagueTier || m.league, 30)}</li>`;
  const topMembers = () => (members.length ? sec('Top members', `${num(sum(members, m => m.donations))} troops donated this season.`, `<ol class="tk-mem is-one">${members.slice(0, 5).map(member).join('')}</ol>`, toTab('mem', `All ${c.members}`)) : '');
  const membersTab = () => {
    if (!members.length) return [sec('Members', '', none('This clan has no members.'))];
    const by: Record<string, (m: Any) => number> = { r: m => m.clanRank, th: m => -m.townHallLevel, d: m => -m.donations, v: m => -m.donationsReceived }, key = by[st.s];
    const l = [...members].sort((a, b) => key(a) - key(b) || a.clanRank - b.clanRank);
    return [sec('Members', `Average Town Hall ${avg(l, m => m.townHallLevel).toFixed(1)}. ${num(sum(l, m => m.donations))} troops donated this season.`, `<ol class="tk-mem tk-down" ${down(l.length)}>${l.map(member).join('')}</ol>`, tray('s', st.s, 'Sort by', [['r', 'Rank'], ['th', 'Town Hall'], ['d', 'Donated'], ['v', 'Received']])),
      c.description ? sec('About the clan', '', `<p class="tk-about">${esc(c.description)}</p>`) : ''].filter(Boolean);
  };
  const attackersTab = () => [sec('Top attackers', history.v?.wars.length ? `Stars from the ${many(history.v.wars.length, 'war')} and league days Parchrome recorded since ${day(history.v.wars[history.v.wars.length - 1].at)}. The percentage is their average destruction.` : '', when(history, h => {
    const l = topAttackers(h.wars, c.tag);
    if (!l.length) return trackBox(h, 'Parchrome isn&rsquo;t recording this clan&rsquo;s wars yet. Track it to see who takes the most stars, from the next war on.') || none('No attacks recorded yet. The next war this clan fights is saved here.');
    return `<ol class="tk-list tk-down is-top" ${down(Math.min(l.length, 20))}>${l.slice(0, 20).map((a, i) => {
      const m = byTag.get(a.tag);
      return `<li><div>${m ? hall(m.townHallLevel, 34) : '<i class="tk-gap"></i>'}<p><b>${i + 1}. ${player(a)}</b><span>${a.attacks} of ${many(a.chances, 'attack')}, ${a.pct}%${m ? '' : ', left the clan'}</span></p><strong class="tk-num">${a.stars}<i> stars</i></strong><em>${many(a.triples, 'triple')}</em></div></li>`;
    }).join('')}</ol>`;
  }, NO_HISTORY, 8))];
  const raidsTab = () => [
    sec('Raid weekends', '', when(raids, all => {
      const l = [...all].reverse();
      if (!l.some(r => r.totalAttacks)) return none('Nobody in this clan has attacked in the last ten raid weekends.');
      const max = Math.max(...l.map(r => r.capitalTotalLoot)), at = st.raid ? +st.raid : l.findLastIndex(r => r.totalAttacks), r = l[at], who = [...(r.members || [])].sort((a, b) => b.capitalResourcesLooted - a.capitalResourcesLooted);
      const medals = r.offensiveReward ? r.offensiveReward * 6 + (r.defensiveReward || 0) : 0;
      return `<ol class="tk-raid tk-box" style="--n:${l.length}">${l.map((x, i) => `<li><button type="button" data-set="raid:${i}" aria-pressed="${i === at}" aria-label="${day(apiTime(x.startTime))}: ${num(x.capitalTotalLoot)} Capital Gold"><b class="tk-num">${K(x.capitalTotalLoot)}</b><i style="--v:${max ? (x.capitalTotalLoot / max) * 100 : 0}%"></i><span>${day(apiTime(x.startTime))}</span></button></li>`).join('')}</ol>
        <h3 class="tk-h3">${r.state === 'ongoing' ? 'This weekend, still going' : 'Weekend of ' + day(apiTime(r.startTime))}</h3><dl class="tk-nums tk-box"><div><dt>Capital Gold</dt><dd class="tk-num">${num(r.capitalTotalLoot)}</dd></div><div><dt>Attacks</dt><dd class="tk-num">${num(r.totalAttacks)}</dd></div><div><dt>Raids finished</dt><dd class="tk-num">${num(r.raidsCompleted)}</dd></div><div><dt>Medals for 6 attacks</dt><dd class="tk-num">${medals ? num(medals) : r.state === 'ongoing' ? 'After it ends' : 'None'}</dd></div></dl>
        ${who.length ? `<ol class="tk-list tk-down" ${down(who.length)}>${who.map((m, i) => `<li><div><p><b>${i + 1}. ${player(m)}</b><span>${m.attacks} of ${many(m.attackLimit + m.bonusAttackLimit, 'attack')} used</span></p><strong class="tk-num">${num(m.capitalResourcesLooted)}<i> gold</i></strong></div></li>`).join('')}</ol>` : r.totalAttacks ? '<p class="tk-foot">The game no longer lists who attacked that weekend.</p>' : ''}`;
    }, 'The raid weekends couldn&rsquo;t be loaded.')),
    capital ? sec('Clan Capital', `${c.capitalLeague ? esc(c.capitalLeague.name) + ', ' : ''}Capital Hall ${capital.capitalHallLevel}.`, `<ul class="tk-cap tk-box">${(capital.districts || []).map((d: Any) => `<li><p><b>${esc(d.name)}</b><span class="tk-num">${d.districtHallLevel}</span></p>${meter(d.districtHallLevel, d.name === 'Capital Peak' ? 10 : 5)}</li>`).join('')}</ul>`) : '',
  ].filter(Boolean);
  const said: Record<string, (e: Event) => string> = {
    join: e => 'joined' + (e.th ? ` at TH${e.th}` : ''),
    leave: () => 'left the clan',
    th: e => `upgraded to TH${e.to}`,
    role: e => `became <i>${({ leader: 'leader', coLeader: 'co-leader', admin: 'elder', member: 'member' } as Record<string, string>)[e.to] || 'member'}</i>`,
    name: e => `was called ${esc(e.from)}`,
  };
  const activityTab = () => [sec('Comings and goings', history.v?.tracked ? 'Parchrome checks this clan every 15 minutes.' : '', when(history, h => {
    const box = trackBox(h, 'Track this clan to record who joins, leaves or gets promoted, and every war attack, from now on.'), l = h.events.filter(e => said[e.type]);
    if (!l.length) return box || none('No changes yet. Joins, leaves, promotions and new names show up here as they happen.');
    return `${box}<ol class="tk-act">${l.map(e => `<li class="is-${e.type}">${e.type === 'th' ? hall(+e.to, 34) : '<i></i>'}<p><a href="${playerHref(e.tag)}">${esc(e.name)}</a> ${said[e.type](e)}</p><time datetime="${new Date(e.at).toISOString()}">${day(e.at)}</time></li>`).join('')}</ol>`;
  }, NO_HISTORY, 8))];

  /** Under the card's keys: who hits hardest and what happened last. Only read while there's room for it. */
  const aside = () => {
    if (beside()) history.go();
    const h = history.v;
    if (!h) return '';
    const best = topAttackers(h.wars, c.tag).slice(0, 5), l = h.events.filter(e => said[e.type]).slice(0, 4);
    if (!best.length && !l.length) return h.tracked ? '' : side('Best attackers', '', trackBox(h, 'Track this clan to record every war attack, and who joins or leaves, from now on.'));
    return (best.length ? side('Best attackers', `Stars since ${day(h.wars[h.wars.length - 1].at)}.`, `<ol>${best.map(a => `<li><b>${player(a)}</b><span>${many(a.triples, 'triple')}</span><strong class="tk-num">${a.stars}</strong></li>`).join('')}</ol>`) : '')
      + (l.length ? side('Latest activity', '', `<ol>${l.map(e => `<li><p><b>${player(e)}</b><span>${said[e.type](e)}</span></p><time datetime="${new Date(e.at).toISOString()}">${day(e.at)}</time></li>`).join('')}</ol>`) : '');
  };

  const needs = c.type === 'open' || !JOIN[c.type] ? (c.requiredTownhallLevel > 1 ? `Open to Town Hall ${c.requiredTownhallLevel} and up` : 'Open to everyone') : JOIN[c.type];
  return {
    name: c.name,
    title: `${c.name} (clan)`,
    recent: { name: c.name, icon: c.badgeUrls.small },
    kicker: ['Clan', c.location?.name || ''],
    line: [needs],
    scene: 'clan',
    picture: `<img src="${esc(c.badgeUrls.large || c.badgeUrls.medium)}" alt="" width="136" height="136" decoding="async">`,
    about: [`Clan level ${c.clanLevel}`, warLeague ? esc(warLeague.replace(' League', '')) + ' in Clan War League' : 'Not in Clan War League yet'],
    figures,
    side: aside,
    tabs: [['over', 'Overview'], ['mem', 'Members'], ['war', 'War'], ['past', 'Past wars'], ['top', 'Top attackers'], ['raid', 'Raids'], ['act', 'Activity']],
    hashes: { history: 'act' },
    panel: tab => ({ over: () => [warNowBox(), topMembers(), lastWars()].filter(Boolean), mem: membersTab, war: warTab, past: pastTab, top: attackersTab, raid: raidsTab, act: activityTab })[tab]!(),
  };
}
