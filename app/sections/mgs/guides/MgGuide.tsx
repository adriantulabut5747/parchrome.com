// A Metal Gear guide: the shared guide page with our banner, and three guides to read next for the game you are on.
import { useLocation } from 'react-router';
import { Guide, GuideCards, Section } from '~/sections/aaa';
import { fill, HOME, pic, useWhich, type Props } from '../core';
import { look } from '../looks';
import { at, Face } from '../signs';
import { nextGuides } from './list';

export function MgGuide({ parts, lead, ...p }: Omit<Props, 'children'> & Pick<Parameters<typeof Guide>[0], 'parts' | 'lead'>) {
  const slug = useLocation().pathname.replace(/\/+$/, '').split('/').pop()!, [which] = useWhich();
  const w = p.only ?? which, dressed = parts.map(x => { const l = look(slug, x.id, w); return l ? { ...x, icon: at(l[0]), pic: l[1] && pic(l[1]) } : x; });
  return <Guide {...fill({ ...p, children: null })} parts={dressed} lead={<div className="mg-short"><Face who={w === 'v' ? 'Venom' : 'Snake'} /><div>{lead}</div></div>} after={<Section id="next" title="Read next" all={['The archive', HOME + '/archive/']}><GuideCards guides={nextGuides(slug, w)} /></Section>} />;
}
