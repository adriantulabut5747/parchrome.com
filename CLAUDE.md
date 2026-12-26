# Parchrome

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
