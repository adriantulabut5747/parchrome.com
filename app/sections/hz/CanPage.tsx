// Can I...? for both games, in the shared boxes (../ac/Can).
import type { Source } from '~/sections/aaa';
import { Can, type Topic } from '../ac/Can';
import { HzPage, type HzId } from './core';

export const wiki = (name: string): Source => ['Horizon Wiki: ' + name.replace(/_/g, ' '), 'https://horizon.fandom.com/wiki/' + name];
export const CanPage = ({ game, name, topics, pics, sources }: { game: HzId; name: string; topics: readonly Topic[]; pics: Record<string, number>; sources: readonly Source[] }) => (
  <HzPage game={game} checked="2026-12-30" title="Can I...?" art="can-i" at={game === 'zero-dawn' ? '50% 12%' : '50% 40%'} noButtons intro={`What everyone asks about ${name}, with a yes or a no. Answers about the story stay covered until you want them.`} sources={sources}>
    <Can topics={topics} pic={id => `/aaa/home/${game}/${pics[id]}-m.webp`} />
  </HzPage>
);
