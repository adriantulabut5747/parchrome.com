// Pieces the Minecraft lobby and the resource pages (java/) share: their JSON lists, Modrinth's search, the command
// rows and the window that shows one command whole.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useBackClose } from '~/shell/useBackClose';
import { u } from '../core';
import { CopyBtn } from '../parts';

/** A JSON file: null while it loads, false when it failed. */
export function useJson<T>(url: string | null): T | null | false {
  const [d, setD] = useState<T | null | false>(null);
  useEffect(() => {
    if (!url) return;
    let on = true;
    fetch(url.startsWith('/') ? u(url) : url)
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(v => on && setD(v as T), () => on && setD(false));
    return () => { on = false; };
  }, [url]);
  return d;
}

export const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
/** A site's icon, from Google's favicon service. */
export const favicon = (site: string, size = 64) => 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(site) + '&sz=' + size;

// ---------- Modrinth ----------

export interface Hit { slug: string; title: string; description: string; author: string; icon_url?: string; downloads: number; follows: number; date_modified: string; categories?: string[]; display_categories?: string[] }

/** Modrinth's search: the most downloaded (or followed) projects of one type. */
export const modrinthTop = (type: string, index = 'downloads', limit = 10) =>
  'https://api.modrinth.com/v2/search?limit=' + limit + '&index=' + index + '&facets=' + encodeURIComponent('[["project_type:' + type + '"]]');

// ---------- commands ----------

/** `since` = the first Java version `cmd` works in; `old` = how to write it before that, good up to version `to`. */
export interface Cmd { name: string; note: string; cmd: string; icon: string; since?: string; to?: string; old?: string }

/** The window that shows one command whole and the versions it works in, with its own Copy (styles: page.css). Back, Escape or a tap outside closes it. */
export function useCmdModal() {
  const [cmd, setCmd] = useState<Cmd | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const close = useState(() => () => setCmd(null))[0];
  useBackClose(!!cmd, close);
  useEffect(() => { if (cmd) box.current?.showModal(); }, [cmd]); // the browser keeps the focus inside and gives it back after
  const modal = cmd && createPortal(
    <dialog className="mc-cmd" ref={box} aria-labelledby="mcCmdName" onClose={close} onClick={e => e.target === e.currentTarget && close()}>
      <div>
        <h2 id="mcCmdName">{cmd.name}</h2>
        <button type="button" className="mc-cmd-x" aria-label="Close" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        <p>{cmd.note}</p>
        {cmd.since && <h3>Java {cmd.since} and newer</h3>}
        <code tabIndex={0}>{cmd.cmd}</code>
        <CopyBtn className="mc-cmd-copy" icon={null} label="Copy command" text={cmd.cmd} />
        {cmd.old && (
          <>
            <h3>Java {cmd.to} and older</h3>
            <code tabIndex={0}>{cmd.old}</code>
            <CopyBtn className="mc-cmd-copy is-old" icon={null} label="Copy the older one" text={cmd.old} />
          </>
        )}
      </div>
    </dialog>,
    document.body,
  );
  return { show: setCmd, modal };
}
