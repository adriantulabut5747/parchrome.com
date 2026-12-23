// Build-time only: a character's prebuilt page (.legacy/, written by parcore.com's genshin-characters.py) read
// into plain data for Character.tsx. A page that has lost something every character needs stops the build.
import { JSDOM } from 'jsdom';
import slugs from '../../data/genshin/character-slugs.json' with { type: 'json' };

export interface Pick { items: { name: string; icon: string; r: number; n?: string; note?: string }[]; href: string; line?: string; tag?: string; why: string }
export interface Talent { icon: string; kind: string; name: string; chips: [string, string][]; html: string; why?: string; tech?: string; stats?: { labels: string[]; rows: string[][]; con?: string } }
export interface Mat { kind: string; name: string; where: string; href: string; open?: number[]; ids: string[] }
export interface Calc { asc: [number, Record<string, number>][]; tal: [number, Record<string, number>][]; items: Record<string, [string, number, string]>; caps: number[] }
export type CharacterData = ReturnType<typeof readCharacter>;

const DOM = new JSDOM('').window.document;

export function readCharacter(html: string) {
  const root = DOM.createElement('div');
  root.innerHTML = html;
  const one = (sel: string, from: Element = root) => from.querySelector(sel);
  const all = (sel: string, from: Element = root) => [...from.querySelectorAll(sel)];
  const text = (el: Element | null | undefined) => (el?.textContent || '').replace(/\s+/g, ' ').trim();
  const must = <T>(v: T, what: string) => { if (!v || (Array.isArray(v) && !v.length)) throw new Error(`character page: no ${what}`); return v; };
  const tile = (el: Element) => ({ icon: one('img', el)!.getAttribute('src')!, r: +(/\br(\d)/.exec(el.className)?.[1] || 1) });
  const strong = (el: Element | null) => { // "Skill 9 > Burst 6" -> the parts between the arrows
    if (!el) return [];
    const copy = el.cloneNode(true) as Element;
    all('i', copy).forEach(i => i.replaceWith('|'));
    return text(copy).split('|').map(s => s.trim()).filter(Boolean);
  };

  // A teammate who got a page after this one was written is still linked to a search for their name.
  const page = (href: string | null) => {
    const slug = href?.includes('?q=') && decodeURIComponent(href.split('?q=')[1]).toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return slug && slugs.includes(slug) ? href!.replace(/\?q=.*/, '/' + slug) : href;
  };

  // "·X" lists get a real bullet, and the line every C3 and C5 repeats goes.
  const words = (el: Element) => el.innerHTML.replace(/(^|>)·\s*/g, '$1• ').replace(/<br>\s*Maximum upgrade level is 15\./g, '');

  const D = JSON.parse(must(one('#cpData'), 'numbers')!.textContent!);
  const attrs = Object.fromEntries(all('.cp-attrs > div').map(d => [text(one('dt', d)), one('dd', d)!]));
  const born = one('#cpBday') as HTMLElement | null;
  const tags = all('.cp-tags > span').map(text);

  const picks = (col: Element): Pick[] => all('.cp-gl', col).map(a => {
    const pieces = all('.cp-pc', a);
    return {
      items: pieces.length
        ? pieces.map(p => ({ name: text(one('.cp-gl-t > b', p)), ...tile(one('.gi-tile', p)!), n: text(one('.gi-tile > b', p)), note: text(one('small', p)) }))
        : [{ name: text(one('.cp-gl-t > b', a)), ...tile(one('.gi-tile', a)!) }],
      href: a.getAttribute('href')!,
      line: pieces.length ? '' : text(one('.cp-gl-t > small', a)),
      tag: text(one('.cp-tag', a)),
      why: a.getAttribute('title') || '',
    };
  });
  const [weapons, sets] = all('.cp-two > div').map(picks);
  const line = (name: string) => all('.cp-line').find(p => text(p.firstElementChild) === name)?.lastElementChild || null;

  const talents = all('.cp-tpanel').map((p, i): Talent => {
    const labels = all('.cp-scale-t th', p).map(text);
    const rows: string[][] | undefined = labels.length ? D.talents[i].rows : undefined;
    if (rows && rows.length !== labels.length) throw new Error('character page: a talent table lost a row');
    return {
      icon: one('.cp-thead img', p)!.getAttribute('src')!,
      kind: text(one('.cp-kind', p)),
      name: text(one('h3', p)),
      chips: all('.cp-chips > span', p).map(s => [text(one('small', s)), text(s).slice(text(one('small', s)).length).trim()]),
      html: words(one('.cp-text', p)!),
      why: text(one('.cp-why', p)).replace(/^Why level \d+:\s*/, '') || undefined,
      tech: one('.cp-tech table', p)?.outerHTML,
      stats: rows && { labels, rows, con: text(one('.cp-range-marks .is-con', p)).split('·')[1]?.trim() },
    };
  });

  // Each farmed thing with every tier it comes in, matched by the material's own picture.
  const calc = D.calc as Calc;
  const ids = Object.keys(calc.items);
  const family = (id: string) => (/^1043/.test(id) ? 'book' : /^1041/.test(id) ? 'gem' : /^113/.test(id) ? id : /^112/.test(id) ? 'drop' : 'local');
  const mats = all('.cp-fi').map((a): Mat => {
    const icon = tile(one('.gi-tile', a)!).icon;
    const id = ids.find(x => calc.items[x][2] === icon);
    if (!id) throw new Error('character page: a material is not in its numbers: ' + icon);
    return {
      kind: text(one('small', a)), name: text(one('b', a)), where: text(one('em', a)), href: a.getAttribute('href')!,
      open: a.parentElement!.dataset.open?.split(',').map(Number),
      ids: ids.filter(x => x !== '104319' && family(x) === family(id)).sort((x, y) => calc.items[x][1] - calc.items[y][1] || +x - +y),
    };
  });
  const known = new Set(mats.flatMap(m => m.ids));
  const lost = ids.filter(x => x !== '104319' && !known.has(x));
  if (lost.length) throw new Error('character page: materials with no row: ' + lost.map(x => calc.items[x][0]));

  const table = must(one('.cp-stbl table'), 'stats')!;
  const video = one('.cp-yt') as HTMLElement | null;
  const by = one('#video .cp-bh-r a');
  return {
    id: D.id as number, name: must(D.name as string, 'name'), slug: D.slug as string, her: D.her as string, el: D.el as string,
    icon: one('.cp-cv-av img')!.getAttribute('src')!,
    card: one('.cp-cv-nc')!.getAttribute('src')!,
    rarity: /r5/.test(one('.cp-cv-av')!.className) ? 5 : 4,
    weapon: must(tags[1], 'weapon'), region: tags[2] || '',
    title: text(one('.cp-sub')).replace(/★+/, '').trim(),
    role: text(attrs.Role), released: text(attrs.Released), constellation: text(attrs.Constellation), affiliation: text(attrs.Affiliation),
    birthday: born ? [+born.dataset.m!, +born.dataset.d!] as [number, number] : null,
    voice: all('small', attrs.Voice || root.ownerDocument.createElement('i')).map(s => [text(s), (s.previousSibling?.textContent || '').trim()] as [string, string]),
    quote: text(one('.cp-story blockquote')), story: all('.cp-story p:not(.cp-sh)').map(text),
    about: must(text(one('.cp-about')), 'about'),
    build: {
      name: text(one('#build .cp-bh-r')), weapons: must(weapons, 'weapons'), sets: must(sets, 'artifact sets'),
      mains: all('.cp-mains li').map(li => [text(li.firstElementChild), text(li.lastElementChild)] as [string, string]),
      subs: strong(line('Substats')), talents: strong(line('Talents')),
    },
    teams: must(all('.cp-team').map(t => ({
      name: text(one('header b', t)), tag: text(one('header em', t)), why: text(one(':scope > p', t)),
      faces: all('.cp-face', t).map(f => ({ name: f.getAttribute('title')!, ...tile(one('.gi-tile', f)!), el: one('.cp-face-el', f)?.getAttribute('src') || '', role: text(one('small', f)), href: page(f.getAttribute('href')) })),
    })), 'teams'),
    video: video && {
      id: video.dataset.yt!, title: text(one('.cp-yt-t', video)), thumb: one('img', video)!.getAttribute('src')!,
      by: text(by), byHref: by?.getAttribute('href') || '', date: text(one('#video .cp-bh-r small')), note: text(one('#video > .cp-quiet')),
    },
    talents: must(talents, 'talents'),
    cons: {
      note: (() => { const p = one('.cp-pane-note')?.cloneNode(true) as Element | undefined; p?.querySelector('b')?.remove(); return text(p).replace(/^·\s*/, ''); })(),
      list: all('.cp-cons > li').map(li => ({ icon: one('img', li)!.getAttribute('src')!, kind: text(one('.cp-kind', li)), name: text(one('h4', li)), html: words(one('.cp-text', li)!) })),
      none: text(one('#cons .gi-empty')),
    },
    mats, calc, goal: D.goal as Record<'normal' | 'skill' | 'burst', number>,
    stats: { levels: all('thead th', table).slice(1).map(text), rows: all('tbody tr', table).map(tr => [text(one('th', tr)), all('td', tr).map(text)] as [string, string[]]), note: text(one('#stats .cp-quiet')) },
    similar: all('.cp-sim').map(a => ({ name: text(one('b', a)), r: /r5/.test(a.className) ? 5 : 4, href: a.getAttribute('href')!, art: one('.cp-sim-art', a)!.getAttribute('src')!, el: one('.cp-sim-el', a)?.getAttribute('src') || '', why: text(one('small', a)) })),
    credit: text(one('.gi-credit')),
  };
}
