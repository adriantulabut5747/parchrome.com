// @ts-nocheck -- articles__minecraft__first-hardcore-world.0.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// Contents: always open on desktop (a sticky column there), a collapsible
  // box on phones.
  if (matchMedia('(min-width: 971px)').matches) document.getElementById('apToc').open = true;
}
