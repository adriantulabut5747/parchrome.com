import { withBase } from '~/shell/paths';
import type { LegacyStyle } from './types';

/** Old stylesheets and inline styles, in their own order, after the shared one (React hoists them into <head>). */
export function LegacyStyles({ styles, inlineCss }: { styles: LegacyStyle[]; inlineCss: Record<string, string> }) {
  return <>
    {styles.map((s, i) => 'href' in s
      ? (s.href.endsWith('/11layout.css') ? null
        : <link key={i} rel="stylesheet" href={s.href.startsWith('/') ? withBase(s.href) : s.href} precedence="page" />)
      : (inlineCss[s.inline] == null ? null
        : <style key={i} href={'inline-' + s.inline} precedence="page">{inlineCss[s.inline]}</style>))}
  </>;
}
