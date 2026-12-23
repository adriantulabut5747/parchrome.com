---
name: rate
description: Rate finished Parchrome work from 1 to 10 on phone and PC, list every flaw (each element, UI, UX, animation, textures, smoothness, responsiveness, fun, uniqueness, creativity, not looking AI-made), fix them all and rate again, over and over until it is 10/10. Use when Adrian runs /rate, and after any page, section or UI pass in Parchrome.
---

# /rate

Adrian's words (Dec 15, 2026):

> /rate is a skill, mark this down. It means once the output is done, rate it from 1 to 10 and mark all the flaws why it's below 9,
> like every element, UI, UX, animation, textures, smoothness, responsiveness, fun, uniqueness, creativity, not AI slopness.

> And if the ratings are below 10/10, fix all those flaws and try again, rate, if it's below 10 again, try again and again, endless loop
> until it's 10/10.

What to rate: the page, tab or section named after `/rate`; with none, whatever was last worked on. Rate it on the phone and on the PC
both: the site switches layout at 970/971 px (`app/styles/shell.css`), so each side is its own design.

## 1. Read

`README.md`: "Run it", "Parity tester", "Folders", and the part of "Where it stands" for the section you're rating.

## 2. Take the test

- Build and serve it: `npm run build && npm run preview` (http://127.0.0.1:4173). For a sub-path build, `BASE_PATH=/parchrome.com/`
  as in the README.
- Screenshots with playwright-core (`CHROMIUM_PATH`, as in `tests/parity/run.mjs`) at 2x: phone 390x844 with touch, a small phone
  360x640, 970 wide and 971 wide (both sides of the switch), tablet 1024x768, PC 1440x900. The full page, then every state: menus,
  sheets, popups, tabs, search open, hover (PC only), empty, loading and error.
- If the page exists on today's site, the same stills from parcore.com beside it, and `npm run test:parity -- all --only=<section>`.
- Animation and smoothness: stills mid-move (open, close, tab switch, scroll, drag), and a performance trace of each move and of a fast
  scroll. Note any dropped frame, jump, flash or layout shift.
- Look at the whole still first, then at crops at 2x or more of every element: each card, button, icon, picture, heading, list row,
  the bars, the footer, and where each pair of things meets. Never rate from the small picture alone.

## 3. Mark every flaw

For each: where (page, size, element), what, why it looks or feels wrong. Check all of these:

- Each element: misaligned, uneven spacing, wrong size, cut off, overlapping, text that wraps badly or spills, an icon that doesn't match
  the others, a missing state (hover, pressed, focus, disabled, empty, loading, error), a hover that looks like the selected state,
  a bar whose content doesn't line up with the page's content column, a badge or tag that squeezes the name it labels
  ("T… NEW"), a tooltip or menu clipped by its container's overflow, a keycap stretched by a flex rule meant for text,
  a tab whose name spills out of its row (a `min-width` on a flex item switches off its natural floor; an overflow check that skips
  `overflow: visible` misses it), a last row left half empty, a name in the side menu cut short.
- Copy: a count or fact that doesn't match the site ("18 tools" when `app/data/game-nav.json` lists 19); check numbers against the data.
  A grouped list that silently drops entries with no group (the four Genshin characters with no nation).
- In context: a section or mockup rated on its own, not inside the real shell (sidebar, top bar, tab bar) with the real sections
  around it. Look for links or pictures that repeat the section below, and a colour seam where it meets the next section.
- UI: weak hierarchy, colours or type that don't belong together, too little contrast, too busy or too bare.
- UX: an unclear next step, a tap target under 44 px on the phone, an extra tap, Back not closing what's open, a dead end, a main button pushed under the first screen
  on a 1366x768 laptop, a switch that looks on but is greyed
  out, a result shown before anything was done, an optional block that pushes or re-centres what's beside it, a slow first
  paint, content jumping as it loads (a card that is `hidden` until its feed answers: trace its height from first paint and hold
  that room; the shift score misses it when the push happens below the screen).
- Animation: missing where a change needs one, too fast or slow, a hard cut, wrong easing, out of step with the rest of the site,
  an entrance that plays behind the loading screen (it lifts at the page's load event, not when the fonts are in: record a first visit),
  an entrance that freezes on a cold first visit while the page still settles (measure it in a fresh browser, not on a reload),
  a moving face whose eyes look pasted on (a ring round the iris, the whole iris showing with white all round it, a light that slides
  with it, a closed lid with a pale outline): put the eyes at 3x beside the original art, in every look and mid-blink.
- Textures: blurry, stretched, pixelated or badly cropped pictures (a frame whose aspect ratio cuts off the picture's edge or
  watermark), missing pictures, flat areas that need depth, banding, a pixel font or sprite drawn at a fractional scale (blurry
  pixels), thin seams between blocks drawn on a canvas at 1.5x (round every edge to whole screen pixels), a pixel font whose ligatures merge letters ("fi" in "first"), a picture's bleed (art drawn past its box for parallax)
  sliding into view: an `overflow: hidden` box still scrolls when focus or scrollIntoView lands inside it, so use `overflow: clip`.
- Smoothness: dropped frames, jank on scroll or drag, flicker, a flash of unstyled content; an entrance that animates
  every tile of a grid on its own (24 layers) instead of the grid as one; a layer that follows the mouse
  without `will-change` (16 fps, and smooth while idle: measure with the mouse moving too).
- Responsiveness: anything broken at any of the sizes above, either side of 970/971, in portrait or landscape. A layout keyed to
  the window width while the sidebar changes how wide the content really is (971 px leaves ~536 px; use a container query). A name
  that fits with 0 px to spare at 1x and gets an ellipsis at 2x.
  The widths between the usual ones: a page fine at 1024 and 1440 had names lying under the next picture at 1280 and 1366, so
  measure 1180, 1280 and 1366 too, with the longest name in the data and not only the one the page opens on. A filter row that
  scrolls and hides its last tabs with no hint (Gold and EXP at 1280).
- Dates: days left counted from UTC midnight are one off in Asia, and "has been played" on the day itself.
- Only right on the dev server: the build loads the style files in another order, so equal rules can flip (a heading that loses the
  space below it), and an unclosed `}` swallows the next file (the Mobile Legends banner lost its styles on PC). Rate the built site.
- A layer lying over its neighbour: a header picture that reaches past its box with a `z-index` dims the filters below it, or a
  text box's empty padding takes the clicks of the cards it overlaps (ask `elementFromPoint` near each edge of a card).
- A list split over two columns that breaks a sequence (first loss on the right, second on the left): let it read down each column.
- A filter that only dims: when the list shows the first 8, the matches further down never appear. Put them first.
- A tab row that scrolls: the selected tab must scroll into view, and a fade must show there is more.
- A chart whose labels or buttons sit under it, pushed below the first screen by a tall column ("Pick a month" with no month in sight).
- Hero art lying over the buttons on a short laptop (1366x768), a background picture that repeats once its box gets wide, a sticky
  column taller than the screen whose foot can never be reached.
- Advice drawn from too few records ("most raids use Archers" from 3 of 42): say the count, or leave it out.
- Slow frames on a phone from a CSS transition on every button of a sticky bar: switch the transitions off there.
- Tabs that reload the whole page to show another list: switch in place, with Back still working.
- An icon laid straight on artwork: fine on dark pictures, gone on a bright one. Give it a dark disc.
- A card that looks like the others but opens nothing (a character with no guide): say so on it.
- A panel (dialog) nobody scanned: page checks for small text, capitals, red marks and tap targets ran with it closed. Run them
  again with every panel open, at 360 too. And the same failure told twice (a bubble and the list).
- Fun: nothing that makes a player want to stay, explore or come back.
- Uniqueness and creativity: looks like any other guide site; nothing that feels made for this game.
- A character pasted on a flat colour or on a clip-art symbol: give the banner a place from that game, and nothing borrowed from another
  game's look (Valorant's digital marks behind a Clash character).
- Not AI slop: stock gradients, generic cards, filler words, emoji as icons, the same layout everywhere, decoration that means nothing.
- The last screenshots and complaints he sent: compare with each, one by one.

## 4. Rate it

Score 1 to 10 each, honestly: **elements**, **UI**, **UX**, **animation**, **textures**, **smoothness**, **responsiveness**, **fun**,
**uniqueness**, **creativity**, **not AI slop**. For each one below 10, say why. The overall score is never more than half a point over
the lowest of them. Anything broken on phone or PC, or any flaw he pointed out that's still there, caps it at 7.

## 5. Under 10: redo it

Fix every flaw, worst first, take the same stills, then mark and rate again from nothing. If it's still under 10, do it again, and again,
until it's 10/10. If ten rounds don't get there, stop and tell him the score and what's in the way. Never round up.

Keep the site's rules: today's look and behaviour where a page must match it (the parity tester), `npm run build` and
`npm run typecheck` passing, the gestures test passing for anything that touches the shared layout.

## 6. Tell him

The scores of each round, what was fixed, what to look at. A new kind of flaw goes in the list in step 3 so no one repeats it.
