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
  A figure cut into moving parts that lost the drawn line where two parts meet (Arlecchino's nose, lips and chin): put the whole profile
  and the hands at 3x beside the original too.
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
- A long name in a banner that splits mid-word ("ASCEND / ERE") at 971 px, where the sidebar leaves the page narrower than a tablet.
- The same number on a card and again in the panel it opens, and pictures of troops or gear with no name under them.
- A side column that is only at the side on a wide screen: at 1366 the sidebar leaves ~835 px and it dropped on top of the page.
- A chart whose bar height and the number on it say different things (a "19" drawn shorter than a "12").
- A link boxed like a button inside a sentence, or its icon left alone at the end of a line: in a sentence a link is underlined words.
- A thumbnail that is also the page's banner: the PC banner is cropped to 2.35:1, so art in the top or bottom 131 px of 1080 is sliced off.
- A picture spilling out of its card with no sideways scroll on the page: measure each child against its card, not only the page width.
- A row that opens on a click anywhere, but its arrow sits on top and swallows the click: ask `elementFromPoint` on the arrow too.
- A gold first place on whatever is on top while its number says 36 (the rank kept from another sort).
- A picture with its own grey ground laid on ours: a soft rectangle shows round it. Give the box the same ground in the same tone, with one shade over both.
- A code in a font whose 8 reads as B or 0 as O (use a monospace), and a code that doesn't say the same as the parts beside it.
- The site's own bar cutting the name of the page you are on ("Attachme…" at 360).
- A page's best layout falling back to the phone one on a small laptop (1280): click through every item in the data at 971, 1280 and 360,
  not only the first one, and look for a split word or cut text each time.
- A sticky box that slides under the fixed top bar: on PC the page scrolls behind the bar, so `top` starts from `--topbar-height`.
- Pictures from another site shot on different backdrops (yellow, grey, cut out): one tone for all, whole and not cropped, and look at
  the widest and the tallest one, not only the first. The same row or label twice with two meanings ("Perk" on the gun and on the player).
- A pointer line that ends on the wrong thing (a "Barrel" wire landing on the stock): aim it at the real part, or leave it out.
- A box meant to stay put that never does: on phones the page itself scrolls, and `.main` / `.coc-main` have a hidden or auto overflow that
  stops every `position: sticky` inside. Scroll the page and read its place; a still picture looks right.
- Two rules for "phone" that disagree: `@media (max-width: 970px)` reorders for one column while a container query keeps two (720 to 970),
  so an upright tablet gets holes. Put the reorder in the container query, and look at 768 as a picture, not only as numbers.
- A "Copied" or "done" colour the hover rule paints over, since the mouse is still on the button.
- Many small canvases redrawn on each tap with `getImageData` (42 pattern tiles, 150 ms on a slow phone): `willReadFrequently: true`.
- A new class named like one in the old site's sheets (`public/*.css`), which then styles it: give new parts a prefix of their own.
- Full-size pictures from other sites on small cards (22 shader cards weighed 18 MB): weigh the page, ask for a card's size.
- A header picture that starts under a dark strip: a page begins behind the bars, so the picture must start there and only the title steps down.
- Something counted twice because it has two rows ("7 heroes" when one plays two lanes): count the thing, not its rows.
- A rule drawn further than its source goes (who can team up inside Mythic): say what is known, and that the rest is not.
- Two checks measured at the same time: a page that "froze for 3 seconds" was only the other check. Measure smoothness alone, twice.
- An endless or scroll-driven CSS animation on something sticky or always on screen: it cost a late frame every four on a phone
  (the fade on a filter row). Scroll the page on a slowed phone with and without it.
- A control that only appears once its file has loaded (filters from a JSON) and pushes the list down a row.
- A filter picked from elsewhere on the page ("See all") that stays off-screen in its own scrolling row.
- An item's picture that is a different item (a diamond sword drawn as a netherite one).
- A picture drawn on a canvas that stays empty now and then: it finished loading between the first draw and the moment the page starts
  to listen for it. Use a loader that also calls back when the picture is already in, and test that exact moment, not by reloading.
- A part moved into a dialog that brings its page rules along: a sticky picture covering the fields, a grid row squeezed to 0 by
  `overflow: hidden`. Open every dialog at 360 and scroll it to the end.
- A tool that opens empty and shows nothing until something is typed: open it on an example, and say that it is one.
- Reduced motion obeyed on load but not by a launch that comes later (after a change, on a timer).
- A reduced-motion rule that gives `*` a tiny `transition-duration`: every property becomes a transition, and boxes keep an old size after the
  window changes. Use `transition: none`. And a width test that measures before the page has redrawn: wait two frames after each resize.
- A big monitor (1920, 2560x1440): a small item lost on a wall that grew with the window.
- Fun: nothing that makes a player want to stay, explore or come back.
- Uniqueness and creativity: looks like any other guide site; nothing that feels made for this game.
- A character pasted on a flat colour or on a clip-art symbol: give the banner a place from that game, and nothing borrowed from another
  game's look (Valorant's digital marks behind a Clash character).
- Not AI slop: stock gradients, generic cards, filler words, emoji as icons, the same layout everywhere, decoration that means nothing.
- A picture whose fade is set in % while `object-fit` crops it: at another width the fade lands elsewhere and a hidden seam shows again.
  Give the picture its own aspect ratio, so the % always means the same spot.
- Small round boxes (under ~15px) that turn oval on a phone (22x20 screen pixels) though they measure round: draw them as SVG circles.
- A tool so faint he asks for it while it is there (two grey arrows with no name for Undo): give it a word under the icon and room of its own.
- The site's pull to refresh reloading the page while a finger drags something down: test drags with real touch events (CDP
  `Input.dispatchTouchEvent`), the mouse never triggers it. Anything dragged needs `touch-action: none`, which switches it off.
- Controls that jump, or slide off the screen, when another tool needs more room under it: Undo stays in one place for every tool.
- A zoom that makes the pieces as big as the ground, so a crowded spot stays crowded: let them grow less, and load the sharp picture.
- An outside link that no longer lands where its text says (the "official site" sent visitors to an app store): open every one.
- A title laid on a picture that is clear of its details on a big screen and stands on them at 1180 to 1366 (the planner's turrets): the art
  shrinks, the title doesn't. Look at every width, and give the picture real extra room above; a mirrored strip shows its seam and its twin.
- Things that sit side by side on the ground but on top of each other on a tilted picture (players in a ready plan): measure on the picture,
  at the phone's size too.
- A row that only fits its longest state on the widest screen (the drawing colours ran under Undo at 1440, and out of the box at 360):
  open every tool at every size and ask `elementFromPoint` for each button.
- Many parts moved each frame through CSS variables: every frame restyles them and repaints what's under them (30 frames a second on a
  slow phone). Write `transform` in pixels on the part itself, with `will-change` while it moves.
- A name broken inside a word ("Regenerati / on") in a narrow row: scan every word on every tool at 14 widths (360 to 1920) with everything
  picked, and not only the first screen.
- A sample text too long for the mode it is shown in (a chat line shown as a title runs off both sides): give each mode its own sample.
- The first click on a map or canvas that misses: focusing it scrolls the page under the mouse (`focus({ preventScroll: true })`).
- A list under a map that zooms with the wheel: the visitor can't scroll past the map to reach it. Put the list beside it.
- White keys for what's picked, on any game's page: he wants sunken choices and a raised grey picked one. After such a change look at what sat
  on the white key: a count or icon drawn dark for it is now dark on dark.
- A picture cropped by the window's width while the columns switch on the page's own width: between the two (761 to 970) the phone crop stood in
  the two-column page and ended hard behind the form. Switch both at the same place, and look right at each edge.
- A scene that grows with the window: at 2560 it ran off the screen and past its own pixels. Cap it by the window's height and by its picture.
- A whole list shown at once that takes seconds to open on a phone (1,078 battles: 13 s at 4x slower): give long rows
  `content-visibility: auto`, or add them while scrolling, and time it with the longest real data.
- A heading that breaks on phones because its section lacks the class the others get their styles from: compare every heading on the page.
- Banner particles that make the scroll stutter on a phone: let them rest while the page moves.
- The same thing under two names on one page ("Nova Celes" and "Nova Celes City"), and a button whose name isn't what opens
  ("All patch notes" over a list of news).
- An old window or index page left in the old look behind a rebuilt page: open every link and button from the page you rate.
- The same tip in several lists of one page, and numbers a reader must match between a map, a list and a video (the Valorant agent pages):
  say it once, and show the map, the names and the clip of one thing together.
- Frame times taken while other builds and test browsers fill the computer: frames went missing for 13 seconds while the page itself was idle.
  Read `TaskDuration` and the computer's load beside them before blaming the page.
- A drawn or rendered stand-in for something the game has itself (my own 3D map for the real one): he wants the real thing.
- Buttons floating over a picture, after the picture changed: they covered a turret. Click everything under them again on the phone.
- A text box whose height follows what you tapped, so the controls under it jump away from the finger: hold one height for every state.
- A time or count shown for something that never comes ("Infinity:NaN"): step through every state and search the page's text for NaN.
- A new element in one mode (two keys only in "Real time") that lands in a second grid column and squeezes the page: picture every mode.
- A gradient in every cell of a long list: 350 of them held a slow phone up for 190 ms when the list first came near. One flat shade per cell.
  Measure in a fresh browser, with and without the part, in both orders: the first page is slow by itself, and other builds disturb the numbers.
- An animation that lands on a picture still loading (one empty card out of ten): load it at the start and hold the last frame until it is in, two seconds at most.
- A form in a one-column grid without `minmax(0, 1fr)`: a wide row pushes it past its box and the edge is cut off, on upright tablets only.
- A row of icons to pick from with no word for the picked one.
- A new arrow or button added to a shared box that lands on something one of the boxes already keeps in that corner: look at every box that uses it.
- A row's text worked out from the whole list for each row, or a new date formatter per row: 300 rows took a slow phone to 5 frames a second.
- A ladder's edges: with every star filled the page named the rank after the next one. Try the first, the last and the full step of each level.
- `content-visibility: auto` on each of 1,000 small cells: three times the scrolling work of having none. Put it on the group, with a height close
  to the real one, and measure `TaskDuration` with and without.
- A field left out of a data file because the game has a default for it: the page said "Up to undefined times" on 17 trades. Click through every
  item and search the text for "undefined" (`tests/mc-ready.mjs`).
- One banner picture on every page of a section: the pages can't be told apart. And renders made in one long run: look at the last ones, they were black.
- A last row with one card (three across, four cards; four across, six cards) at 768, 1180 or 1920: count what's left over at every width.
- Small pictures in game pixels cut off on phones, or half a pixel off: whole multiples, at the phone's own pixel ratio.
- A page named one thing in the menu and another on itself ("Repair Calculator", "Tool Repair").
- A long list sorted by the first word, which scatters one kind of thing by colour or wood (16 doors in 16 places): sort by its last word.
- Text sized by how many letters it has: wide letters (Ｗｉｄｅ, 乂) ran out of the hero's card. Measure the drawn width and shrink to fit.
- A sticky box on an upright tablet (768 to 970): two columns are still on, but `.main` and `.coc-main` hold it still and leave an empty column.
  Give both `overflow: clip` for that page, and end the box above the bottom bar.
- Dragging that scrolls the page the moment something is picked up near an edge: scroll only when the pointer moves toward that edge.
- A sign in a picker with no letter in the visitor's font (an empty box): look at every sign, and leave the rare ones out.
- An address every guide repeats that no longer opens the form (the MLBB code exchange lands on the home page): click through to the real one, and try
  it on a phone held upright too.
- Two different entries in one list under the same name ("Tank with Concussive Blast" twice): name the part that sets them apart.
- A list cut at 12 with nothing saying so: count the longest one in the data against what the page shows.
- A list sorted by a number that isn't shown, so the one beside each name looks shuffled. And a count of rows called a count of heroes
  (one hero in two lanes was counted twice).
- A page with a route of its own left out of its layout's style list: it opens in Arial.
- An icon whose file has a wide empty border: at 15px a 7px smudge is left. Enlarge the drawing inside its box, and look at 3x.
- Cards stretched across a 2560 screen, one line of text in each: more columns there, or a widest size.
- A time left under an hour that still says "0h 18m", and a chevron that floats off to the end of a two-line name: look at the list when a reset is near.
- Slow frames with nothing to compare them to: scroll an empty page the same way first (it dropped 10 on a busy computer), then judge the page's work per frame.
- A drawer that closes with a sideways pull, except when the finger starts on its long list: the list needs its own `touch-action: pan-y`, the drawer's does not
  reach into a box that scrolls. And a marker placed under a tab before the font is in, so it sits beside the word: place it again on `document.fonts.ready`.
- "This set" in a heading a whole page away from the set it means: put the answer beside the thing it is about, where it changes as you tap.
- A count ("8 heroes") where he wants to see who: show the faces. On a small card, tiny ones overlapping in one row, no names.
- A jump to a part of the page that lands under the top bar: read where the first thing in it ends up (below 86px on PC, 84px on phones).
- No room for a build: move the page's own style file to the first and then the last place in the head and compare every element's styles.
  What differs will flip on the built site.
- An element thrown away and rebuilt for each typed letter (a React `key` that holds the text): with `:has()` rules in the site's sheets that
  restyled the page up to `html` and laid it all out again, 167 ms a letter on a slow phone. Keep the element, change its text.
- A meter that moves by `width`: a layout of the whole page on every frame. Use `transform: scaleX()`.
- Text shrunk to fit that still ends in dots, being 0.2px too wide while `scrollWidth` says it fits: leave 2px, and look at the picture.
- A part meant for phones only whose hide rule sits in a style file that one page doesn't load: the lobby showed a row of phone keys on PC. Compare every
  page's boxes with the build before, at 768, 970 and 1440 too.
- A row of empty boxes where icons belong: a rule for another page ("hide the icon beside its name") also hit keys that have only the icon.
- A menu that opens late on a slow phone with little script running: a rule like `.box:has(> .x) *` or `.box > :has(> .x)` restyles the whole page at every
  insertion (9 to 16 ms each on a computer, on every page that loads the sheet). End the rule in a class, and time it with a trace.
- Room left for a bar that is gone: after removing or resizing a shared bar, measure the first block, every sticky part and every floating key on all pages.
- A box past the right edge with no sideways scroll, because the page clips it (Contact at 390): compare each box's right edge with the screen's.
- A picture from another site with a fallback that never runs: it failed before React was listening, or the site answered with its own grey
  stand-in (YouTube's is 120 by 90), which is no error. Block the site and look: no broken-picture icon, and words in its place.
- A table with one long column squeezed to four lines a cell at 360: on phones put the long part under the name.
- The last screenshots and complaints he sent: compare with each, one by one.
- A page in the wrong font: a new page with its own route can miss its section's style list, and everything is then drawn in Arial, which is
  narrower. Read `[...document.fonts].filter(f => f.status === 'loaded')` before measuring any text.
- The main button of a card under its long text, so it starts below the window: put it right after the few lines people decide by.
- Game numbers taken from the publisher's own feed and never held against the patch notes: Moonton's was months behind for some items.
- Arrow keys that do nothing in a panel that just opened: it opens with its X in focus, outside the part that listens for them.
- A link inside an opened card ("Series") that adds to the filters already on: one result where the visitor expects the whole series.
- A guess written as a fact where the source is silent ("Came with an event" for 228 skins it only calls limited): say what the source says.
- A filter that stays on screen, tapped far down a list: the new list is shorter and the visitor lands at the footer. Start it from its top
  (`useBackUp` in `app/sections/ml/useBackUp.ts`), after the new list is drawn, not before.
- A list where one row opens and the open one above it closes: the page shortens over the tap and the picked row lands off the screen. Tap the last row.
- A panel with its own width from 701 up while tablets get the bottom sheet up to 970: a gap down one side at 768.
- A tab row that scrolls with no hint, so its last tab is hidden at 1180 and 1280: overflow checks skip a box that may scroll. Compare its
  `scrollWidth` with its `clientWidth`.
- Icons drawn with the same tag as something a phone rule hides (`.key i { display: none }` for the count also hid every `<i class="ic">`): a script finds nothing, look at the picture.
- A label that is true for one game and wrong for the next in a shared layout ("What you get" above a heist crew): read each label with every game’s text.
- A shared banner whose title runs over a face in one game only: look at the title on every game’s picture, and move the picture for that game.
- Item art saved on its own black square, which shows inside a lighter box, and a map crop that cuts its place names in half.
- A picture on its way out (a crossfade) that still takes the click: the viewer opened on the old one and said "-1 of 8". Make the leaving one `inert`.
- Small pictures with both `aspect-ratio` and a `min-height`: on a phone they grow wider than their column and lie over each other. Give them a height only.
- A background video cut from random fast trailer shots (jet ski, street, plane in five seconds): it reads as mess. Long quiet shots, soft crossfades, no meters or
  makers' marks in the corners, first and last frame the same. And other series' covers in one game's own banner: switch only inside its series.
- Words over a moving picture checked on one frame: seek through the whole clip and measure the contrast behind the text at each width (it was 1.3 at 1024 and fine at 1440).
  Tie the shade to the width of the text, not to a % of the screen.
- An old layer removed on `animationend`: under load two end in one frame, and the late one empties the box. Check that the layer is still in the page first.
- A text block's empty grid space lying over a switch beside it: it looks fine and can't be clicked. Click every control with a real mouse at PC width.
- Pictures beside text in a flex row (`min-width: 0` on the text): the text slides under the picture. Let the picture shrink, not the text, and measure both in every state.
- PC requirements typed once and never checked again: Steam's own numbers change (Snake Eater went from 100 to 118 GB). Read them from Steam again.
- Tiny drawn decoration (chip legs, memory teeth, screen dots) kept after a part was made small: it reads as a glitch. One plain icon each.
- Bare text on black with hairlines, a bar and dates scattered under it: "unprofessional and weird". Put it in one raised box with the game's own art.
- A gallery that fades one picture into the next, or swaps the file as it lands: keep every picture one element on a strip and move only `transform` and `opacity`.
  Give it 1080p files in the size it is shown at, and `will-change` from the start: made at the first click, the layers cost that first move a few frames.
- The last card of a grid spanning two columns on a phone with one: it makes a hidden second column and every other card is gone. Count the cards you see.
- A cleaner for black film bars run on dark photos: it cut real picture away. Look at each one before and after.
- A wide first card that got the small picture made for the narrow ones (3.4 times too soft at 2560): compare drawn width with `naturalWidth` at every size.
- A row that scrolls sideways where he wants to see all of it (77 achievements behind an arrow): a grid from top to bottom, last row full.
- A faint picture behind words with hard lines or a repeating pattern (a street map, dots): he wants soft, natural shapes with no edges, like Elden Ring’s.
- Art sized by the box's height, which slides under the words between 768 and 1280: give it its own half of the box, and measure the contrast there.
- A wide picture whose person stands in the middle: in a flat band the head is cut off, and at the left they stand under the words. Look at the band at 2560 too, and pick a picture with its subject on the right.
- A label typed once for a number that means something else in the next game ("50 copies sold" for 50 missions): take the label from the same data as the number.
- A new key laid over the switch beside it on phones only (the trailer key over the series switch): compare the boxes of every pair of controls at 360.
- A `var()` name used for two things (a width and a picture): the second one is silently thrown away. Search the name before using it.
- A round button that rises out of a bar, cut off by the sheet that opens behind it: the bar has to come over the sheet while it is open.
- "Scroll to that part" in a sheet too short to scroll: the part stays in the middle. Put it first instead.
- A phone menu stretched over an upright tablet: half the screen empty, one item alone in its row, a picture blown up past its pixels. Picture every menu at 768 and on a phone held sideways (844x390) too.
- A panel placed by its own script from a button that has moved: it opens off the left edge. Open every help key after moving a bar.
- A part sized by the window's height to fill a hole on his PC, which leaves the same hole where the page's width stops it from growing: measure the
  empty room at 1024x768, 1180x820 and 1280x1024 with the sidebar open too.
- Fighter or character art whose head is not in the middle of its file: in a half-width card the face slides out. Give each its own offset (`lean` in `app/sections/tekken/data.ts`).
- A banner picture cropped to a narrow PC page (971 to 1180) that cuts the face: set `object-position` on the face, not the middle. And card pictures with a fixed height, which cut
  heads at 2560: give them an `aspect-ratio`.
- Text and a `<b>` side by side in a `justify-content: space-between` row: they spread apart. Wrap them in one span. The same for a number and its word ("36 / damage").
- "Weak to" over a number above 50%: call it "Worst against". And one label repeated on every row ("Anywhere" three times): say what sets the rows apart.
- An address with pages under it that has no closing slash: fine on the dev server, a redirect or 404 on the built site.
- Two rules of equal weight in two style files of one section, where one page leaves a file out of its imports: the build then puts that file last for all of them. Import all of the section's sheets in the same order on every page, then compare pictures of the build with the dev server pixel by pixel. Reading `cssText` back from the build loses rules, don't use it.
- A key sequence that leaves its last button alone on the next line on phones: count commands taller than one line, in the longest list.
- A freeze that only shows on the first page of a fresh browser: graphics starting up. Run the page three times, and an approved page cold the same way, before blaming it.
- Long steps beside a small video: the video ends and the rest of its column is a hole. Run the steps under both columns, and look at the whole card on PC.
- A button that hides part of a list on phones only ("All 7 videos"): he wants everything shown. Search for it at 390, it is not on PC.
- The number a page is about, set in Orbitron: 17 reads as "n" and 78 is hard to make out. Use Sora 800 for it.
- Advice ranked by a count that sends a new player to something they can't afford or reach yet: read the first advice with nothing ticked, then after each step.
- Two posters of one lobby with the same picture, or a poster that repeats the big picture above it: look at the whole lobby again after adding a page.
- A banner picture with a big face: on phones the words stand on it, on an upright tablet the thin band cuts the eyes. Look at 390, 768 and 970.
- A blank picture in a screenshot: wait until every image in view has loaded, then look again, before calling it a bug.
- A link to a part that has no element of that name (`#set-nail` read by a script): on PC the shell puts the old scroll back after it (`AppShell.tsx`), and the visitor
  lands far down the page. Give the part a real `id`, and test the link with that page's scroll remembered, not on a first visit.
- A box that grows over the keys that make it grow: the key slides 90px from under the finger with each tap. Hold it in place (`hold` in `app/sections/hk/Builds.tsx`), on laptops too.
- Two files whose names differ only by a capital and the ending (`builds.ts` and `Builds.tsx`): Windows opens the wrong one.
- One kind's picture on every pin of a map (Hornet on all 32 bosses): each pin shows its own. And a square canvas that stretches a tall picture: fit it, don't fill.
- A larger original with the same name that shows another thing (three melodies became one cylinder): lay old and new side by side before swapping pictures in bulk.
- A link to `#something` tapped a second time: the address is already right, so nothing opens. And the browser's jump to it can shut the sheet that just opened.
- A label its text doesn't answer ("Where: 20 in all"), and a line that only repeats the title ("You get: The charm Wayward Compass").
- An empty row of tags that still takes its space under the name: `:empty { display: none; }`.
- A test with several tabs in one browser profile: they share what the site remembers (which game is picked), so half the pages were checked in the wrong game. One game at a time.
- A pop-up that sits outside the box whose width the container queries read: on a phone it keeps its PC columns and breaks every word. Put the container on the pop-up too.
- `filter` moving on several large pictures at once (dimmed posters): the first move froze for 300 ms. Fade a dark layer over them with `opacity`.
- One picture used for a pack, for the mod in it and again in the list below: give each its own. And words laid over a picture that has lettering of its own.
- A width check that reads only headings: facts and steps broke mid-word unseen. Scan every element that holds text, with each pop-up open.
- A sentence cut short because a helper gave back a list where one text was expected ("You get ersc _"): compare every text on the page with the data it comes from.
- A picture beside words that grow taller than it: a hole under it, or up to 29% of it (and its logo) cropped, at 1920 and fine at 2560. Measure both on every card, at every width.
- A good screenshot cropped by a narrow card to the wrong part of it (a nearly undressed man for "Random run"): look at each picture in its narrowest shape.
- A map cropped by its box: "8" on the switch and six pins in sight. Fit the whole map in, and count the pins inside the box at every width, for every kind.
- A box sized with `cqw`/`cqh` inside a `container-type: size` whose own height comes from a `min-height` in `cqw`: it measured 0 and the map was gone at 1600 and 1920 only.
  Give the height to the grid row instead, and look again after the last small fix, not before it.
- Map pins that answer the mouse and not the Enter key (the click is found by its place on the screen, and a key press has none).
- An icon made of lines moved to a new box without its line rules: black on black in two games and fine in the others. Look at each game's icons.
- The same picture on two cards of one section (Map and Photo Spots): put all cards of each game side by side.
- A wide photo cut down to a small square, where its person or horse falls outside: look at every square crop, and pick a photo with its subject in the middle.
- A button with its site's name on it ("Get it on Speedrun.com") wider than its card at 971 to 1180 only: measure the longest button text, not the most common one.
- A value that may not wrap ("Windows 10, 1909+") that fits at 1366 and 1920 and runs into the next column at 1500 and 1600: measure those two widths too, in every game that shares the bar.
- Ticks read outside the page's own box (`useTicks()` beside `<Page>`, not inside it): they are saved under another name, so the list and the guide disagree. Tick in one place and read the count in the other.
- A whole group of cards that all say "Hidden": one box with their number and one key to show them.
- A look the build's minifier undoes: it wrote `font` after the digits of one width, so counters shifted on the finished site only. `vite.config.ts` keeps those two apart now;
  the same happens to `font-feature-settings`, `font-kerning` and `font-variation-settings` beside `font:` in one rule (nobody uses them yet). Compare the build with the dev server.
- A video whose owner blocks other sites: an empty player. Ask `youtube.com/oembed` for each one (401 means blocked) and open those on YouTube.
- A link to one row (`#id`) that opens the row and stays at the top of the page on PC: the shell sets the scroll itself. Give the row the same id as the link, and measure where it lands.
- A planner whose answer sits under its long list on phones: put the answer first, and what is still missing after it.
- A switch cut off in a narrow column beside a result box: size it by its own list (a container on the list), not by the page.
- A video as wide as the page on an upright tablet, with its words a screen below: side by side from 621 to 940.
- A button with a dialog put inside a `<p>`: the browser breaks the paragraph and React complains. Press every button with the console open.
- Two pages of one game with the same banner picture, and a picture with a button prompt in it ("Grab"): lay all banners of a section on one sheet, at 1920, 1366, 820 and 390.
- A build, set or section named like a slogan ("Bow first, blade second"): name what it is ("Headshots with a bow"). List every heading of a section and read them in a row.
- Letters with a foot (g, y, p) sliced off: `line-height: 1` with `overflow: hidden` for the "…" (every page name in the side menu). Use `overflow: clip visible`, and look at a menu at 2x.
- A dead link to a guide: ask every outside link once. 403 and 405 are sites refusing scripts, only 404 is dead.
- One coloured icon in a row of silver ones (a brown horse beside a grey walker): colour is for a list of the things themselves (animals, foods, camos). Read the colours
  of every row from the built page; a script that prints nothing must first find one that you know is there.
- A page whose banner has an icon beside a page of the same kind that has none (Archive, Tools and Resources had none): put every banner of a game on one sheet.
- The same page with one icon in the menu and another on a card (Stock Market): take both from the menu's file.
- Names cut to three letters in a row of columns at 971 to 1280 (the agents by year): list every element with an ellipsis whose `scrollWidth` is over its `clientWidth`, at every width.
- An on-page link (#part) that is right on the first page and wrong on the next one: on phones the router gave them all one shared scroll place (fixed in `app/root.tsx`).
  Tap one, scroll, open another page and tap one there.
- A list that grew past ten phone screens with no way to jump to a part of it: a row of keys at the top, one for each part, with its count.
- A row of narrow posters whose one word is wider than the poster (“Expansion” at 1366, “Achievements” at 1280): measure the longest label in every game, and turn the row into a grid before it stops fitting.
- White words on bright pictures (a sunset, snow) that pass on the dark ones: measure the contrast behind the words on every picture in the data, on the phone too.
- A setting in the data that the part never reads (each header picture had its own height, all were drawn at the middle): change it and look whether anything moves.
- One picture cut for a wide card on PC and a narrow one on phones: the person is cut out. Give each picture its own focus point and look at every card at 390.
- The same picture in the page’s banner and on a card under it, and the game’s own health bar left in the corner of a screenshot: crop it out, the characters get bigger too.
- A picture band with a fixed height whose picture widens with the page: at 2560 it cuts every head off. Let the height grow with the width.
- Sections that each have a ground of their own: two near-blacks three shades apart still draw a line on his screen ("so unprofessional"). Put them in one box with
  one ground, let pictures melt away at the edges, and look for the line in a picture with its contrast raised four times.

- A text that points to a control the page doesn't show ("Pick your buttons at the top" on Controls with `noButtons`): follow every instruction on the page once.
- Two pictures beside long steps: they stretch to the row's height and become tall strips of a map (Officers & Quests at 971 to 1600). Put them on top there.
- A code only its maker understands (directions as boxes like "→ 2 ← 1"): say it in words, not with a line that explains the code.
- A banner that shows something else than the page is about (a paid ship skin on Legendary Ships): ask where each banner picture comes from.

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
