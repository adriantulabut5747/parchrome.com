// Saves other players made, in chapters by where they start in the game, all open on one page. Nothing is kept here:
// the red key opens the maker's own page. Each save and each chapter needs public/aaa/saves/<pic>.webp (1280 wide) and -s.webp (640).
import './mods.css';
import './saves.css';
import { useRef, useState, type ReactNode } from 'react';
import { BackNext, camel, shot, tracks } from './ModList';
import { useGame } from './store';
import { Icon, Key, Paste, Section, Sheet, Steps, to, type Step } from './ui';

export interface SaveFile {
  name: string; /** Its picture, a scene of the game: "eld-malenia". */ pic: string; /** How far from the left its subject stands, in %: a phone shows a narrow part of it. */ x?: number; /** Where it starts, in a word or two: "After Mission 2". */ spot: string; /** One line for the card. */ short: string;
  /** What is done in it, as its page says. */ progress: string; by: string; /** The maker's own page. */ href: string;
  /** When its newest file was put up: "Apr 2022". */ when: string; /** On the day it was checked, rounded down: "34,000". */ downloads?: string;
  /** Which file to take, when the page has more than one. */ pick?: string; /** What it can cost, or why it might not work. */ note?: string;
}
export interface SaveShelf { title: string; line: string; pic: string; /** The height of its picture to keep in view, in %. */ at: number; files: readonly SaveFile[] }
export interface SavePlace { /** Where a game has more than one: "Enhanced". */ name?: string; path: string; /** False shows "To be confirmed". */ sure?: boolean }

/** The day every save's page was read. */
export const SAVES_CHECKED = '2026-12-28';
const SITES: Record<string, string> = { 'www.nexusmods.com': 'Nexus Mods', 'libertycity.net': 'LibertyCity', 'www.gamepressure.com': 'GamePressure', 'www.gta5-mods.com': 'GTA5-Mods', 'www.speedrun.com': 'Speedrun.com' };
const site = (href: string) => SITES[new URL(href).hostname];
const count = (f: SaveFile) => Number(f.downloads?.replace(/,/g, '') ?? 0);
const pic = (id: string, sizes: string, keep?: string) => shot('/aaa/saves/' + id, sizes, keep);

export function SaveFiles({ kinds, places, own = 'copy the folder that opens', risk, steps, check = ['save check', 'tools/save-check'], children }: {
  kinds: readonly SaveShelf[]; /** What to paste after Windows and R. */ places: readonly SavePlace[]; /** What to do then, to have a copy of your own save. */ own?: string;
  /** The one thing a downloaded save can cost in this game. */ risk: string; /** How to put it in. The first one is about the copy, and gets the paths. */ steps: readonly (readonly [title: string, text: string])[]; /** The page of the game that finds what is missing, or null. */ check?: readonly [name: string, page: string] | null; /** Folds: what to do when it doesn’t work. */ children: ReactNode;
}) {
  const game = useGame(), [f, open] = useState<SaveFile | null>(null), top = useRef<HTMLDivElement>(null);
  const all = kinds.flatMap(k => k.files), i = f ? all.indexOf(f) : -1;
  const best = Math.max(...all.map(count)), most = all.filter(x => count(x) === best); // the same page twice is no winner
  const go = (x: SaveFile) => { open(x); requestAnimationFrame(() => top.current?.closest('dialog')?.scrollTo(0, 0)); };
  const paths = places.map(p => <Paste key={p.path} text={p.path} tag={p.sure === false ? 'To be confirmed' : p.name} />);
  return <>
    <div className="aa-box aa-own"><div><h2>Copy your own save first</h2><p>It is the only way back. <span className="is-pc">Press Windows and R, paste this path, and {own}.</span><span className="is-phone">Each save below shows you how.</span></p></div><div className="is-pc">{paths}</div><p className="aa-mod-warn"><Icon n="warn" />{risk}</p></div>
    <Section id="files" title="Where do you want to start?">
      {kinds.map(k => (
        <section key={k.title} className="aa-box aa-ch">
          <header>{pic(k.pic, '(max-width: 970px) 100vw, 800px', `50% ${k.at}%`)}<div><h3>{k.title}</h3><p>{k.line}</p></div></header>
          <ul className={'aa-six' + (k.files.length % 2 ? ' is-odd' : '')}>{k.files.map((x, n) => { const s = tracks(k.files.length, n); return (
            <li key={x.pic} className={'is-' + s}>
              <button type="button" className="aa-box aa-cd" onClick={() => go(x)}>
                <span className="aa-pic">{pic(x.pic, `(max-width: 600px) 120px, ${s > 2 ? 600 : 400}px`, `${x.x ?? 50}% 50%`)}{most.length === 1 && most[0] === x && <i className="aa-tag">Most downloaded</i>}<i className="aa-tag">{x.spot}</i></span>
                <span className="aa-cd-t"><b>{x.name}</b><span>{x.short}</span><small><span>By {camel(x.by)} <span className="aa-ch-s">on {site(x.href)}</span></span><span>{x.downloads ? x.downloads + ' downloads' : x.when}</span></small></span>
              </button>
            </li>
          ); })}</ul>
        </section>
      ))}
    </Section>
    <Section id="help" title="If it doesn’t work">
      {children}
      <p className="aa-note aa-ch-n">Other players made these saves and share them for free. We read every page, but we have not played the saves ourselves. The pictures are from the game, not from the saves.{check && <> Want to see what is still missing in your own game? The <a {...to(`/${game}/${check[1]}`)}>{check[0]}</a> lists it.</>}</p>
    </Section>

    <Sheet open={!!f} close={() => open(null)} label={f ? f.name : 'Save'} wide>{f && (
      <div className="aa-mod is-save" ref={top}>
        <div className="aa-mod-p" key={f.pic}>{pic(f.pic, '(max-width: 970px) 100vw, 860px')}<div><h3>{f.name}</h3><p><span className="aa-tag">{f.spot}</span></p></div></div>
        <div className="aa-mod-in">
          <div>
            <p className="aa-mod-d">{f.progress}</p>
            {f.pick && <p className="aa-pick"><b>Pick this file</b>{f.pick}</p>}
            <Key href={f.href} red end="ext">Get it on {site(f.href)}</Key>
            {site(f.href) === 'Nexus Mods' && <p className="aa-note">Free, with a Nexus Mods account.</p>}
            {f.note && <p className="aa-mod-warn"><Icon n="warn" /><span>{f.note}</span></p>}
            <dl><div><dt>Made by</dt><dd>{f.by}</dd></div><div><dt>Date</dt><dd>{f.when}</dd></div>{f.downloads && <div><dt>Downloads</dt><dd>{f.downloads}</dd></div>}</dl>
          </div>
          <div><h4>How to put it in</h4><Steps steps={steps.map(([t, x], n): Step => [t, n ? x : <>{x}{paths}</>])} /></div>
        </div>
        <BackNext label="More saves" back={all[i - 1]} next={all[i + 1]} go={go} />
      </div>
    )}</Sheet>
  </>;
}
