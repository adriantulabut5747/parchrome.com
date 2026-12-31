# Parchrome

## Never draw the folded map outline again

The thin line icon of a map folded in three (`M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z`
with two fold lines, or any copy of it from an icon pack) looks AI-made. Adrian had
it removed on Dec 30, 2026. Don't draw it, paste it or bring it back.

- A map in Triple A: `/aaa/nav/map.svg`, the icon in the menu.
- A map in Valorant: `/icons/valorant/maps.svg`.
- Any other game: the icon its map page has in `app/data/game-nav.json`.

## Leave room under the top bar

There is always a top bar above the page (86px tall on PC, 96px on phones: a
fixed 52px bar and a 44px breadcrumb bar that scrolls away with the page). A
page starts right at its bottom edge, so a header with a small top padding looks
stuck to the bar. This has gone wrong on many pages.

- Every page header uses `padding-top: var(--head-top)`: 88px on PC, 44px on
  phones, set once in `app/styles/shell.css`. Never write a number of your own
  there, and never make it smaller in a media or container query.
- The room is measured from the bottom of the top bar to the first thing you can
  see in the header (title, search box, label). Background art still runs up to
  the bar.
- Before calling a page done, look at a screenshot that includes the top bar, on
  PC and on a phone, and check that gap.

## Background pictures in page headers

"Good background means good banner, bad background is bad banner." Adrian called the
Triple A headers of Dec 31, 2026 "so better" and wants every new one to look this good.

Picking the picture, for any game:

- Official art or a real screenshot of that game, about what the page is about. Never
  AI-made, never a stand-in from another game.
- Sharp: 1920px wide or more, never a small file stretched. Good sources: Steam's
  `library_hero_2x.jpg` (3840px) and store screenshots (1920px), and PlayStation's
  pictures with `?wid=3840&fmt=jpeg`.
- One clear subject, right of the middle, with its face in the upper half. The left
  side is calm: the words stand there.
- No game menus, health bars, button prompts, logos or lettering in it.
- Its own picture for each page, not the one from the page next to it.

The look, for Triple A (`.aa-top` in `app/sections/aaa/aaa.css`, drawn by `Page`):

- The picture runs over the whole width, also behind the words. It dims softly there
  and melts into the page at the bottom. Never cut it off on the left, end it in a
  hard line, put a box round it or lay a flat dark layer over it.
- Every fade is one long eased curve with many stops, like the ones there now. A fade
  with two or three stops shows an edge.
- Don't style a header on its own page. A new picture only needs its position in
  `app/sections/aaa/art-at.json`, so the face shows in the wide strip.

Before calling it done, look at it at 1920, 1366 and 390: the face is in sight and not
under the words, the picture is sharp, no edge shows, and the words are easy to read
(contrast 4.5 for text, 3 for the title, measured on the brightest part behind them).
