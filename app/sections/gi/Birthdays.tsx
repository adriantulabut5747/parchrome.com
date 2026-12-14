import { More } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Birthdays.wire';

export function Birthdays() {
  return (
    <Wired className="gi gi--klee bd" wire={wire}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css). Its art = the next five birthdays' wish cards, fanned like the
               Characters header, each with its date (genshin-birthdays.js "HEADER"). Icon = a drawn cake. */}
          <header className="gi-tb bd-tb">
            <div className="gi-tb-art bd-fan" id="bdFan" aria-hidden="true">
              {GK1}
            </div>
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/birthdays.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Character{' '}
                  <em>birthdays</em>
                </h1>
                <p className="gi-tb-desc">Every character's birthday on one calendar, who's next, the letter they send you, and what they say on yours.</p>
                <ul className="gi-tb-facts" id="bdFacts">
                  {GK2}
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="bdKlee">
                <Swap wait={GK3} own={'Klee is checking whose birthday is next…'} />
              </span>
            </p>
          </div>
          {/* Add to calendar + server. "Today" follows the server's 04:00 reset (GI.gameDay). */}
          <div className="gi-bar bd-bar">
            <div className="bd-bar-r">
              <a className="gi-key" href="#calendar">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
                  <path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
                </svg>
                Add to calendar
              </a>
              {' '}
              <div className="gi-tray gi-tray--sm" id="bdServer" role="tablist" aria-label="Server">
                <button type="button" className="gi-tab" data-server="asia" role="tab">Asia</button>
                {' '}
                <button type="button" className="gi-tab" data-server="america" role="tab">NA</button>
                {' '}
                <button type="button" className="gi-tab" data-server="europe" role="tab">EU</button>
              </div>
            </div>
          </div>
          {/* SPOTLIGHT: one character (today's birthday, else the next one; any face on the page swaps it, ?c=<slug>).
               Left = their wish card on their namecard; middle = who they are + countdown; right = the drawn
               letter (their newest birthday mail from the wiki: envelope, our red wax seal) and its gifts.
               Fixed height: the letter scrolls inside, so switching never moves the page. */}
          <section className="bd-spot-wrap" id="spotlight" aria-label="Birthday spotlight">
            <div className="gi-box bd-spot" id="bdSpot" data-gk-style="--gi-el: #b48ef0">
              {GK4}
            </div>
            <div className="gi-tray bd-next" id="bdNext" role="group" aria-label="Coming up">
              {GK5}
            </div>
          </section>
          {/* THE YEAR: the drawn ring (every birthday a dot in its element's colour, today's hand) + the 12
               months as calendars (phones: one month at a time, picked in the tray). Filters dim faces instead
               of removing them, so nothing changes height. */}
          <section className="gi-sec" id="year" aria-labelledby="bdYearT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="bdYearT">
                  The{' '}
                  <em>year.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Every birthday on one calendar. Tap a face and Klee puts it in the spotlight!</span>
              </p>
            </div>
            {/* Filters: one labelled tray each. Phones fold them behind the Filters key (bdFKey). */}
            <div className="bd-filters">
              <button type="button" className="gi-key bd-fkey" id="bdFKey" aria-expanded="false" aria-controls="bdFRows">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                  <circle cx="16" cy="7" r="2" />
                  <circle cx="10" cy="17" r="2" />
                </svg>
                Filters
                <b id="bdFN" hidden />
              </button>
              {' '}
              <div className="bd-frows" id="bdFRows">
                <div className="bd-frow">
                  <span className="gi-label">Element</span>
                  <div className="gi-tray gi-tray--sm" id="bdEl" role="group" aria-label="Element">
                    {GK6}
                  </div>
                </div>
                <div className="bd-frow">
                  <span className="gi-label">Nation</span>
                  <div className="gi-tray gi-tray--sm" id="bdNat" role="group" aria-label="Nation">
                    {GK7}
                  </div>
                </div>
                <div className="bd-frow">
                  <span className="gi-label">Rarity</span>
                  <div className="gi-tray gi-tray--sm" id="bdRar" role="group" aria-label="Rarity">
                    {GK8}
                  </div>
                </div>
              </div>
              <p className="bd-count">
                <span id="bdCount" aria-live="polite">
                  {GK9}
                </span>
                <button type="button" className="bd-clear" id="bdClear" hidden>Clear filters</button>
              </p>
            </div>
            <div className="bd-year">
              <div className="gi-box bd-ring-box">
                <div className="bd-ring" id="bdRing">
                  {GK10}
                </div>
              </div>
              <div className="bd-cal">
                <div className="gi-tray gi-tray--sm bd-mtabs" id="bdMTabs" role="tablist" aria-label="Month" />
                <div className="bd-months" id="bdMonths">
                  {GK11}
                </div>
              </div>
            </div>
          </section>
          {/* YOUR BIRTHDAY: month + day (localStorage gi-bday, try/catch). Who shares it, who's closest, the
               countdown, then every character's "Birthday" voice line (yatta avatarFetter) as a swipe row. */}
          <section className="gi-sec" id="you" aria-labelledby="bdYouT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="bdYouT">
                  Your{' '}
                  <em>birthday.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Tell Klee your birthday! She shows who shares it and what everyone says to you on the day.</span>
              </p>
            </div>
            <div className="gi-box bd-you">
              <div className="bd-you-pick">
                <span className="gi-label">Your birthday</span>
                {' '}
                <div className="bd-you-row">
                  <label className="bd-sel">
                    <span className="gi-vh">Month</span>
                    <select id="bdYouM">
                      {GK12}
                    </select>
                  </label>
                  {' '}
                  <label className="bd-sel bd-sel--d">
                    <span className="gi-vh">Day</span>
                    <select id="bdYouD">
                      {GK13}
                    </select>
                  </label>
                </div>
                <p className="bd-you-note">Saved on this device only.</p>
              </div>
              <div className="bd-you-out" id="bdYouOut">
                {GK14}
              </div>
            </div>
            <div className="bd-lines-head">
              <div>
                <span className="gi-label">On your birthday</span>
                <p className="bd-lines-sub">Their "Birthday" voice line, word for word.</p>
              </div>
              <div className="gi-acts">
                <label className="lb-search bd-find" htmlFor="bdQ">
                  <span className="gi-vh">Find a character</span>
                  {' '}
                  <input id="bdQ" className="lb-search-input" type="search" placeholder="Find a character" autoComplete="off" spellCheck="false" />
                  {' '}
                  <span className="lb-search-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                      <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </span>
                </label>
                {' '}
                <button type="button" className="gi-key gi-arrow" data-dir="-1" aria-label="Scroll left">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="gi-key gi-arrow" data-dir="1" aria-label="Scroll right">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="bd-lines" id="bdLines">
              {GK15}
            </div>
          </section>
          {/* FACTS: counted from the feed, nothing typed in. Months as bars, nations, shared days, the longest
               wait, and your characters (Daily domains' gi-farm-mine list). */}
          <section className="gi-sec" id="facts" aria-labelledby="bdFactsT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="bdFactsT">
                  By the{' '}
                  <em>numbers.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee counted every birthday in the roster!</span>
              </p>
            </div>
            <div className="bd-facts" id="bdFactGrid">
              {GK16}
            </div>
          </section>
          {/* ADD TO CALENDAR: a yearly-repeating .ics file, made in the browser (no server). */}
          <section className="gi-sec" id="calendar" aria-labelledby="bdIcsT">
            <div className="gi-box bd-ics">
              <div className="bd-ics-art" id="bdIcsArt" aria-hidden="true">
                {GK17}
              </div>
              <div className="bd-ics-copy">
                <h2 className="gi-title" id="bdIcsT">
                  Never miss{' '}
                  <em>one.</em>
                </h2>
                <p>A calendar file with every birthday, repeating each year. Open it with Apple Calendar or Outlook, or import it in Google Calendar (Settings, Import & export).</p>
                <div className="bd-ics-keys" id="bdIcsKeys">
                  <button type="button" className="gi-key gi-key--red" data-ics="all">All birthdays</button>
                  {' '}
                  <button type="button" className="gi-key" data-ics="mine" hidden>Only my characters</button>
                  {' '}
                  <button type="button" className="gi-key" data-ics="shown" hidden>Only the filtered ones</button>
                </div>
              </div>
            </div>
          </section>
          {/* HOW BIRTHDAYS WORK: static, hand-written (Oct 24 2026). Adrian to fact-check every line. */}
          <section className="gi-sec" id="how" aria-labelledby="bdHowT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="bdHowT">
                  How birthdays{' '}
                  <em>work.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>What happens in the game on someone’s birthday. Klee loves the gifts!</span>
              </p>
            </div>
            <div className="gi-tips">
              <ul className="gi-box">
                <li>
                  <b>They write to you</b>
                  <p>On a character's birthday, a letter from them arrives in your in-game mail, with gifts attached.</p>
                </li>
                <li>
                  <b>Gifts come with the letter</b>
                  <p>Often their special dish or something they made, plus a few materials. The letter in the spotlight lists this year's real attachments.</p>
                </li>
                <li>
                  <b>The day starts at the daily reset</b>
                  <p>Birthdays follow the server's 04:00 reset, like commissions, so Asia, America and Europe flip at different hours.</p>
                </li>
                <li>
                  <b>Claim the gifts in time</b>
                  <p>Mail expires. Star a letter to keep it in your Collected Mail after the gifts are claimed.</p>
                </li>
                <li>
                  <b>Set your own in your profile</b>
                  <p>Pick your birthday in the Paimon Menu profile and you get a letter of your own on the day.</p>
                </li>
                <li>
                  <b>A new drawing every year</b>
                  <p>HoYoverse posts official birthday art for the character each year on HoYoLAB and the game's socials.</p>
                </li>
              </ul>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the page's notes and "how it works" box. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="bdQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="bdQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee never forgets a birthday (Jean reminds her)! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why isn’t the Traveler on the calendar?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The Traveler’s birthday is the one you set in your profile, so it’s different for every player.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why doesn’t “today” match my clock?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Birthdays follow the server’s 04:00 reset, like commissions. Pick your server and the page follows its day.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/birthdays.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Which year’s letter is shown?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Each character’s newest birthday letter. Older years are on the Genshin Impact Wiki.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/farm.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">What are the red dots?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Your characters: the ones you picked on Daily domains. Their birthdays get a red dot, and the calendar file can hold only theirs.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/birthdays">
            <a className="gi-box gi-card" href="/genshin-impact/characters">
              <div>
                <b>All characters</b>
                <p>Every playable character, by nation or newest first.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/farm">
              <div>
                <b>Daily domains</b>
                <p>Pick your characters there and this page marks their birthdays too.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">"Today" follows the server you pick: the game day starts at 04:00 server time. The Traveler's birthday is the one you set, so they aren't on the calendar. Each letter is the character's newest birthday mail; older years are on the wiki.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Birthdays, profiles, namecards and voice lines: Project Amber (gi.yatta.moe). Birthday letters: the Genshin Impact Wiki (Fandom, CC BY-SA). Checked every three hours.</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <span className="bd-fan-card" style={{ "--gi-el": "#5fd3b4" } as React.CSSProperties} data-gk="" inert>
    <img width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    <b>Nov 26</b>
  </span>
  <span className="bd-fan-card" style={{ "--gi-el": "#98d8f0" } as React.CSSProperties} data-gk="" inert>
    <img width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    <b>Nov 23</b>
  </span>
  <span className="bd-fan-card" style={{ "--gi-el": "#5fd3b4" } as React.CSSProperties} data-gk="" inert>
    <img width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    <b>Nov 20</b>
  </span>
  <span className="bd-fan-card" style={{ "--gi-el": "#b48ef0" } as React.CSSProperties} data-gk="" inert>
    <img width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    <b>Nov 20</b>
  </span>
  <span className="bd-fan-card" style={{ "--gi-el": "#b48ef0" } as React.CSSProperties} data-gk="" inert>
    <img width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    <b>Nov 15</b>
  </span>
</>
);
const GK2 = (
<>
  <li data-gk="" inert>
    <b>No birthday</b>
    today
  </li>
  <li data-gk="" inert>
    Next{' '}
    <b>Varesa</b>
    Tomorrow
  </li>
  <li data-gk="" inert>
    <b>120</b>
    birthdays
  </li>
  <li data-gk="" inert>
    <b>9</b>
    in November
  </li>
  <li data-gk="" inert>
    Busiest{' '}
    <b>March</b>
    (13)
  </li>
</>
);
const GK3 = (
<>
  <span>Varesa's birthday is tomorrow! Klee is already making a card.</span>
</>
);
const GK4 = (
<>
  <div className="bd-s-art" aria-hidden="true" data-gk="" inert>
    <i className="bd-s-card" />
    <img className="bd-s-strip" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
  </div>
  <div className="bd-s-info" data-gk="" inert>
    <p className="gi-eyebrow bd-s-eye">Birthday tomorrow</p>
    <h2 className="bd-s-name" style={{ lineHeight: "51px", height: "51px" }}>Varesa</h2>
    <p className="bd-s-title">
      Strength in Serenity
      <span className="gi-rarity">★★★★★</span>
    </p>
    <p className="bd-s-date">
      <b>November 15</b>
      <span>Sunday this year · Tomorrow</span>
    </p>
    <dl className="bd-s-facts">
      <div>
        <dt>Nation</dt>
        <dd>
          <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <span>Natlan</span>
        </dd>
      </div>
      <div>
        <dt>Element</dt>
        <dd>
          <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <span>Electro</span>
        </dd>
      </div>
      <div>
        <dt>Constellation</dt>
        <dd>
          <span>Mascara Luctatori</span>
        </dd>
      </div>
      <div>
        <dt>Affiliation</dt>
        <dd>
          <span>Teteocan</span>
        </dd>
      </div>
      <div>
        <dt>Special dish</dt>
        <dd>
          <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          <span>Mt. Mushroom (For One)</span>
        </dd>
      </div>
      <div>
        <dt>Namecard</dt>
        <dd>
          <span>Powerhouse</span>
        </dd>
      </div>
    </dl>
    <div className="bd-s-count">
      <span className="gi-label">Starts in</span>
      <div className="gi-clock-units" data-bd-count="1794686400">
        <span>
          <b>0</b>
          <small>d</small>
        </span>
        <span>
          <b>14</b>
          <small>h</small>
        </span>
        <span>
          <b>16</b>
          <small>m</small>
        </span>
        <span>
          <b>18</b>
          <small>s</small>
        </span>
      </div>
    </div>
    <div className="bd-s-keys">
      <a className="gi-key">Character page</a>
      {' '}
      <button type="button" className="gi-key" data-copy="http://127.0.0.1:8767/genshin-impact/birthdays?c=varesa">
        <svg viewBox="0 0 24 24" aria-hidden="true" />
        <span>Copy</span>
      </button>
      {' '}
      <button type="button" className="gi-key" data-ics="one:10000111">
        <svg viewBox="0 0 24 24" aria-hidden="true" />
        Add to calendar
      </button>
    </div>
  </div>
  <div className="bd-s-mail" data-gk="" inert>
    <svg className="bd-env" viewBox="0 0 100 100" aria-hidden="true" />
    {' '}
    <img className="bd-seal-ic" width="30" height="30" aria-hidden="true" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    {' '}
    <article className="bd-letter">
      <header className="bd-l-head">
        <span className="gi-label">Birthday mail · 2025</span>
        <h3>Let's Eat to Our Hearts' Content!</h3>
        <p>
          From{' '}
          <b>Varesa</b>
        </p>
      </header>
      <div className="bd-l-text">
        <p>Even though Mom and Dad said I could sleep in today, I feel like the more important the day is, the more I should push myself. Now that I'm a year older, I want to give them even less to worry about.</p>
        <p>You know, I was already in the orchard before the sun came up! I turned the soil, did the watering, and the harvesting... I did it all myself! I even wiped down the delivery crates and stacked them nice and neat.</p>
        <p>You know what? Work really does make you feel fulfilled inside, and now it's time to fill my stomach too! I got a birthday feast from Uncle Atolli for 200 people. Come join us! Heroes like you burn tons of energy in battle, so don't hold back and eat as much as you want! And if there isn't enough food, I can always get more!</p>
        <p>Hehe, my stomach's already growling... Maybe I should just start eating while I wait?</p>
        <p className="bd-l-sign">Varesa</p>
      </div>
      {' '}
      <button type="button" className="bd-l-more" data-more="" aria-expanded="false">See more</button>
      {' '}
      <footer className="bd-l-gifts">
        <span className="gi-label">Attached</span>
        <div>
          <span className="bd-gift">
            <span className="gi-tile r3">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
            <b />
            <small>Guide to Conflict</small>
          </span>
          <span className="bd-gift">
            <span className="gi-tile r3">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
            <b />
            <small>Mt. Mushroom (For One)</small>
          </span>
        </div>
      </footer>
    </article>
  </div>
</>
);
const GK5 = (
<>
  <button type="button" className="bd-nx is-on" data-c="10000111" aria-pressed="true" style={{ "--gi-el": "#b48ef0" } as React.CSSProperties} data-gk="" inert>
    <span className="gi-tile r5">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <span className="bd-nx-t">
      <b>Varesa</b>
      <small>Nov 15</small>
    </span>
    <span className="bd-nx-in">1d</span>
  </button>
  <button type="button" className="bd-nx" data-c="10000042" aria-pressed="false" style={{ "--gi-el": "#b48ef0" } as React.CSSProperties} data-gk="" inert>
    <span className="gi-tile r5">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <span className="bd-nx-t">
      <b>Keqing</b>
      <small>Nov 20</small>
    </span>
    <span className="bd-nx-in">6d</span>
  </button>
  <button type="button" className="bd-nx" data-c="10000132" aria-pressed="false" style={{ "--gi-el": "#5fd3b4" } as React.CSSProperties} data-gk="" inert>
    <span className="gi-tile r4">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <span className="bd-nx-t">
      <b>Prune</b>
      <small>Nov 20</small>
    </span>
    <span className="bd-nx-in">6d</span>
  </button>
  <button type="button" className="bd-nx" data-c="10000086" aria-pressed="false" style={{ "--gi-el": "#98d8f0" } as React.CSSProperties} data-gk="" inert>
    <span className="gi-tile r5">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <span className="bd-nx-t">
      <b>Wriothesley</b>
      <small>Nov 23</small>
    </span>
    <span className="bd-nx-in">9d</span>
  </button>
  <button type="button" className="bd-nx" data-c="10000043" aria-pressed="false" style={{ "--gi-el": "#5fd3b4" } as React.CSSProperties} data-gk="" inert>
    <span className="gi-tile r4">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <span className="bd-nx-t">
      <b>Sucrose</b>
      <small>Nov 26</small>
    </span>
    <span className="bd-nx-in">12d</span>
  </button>
  <button type="button" className="bd-nx" data-c="10000015" aria-pressed="false" style={{ "--gi-el": "#98d8f0" } as React.CSSProperties} data-gk="" inert>
    <span className="gi-tile r4">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <span className="bd-nx-t">
      <b>Kaeya</b>
      <small>Nov 30</small>
    </span>
    <span className="bd-nx-in">16d</span>
  </button>
  <button type="button" className="bd-nx" data-c="10000037" aria-pressed="false" style={{ "--gi-el": "#98d8f0" } as React.CSSProperties} data-gk="" inert>
    <span className="gi-tile r5">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <span className="bd-nx-t">
      <b>Ganyu</b>
      <small>Dec 2</small>
    </span>
    <span className="bd-nx-in">18d</span>
  </button>
</>
);
const GK6 = (
<>
  <button type="button" className="gi-tab active" data-f="el" data-v="" aria-pressed="true" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-f="el" data-v="Pyro" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="el" data-v="Hydro" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="el" data-v="Anemo" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="el" data-v="Electro" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="el" data-v="Dendro" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="el" data-v="Cryo" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="el" data-v="Geo" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
</>
);
const GK7 = (
<>
  <button type="button" className="gi-tab active" data-f="nation" data-v="" aria-pressed="true" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-f="nation" data-v="Mondstadt" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="nation" data-v="Liyue" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="nation" data-v="Inazuma" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="nation" data-v="Sumeru" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="nation" data-v="Fontaine" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="nation" data-v="Natlan" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="nation" data-v="Nod-Krai" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-f="nation" data-v="Snezhnaya" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
</>
);
const GK8 = (
<>
  <button type="button" className="gi-tab active" data-f="r" data-v="0" aria-pressed="true" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-f="r" data-v="5" aria-pressed="false" data-gk="" inert>5★</button>
  <button type="button" className="gi-tab" data-f="r" data-v="4" aria-pressed="false" data-gk="" inert>4★</button>
</>
);
const GK9 = (
<>
  <b data-gk="" inert>120</b>
  <span data-gk="" inert>characters</span>
</>
);
const GK10 = (
<>
  <svg viewBox="0 0 600 600" aria-hidden="true" data-gk="" {...{ inert: true }} />
  <div className="bd-ring-mid" data-gk="" inert>
    <span className="gi-tile r5">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <b>Varesa</b>
    <span>November 15</span>
    <small>Tomorrow</small>
  </div>
  <ul className="bd-ring-key" data-gk="" inert>
    <li style={{ "--gi-el": "#ef8a4c" } as React.CSSProperties}>
      <i />
      Pyro
      <b>18</b>
    </li>
    <li style={{ "--gi-el": "#4cb8ef" } as React.CSSProperties}>
      <i />
      Hydro
      <b>17</b>
    </li>
    <li style={{ "--gi-el": "#5fd3b4" } as React.CSSProperties}>
      <i />
      Anemo
      <b>19</b>
    </li>
    <li style={{ "--gi-el": "#b48ef0" } as React.CSSProperties}>
      <i />
      Electro
      <b>19</b>
    </li>
    <li style={{ "--gi-el": "#a5c83b" } as React.CSSProperties}>
      <i />
      Dendro
      <b>12</b>
    </li>
    <li style={{ "--gi-el": "#98d8f0" } as React.CSSProperties}>
      <i />
      Cryo
      <b>21</b>
    </li>
    <li style={{ "--gi-el": "#efc35e" } as React.CSSProperties}>
      <i />
      Geo
      <b>14</b>
    </li>
  </ul>
</>
);
const GK11 = (
<>
  <article className="gi-box bd-month" data-m="0" role="tabpanel" data-gk="" inert>
    <header>
      <h3>January</h3>
      <span>11 birthdays</span>
    </header>
    <div className="bd-wk" aria-hidden="true">
      <span>M</span>
      <span>T</span>
      <span>W</span>
      <span>T</span>
      <span>F</span>
      <span>S</span>
      <span>S</span>
    </div>
    <div className="bd-grid">
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <div className="bd-day is-past">
        <span className="bd-dn">1</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">2</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">3</span>
        <button type="button" className="bd-face" data-c="10000075">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">4</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">5</span>
        <button type="button" className="bd-face" data-c="10000124">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">6</span>
        <button type="button" className="bd-face" data-c="10000108">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">7</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">8</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">9</span>
        <button type="button" className="bd-face" data-c="10000050">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">10</span>
        <button type="button" className="bd-face" data-c="10000090">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">11</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">12</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">13</span>
        <button type="button" className="bd-face" data-c="10000133">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">14</span>
        <button type="button" className="bd-face" data-c="10000125">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">15</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">16</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">17</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">18</span>
        <button type="button" className="bd-face" data-c="10000039">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">19</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">20</span>
        <button type="button" className="bd-face" data-c="10000107">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">21</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">22</span>
        <button type="button" className="bd-face" data-c="10000061">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">23</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">24</span>
        <button type="button" className="bd-face" data-c="10000045">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">25</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">26</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">27</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">28</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">29</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">30</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">31</span>
      </div>
      <span className="bd-pad" />
    </div>
  </article>
  <article className="gi-box bd-month" data-m="1" role="tabpanel" data-gk="" inert>
    <header>
      <h3>February</h3>
      <span>10 birthdays</span>
    </header>
    <div className="bd-wk" aria-hidden="true">
      <span>M</span>
      <span>T</span>
      <span>W</span>
      <span>T</span>
      <span>F</span>
      <span>S</span>
      <span>S</span>
    </div>
    <div className="bd-grid">
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <div className="bd-day is-past">
        <span className="bd-dn">1</span>
      </div>
      <div className="bd-day has-b is-two is-past">
        <span className="bd-dn">2</span>
        <button type="button" className="bd-face" data-c="10000083">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
        <button type="button" className="bd-face" data-c="10000084">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">3</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">4</span>
        <button type="button" className="bd-face" data-c="10000143">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">5</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">6</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">7</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">8</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">9</span>
        <button type="button" className="bd-face" data-c="10000148">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">10</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">11</span>
        <button type="button" className="bd-face" data-c="10000078">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">12</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">13</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">14</span>
        <button type="button" className="bd-face" data-c="10000024">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">15</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">16</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">17</span>
        <button type="button" className="bd-face" data-c="10000128">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">18</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">19</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">20</span>
        <button type="button" className="bd-face" data-c="10000150">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">21</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">22</span>
        <button type="button" className="bd-face" data-c="10000054">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">23</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">24</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">25</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">26</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">27</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">28</span>
        <button type="button" className="bd-face" data-c="10000032">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <span className="bd-pad" />
    </div>
  </article>
  <article className="gi-box bd-month" data-m="2" role="tabpanel" data-gk="" inert>
    <header>
      <h3>March</h3>
      <span>13 birthdays</span>
    </header>
    <div className="bd-wk" aria-hidden="true">
      <span>M</span>
      <span>T</span>
      <span>W</span>
      <span>T</span>
      <span>F</span>
      <span>S</span>
      <span>S</span>
    </div>
    <div className="bd-grid">
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <div className="bd-day has-b is-past">
        <span className="bd-dn">1</span>
        <button type="button" className="bd-face" data-c="10000119">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">2</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">3</span>
        <button type="button" className="bd-face" data-c="10000035">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">4</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">5</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">6</span>
        <button type="button" className="bd-face" data-c="10000077">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">7</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">8</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">9</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">10</span>
        <button type="button" className="bd-face" data-c="10000063">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">11</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">12</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">13</span>
        <button type="button" className="bd-face" data-c="10000103">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day has-b is-two is-past">
        <span className="bd-dn">14</span>
        <button type="button" className="bd-face" data-c="10000123">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
        <button type="button" className="bd-face" data-c="10000003">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">15</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">16</span>
        <button type="button" className="bd-face" data-c="10000109">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">17</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">18</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">19</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">20</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">21</span>
        <button type="button" className="bd-face" data-c="10000034">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">22</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">23</span>
        <button type="button" className="bd-face" data-c="10000113">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">24</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">25</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">26</span>
        <button type="button" className="bd-face" data-c="10000066">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">27</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">28</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">29</span>
        <button type="button" className="bd-face" data-c="10000140">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">30</span>
        <button type="button" className="bd-face" data-c="10000095">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">31</span>
      </div>
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
    </div>
  </article>
  <article className="gi-box bd-month" data-m="3" role="tabpanel" data-gk="" inert>
    <header>
      <h3>April</h3>
      <span>11 birthdays</span>
    </header>
    <div className="bd-wk" aria-hidden="true">
      <span>M</span>
      <span>T</span>
      <span>W</span>
      <span>T</span>
      <span>F</span>
      <span>S</span>
      <span>S</span>
    </div>
    <div className="bd-grid">
      <span className="bd-pad" />
      <span className="bd-pad" />
      <div className="bd-day is-past">
        <span className="bd-dn">1</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">2</span>
        <button type="button" className="bd-face" data-c="10000116">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">3</span>
        <button type="button" className="bd-face" data-c="10000129">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">4</span>
        <button type="button" className="bd-face" data-c="10000062">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">5</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">6</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">7</span>
        <button type="button" className="bd-face" data-c="10000079">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">8</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">9</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">10</span>
        <button type="button" className="bd-face" data-c="10000088">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">11</span>
        <button type="button" className="bd-face" data-c="10000093">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">12</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">13</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">14</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">15</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">16</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">17</span>
        <button type="button" className="bd-face" data-c="10000026">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">18</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">19</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">20</span>
        <button type="button" className="bd-face" data-c="10000060">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">21</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">22</span>
        <button type="button" className="bd-face" data-c="10000100">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">23</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">24</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">25</span>
        <button type="button" className="bd-face" data-c="10000082">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">26</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">27</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">28</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">29</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">30</span>
        <button type="button" className="bd-face" data-c="10000016">
          <span className="gi-tile r5">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
    </div>
  </article>
  <article className="gi-box bd-month" data-m="4" role="tabpanel" data-gk="" inert>
    <header>
      <h3>May</h3>
      <span>10 birthdays</span>
    </header>
    <div className="bd-wk" aria-hidden="true">
      <span>M</span>
      <span>T</span>
      <span>W</span>
      <span>T</span>
      <span>F</span>
      <span>S</span>
      <span>S</span>
    </div>
    <div className="bd-grid">
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <span className="bd-pad" />
      <div className="bd-day is-past">
        <span className="bd-dn">1</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">2</span>
      </div>
      <div className="bd-day has-b is-past">
        <span className="bd-dn">3</span>
        <button type="button" className="bd-face" data-c="10000072">
          <span className="gi-tile r4">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </button>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">4</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">5</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn">6</span>
      </div>
      <div className="bd-day is-past">
        <span className="bd-dn" />
      </div>
    </div>
  </article>
</>
);
const GK12 = (
<>
  <option data-gk="" inert>Month</option>
  <option data-gk="" inert>January</option>
  <option data-gk="" inert>February</option>
</>
);
const GK13 = (
<>
  <option data-gk="" inert>Day</option>
  <option data-gk="" inert>1</option>
  <option data-gk="" inert>2</option>
</>
);
const GK14 = (
<>
  <div className="bd-you-empty" data-gk="" inert>
    <b>Pick your birthday</b>
    <p>See which characters share it, who's closest, and how long you've got.</p>
  </div>
</>
);
const GK15 = (
<>
  <figure className="gi-box bd-line" style={{ "--gi-el": "#4cb8ef" } as React.CSSProperties} data-gk="" inert>
    <blockquote>Looks like someone's waiting for an Aino surprise... Tada! Hehe, it's the Spinny Chanty Wishing Lantern! When you light the candle, it sings happy birthday and spins around. Isn't it fun? If you like it, then you have to play with me next year too! Oh, uh, now you gotta make a wish, and you gotta say it out loud so I can hear it! Whatever you wish for, Aino the genius can make it come true!</blockquote>
    <figcaption>
      <button type="button" className="bd-face" data-c="10000121">
        <span className="gi-tile r4">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <span>
        <b>Aino</b>
        <small>Born Sep 21</small>
      </span>
    </figcaption>
  </figure>
  <figure className="gi-box bd-line" style={{ "--gi-el": "#efc35e" } as React.CSSProperties} data-gk="" inert>
    <blockquote>Happy birthday. You look especially happy, would you mind if I sketched you? The capacity of our brains is limited, so we are bound to forget things. But when an image is transferred onto paper or canvas, the sketch becomes an extension of our memory. We can remember that past feeling when we later look at the sketch.</blockquote>
    <figcaption>
      <button type="button" className="bd-face" data-c="10000038">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <span>
        <b>Albedo</b>
        <small>Born Sep 13</small>
      </span>
    </figcaption>
  </figure>
  <figure className="gi-box bd-line" style={{ "--gi-el": "#a5c83b" } as React.CSSProperties} data-gk="" inert>
    <blockquote>Happy birthday. I've always thought people are a little too enthusiastic about celebrating the day they were born. Wouldn't it be better to apply all that enthusiasm towards their daily lives and improve their standards of living? But you seem to have done well for yourself. I didn't know what kind of gift to get, so I'll just set up a special application channel, reserved for your submissions alone.</blockquote>
    <figcaption>
      <button type="button" className="bd-face" data-c="10000078">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <span>
        <b>Alhaitham</b>
        <small>Born Feb 11</small>
      </span>
    </figcaption>
  </figure>
  <figure className="gi-box bd-line" style={{ "--gi-el": "#98d8f0" } as React.CSSProperties} data-gk="" inert>
    <blockquote>Never put much stock in birthdays. Where I come from, it's a time to celebrate your mother, not yourself. Even so, I wish you a, uh... happy day.</blockquote>
    <figcaption>
      <button type="button" className="bd-face" data-c="10000062">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <span>
        <b>Aloy</b>
        <small>Born Apr 4</small>
      </span>
    </figcaption>
  </figure>
</>
);
const GK16 = (
<>
  <div className="gi-box bd-f bd-f--months" data-gk="" inert>
    <span className="gi-label">Birthdays per month</span>
    <ol className="bd-bars">
      <li className="">
        <b>11</b>
        <i style={{ height: "84.6%" }} />
        <span>Jan</span>
      </li>
      <li className="">
        <b>10</b>
        <i style={{ height: "76.9%" }} />
        <span>Feb</span>
      </li>
      <li className="is-max">
        <b>13</b>
        <i style={{ height: "100.0%" }} />
        <span>Mar</span>
      </li>
      <li className="">
        <b>11</b>
        <i style={{ height: "84.6%" }} />
        <span>Apr</span>
      </li>
      <li className="">
        <b>10</b>
        <i style={{ height: "76.9%" }} />
        <span>May</span>
      </li>
      <li className="">
        <b>8</b>
        <i style={{ height: "61.5%" }} />
        <span>Jun</span>
      </li>
      <li className="">
        <b>9</b>
        <i style={{ height: "69.2%" }} />
        <span>Jul</span>
      </li>
      <li className="">
        <b>11</b>
        <i style={{ height: "84.6%" }} />
        <span>Aug</span>
      </li>
      <li className="">
        <b>9</b>
        <i style={{ height: "69.2%" }} />
        <span>Sep</span>
      </li>
      <li className="">
        <b>9</b>
        <i style={{ height: "69.2%" }} />
        <span>Oct</span>
      </li>
      <li className=" is-now">
        <b>9</b>
        <i style={{ height: "69.2%" }} />
        <span>Nov</span>
      </li>
      <li className="">
        <b>10</b>
        <i style={{ height: "76.9%" }} />
        <span>Dec</span>
      </li>
    </ol>
    <p>March is the busiest with 13; June the quietest with 8.</p>
  </div>
  <div className="gi-box bd-f" data-gk="" inert>
    <span className="gi-label">By nation</span>
    <ul className="bd-nats">
      <li>
        <img width="20" height="20" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span>Mondstadt</span>
        <i>
          <i style={{ width: "100.0%" }} />
        </i>
        <b>24</b>
      </li>
      <li>
        <img width="20" height="20" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span>Liyue</span>
        <i>
          <i style={{ width: "87.5%" }} />
        </i>
        <b>21</b>
      </li>
      <li>
        <img width="20" height="20" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span>Inazuma</span>
        <i>
          <i style={{ width: "70.8%" }} />
        </i>
        <b>17</b>
      </li>
      <li>
        <img width="20" height="20" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span>Sumeru</span>
        <i>
          <i style={{ width: "58.3%" }} />
        </i>
        <b>14</b>
      </li>
      <li>
        <img width="20" height="20" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span>Fontaine</span>
        <i>
          <i style={{ width: "54.2%" }} />
        </i>
        <b>13</b>
      </li>
      <li>
        <img width="20" height="20" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span>Natlan</span>
        <i>
          <i style={{ width: "45.8%" }} />
        </i>
        <b>11</b>
      </li>
      <li>
        <img width="20" height="20" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span>Nod-Krai</span>
        <i>
          <i style={{ width: "41.7%" }} />
        </i>
        <b>10</b>
      </li>
      <li>
        <img width="20" height="20" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <span>Snezhnaya</span>
        <i>
          <i style={{ width: "29.2%" }} />
        </i>
        <b>7</b>
      </li>
    </ul>
    <p>3 characters from outside the seven nations: Aloy, Nicole, Skirk.</p>
  </div>
</>
);
const GK17 = (
<>
  <div className="bd-page" style={{ "--gi-el": "#b48ef0" } as React.CSSProperties} data-gk="" inert>
    <span className="bd-page-m">November</span>
    <b className="bd-page-d">15</b>
    <span className="gi-tile r5">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    <span className="bd-page-n">Varesa</span>
  </div>
  <div className="bd-page bd-page--b" data-gk="" inert />
  <div className="bd-page bd-page--c" data-gk="" inert />
</>
);
