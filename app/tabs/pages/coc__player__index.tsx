// /coc/player/: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

import '~/shell/page-banner.css';
import '~/sections/coc/tracker.css';
import '~/sections/coc/tracker/record.css';

export function Body() {
  return (
    <>
      <div className="coc-content">
        {/* Every /coc/player/<TAG> address is served by this one page. coc-tracker.wire.ts reads the tag from the address and
            sections/coc/tracker/player.ts draws it here. */}
        <div id="ptProfile" className="tk" />
        {/* Lower sections: the clan card and the FAQ, on the page's own flat
                     background (no panel or divider since Oct 2026; the live events moved
                     to the red band above the footer). Styles: .t18-lower in th-layouts.css. */}
        <div className="t18-lower" />
      </div>
    </>
  );
}

export function Extras() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="heartActiveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd36b" />
            <stop offset=".55" stopColor="#ff8a3d" />
            <stop offset="1" stopColor="#e2531f" />
          </linearGradient>
        </defs>
      </svg>
    </>
  );
}
