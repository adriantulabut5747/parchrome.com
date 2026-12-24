// The PC top bar's buttons right of the search (Dec 21 2026, Adrian picked
// "Top bar 4: search first", then "Top right 2: global chat"): Global chat,
// What's new (the bell) and the account button, which also holds Help.
// Phones never show them (the stylesheet hides .bt on narrow screens).
//
// Global chat has no server yet: there is no online count and no one else's
// messages, a pinned note says so, and what you send is kept in this browser
// only (one list per game tab). shortcut: local only; swap readLog/send for
// the chat server (Firestore, like feedback.ts) when it exists.
//
// What's new reads app/data/whats-new.json; its gold count is the entries
// this browser hasn't opened yet (kept in localStorage, no account needed).
// There are no accounts yet, so the account menu says so and holds the
// About pages instead of pretending to sign in.

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import whatsNew from '~/data/whats-new.json';
import { withBase } from './paths';
import { read, write } from './saved';

interface NewItem { id: string; title: string; game: string; link: string; img?: string; icon?: string }
export const NEWS = (whatsNew as unknown as { items: NewItem[] }).items;
const SEEN_KEY = 'pc-seen-new';

const Ico = ({ d, size = 18 }: { d: ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const BELL = <><path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>;
const SEND = <path d="M4 12l16-8-6 16-2.5-6.5z" />;
const PIN = <><path d="M9 4h6l-1 5 3 3H7l3-3z" /><path d="M12 15v5" /></>;
const USER = <><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20.5c1.4-3.8 4.2-5.6 7.5-5.6s6.1 1.8 7.5 5.6" /></>;
const DOWN = <path d="M7 10l5 5 5-5" />;
const ARROW = <path d="M9 6l6 6-6 6" />;

/** A button with a panel under it; a click elsewhere or Escape closes it. A menu also closes on any
 *  click inside it; a dialog (the chat, which has a text field) stays open. */
function Menu({ label, button, className, children, onOpen, dialog = false }: {
  label: string; button: ReactNode; className: string; children: ReactNode; onOpen?: () => void; dialog?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      ref.current?.querySelector<HTMLButtonElement>('button')?.focus();
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', key); };
  }, [open]);
  return (
    <div ref={ref} className="bt-menu">
      <button type="button" className={className} aria-label={label} aria-expanded={open} aria-haspopup={dialog ? 'dialog' : 'true'}
        onClick={() => { if (!open) onOpen?.(); setOpen(!open); }}>
        {button}
      </button>
      {open && (dialog
        ? <div className="bt-pop" role="dialog" aria-label={label}>{children}</div>
        : <div className="bt-pop" role="menu" aria-label={label} onClick={() => setOpen(false)}>{children}</div>)}
    </div>
  );
}

/** How many entries this browser hasn't opened yet, and how to mark them all as seen. */
export function useUnseen() {
  const [unseen, setUnseen] = useState(0); // 0 until the browser has read what this visitor saw
  useEffect(() => {
    let seen: string[] = [];
    try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch { /* private mode */ }
    setUnseen(NEWS.filter(i => !seen.includes(i.id)).length);
  }, []);
  const markSeen = () => {
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(NEWS.map(i => i.id))); } catch { /* private mode */ }
    setUnseen(0);
  };
  return [unseen, markSeen] as const;
}

function WhatsNew() {
  const [unseen, markSeen] = useUnseen();
  return (
    <Menu label="What's new" className="bt-icon bt-new" onOpen={markSeen}
      button={<><Ico d={BELL} />{unseen > 0 && <b className="bt-badge" aria-label={`${unseen} new`}>{unseen}</b>}</>}>
      <p className="bt-pop-head">New on Parchrome</p>
      {NEWS.map(i => (
        <a key={i.id} className="bt-new-row" role="menuitem" href={withBase(i.link)}>
          {i.img && <img className="bt-new-pic" src={withBase(i.img)} alt="" loading="lazy" decoding="async" />}
          <span className="bt-new-text">
            <span className="bt-new-title">{i.title}</span>
            <span className="bt-new-game">{i.icon && <img src={withBase(i.icon)} alt="" />}{i.game}</span>
          </span>
          <Ico d={ARROW} size={15} />
        </a>
      ))}
    </Menu>
  );
}

const link = (href: string, text: string, sub?: string) => (
  <a className="bt-row" role="menuitem" href={withBase(href)}>
    <span>{text}</span>{sub && <span className="bt-row-sub">{sub}</span>}
  </a>
);

// [id, tab name, the section it belongs to]; the chat opens on the tab of the game you're in.
const CHANNELS = [
  ['all', 'Everyone', ''],
  ['coc', 'Clash of Clans', '/coc'],
  ['gi', 'Genshin', '/genshin-impact'],
  ['val', 'Valorant', '/valorant'],
  ['mc', 'Minecraft', '/minecraft'],
  ['cr', 'Clash Royale', '/clash-royale'],
  ['codm', 'CoD Mobile', '/call-of-duty-mobile'],
  ['ml', 'Mobile Legends', '/mobile-legends'],
] as const;
const FACES = ['/icons/cocicon.jpg', '/icons/genshin.jpg', '/icons/valorant.png'];
const CHAT_KEY = 'pc-chat-local';
const GUEST_KEY = 'pc-chat-guest';
interface Msg { id: number; text: string }
type Log = Record<string, Msg[]>;
const ago = (t: number) => {
  const m = Math.floor((Date.now() - t) / 60000);
  if (m < 1) return 'now';
  if (m < 60) return m + 'm';
  if (m < 1440) return Math.floor(m / 60) + 'h';
  return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

function GlobalChat() {
  const { pathname } = useLocation();
  const here = CHANNELS.find(c => c[2] && (pathname === c[2] || pathname.startsWith(c[2] + '/')))?.[0] ?? 'all';
  const [ch, setCh] = useState<string>(here);
  useEffect(() => setCh(here), [here]);
  const [log, setLog] = useState<Log>({});
  const [guest, setGuest] = useState('');
  const [draft, setDraft] = useState('');
  useEffect(() => { // read after hydration: the server has no localStorage
    setLog(read<Log>(CHAT_KEY, {}));
    let n = read(GUEST_KEY, 0);
    if (!n) { n = 1000 + Math.floor(Math.random() * 9000); write(GUEST_KEY, n); }
    setGuest('Guest ' + n);
  }, []);
  const list = log[ch] ?? [];
  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const next = { ...log, [ch]: [...list, { id: Date.now(), text }].slice(-50) };
    setLog(next);
    write(CHAT_KEY, next);
    setDraft('');
  };
  const name = CHANNELS.find(c => c[0] === ch)![1];
  return (
    <Menu label="Global chat" className="bt-btn bt-chat" dialog
      button={<><span className="bt-faces" aria-hidden="true">{FACES.map(f => <img key={f} src={withBase(f)} alt="" />)}</span><span className="bt-chat-label">Global chat</span></>}>
      <div className="ch-head"><b>Global chat</b><span className="ch-soon">Opening soon</span></div>
      <div className="ch-tabs" role="tablist" aria-label="Chat rooms">
        {CHANNELS.map(([id, label]) => (
          <button key={id} type="button" role="tab" className="ch-tab" aria-selected={id === ch} onClick={() => setCh(id)}>{label}</button>
        ))}
      </div>
      <p className="ch-pin"><Ico d={PIN} size={15} /><span><b>Parchrome</b> · Chat opens to everyone soon. Until then, what you write here stays on this device and only you can see it.</span></p>
      <div className="ch-list" role="log" aria-label={`${name} messages`} ref={el => { if (el) el.scrollTop = el.scrollHeight; }}>
        {list.length === 0
          ? <p className="ch-empty">No messages in {name} yet.</p>
          : list.map(m => (
            <div key={m.id} className="ch-msg">
              <span className="bt-avatar"><Ico d={USER} size={15} /></span>
              <span className="ch-msg-body">
                <span className="ch-msg-top"><b>{guest}</b><span>{ago(m.id)}</span></span>
                <span className="ch-msg-text">{m.text}</span>
              </span>
            </div>
          ))}
      </div>
      <form className="ch-form" onSubmit={send}>
        <div className="ch-field">
          <input value={draft} onChange={e => setDraft(e.target.value)} maxLength={300} autoFocus
            placeholder={`Message ${name}`} aria-label={`Message ${name}`} />
          <button type="submit" aria-label="Send" disabled={!draft.trim()}><Ico d={SEND} size={15} /></button>
        </div>
        <span className="ch-foot">Chatting as <b>{guest}</b></span>
      </form>
    </Menu>
  );
}

export function BarTools({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="bt">
      <GlobalChat />
      <span className="bt-div" aria-hidden="true" />
      <WhatsNew />
      <Menu label="Your account" className="bt-account" button={<><span className="bt-avatar"><Ico d={USER} size={17} /></span><Ico d={DOWN} size={14} /></>}>
        <div className="bt-guest">
          <span className="bt-avatar"><Ico d={USER} size={17} /></span>
          <span><b>Guest</b><span>Accounts are coming soon</span></span>
        </div>
        <button type="button" className="bt-row" role="menuitem" onClick={onSearch}>
          <span>Search the site</span><kbd className="bt-kbd">/</kbd>
        </button>
        {link('/about/contact', 'Contact us', 'Questions, bugs, ideas')}
        {link('/about/', 'About Parchrome')}
        <span className="bt-sep" aria-hidden="true" />
        {link('/about/support', 'Support Parchrome')}
        {link('/about/privacy', 'Privacy')}
        {link('/about/terms', 'Terms')}
      </Menu>
    </div>
  );
}
