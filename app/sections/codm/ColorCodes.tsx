// /call-of-duty-mobile/color-codes (Oct 29 2026). NOTHING HERE IS CONFIRMED FOR CODM YET: the three
// formats are the ones other games use (Adrian tests them in game, then the page drops the ones that
// fail). The format tab lives in the address (?format=caret|tag, hex = none), so a link opens on it.
//   caret = older Call of Duty on PC (MW2): ^ + one digit, ten colours, the digit list below.
//   hex   = Free Fire / PUBG Mobile style [RRGGBB] in front of the name.
//   tag   = Unity rich-text <color=#RRGGBB>…</color> (CODM runs on Unity).
import { useEffect, useRef, useState } from 'react';
import { useHydrated } from '~/shell/useHydrated';
import { Banner, Icon } from './Banner';
import { copyText, saveQuery, vars } from './util';

interface Colour { name: string; hex: string; caret?: number }
const COLORS: Colour[] = [
  { name: 'Red', hex: 'FF0000', caret: 1 }, { name: 'Green', hex: '00FF00', caret: 2 },
  { name: 'Yellow', hex: 'FFFF00', caret: 3 }, { name: 'Dark Blue', hex: '0000FF', caret: 4 },
  { name: 'Light Blue', hex: '00FFFF', caret: 5 }, { name: 'Pink', hex: 'FF00FF', caret: 6 },
  { name: 'White', hex: 'FFFFFF', caret: 7 }, { name: 'Sky Blue', hex: '87CEEB', caret: 8 },
  { name: 'Dark Red', hex: '8B0000', caret: 9 }, { name: 'Black', hex: '000000', caret: 0 },
  { name: 'Orange', hex: 'FF8000' }, { name: 'Gold', hex: 'FFD700' }, { name: 'Lime', hex: '7FFF00' },
  { name: 'Mint', hex: '3EB489' }, { name: 'Teal', hex: '008080' }, { name: 'Purple', hex: '8000FF' },
  { name: 'Violet', hex: 'EE82EE' }, { name: 'Hot Pink', hex: 'FF69B4' }, { name: 'Crimson', hex: 'DC143C' },
  { name: 'Silver', hex: 'C0C0C0' },
];
type Format = 'hex' | 'caret' | 'tag';
const FORMATS: Record<Format, { label: string; code: (c: Colour, n: string) => string; only: (c: Colour) => boolean; note: string }> = {
  hex: {
    label: 'Hex [FF0000]',
    code: (c, n) => '[' + c.hex + ']' + n,
    only: () => true,
    note: 'The bracket style Free Fire and PUBG Mobile use: any colour as six hex digits in front of the name.',
  },
  caret: {
    label: 'Caret ^1',
    code: (c, n) => '^' + c.caret + n,
    only: c => c.caret !== undefined,
    note: 'Older Call of Duty games on PC used ^ plus one digit, ten colours only. In those games the colour showed in menus and friend lists, not in matches.',
  },
  tag: {
    label: 'Color tag',
    code: (c, n) => '<color=#' + c.hex + '>' + n + '</color>',
    only: () => true,
    note: "Unity's rich-text tag (CODM runs on Unity). It is long, so it eats into the name's length limit.",
  },
};
const ORDER: Format[] = ['hex', 'caret', 'tag'];
const COPY_ICON = <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;

export function ColorCodes() {
  const hydrated = useHydrated();
  const [pick, setFormat] = useState<Format>('hex');
  const [chosen, setColour] = useState<Colour>(COLORS[0]);
  const [typed, setTyped] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // the address can bring a format (read once React has the page)
  useEffect(() => {
    const start = new URLSearchParams(location.search).get('format');
    if (start && start in FORMATS) setFormat(start as Format);
  }, []);
  const format = hydrated ? pick : 'hex';
  const f = FORMATS[format];
  const colour = f.only(chosen) ? chosen : COLORS.find(f.only)!;
  const name = typed.trim() || 'YourName';
  const code = f.code(colour, name);
  const list = COLORS.filter(f.only);

  const choose = (x: Format) => {
    setFormat(x);
    // a colour the format can't write becomes its first one, and stays picked after
    if (!FORMATS[x].only(colour)) setColour(COLORS.find(FORMATS[x].only)!);
    else if (colour !== chosen) setColour(colour);
    saveQuery({ format: x === 'hex' ? '' : x });
  };
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  return (
    <>
      <Banner
        icon={<Icon><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.9-.7-1.3-.7-2.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.6 17 3 12 3z" /><path d="M7.5 11h.01M10 7h.01M15 7.5h.01" /></Icon>}
        title="Color Codes"
        text="Colour your CODM name: pick a colour, type your name and copy the code."
        label="Formats"
        count="3 to try"
        sub="none tested in CODM yet"
      />
      <div className="cb-tabs" id="ccFormats" role="tablist" aria-label="Code format">
        {ORDER.map(x => <button key={x} type="button" role="tab" data-format={x} aria-selected={x === format} onClick={() => choose(x)}>{FORMATS[x].label}</button>)}
      </div>

      <p className="ct-note"><b>Unverified</b><span>None of these formats has been tested in CODM yet. They're the ones other games use. Try one and check how your name looks in a lobby: if the code shows up as plain text, that format doesn't work.</span></p>

      <div className="cc-gen">
        <div className="cc-box">
          <label className="cc-label" htmlFor="ccName">Your name</label>
          <input className="cc-name" id="ccName" type="text" maxLength={24} placeholder="YourName" autoComplete="off" spellCheck="false" value={typed} onChange={e => setTyped(e.target.value)} />
          <div className="cc-swatches" id="ccSwatches" role="group" aria-label="Colours">
            {list.map(c => (
              <button key={c.hex} type="button" className="cc-sw" style={vars({ '--c': '#' + c.hex })} data-hex={c.hex} aria-pressed={c.hex === colour.hex} title={c.name} aria-label={c.name} onClick={() => setColour(c)} />
            ))}
          </div>
          <label className="cc-custom" id="ccCustom" hidden={format === 'caret'}>Any colour <input type="color" id="ccPick" value={'#' + colour.hex.toLowerCase()} onChange={e => setColour({ name: 'Custom', hex: e.target.value.slice(1).toUpperCase() })} /></label>
        </div>
        <div className="cc-box">
          <span className="cc-label">Preview</span>
          <div className="cc-plate" id="ccPlate" style={vars({ '--c': '#' + colour.hex })}><i aria-hidden="true"></i><b>{name}</b></div>
          <span className="cc-label">Code</span>
          <div className="cc-out">
            <code className="cc-code" id="ccCode">{code}</code>
            <button type="button" className="ct-key" id="ccCopy" onClick={() => copyText(code, () => { setCopied(true); later(() => setCopied(false), 1400); })}>{COPY_ICON}{copied ? 'Copied' : 'Copy'}</button>
          </div>
          <p className="cc-fmt-note" id="ccNote">{f.note}</p>
        </div>
      </div>

      <section className="ct-sec" aria-labelledby="ccAll">
        <header className="ct-head">
          <h2 className="ct-title" id="ccAll">Every colour</h2>
          <p className="ct-sub">Tap one to copy its code with your name.</p>
        </header>
        <div className="cc-list" id="ccList">
          {list.map(c => {
            const own = f.code(c, name);
            return (
              <button key={c.hex} type="button" className={'cc-item' + (copiedItem === c.hex ? ' is-copied' : '')} style={vars({ '--c': '#' + c.hex })} data-code={own}
                onClick={() => copyText(own, () => { setCopiedItem(c.hex); later(() => setCopiedItem(x => (x === c.hex ? null : x)), 1200); })}>
                <i></i><span><b>{c.name}</b><code>{copiedItem === c.hex ? 'Copied' : own}</code></span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="ct-sec ct-sec--last" aria-labelledby="ccHow">
        <header className="ct-head">
          <h2 className="ct-title" id="ccHow">How to try it</h2>
          <p className="ct-sub">The steps to test a format. None of them is confirmed for CODM yet.</p>
        </header>
        <ol className="ct-steps">
          <li>Pick a format and a colour, type your name, and tap Copy.</li>
          <li>In CODM, paste the code where you change your name, in place of your name.</li>
          <li>Check your name in a lobby. If you see the code as text, that format doesn't work.</li>
        </ol>
      </section>
    </>
  );
}
