// /call-of-duty-mobile/hud-settings (Dec 15 2026): control layouts for two, three and four fingers.
// A landscape phone shows where each button sits and which finger presses it, the list under it says
// the same in words. Then Simple vs Advanced fire mode and where to change it all in CODM. The fire
// mode and Custom Layout facts are from Activision's own post on CODM's controls; the layouts are the
// common setups players use, given as starting points. The finger count is in the address (?fingers=3).
import { useEffect, useState } from 'react';
import { useHydrated } from '~/shell/useHydrated';
import { Banner, Icon } from './Banner';
import { saveQuery, vars } from './util';
import './settings.css';

type Finger = 'lt' | 'rt' | 'li' | 'ri';
type Count = 2 | 3 | 4;
interface Btn { name: string; x: number; y: number; size: number; finger: Finger; big?: boolean }

const FINGERS: Record<Finger, string> = { lt: 'Left thumb', rt: 'Right thumb', li: 'Left index finger', ri: 'Right index finger' };
const FINGER_ORDER: Finger[] = ['lt', 'rt', 'li', 'ri'];

// x and y = the button's centre in % of the screen, size = its width in % of the screen's width.
const MOVE: Btn = { name: 'Move', x: 15, y: 66, size: 17, finger: 'lt', big: true };
export const LAYOUTS: Record<Count, { name: string; tab: string; text: string; mode: string; buttons: Btn[] }> = {
  2: {
    name: 'Two thumbs',
    tab: '2 fingers',
    text: 'Every phone player starts here. Your left thumb moves and your right thumb does everything else, so aiming stops while you jump or reload.',
    mode: 'Simple fire mode suits it: the gun shoots by itself when your aim is on someone.',
    buttons: [
      MOVE,
      { name: 'Fire', x: 82, y: 56, size: 11, finger: 'rt', big: true },
      { name: 'ADS', x: 93, y: 36, size: 8.5, finger: 'rt' },
      { name: 'Jump', x: 93, y: 70, size: 8.5, finger: 'rt' },
      { name: 'Crouch', x: 85, y: 86, size: 8.5, finger: 'rt' },
      { name: 'Prone', x: 75, y: 86, size: 8.5, finger: 'rt' },
      { name: 'Reload', x: 71, y: 64, size: 8.5, finger: 'rt' },
    ],
  },
  3: {
    name: 'Three-finger claw',
    tab: '3 fingers',
    text: 'Your left index finger fires from the top left corner, so your right thumb can keep aiming while you shoot.',
    mode: 'Use Advanced fire mode, so the left fire button only shoots when you press it.',
    buttons: [
      MOVE,
      { name: 'Fire', x: 25, y: 28, size: 11, finger: 'li', big: true },
      { name: 'ADS', x: 91, y: 44, size: 9, finger: 'rt' },
      { name: 'Jump', x: 93, y: 70, size: 8.5, finger: 'rt' },
      { name: 'Crouch', x: 85, y: 86, size: 8.5, finger: 'rt' },
      { name: 'Prone', x: 75, y: 86, size: 8.5, finger: 'rt' },
      { name: 'Reload', x: 75, y: 64, size: 8.5, finger: 'rt' },
    ],
  },
  4: {
    name: 'Four-finger claw',
    tab: '4 fingers',
    text: 'Your right index finger takes jump and crouch from the top right, so you can move, aim, shoot and slide all at once.',
    mode: 'Use Advanced fire mode. It takes a week or two to feel natural.',
    buttons: [
      MOVE,
      { name: 'Fire', x: 25, y: 28, size: 11, finger: 'li', big: true },
      { name: 'Jump', x: 80, y: 22, size: 8.5, finger: 'ri' },
      { name: 'Crouch', x: 92, y: 30, size: 8.5, finger: 'ri' },
      { name: 'ADS', x: 89, y: 58, size: 9, finger: 'rt' },
      { name: 'Prone', x: 86, y: 86, size: 8.5, finger: 'rt' },
      { name: 'Reload', x: 74, y: 70, size: 8.5, finger: 'rt' },
    ],
  },
};
const COUNTS: Count[] = [2, 3, 4];

const MODES = [
  { name: 'Simple', text: 'The gun fires by itself when your crosshair is on an enemy. A setting lets you limit how far away it does that.', best: 'Best for two thumbs and for new players.' },
  { name: 'Advanced', text: 'You press Fire yourself. You get an extra hip fire button, and for each gun you choose whether Fire aims down sights first or shoots from the hip.', best: 'Best for three or more fingers.' },
];

function Phone({ buttons }: { buttons: Btn[] }) {
  return (
    <div className="hd-phone" role="img" aria-label="Where each button sits on the screen, coloured by the finger that presses it">
      <span className="hd-map" aria-hidden="true">Map</span>
      <span className="hd-aim" aria-hidden="true">Swipe to aim</span>
      {buttons.map(b => (
        <span key={b.name} className={'hd-btn hd-' + b.finger + (b.big ? ' hd-btn--big' : '')} style={vars({ '--x': b.x + '%', '--y': b.y + '%', '--s': b.size + '%' })} aria-hidden="true">
          {b.name}
        </span>
      ))}
    </div>
  );
}

export function HudSettings() {
  const hydrated = useHydrated();
  const [pick, setCount] = useState<Count>(3);
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get('fingers'));
    if (n === 2 || n === 3 || n === 4) setCount(n);
  }, []);
  const count = hydrated ? pick : 3;
  const l = LAYOUTS[count];
  const choose = (n: Count) => {
    setCount(n);
    saveQuery({ fingers: n === 3 ? '' : n });
  };
  const used = FINGER_ORDER.filter(f => l.buttons.some(b => b.finger === f));

  return (
    <>
      <Banner
        icon={<Icon><rect x="2.5" y="6" width="19" height="12" rx="2.5" /><circle cx="7.5" cy="12" r="2" /><circle cx="16" cy="10.5" r="1.2" /><circle cx="18.2" cy="13.5" r="1.2" /></Icon>}
        title="HUD Settings"
        text="Pick how many fingers you play with, see where each button goes, then set it up in CODM."
        label="Layouts"
        count="3"
        sub="2, 3 and 4 fingers"
      />
      <div className="cb-tabs" role="tablist" aria-label="Fingers">
        {COUNTS.map(n => <button key={n} type="button" role="tab" aria-selected={n === count} onClick={() => choose(n)}>{LAYOUTS[n].tab}</button>)}
      </div>

      <section className="ct-sec" aria-labelledby="hdLayout">
        <header className="ct-head">
          <h2 className="ct-title" id="hdLayout">{l.name}</h2>
          <p className="ct-sub">{l.text}</p>
        </header>
        <div className="hd-wrap">
          <div className="cc-box hd-screen"><Phone buttons={l.buttons} /></div>
          <div className="cc-box hd-legend">
            <span className="cc-label">Who presses what</span>
            <ul>
              {used.map(f => (
                <li key={f}><i className={'hd-dot hd-' + f} aria-hidden="true"></i><b>{FINGERS[f]}</b><span>{[...(f === 'rt' ? ['Aim by swiping'] : []), ...l.buttons.filter(b => b.finger === f).map(b => (b.name === 'Move' ? 'Move with the joystick' : b.name))].join(', ')}</span></li>
              ))}
            </ul>
            <p className="cc-fmt-note">{l.mode}</p>
          </div>
        </div>
      </section>

      <p className="ct-note"><b>Starting point</b><span>These are the layouts most players start from, not settings from the game. Move the buttons until they sit under your fingers on your own phone.</span></p>

      <section className="ct-sec" aria-labelledby="hdFire">
        <header className="ct-head">
          <h2 className="ct-title" id="hdFire">Simple or Advanced fire</h2>
          <p className="ct-sub">You switch between them in Settings, under Controls.</p>
        </header>
        <div className="hd-modes">
          {MODES.map(m => (
            <div key={m.name} className="cc-box">
              <h3>{m.name}</h3>
              <p>{m.text}</p>
              <p className="hd-best">{m.best}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ct-sec ct-sec--last" aria-labelledby="hdHow">
        <header className="ct-head">
          <h2 className="ct-title" id="hdHow">Set it up in CODM</h2>
          <p className="ct-sub">Custom Layout is a practice screen where you move every button yourself. Left-handed? Swap the sides: joystick on the right, fire button on the left.</p>
        </header>
        <ol className="ct-steps">
          <li>In the lobby, open Settings, go to Controls and pick Simple or Advanced fire mode.</li>
          <li>Tap Custom Layout. Drag each button where the picture above puts it, and change its size and how see-through it is.</li>
          <li>Save, then try it in a practice match before you play ranked.</li>
        </ol>
      </section>
    </>
  );
}
