// Best settings, for both games: the shared list (../ac/Settings), then the Steam Deck and the console.
import type { ReactNode } from 'react';
import { Section, Steps, to, type Source } from '~/sections/aaa';
import { Settings, type Pc, type Setting } from '../ac/Settings';
import { HzPage, type HzId } from './core';

const PCS: readonly [Pc, Pc, Pc] = [['slow', 'Slow PC', 'What costs frames is down. The world still looks full.'], ['mid', 'Most PCs', 'Looks almost like the highest settings and runs clearly better. Start here.'], ['strong', 'Strong PC', 'As high as it makes sense, for a card with more than 8 GB.']];
export function BestSettings({ game, version, rows, note, deck, tv, sources }: { game: HzId; /** Which version the list is for. */ version: string; rows: readonly Setting[]; note: ReactNode; deck: readonly (readonly [name: string, value: string])[]; /** The modes of the console version. */ tv: readonly (readonly [name: string, what: string])[]; sources: readonly Source[] }) {
  return (
    <HzPage game={game} checked="2026-12-30" title="Best settings" art="best-settings" at="50% 45%" noButtons noSpoilers intro="What to set on your PC, what each setting costs, and lists for the Steam Deck and PlayStation." sources={sources}>
      <Section id="pc" title="On a PC" sub={version}>
        <Settings dir={`horizon/${game}`} pcs={PCS} rows={rows} />
        <p className="aa-note hz-after">{note}</p>
      </Section>
      <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
        <div className="aa-box hz-pad"><Steps steps={[
          ['Lower the upscaler by one step', 'From Quality to Balanced. The game draws a smaller picture and makes it bigger.'],
          ['Take the next list to the left', 'Shadow Quality and Level of Detail give back the most.'],
          ['Set a limit you can hold', 'A steady 45 feels better than jumping between 40 and 60.'],
          ['Turn on frame generation last', 'You want about 60 frames before you do. Below that the game feels slow to answer.'],
        ]} /></div>
        <p className="aa-note hz-after">It stutters or crashes? Then it isn’t the settings. Go to <a {...to(`/horizon/${game}/fix`)}>Fix My Game</a>.</p>
      </Section>
      <Section id="deck" title="On a Steam Deck" sub="For 30 steady frames.">
        <dl className="aa-box hz-deck">{deck.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}</dl>
      </Section>
      <Section id="console" title="On a PlayStation 5" sub="The switch is in the settings of the game.">
        <ul className="aa-tips">{tv.map(([n, what]) => <li key={n} className="aa-box"><b>{n}</b><p>{what}</p></li>)}</ul>
      </Section>
    </HzPage>
  );
}
