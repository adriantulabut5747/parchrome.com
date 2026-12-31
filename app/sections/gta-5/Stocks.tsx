// The stock market: Lester's five jobs in order, what to buy before each one, when to sell and what to buy after, with a sum
// that runs along. Then the properties and the other quick money.
import type { CSSProperties } from 'react';
import { Icon, Missable, Peek, Seg, useStored, useTicks, Section } from '~/sections/aaa';
import { Faces, Ico } from './bits';
import { goldClip } from './clips';
import { GtaPage } from './GtaPage';
import { Money } from './guides/Money';
import type { Who } from './missionGoals';
import { missionPic } from './missionPics';
import { g } from './Place';

const SOURCES = [
  ['GTA BOOM: assassination missions stocks guide', 'https://www.gtaboom.com/Lester%27s_Assassination_Missions_Stocks_Guide'], ['GamesRadar: GTA 5 stock market', 'https://gamesradar.com/gta-5-stock-market-guide'], ['GTABase: Lester’s assassinations', 'https://gtabase.com/grand-theft-auto-v/side-missions/gta-5-lester-s-assassinations-guide-how-to-make-2-billion-with-stock-market'],
  ['GTABase: pictures of the missions', 'https://www.gtabase.com/grand-theft-auto-v/missions/'], ['GTA Wiki: properties', 'https://gta.wiki/w/Properties_in_GTA_V'], ['Steam: how many players have each achievement', 'https://steamcommunity.com/stats/271590/achievements'],
  ['GTA BOOM: ways to make money', 'https://www.gtaboom.com/how-to-make-money-in-gta-5-69cd'], ['Digital Trends: how to make money', 'https://digitaltrends.com/gaming/how-to-make-money-grand-theft-auto-5'], ['GTA Wiki: the Altruist cult', 'https://gta.wiki/w/Lord_Zapho'], ['Beebom: hidden packages', 'https://beebom.com/gta-5-hidden-packages-locations'],
] as const;

interface Trade { id: string; /** Its painted picture. */ icon: string; stock: string; code: string; on: 'BAWSAQ' | 'LCN'; /** What it brings at least and at best, in percent. */ low: number; high: number; sell: string }
interface Job { id: string; /** The mission in missionGoals.ts, for its video. */ film: string; name: string; story?: boolean; who: string; before?: Trade; after?: Trade; note?: string }
const JOBS: Job[] = [
  { id: 'hotel', film: 'ass1', name: 'The Hotel Assassination', story: true, who: 'The story needs this one, so you do it early and with little money. Put in all you have anyway.', before: { id: 'bet', icon: 'pill', stock: 'Betta Pharmaceuticals', code: 'BET', on: 'BAWSAQ', low: 50, high: 80, sell: 'Right after the mission, when it stops going up.' }, after: { id: 'bil', icon: 'lab', stock: 'Bilkington Research', code: 'BIL', on: 'LCN', low: 80, high: 100, sell: 'Buy it when it hits the floor, then sleep for about a week in the game.' } },
  { id: 'multi', film: 'ass2', name: 'The Multi Target Assassination', who: 'From here on, wait until the story is over and the money of The Big Score is in the bank.', before: { id: 'deb', icon: 'smoke', stock: 'Debonaire Cigarettes', code: 'DEB', on: 'LCN', low: 60, high: 80, sell: 'After the mission, within a day.' }, after: { id: 'rwc', icon: 'leaf', stock: 'Redwood Cigarettes', code: 'RWC', on: 'LCN', low: 280, high: 300, sell: 'Buy it at the floor, sleep about two days. This is the big one, so save before you buy.' } },
  { id: 'vice', film: 'ass3', name: 'The Vice Assassination', who: 'A quick one on the beach.', before: { id: 'frt', icon: 'fruit', stock: 'Fruit', code: 'FRT', on: 'BAWSAQ', low: 50, high: 50, sell: 'Right after the mission.' }, after: { id: 'fac', icon: 'face', stock: 'Facade', code: 'FAC', on: 'BAWSAQ', low: 30, high: 33, sell: 'Sleep a few days until it stops going up.' } },
  { id: 'bus', film: 'ass4', name: 'The Bus Assassination', who: 'Buy nothing before this one.', after: { id: 'vap', icon: 'sports', stock: 'Vapid', code: 'VAP', on: 'BAWSAQ', low: 90, high: 100, sell: 'Buy it after the mission, sleep about two days.' } },
  { id: 'site', film: 'ass5', name: 'The Construction Assassination', who: 'The last one.', before: { id: 'gcd', icon: 'crane', stock: 'GoldCoast', code: 'GCD', on: 'LCN', low: 75, high: 90, sell: 'Right after the mission.' } },
];
const MAX = 2147483647; // the most one character can hold
const PLACES = [
  // name, price, a week or per job, who, weeks to pay itself back, note
  ['sub', 'Sonar Collections Dock', 250000, '$23,000 for each barrel of waste', 'Everyone', 0, 'The best buy in the game. It comes with a submarine, and all 30 barrels pay $940,000.'],
  ['stunt', 'McKenzie Field Hangar', 150000, '$7,000 a flight, $5,000 a drive', 'Trevor', 0, 'It pays for the work you do, not for waiting.'],
  ['smoke', 'Smoke on the Water', 204000, '$9,300 a week', 'Franklin', 22, 'The only shop that pays itself back soon.'],
  ['impound', 'LSPD Auto Impound', 150000, '$500 a car', 'Franklin', 0, 'You tow the cars yourself.'],
  ['film', 'Ten Cent Theater', 20000000, '$264,000 a week', 'Michael', 76, ''], ['film', 'Doppler Cinema', 10000000, '$132,200 a week', 'Michael', 76, ''], ['drunk', 'The Hen House', 80000, '$920 a week', 'Everyone', 87, 'The cheapest of the bars.'],
  ['limo', 'Downtown Cab Co.', 200000, '$2,000 a week', 'Franklin', 100, 'Free taxis for you, which is worth more than the money.'], ['drunk', 'Pitchers', 750000, '$7,100 a week', 'Everyone', 106, ''], ['drunk', 'Tequi-la-la', 2000000, '$16,500 a week', 'Everyone', 122, ''], ['fruit', 'Hookies', 600000, '$4,700 a week', 'Franklin and Michael', 128, ''],
  ['film', 'Tivoli Cinema', 30000000, '$142,300 a week', 'Michael', 211, ''], ['garage', 'Los Santos Customs, Route 68', 349000, '$1,600 a week', 'Franklin', 219, 'Free car tuning for Franklin there.'], ['golf', 'Los Santos Golf Club', 150000000, '$264,500 a week', 'Everyone', 568, 'Only to show off. It gets you most of the way to the achievement A Lot of Cheddar, for $200 million spent.'], ['crane', 'Car Scrapyard', 275000, '$150 for each wreck', 'Everyone', 0, 'It takes 1,834 wrecks to pay for itself.'],
] as const;
const buyers = (who: string): Who[] => { const all: Who[] = ['Michael', 'Franklin', 'Trevor'], some = all.filter(w => who.includes(w)); return some.length ? some : all; };
const cash = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const short = (n: number) => (n >= 1e9 ? '$' + (n / 1e9).toFixed(2) + ' billion' : n >= 1e6 ? '$' + (n / 1e6).toFixed(n < 1e8 ? 1 : 0) + ' million' : cash(n));
const START = [['0.3', '$300,000'], ['5', '$5 million'], ['25', '$25 million'], ['42', '$42 million']] as const;

export function Stocks() {
  const [start, setStart] = useStored<string>('pc-aaa-gta-5-cash', '42'), [net, setNet] = useStored<'yes' | 'no'>('pc-aaa-gta-5-bawsaq', 'yes'), t = useTicks('stocks');
  let now = Number(start) * 1e6; const sums: Record<string, number> = {};
  for (const j of JOBS) if (!j.story) for (const x of [j.before, j.after]) if (x && (net === 'yes' || x.on === 'LCN')) sums[x.id] = now = Math.min(MAX, now * (1 + x.low / 100));
  const step = (x: Trade | undefined, when: string) => x && (
    <li className={t.has(x.id) ? 'is-done' : net === 'no' && x.on === 'BAWSAQ' ? 'is-off' : ''}>
      <button type="button" className="aa-tick" aria-pressed={t.has(x.id)} aria-label={`Done: ${x.stock}`} onClick={() => t.toggle(x.id)}><Icon n="check" /></button>
      <Ico n={x.icon} /><div><small>{when}</small><b>{x.stock}<span className="aa-tag">{x.code}</span><span className="aa-tag">{x.on}</span></b><p>{net === 'no' && x.on === 'BAWSAQ' ? 'Skip it. BAWSAQ needs the internet.' : x.sell}</p></div>
      <em>+{x.low === x.high ? x.low : `${x.low} to ${x.high}`}%</em>
    </li>
  );
  return (
    <GtaPage pic="stocks" at="50% 45%" checked="2026-12-30" title="Stock market" intro="Five jobs for Lester can make all three of them billionaires. What to buy before each one, and when to sell." sources={SOURCES} noButtons noSpoilers>
      <Section id="jobs" title="Lester’s five jobs" sub="Only one in five players on Steam ever makes a profit on stocks. This is how.">
        <Missable title="Do only the first job during the story">You can do each job once. The more you put in, the more comes out. After The Big Score each of them has about $40 million, so the last four have to wait for that.</Missable>
        <div className="g5-stock-t">
          <div><b>What one character has</b><Seg label="Money of one character" items={START} value={start} pick={setStart} /></div>
          <div><b>Does BAWSAQ open for you</b><Seg label="BAWSAQ" items={[['yes', 'Yes'], ['no', 'No']] as const} value={net} pick={setNet} /></div>
          <p className="g5-stock-r" aria-live="polite"><span>After the last four, each has about</span><b>{short(now)}</b></p>
        </div>
        <ol className="g5-jobs">{JOBS.map((j, i) => {
          const end = sums[j.after?.id ?? ''] ?? sums[j.before?.id ?? ''];
          return (
            <li key={j.id} className="aa-box">
              <header className="g5p-peek" style={{ '--pic': `url(${g(missionPic('gold-' + j.film)!)})` } as CSSProperties}><Peek clip={goldClip(j.film, j.name)!} /><i>{i + 1}</i><div><h3>{j.name}</h3><p>{j.who}</p></div>{end != null && <strong>{short(end)}</strong>}</header>
              <ul>{step(j.before, 'Buy before it')}{step(j.after, 'Buy after it')}</ul>
            </li>
          );
        })}</ol>
        <p className="aa-note g5-left">The sums take the lower number every time. No character can have more than {cash(MAX)}.</p>
      </Section>
      <Section id="how" title="How to do it right" sub="The same five moves every time.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3><Ico n="clock" />Every single time</h3><ol className="aa-steps">
            <li><b>Save in a new slot</b><div>Then nothing can go wrong. If you miss the top, load it and sell earlier.</div></li>
            <li><b>Buy with all three</b><div>Take out the phone, open the internet, go to Money and Services. Put in everything, then switch to the next one and do the same.</div></li>
            <li><b>Do the mission as Franklin</b><div>Don’t sleep and don’t switch around before it. Time moves the price.</div></li>
            <li><b>Watch the price</b><div>Look at the return in percent on your own page. Sell with all three when it stops going up.</div></li>
            <li><b>Pass the time in bed</b><div>Six hours for Michael, eight for Franklin, twelve for Trevor. Trevor is the fastest.</div></li>
          </ol></div>
          <div className="g5p-side">
            <div className="aa-box g5-pad"><h3>BAWSAQ says it is down</h3><p>Go online with the console or PC, wait a few minutes and open it again. If it stays closed, the LCN stocks alone still bring each of them about ten times the money.</p></div>
            <div className="aa-box g5-pad"><h3>You did the jobs too early</h3><p>Smaller profits are left. LCN prices go up and down on their own. Buy one that is close to its lowest price, save, sleep a few nights, and sell when it is up.</p></div>
            <div className="aa-box g5-pad"><h3>Do the missions of Trevor and Michael move stocks too?</h3><p>A little, but nothing like Lester’s jobs. It isn’t worth waiting for.</p></div>
            <div className="aa-box g5-pad"><h3>What is a good profit?</h3><p>For the achievement Trading Pure Alpha any profit counts. Buy one thing, sell it for more, done.</p></div>
          </div>
        </div>
      </Section>
      <Section id="places" title="What is worth buying" sub="Most businesses take years in the game to pay for themselves. A week in the game takes about 5 and a half hours.">
        <ul className="aa-box g5-buy">{PLACES.map(([icon, name, price, gets, who, weeks, note]) => (
          <li key={name}><Ico n={icon} /><div><b>{name}</b><p>{note || `It takes ${weeks} weeks to pay for itself.`}</p></div><span><small>Price</small>{cash(price)}</span><span><small>Earns</small>{gets}</span><span><small>Who can buy it</small><span className="g5-whom"><Faces who={buyers(who)} />{who}</span></span></li>
        ))}</ul>
      </Section>
      <Section id="quick" title="What else pays" sub="There is no cheat for money in the story, but there is this."><Money /></Section>
    </GtaPage>
  );
}
