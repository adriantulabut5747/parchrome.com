// /call-of-duty-mobile/tools: the Tools tab's group page. One card per tool in game-nav.json's Tools
// group (a tool not built yet = a "Soon" card, no link), then the outside websites we use.
import type { ReactNode } from 'react';
import { Banner, Icon } from './Banner';
import { u } from './util';

interface Card { href?: string; name: string; text: string; art: ReactNode }

const TOOLS: Card[] = [
  { href: '/call-of-duty-mobile/bot-checker', name: 'Bot Checker', text: "Type a name from your lobby and see if it's a known bot.", art: <><rect x="4" y="8" width="16" height="11" rx="2" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /></> },
  { href: '/call-of-duty-mobile/color-codes', name: 'Color Codes', text: 'Pick a colour, type your name, copy the code.', art: <><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.9-.7-1.3-.7-2.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.6 17 3 12 3z" /><path d="M7.5 11h.01M10 7h.01M15 7.5h.01" /></> },
  { href: '/call-of-duty-mobile/gun-stats', name: 'Gun Stats', text: 'Damage, fire rate and time to kill for every gun, side by side.', art: <><circle cx="12" cy="12" r="7" /><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" /><circle cx="12" cy="12" r="1.5" /></> },
  { href: '/call-of-duty-mobile/season', name: 'Season Countdown', text: "When the season ends, its dates and what's in it.", art: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="M12 13.5v2.5l1.6 1" /></> },
  { href: '/call-of-duty-mobile/sensitivity', name: 'Sensitivity', text: 'Tune camera, firing and gyroscope, then share it as a code.', art: <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></> },
  { href: '/call-of-duty-mobile/hud-settings', name: 'HUD Settings', text: 'Two, three and four finger layouts, and which fire mode to use.', art: <><rect x="2.5" y="6" width="19" height="12" rx="2.5" /><circle cx="7.5" cy="12" r="2" /><circle cx="16" cy="10.5" r="1.2" /><circle cx="18.2" cy="13.5" r="1.2" /></> },
];

const SITES = [
  { href: 'https://www.callofduty.com/mobile', domain: 'callofduty.com', name: 'Call of Duty: Mobile', text: 'The official site: news, seasons and patch notes.' },
  { href: 'https://codm.garena.com/', domain: 'codm.garena.com', name: 'Garena CODM', text: "Garena's version of the game for Southeast Asia." },
  { href: 'https://www.gameloop.com/', domain: 'gameloop.com', name: 'GameLoop', text: 'The official emulator for playing CODM on PC.' },
  { href: 'https://callofduty.fandom.com/wiki/Call_of_Duty:_Mobile', domain: 'callofduty.fandom.com', name: 'Call of Duty Wiki', text: 'Every weapon, map and mode, written by players.' },
  { href: 'https://liquipedia.net/callofduty/Call_of_Duty_Mobile_World_Championship/2026', domain: 'liquipedia.net', name: 'Liquipedia', text: 'Esports results, teams and the World Championship.' },
];

export function Tools() {
  const live = TOOLS.filter(t => t.href).length;
  const soon = TOOLS.length - live;
  return (
    <>
      <Banner
        icon={<Icon><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" /></Icon>}
        title="CODM Tools"
        text="The Call of Duty: Mobile tools we built, plus the outside websites we use."
        label="Tools"
        count={live + ' live'}
        sub={soon ? soon + ' coming' : 'all live'}
      />
      <section className="ct-sec" aria-labelledby="ctOwn">
        <header className="ct-head">
          <h2 className="ct-title" id="ctOwn">Parchrome tools</h2>
          <p className="ct-sub">Made by Parchrome for CODM. They open right here on the site.</p>
        </header>
        <div className="ct-grid">
          {TOOLS.map(t => {
            const inner = (
              <>
                <span><b>{t.name}</b><span>{t.text}</span></span>
                <span className="ct-art" aria-hidden="true"><svg viewBox="0 0 24 24">{t.art}</svg></span>
              </>
            );
            return t.href
              ? <a key={t.name} className="ct-card" href={u(t.href)}>{inner}</a>
              : <div key={t.name} className="ct-card ct-card--soon"><span className="ct-tag">Soon</span>{inner}</div>;
          })}
        </div>
      </section>
      <section className="ct-sec ct-sec--last" aria-labelledby="ctExt">
        <header className="ct-head">
          <h2 className="ct-title" id="ctExt">Outside websites</h2>
          <p className="ct-sub">Made and run by other people. Parchrome doesn't own or control these sites. Each one opens in a new tab.</p>
        </header>
        <div className="ct-sites">
          {SITES.map(s => (
            <a key={s.name} className="ct-site" href={s.href} target="_blank" rel="noopener">
              <span className="ct-fav"><img src={`https://www.google.com/s2/favicons?domain=${s.domain}&sz=64`} alt="" loading="lazy" /></span>
              <span><b>{s.name}</b><small>{s.domain}</small><span>{s.text}</span></span>
              <svg className="ct-out" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
