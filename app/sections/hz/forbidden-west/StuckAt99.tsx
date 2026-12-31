// Stuck at 99%: type the number, see what fits it, then tick off the places where the last bit hides.
import { Key, Section, useStored } from '~/sections/aaa';
import { HzPage } from '../core';
import { Rows, type Row } from '../Rows';
import pics from './pics.json';
import { COUNTS, fits, numberOf, say, SPOTS } from './stuck';

const LIST: Row[] = SPOTS;
/** What the number says: a headline, a line under it, and where to look. */
function read(text: string): { big: string; line: string; go?: [string, string] } {
  const n = numberOf(text);
  if (n === null) return { big: 'Type the number', line: 'It stands in the Notebook, under Game Progression. Use both digits after the dot, like 99.86.' };
  if (n === 100) return { big: 'You are done', line: 'Nothing is missing. Enjoy it.' };
  if (n < 98) return { big: 'Too early to tell', line: 'Finish what the map and the quest list still show. From 98% on, the number says more.' };
  const all = fits(n), [best, next] = all;
  if (!best) return { big: 'More than scans and errands', line: 'This number doesn’t fit a few scans or errands alone. A bigger thing is open, so compare your numbers with the list at the end.', go: ['Everything that counts', '#counts'] };
  return { big: say(best)[0].toUpperCase() + say(best).slice(1), line: next ? `That fits your number. It could also be ${say(next)}.` : 'That fits your number exactly.', go: best.scans ? ['How to find missing scans', '#stuck-notebook'] : ['The errand most people miss', '#stuck-supply'] };
}
export function StuckAt99() {
  const [text, save] = useStored('pc-aaa-hz-fw-stuck', '99.86'), r = read(text);
  return (
    <HzPage game="forbidden-west" checked="2026-12-30" title="Stuck at 99%" art="stuck-at-99" at="50% 14%" noButtons noSpoilers intro="Your completion number tells you what is still missing. Type it in, then look where most players find the last bit."
      sources={[['GamesRadar, legendary weapons (their pictures)', 'https://www.gamesradar.com/horizon-forbidden-west-best-weapons/'], ['GamesRadar, legendary armor (its pictures)', 'https://www.gamesradar.com/horizon-forbidden-west-best-armor/'], ['Android Central, machines (their pictures)', 'https://www.androidcentral.com/horizon-forbidden-west-list-all-machines'], ['PowerPyx, 100% checklist', 'https://www.powerpyx.com/horizon-forbidden-west-100-completion-checklist/'], ['PowerPyx, legendary weapons', 'https://www.powerpyx.com/horizon-forbidden-west-how-to-get-all-legendary-weapons/'], ['PowerPyx, legendary armor', 'https://www.powerpyx.com/horizon-forbidden-west-how-to-get-all-legendary-armor/'], ['Horizon Wiki, Specter', 'https://horizon.fandom.com/wiki/Specter'], ['Horizon Wiki, Arena', 'https://horizon.fandom.com/wiki/Arena'], ['Steam, players who were stuck', 'https://steamcommunity.com/app/2420110/discussions/']]}>
      <Section id="number" title="What is your number?" sub="Every scan and every errand is worth a fixed bit, so the last few percent can be read.">
        <div className="aa-box hz-stuck">
          <label><span>Your completion</span><span className="hz-stuck-in"><input inputMode="decimal" autoComplete="off" maxLength={7} value={text} onChange={e => save(e.target.value)} onFocus={e => e.target.select()} aria-label="Your completion in percent" /><i aria-hidden="true">%</i></span>{text === '99.86' && <small>An example. Type your own.</small>}</label>
          <div aria-live="polite"><b>{r.big}</b><p>{r.line}</p>{r.go && <Key small href={r.go[1]} end="go">{r.go[0]}</Key>}</div>
        </div>
        <p className="aa-note">Worked out from the numbers of a few players: one scan is about 0.14%, one errand 0.35%. The game doesn’t say so itself, so take it as a good hint.</p>
      </Section>
      <Section id="spots" title="Where it hides" sub="The things players missed most often. Tick what you checked in your game."><Rows game="forbidden-west" pics={pics} list={LIST} what="things to check" tick="Checked" /></Section>
      <Section id="counts" title="Everything that counts" sub="Open the Notebook, go to Game Progression and compare. This page can’t see your save.">
        <ul className="hz-counts">{COUNTS.map(([n, name]) => <li key={name} className="aa-box"><b>{n}</b><span>{name}</span></li>)}</ul>
        <p className="aa-note">Guides count one Tallneck, one outpost and one ruin more, but those belong to quests, so 5, 16 and 8 are complete. The 102 scans are the PC count, older guides say 104. In the Arena, do every challenge once.</p>
      </Section>
    </HzPage>
  );
}
