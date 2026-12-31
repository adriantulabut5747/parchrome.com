// The best Side Ops of The Phantom Pain: a list to tick off, with what each one gives and when to do it.
import { useState } from 'react';
import { Missable, Section, Seg, to, useTicks } from '~/sections/aaa';
import { HOME, MgPage, onMap } from '../core';
import { by } from '../data/shots';
import { Cards, Done } from '../parts';
import { Jobs, type Job } from '../show';
import { Ico } from '../signs';
import { read } from './bits';

type Op = Job & { kind: 'first' | 'money' | 'story' | 'fun' };
const op = (kind: Op['kind'], no: string, name: string, tag: string, text: Job['text'], pic?: string, more: Partial<Job> = {}): Op => ({ kind, id: 'side-' + no.split(' ')[0], name: `${no}. ${name}`, tag, text, pic, ...more });
const map = (q: string) => HOME + '/map?game=v&' + q;
const OPS: Op[] = [
  op('first', '1', 'Extract Interpreter (Russian)', 'Right away', 'You understand the guards in Afghanistan, so you can question them. Do it before anything else.', 'mgv-so001-1'),
  op('first', '11 to 26', 'Extract Highly-Skilled Soldier', 'One by one, as they open', 'Each one brings a man with top skills. The best use of ten minutes.', 'mgv-so011-4', { link: ['Where each one stands', map('kind=soldier')] }),
  op('first', '3', 'Extract Interpreter (Afrikaans)', 'When you reach Africa', 'The same for most guards in Africa.', 'mgv-so001-2'),
  op('first', '2 and 4', 'Interpreters (Pashto, Kikongo)', 'When you pass by', 'The last two languages.', 'mgv-sneak-4'),
  op('first', '107 to 109', 'The gunsmith', 'After Mission 13', <>He opens weapon parts at Mother Base. In 107 he fights you: put him to sleep. In 108 he is a prisoner at Central Base Camp. In 109 he sits in the west building at Yakho Oboo, and you get in through a hole in the roof.</>, 'mgv-c-gunsm-1'),
  op('first', '111', 'Visit Quiet', 'After Mission 14', 'She joins as a buddy.', 'mgv-so111-1', { link: ['How to get her', HOME + '/tools/gear#buddies'] }),
  op('first', '48 to 50', 'The three legendary animals', 'When you see them on the list', 'The jackal opens the Wormhole Fulton, the best balloon in the game.', 'mgv-c-jackal-9'),
  op('money', '101 to 106', 'Tank units', '200,000 to 300,000 GMP each', 'Send the tanks home with a balloon and you can use or sell them too. You can do these again.', 'mgv-so111-4'),
  op('money', '107', 'The gunsmith again', '80,000 GMP each', 'All three parts pay the same.', 'mgv-g-gr-7', { id: 'side-money-smith' }),
  op('money', '3', 'Interpreters in Africa', '80,000 and 90,000 GMP', 'Numbers 3 and 4.', 'mgv-sneak-3', { id: 'side-money-talk' }),
  op('story', '143', 'The AI pod', 'Chapter 2', 'Go to the larger building in the east and use the computer. You also get a key item.', 'mgv-so141-1'),
  op('story', '145 to 149', 'The missing children', 'Chapter 2', 'D-Dog finds them for you. Each one is a short trip.', 'mgv-so141-6'),
  op('story', '150', 'Secure Quiet', 'Only when you are ready', 'It leads straight into her last mission, with no way to get ready in between.', 'mgv-m45-1', { warn: ['Her last Side Op', 'After it she is gone from your buddies.'], link: ['Read this first', HOME + '/tools/gear#quiet'] }),
  op('fun', '51 to 60', 'Wandering soldiers', 'Any time', 'Each brings an old photo. Take them to the door with the blue light on the Medical Platform.', 'mgv-so051-4', { link: ['The door on the map', onMap('v-mb-paz')] }),
  op('fun', '5 to 10', 'The blueprints', 'Any time', 'Plans for the Riot SMG, the Stun Arm, a sensor scope and more.', 'mgv-bp-1', { link: ['All blueprints', map('kind=blueprint')] }),
  op('fun', '112', 'Intel agent extraction', 'Any time', 'An agent who has something to do with the man who made the game.', undefined, { ico: <Ico n="people" /> }),
  op('fun', '113', 'The White Mamba again', 'After Mission 23', 'Beat him with your hands only, and you get a key item: the Conch Shell.', 'mgv-g-key-6'),
  op('fun', '151 to 157', 'Target practice', 'When a platform is built', 'At Mother Base, one on each platform. Night vision makes the targets glow.', 'mgv-mb-3'),
];
const KINDS = [['', 'All'], ['first', 'Do these first'], ['money', 'Money'], ['story', 'Story'], ['fun', 'Nice to have']] as const;
export function VSideOps() {
  const [kind, set] = useState<string>(''), t = useTicks(), rows = OPS.filter(o => !kind || o.kind === kind);
  return (
    <MgPage title="The best Side Ops" only="v" art="v7" at="50% 40%" checked="2026-12-30" sources={[...read('gpSide', 'gosu', 'tgSide', 'gbSide', 'smith', 'smith2', 'gpTruth', 'twin'), ['Photos: Gamer Guides', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/missions/side-ops'], ...by('gunsm-1', 'jackal-9')]}
      intro="There are 157, and most only pay a little. These are the ones that change your game: what each gives, and when to do it.">
      <Section id="list" title="Worth your time" sub="Interpreters first, then skilled soldiers, then the gunsmith. Tick one when it is done.">
        <div className="mg-bar"><Seg label="Kind of Side Op" items={KINDS} value={kind} pick={set} /></div>
        <Done n={OPS.filter(o => t.has(o.id)).length} of={OPS.length} what="done" />
        <Jobs items={rows} />
      </Section>
      <Section id="yellow" title="Yellow ones move the story">
        <Missable title="Two or three are enough">You don’t need all 157. The story only waits for the yellow ones. In Chapter 2 those are 143 and 145 to 149 for most people. <a className="aa-link is-in" {...to(HOME + '/tools/unlocks#truth')}>The way to the real ending</a></Missable>
      </Section>
      <Section id="next" title="Next"><Cards items={[
        { name: 'Unlocks', ico: 'unlocks', text: 'Every suit and key item, and the way to Mission 46.', href: HOME + '/tools/unlocks', link: 'Open' },
        { name: 'Gear and buddies', ico: 'bag', text: 'What to build with the money.', href: HOME + '/tools/gear', link: 'Open' },
      ]} /></Section>
    </MgPage>
  );
}
