// /call-of-duty-mobile/bot-checker (Oct 29 2026): one name at a time against the list in /codm-bots.json.
// Matching ignores case, spaces and symbols (and folds look-alike Unicode forms with NFKC), so the way a
// player retypes a name from the scoreboard doesn't matter. "Not on the list" never says "player": the
// list only holds names someone confirmed, so a miss proves nothing. The name rides in the address (?name=).
import { useEffect, useMemo, useRef, useState } from 'react';
import { Banner, Icon } from './Banner';
import { json, saveQuery } from './util';

interface Bot { name: string; mode?: string; note?: string; example?: boolean }
const norm = (s: string) => String(s).normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');
const MODES: Record<string, string> = { mp: 'Multiplayer', br: 'Battle Royale' };
const BOT = <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="16" height="11" rx="2" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /></svg>;
const PLAYER = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>;
const SEARCH = <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;

export function BotChecker() {
  const [list, setList] = useState<{ bots: Bot[]; updated?: string } | 'fail' | null>(null);
  const [name, setName] = useState('');
  const [checked, setChecked] = useState(''); // the name as last checked (150 ms after typing stops)
  const timer = useRef(0);

  useEffect(() => {
    let live = true;
    const start = new URLSearchParams(location.search).get('name');
    if (start) { setName(start); setChecked(start.trim()); }
    json<{ bots?: Bot[]; updated?: string }>('/codm-bots.json').then(d => live && setList(d ? { bots: d.bots || [], updated: d.updated } : 'fail'));
    return () => { live = false; clearTimeout(timer.current); };
  }, []);

  const index = useMemo(() => (list && list !== 'fail' ? new Map(list.bots.map(b => [norm(b.name), b])) : null), [list]);
  // the checked name rides in the address, so a check can be shared
  useEffect(() => { saveQuery({ name: checked }); }, [checked]);

  const real = list && list !== 'fail' ? list.bots.filter(b => !b.example).length : 0;
  // an emptied box hides the last result rather than clearing it, as the old page did
  const [last, setLast] = useState('');
  useEffect(() => { if (checked) setLast(checked); }, [checked]);
  const shown = checked || last;
  const hit = index && shown ? index.get(norm(shown)) : undefined;

  let result = <div className="bc-result" id="bcResult" role="status" aria-live="polite" hidden></div>;
  if (list === 'fail')
    result = (
      <div className="bc-result" id="bcResult" role="status" aria-live="polite">
        <span className="bc-badge">{PLAYER}</span><div><p className="bc-verdict">List unavailable</p><p className="bc-why">The bot list didn't load. Check your connection and reload the page.</p></div>
      </div>
    );
  else if (index && shown)
    result = (
      <div className={'bc-result' + (hit ? ' is-bot' : '')} id="bcResult" role="status" aria-live="polite" hidden={!checked}>
        {hit ? (
          <><span className="bc-badge">{BOT}</span><div><p className="bc-verdict">Known bot{hit.example ? ' (example entry)' : ''}</p>
            <p className="bc-why"><q>{hit.name}</q> is on the list{MODES[hit.mode || ''] ? ', seen in ' + MODES[hit.mode!] : ''}.{hit.note ? ' ' + hit.note : ''}{hit.example ? ' This is a placeholder until the real list is in.' : ''}</p></div></>
        ) : (
          <><span className="bc-badge">{PLAYER}</span><div><p className="bc-verdict">Not on the list</p>
            <p className="bc-why"><q>{shown}</q> isn't a known bot name. That doesn't prove it's a real player: check the signs below.</p></div></>
        )}
      </div>
    );

  return (
    <>
      <Banner
        icon={<Icon><rect x="4" y="8" width="16" height="11" rx="2" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /></Icon>}
        title="Bot Checker"
        text="Type a name from your lobby to see if it's a known CODM bot."
        label="Names listed"
        count={list && list !== 'fail' ? (real ? real.toLocaleString() : 'None yet') : undefined}
        sub={list && list !== 'fail' ? (real ? 'updated ' + (list.updated || '') : list.bots.length + ' example entries for now') : undefined}
      />
      <form className="lb-search bc-find" id="bcForm" role="search" onSubmit={e => { e.preventDefault(); clearTimeout(timer.current); setChecked(name.trim()); }}>
        <label className="codm-vh" htmlFor="bcName">Player name</label>
        <input className="lb-search-input" id="bcName" type="search" placeholder="Type a player name" autoComplete="off" spellCheck="false" maxLength={40}
          value={name}
          onChange={e => {
            const v = e.target.value;
            setName(v);
            clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setChecked(v.trim()), 150);
          }} />
        <button type="submit" className="lb-search-btn" aria-label="Check name">{SEARCH}</button>
      </form>
      {result}
      <p className="ct-note" id="bcExampleNote" hidden={real > 0}><b>Example list</b><span>The real bot list isn't in yet, so only a few example names match for now.</span></p>
      <section className="ct-sec ct-sec--last" aria-labelledby="bcSigns">
        <header className="ct-head">
          <h2 className="ct-title" id="bcSigns">Signs of a bot</h2>
          <p className="ct-sub">A name that isn't on the list can still be a bot. These are the usual giveaways.</p>
        </header>
        <ul className="bc-tips">
          <li><b>Strange movement</b>Runs in straight lines, walks into walls or stands still for a long time.</li>
          <li><b>Default look</b>Default skins, no attachments on the gun, no custom calling card.</li>
          <li><b>Random-looking name</b>A name that reads like random letters and numbers.</li>
          <li><b>Silent</b>Never uses chat, emotes or voice, and never reacts to a teammate.</li>
        </ul>
      </section>
    </>
  );
}
