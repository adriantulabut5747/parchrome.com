// The lobby's own pieces, in the Minecraft lobby's layout: the big banner with the title on the left and a window of
// official pictures on the right, a strip of facts at its foot, the tools as an index, and the newest guides.
import { useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { gameNav } from '~/shell/nav';
import { withBase } from '~/shell/paths';
import { Viewer, type Credit, type Photo } from './Gallery';
import { useGame } from './store';
import { Icon, Key, Mark, to } from './ui';

export interface HeroProps {
  /** Over the title. */ top?: ReactNode;
  /** Two lines, the second one red: "Grand Theft" and "Auto V". */ name: string; red: string; text: ReactNode;
  /** A dark picture over the whole banner, 1920 wide, and one for phones (4:3). */ art: string; phone?: string; /** Where the art is kept in view: "70% 30%". */ at?: string;
  /** The first one is grey, the second red: ["Open the map", "/gta-5/map"]. */ keys: readonly (readonly [name: string, href: string])[];
  /** A window on the right with official pictures that take turns. Leave it out where the art has its own figures on the right. */ pics?: readonly Photo[]; credit?: Credit; label?: string;
  /** The strip at the foot: up to four, [value, what it is]. */ strip: readonly (readonly [value: ReactNode, what: string])[];
}
export function Hero({ top, name, red, text, art, phone, at, keys, pics = [], credit, label = 'From the game', strip }: HeroProps) {
  const [on, setOn] = useState(0), [hold, setHold] = useState(false), [open, setOpen] = useState(-1), last = keys.length - 1;
  return (
    <header className="aa-hero">
      <picture className="aa-hero-art">{phone && <source media="(max-width: 970px)" srcSet={withBase(phone)} />}<img src={withBase(art)} alt="" fetchPriority="high" decoding="async" style={at ? { objectPosition: at } : undefined} /></picture>
      <div className="aa-hero-in">
        <div className="aa-hero-t">
          {top}<h1>{name}<em>{red}</em></h1><p>{text}</p>
          <div className="aa-hero-k">{keys.map(([n, href], i) => <Key key={href} href={href} red={i === last} end={i === last ? 'go' : undefined}>{n}</Key>)}</div>
        </div>
        {pics.length > 0 && <section className={'aa-win' + (hold || open >= 0 ? ' is-hold' : '')} aria-label={label} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}>
          <header><h2>{label}</h2><span className="aa-win-d">{pics.map((p, i) => <button key={p.src} type="button" aria-label={'Picture ' + (i + 1)} aria-current={i === on} onClick={() => setOn(i)}><i onAnimationEnd={e => { if (e.target === e.currentTarget) setOn((i + 1) % pics.length); }} /></button>)}</span></header>
          <button type="button" className="aa-win-p" aria-label={'Open photo: ' + pics[on].alt} onClick={() => setOpen(on)}>{pics.map((p, i) => <img key={p.src} src={withBase(p.small ?? p.src)} alt="" decoding="async" loading={i ? 'lazy' : undefined} className={i === on ? 'is-on' : ''} />)}<span>{pics[on].alt}</span></button>
        </section>}
      </div>
      <dl className="aa-strip">{strip.map(([v, k]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {pics.length > 0 && <Viewer pics={pics} at={open} set={setOpen} credit={credit} />}
    </header>
  );
}

/** The pages of one group of this game's menu, straight from game-nav.json: icon, name, one line. With `art`, a folder with a picture of each page, they are picture cards. */
export function ToolIndex({ group, skip = [], art }: { group: string; skip?: readonly string[]; art?: string }) {
  const pages = (gameNav[useGame()]?.groups ?? []).find(g => g.name === group)?.pages.filter(p => p.link && !p.soon && !skip.includes(p.link)) ?? [];
  if (art) return <GuideCards guides={pages.map(p => ({ href: p.link!, title: p.name, sub: p.sub, img: `${art}${p.link!.split('/').filter(Boolean).pop()}.webp` }))} />;
  return <ol className="aa-index">{pages.map(p => <li key={p.link}><a {...to(p.link!)}><Mark src={p.icon} className="aa-index-i" /><b>{p.name}</b><span>{p.sub}</span><Icon n="go" /></a></li>)}</ol>;
}

/** Which page of the menu this is: /elden-ring/archive/ is "Archive". */
export const useHub = (): 'Archive' | 'Resources' | 'Tools' => { const at = useLocation().pathname; return at.includes('/archive') ? 'Archive' : at.includes('/resources') ? 'Resources' : 'Tools'; };

export interface GuideCard { href: string; title: string; sub?: string; img: string }
export const GuideCards = ({ guides }: { guides: readonly GuideCard[] }) => (
  <ul className="aa-cards">{guides.map(g => <li key={g.href}><a {...to(g.href)}><span><img src={withBase(g.img)} alt="" loading="lazy" decoding="async" /></span><b>{g.title}</b>{g.sub && <small>{g.sub}</small>}</a></li>)}</ul>
);
