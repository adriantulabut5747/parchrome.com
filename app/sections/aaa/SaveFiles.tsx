// Save files to download. Only the front for now: the files and "Share your save" are placeholders until uploads are built.
import type { ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, Key, Paste, Steps, type Step } from './ui';

export interface SaveFile { name: string; /** The address of a small picture. */ icon?: string; /** "100% story, nothing in the garage" */ progress: string; version: string; size?: string; /** Ready to download at this address. Without it the card says Soon. */ href?: string }
export interface SavePlace { /** "Enhanced on PC" */ name: string; path: string; /** False shows "To be confirmed". */ sure?: boolean }
export const SaveFiles = ({ files, places, steps, warn }: { files: readonly SaveFile[]; places: readonly SavePlace[]; steps: readonly Step[]; /** Anything a downloaded save can cost in this game. */ warn?: ReactNode }) => (
  <div className="aa-sf">
    <div className="aa-miss" role="note"><Icon n="warn" /><div><b>Back up your own save first</b><p>Copy your save folder somewhere else before you put a new file in it. That copy is the only way back.</p>{warn && <div>{warn}</div>}</div></div>
    <ul className="aa-sf-l">{files.map(f => (
      <li key={f.name} className="aa-box">{f.icon ? <img className="aa-sf-i" src={withBase(f.icon)} alt="" loading="lazy" decoding="async" /> : <Icon n="file" />}<div><h3>{f.name}</h3><p>{f.progress}</p><small>{f.version}{f.size && ' · ' + f.size}</small></div>
        {f.href ? <Key href={f.href} red>Download</Key> : <Key disabled>Soon</Key>}</li>
    ))}</ul>
    <div className="aa-box aa-sf-w"><h3>Where to put it</h3>{places.map(p => <div key={p.path}><b>{p.name}</b><Paste text={p.path} tag={p.sure === false ? 'To be confirmed' : undefined} /></div>)}<Steps steps={steps} /></div>
    <div className="aa-box aa-sf-s"><div><h3>Share your save</h3><p>Soon you can add your own file here, so another player can start where you stopped.</p></div><Key disabled>Soon</Key></div>
  </div>
);
