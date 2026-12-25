// A Metal Gear guide: the shared guide page with our banner, and three guides to read next for the game you are on.
import { useLocation } from 'react-router';
import { Guide, GuideCards, Section } from '~/sections/aaa';
import { fill, HOME, useWhich, type Props } from '../core';
import { nextGuides } from './list';

export function MgGuide({ parts, lead, ...p }: Omit<Props, 'children'> & Pick<Parameters<typeof Guide>[0], 'parts' | 'lead'>) {
  const slug = useLocation().pathname.replace(/\/+$/, '').split('/').pop()!, [which] = useWhich();
  return <Guide {...fill({ ...p, children: null })} parts={parts} lead={lead} after={<Section id="next" title="Read next" all={['All guides', HOME + '/guides/']}><GuideCards guides={nextGuides(slug, p.only ?? which)} /></Section>} />;
}
