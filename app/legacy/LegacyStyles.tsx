import { withBase } from '~/shell/paths';
import type { LegacyStyle } from './types';

/** A sheet's id in a section's shared list: its address, or its inline file's name. */
export const sheetId = (s: LegacyStyle) => ('href' in s ? s.href : 'inline-' + s.inline);

/**
 * Old stylesheets and inline styles, in their own order, after the shared one
 * (React hoists them into <head>). In a rebuilt section every page's sheets
 * load once, and `active` names the ones the page on screen uses: the rest stay
 * loaded but switched off (media="not all"; inline styles are simply left out), because a page's sheet can carry
 * rules for shared class names (the banner icon, the keys) that would leak into
 * its neighbours. useSectionSheets switches them as the tabs change.
 */
export function LegacyStyles({ styles, inlineCss, active }: { styles: LegacyStyle[]; inlineCss: Record<string, string>; active?: Set<string> }) {
  const media = (s: LegacyStyle) => (active && !active.has(sheetId(s)) ? 'not all' : undefined);
  return <>
    {styles.map((s, i) => 'href' in s
      ? (s.href.endsWith('/11layout.css') ? null
        : <link key={i} rel="stylesheet" href={s.href.startsWith('/') ? withBase(s.href) : s.href} precedence="page" media={media(s)} data-pc-sheet={active ? sheetId(s) : undefined} />)
      : inlineCss[s.inline] == null ? null
        // In a section, a page's inline styles are rendered in place and only while it is on screen:
        // React merges hoisted <style> tags of one precedence into a single block, which can't be switched.
        : active ? (active.has(sheetId(s)) ? <style key={i} data-pc-inline={sheetId(s)}>{inlineCss[s.inline]}</style> : null)
          : <style key={i} href={'inline-' + s.inline} precedence="page">{inlineCss[s.inline]}</style>)}
  </>;
}

/**
 * Switch a section's sheets to the page on screen. React leaves a hoisted sheet
 * alone once it is in <head>, so the switch is made here, before the paint.
 */
export function switchSheets(active: Set<string>) {
  document.querySelectorAll<HTMLLinkElement | HTMLStyleElement>('[data-pc-sheet]').forEach(el => {
    const off = !active.has(el.dataset.pcSheet!);
    if (off !== (el.media === 'not all')) {
      if (off) el.media = 'not all';
      else el.removeAttribute('media');
    }
  });
}
