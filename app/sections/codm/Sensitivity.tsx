// /call-of-duty-mobile/sensitivity (Dec 15 2026): CODM's sensitivity settings for Multiplayer and Battle
// Royale, the way the game groups them (Camera, Firing, Gyroscope, one number per view or scope).
// Start from one number (Standard) and fill the rest with the ratios most guides give, tune any field,
// then share it all as a short Parchrome code. CODM itself can't read the code: it is for sharing
// settings between people and for keeping your own. The mode is in the address (?mode=br) and so is a
// shared code (?code=...). The last settings are kept on this device (localStorage).
// The fields and the code are in sensCode.ts.
import { useEffect, useRef, useState } from 'react';
import { useHydrated } from '~/shell/useHydrated';
import { Banner, Icon } from './Banner';
import { FIELDS, GROUPS, MAX, MIN, MODES, START, clamp, fill, fresh, fromCode, toCode, type Group, type Mode, type Setup } from './sensCode';
import { copyText, saveQuery } from './util';
import './settings.css';

const STORE = 'pc-codm-sens';

const COPY_ICON = <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;

/** A number box that lets you clear it while typing and settles on blur. */
function NumberBox({ id, label, value, disabled, onChange }: { id: string; label: string; value: number; disabled?: boolean; onChange: (n: number) => void }) {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);
  return (
    <label className="se-row" htmlFor={id}>
      <span>{label}</span>
      <input id={id} className="se-in" type="number" inputMode="numeric" min={MIN} max={MAX} step={1} value={text} disabled={disabled}
        onChange={e => {
          setText(e.target.value);
          const n = parseInt(e.target.value, 10);
          if (n >= MIN && n <= MAX) onChange(n);
        }}
        onBlur={() => setText(String(value))} />
    </label>
  );
}

export function Sensitivity() {
  const hydrated = useHydrated();
  const [pick, setMode] = useState<Mode>('mp');
  const [all, setAll] = useState<Record<Mode, Setup>>(fresh);
  const [std, setStd] = useState(START);
  const [paste, setPaste] = useState('');
  const [pasteMsg, setPasteMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const ready = useRef(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  // Once React has the page: a code in the address wins, then the settings kept on this device.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    let mode: Mode = q.get('mode') === 'br' ? 'br' : 'mp';
    let kept: Record<Mode, Setup> | null = null;
    try { kept = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch { /* nothing kept */ }
    const next = { ...fresh() };
    for (const m of ['mp', 'br'] as Mode[]) {
      const k = kept?.[m];
      const fits = k && (['camera', 'firing', 'gyro'] as Group[]).every(g => Array.isArray(k[g]) && k[g].length === FIELDS[m][g].length);
      if (fits) next[m] = { ...k, camera: k.camera.map(clamp), firing: k.firing.map(clamp), gyro: k.gyro.map(clamp) };
    }
    const shared = q.get('code') ? fromCode(q.get('code')!) : null;
    if (shared) { next[shared.mode] = shared.setup; mode = shared.mode; }
    setAll(next);
    setMode(mode);
    setStd(next[mode].camera[0]);
    ready.current = true;
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    try { localStorage.setItem(STORE, JSON.stringify(all)); } catch { /* private mode: nothing kept */ }
  }, [all]);

  const mode = hydrated ? pick : 'mp';
  const s = all[mode];
  const code = toCode(mode, s);
  const f = FIELDS[mode];

  const update = (next: Setup) => setAll(a => ({ ...a, [mode]: next }));
  const choose = (m: Mode) => {
    setMode(m);
    setStd(all[m].camera[0]);
    saveQuery({ mode: m === 'mp' ? '' : m, code: '' });
  };
  const setNum = (g: Group, i: number, n: number) => {
    const row = [...s[g]];
    row[i] = n;
    const next = { ...s, [g]: row };
    if (g === 'camera' && s.same) next.firing = [...row];
    update(next);
  };
  const flash = (id: string) => {
    setCopied(id);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 1400);
  };
  const load = () => {
    const got = fromCode(paste);
    if (!got) { setPasteMsg({ ok: false, text: "That code doesn't read right. Check it for typos." }); return; }
    setAll(a => ({ ...a, [got.mode]: got.setup }));
    setMode(got.mode);
    setStd(got.setup.camera[0]);
    saveQuery({ mode: got.mode === 'mp' ? '' : got.mode, code: '' });
    setPasteMsg({ ok: true, text: `Loaded ${MODES[got.mode]} settings.` });
    setPaste('');
  };
  const link = () => {
    const url = new URL(location.href);
    url.search = '';
    if (mode === 'br') url.searchParams.set('mode', 'br');
    url.searchParams.set('code', code.replace(/-/g, ''));
    return url.href;
  };

  return (
    <>
      <Banner
        icon={<Icon><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></Icon>}
        title="Sensitivity"
        text="Start from one number, tune each scope, then share your settings as a short code."
        label="Settings"
        count="MP + BR"
        sub="camera, firing, gyroscope"
      />
      <div className="cb-tabs" role="tablist" aria-label="Mode">
        {(['mp', 'br'] as Mode[]).map(m => <button key={m} type="button" role="tab" aria-selected={m === mode} onClick={() => choose(m)}>{MODES[m]}</button>)}
      </div>

      <div className="cc-gen se-top">
        <div className="cc-box">
          <label className="cc-label" htmlFor="seStd">Start from one number</label>
          <p className="se-text">Type your {f.camera[0].name} camera sensitivity, or 100 if you're new, and fill in the rest.</p>
          <div className="se-start">
            <input id="seStd" className="cc-name se-std" type="number" inputMode="numeric" min={MIN} max={MAX} value={std}
              onChange={e => { const n = parseInt(e.target.value, 10); setStd(Number.isNaN(n) ? MIN : clamp(n)); }} />
            <button type="button" className="ct-key" onClick={() => update(fill(mode, std, s.gyroOn))}>Fill the rest</button>
          </div>
          <p className="cc-fmt-note">The fill uses the ratios most guides give: ADS about 1.25 times your standard number, Tactical scope about 1.68 times and Sniper scope about half. The scopes they skip step evenly between Tactical and Sniper.</p>
        </div>
        <div className="cc-box">
          <span className="cc-label">Your code</span>
          <div className="cc-out">
            <code className="cc-code" id="seCode">{code}</code>
            <button type="button" className="ct-key" onClick={() => copyText(code, () => flash('code'))}>{COPY_ICON}{copied === 'code' ? 'Copied' : 'Copy'}</button>
          </div>
          <button type="button" className="se-link" onClick={() => copyText(link(), () => flash('link'))}>{copied === 'link' ? 'Link copied' : 'Copy a link to these settings'}</button>
          <label className="cc-label se-gap" htmlFor="sePaste">Open a code</label>
          <div className="cc-out">
            <input id="sePaste" className="cc-name" type="text" autoComplete="off" spellCheck="false" placeholder="Paste a code" value={paste}
              onChange={e => { setPaste(e.target.value); setPasteMsg(null); }} onKeyDown={e => { if (e.key === 'Enter') load(); }} />
            <button type="button" className="ct-key se-ghost" onClick={load} disabled={!paste.trim()}>Open</button>
          </div>
          <p className={'se-msg' + (pasteMsg && !pasteMsg.ok ? ' is-bad' : '')} role="status">{pasteMsg?.text}</p>
        </div>
      </div>

      <p className="ct-note"><b>Parchrome code</b><span>CODM can't read this code. It's for keeping your settings and sending them to a friend, who opens it here. To use the numbers, type them into CODM yourself.</span></p>

      <section className="ct-sec" aria-labelledby="seAll">
        <header className="ct-head">
          <h2 className="ct-title" id="seAll">{MODES[mode]} settings</h2>
          <p className="ct-sub">The same groups and names as CODM's Sensitivity tab. Change any number; your code changes with it.</p>
        </header>
        <div className="se-groups">
          {GROUPS.map(g => {
            const off = (g.id === 'firing' && s.same) || (g.id === 'gyro' && !s.gyroOn);
            return (
              <div key={g.id} className={'cc-box se-group' + (off ? ' is-off' : '')}>
                <div className="se-ghead">
                  <h3>{g.name}</h3>
                  {g.id === 'firing' && (
                    <label className="se-switch"><input type="checkbox" checked={s.same} onChange={e => update({ ...s, same: e.target.checked, firing: e.target.checked ? [...s.camera] : s.firing })} /><span>Same as camera</span></label>
                  )}
                  {g.id === 'gyro' && (
                    <label className="se-switch"><input type="checkbox" checked={s.gyroOn} onChange={e => update({ ...s, gyroOn: e.target.checked })} /><span>I use it</span></label>
                  )}
                </div>
                <p className="se-text">{g.text}{g.id === 'gyro' && !s.gyroOn ? ' Turned off in your code.' : ''}</p>
                <div className="se-rows">
                  {f[g.id].map((x, i) => (
                    <NumberBox key={mode + g.id + i} id={`se-${g.id}-${i}`} label={x.name} value={s[g.id][i]} disabled={off} onChange={n => setNum(g.id, i, n)} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="ct-sec ct-sec--last" aria-labelledby="seHow">
        <header className="ct-head">
          <h2 className="ct-title" id="seHow">Put them in CODM</h2>
          <p className="ct-sub">Where the numbers go, and how to test them.</p>
        </header>
        <ol className="ct-steps">
          <li>In the lobby, open Settings, go to the Sensitivity tab and pick {MODES[mode]}.</li>
          <li>Type each Camera number from this page, then Firing, and Gyroscope if you aim by tilting your phone.</li>
          <li>Try it in a practice match and change one number at a time until your aim feels steady.</li>
        </ol>
      </section>
    </>
  );
}
