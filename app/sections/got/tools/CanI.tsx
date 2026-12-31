// Can I...? The game's questions in the shared boxes (../../ac/Can).
import { Can } from '~/sections/ac/Can';
import { ART, GotPage, pic, sources, type PicKey } from '../core';
import { TOPICS } from '../data/can';
import SRC from '../data/sources.json';

const HEAD: Record<string, PicKey> = { story: 'coast', fight: 'duel', online: 'legends', comfort: 'foxden' };
export const CanI = () => (
  <GotPage title="Can I...?" art={ART('can-i')} checked="2026-12-30" noButtons intro="What everyone asks about the game, with a yes or a no. Answers about the story stay covered until you want them." sources={sources(SRC.can)}>
    <Can topics={TOPICS} pic={id => pic(HEAD[id])} />
  </GotPage>
);
