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
  the others, a missing state (hover, pressed, focus, disabled, empty, loading, error).
- UI: weak hierarchy, colours or type that don't belong together, too little contrast, too busy or too bare.
- UX: an unclear next step, a tap target under 44 px on the phone, an extra tap, Back not closing what's open, a dead end, a slow first
  paint, content jumping as it loads.
- Animation: missing where a change needs one, too fast or slow, a hard cut, wrong easing, out of step with the rest of the site.
- Textures: blurry, stretched, pixelated or badly cropped pictures, missing pictures, flat areas that need depth, banding.
- Smoothness: dropped frames, jank on scroll or drag, flicker, a flash of unstyled content.
- Responsiveness: anything broken at any of the sizes above, either side of 970/971, in portrait or landscape.
- Fun: nothing that makes a player want to stay, explore or come back.
- Uniqueness and creativity: looks like any other guide site; nothing that feels made for this game.
- Not AI slop: stock gradients, generic cards, filler words, emoji as icons, the same layout everywhere, decoration that means nothing.
- The last screenshots and complaints he sent: compare with each, one by one.

## 4. Rate it

Score 1 to 10 each, honestly: **elements**, **UI**, **UX**, **animation**, **textures**, **smoothness**, **responsiveness**, **fun**,
**uniqueness**, **creativity**, **not AI slop**. For each one below 9, say why. The overall score is never more than half a point over
the lowest of them. Anything broken on phone or PC, or any flaw he pointed out that's still there, caps it at 7.

## 5. Under 10: redo it

Fix every flaw, worst first, take the same stills, then mark and rate again from nothing. If it's still under 10, do it again, and again,
until it's 10/10. Never round up.

Keep the site's rules: today's look and behaviour where a page must match it (the parity tester), `npm run build` and
`npm run typecheck` passing, the gestures test passing for anything that touches the shared layout.

## 6. Tell him

The scores of each round, what was fixed, what to look at. A new kind of flaw goes in the list in step 3 so no one repeats it.
