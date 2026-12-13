// The <head> tags of a page, from its entry in the page list.
import type { LegacyPage } from './types';

export function pageMeta(p: LegacyPage | undefined) {
  if (!p) return [{ title: 'Page not found | Parchrome' }];
  return [
    { title: p.title },
    { name: 'description', content: p.description },
    ...(p.themeColor ? [{ name: 'theme-color', content: p.themeColor }] : []),
    ...p.meta,
    ...(p.canonical ? [{ tagName: 'link', rel: 'canonical', href: p.canonical }] : []),
  ];
}
