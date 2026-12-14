// @ts-nocheck -- articles__coc__farming.1.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// Army cards: draw each army from its Copy Army link (army-sheet.js).
  // If the unit data fails, the card keeps its name and buttons.
  BAG.on(document, 'DOMContentLoaded', function () {
    var cards = document.querySelectorAll('.ap-army[data-army]');
    if (!cards.length || !window.ArmySheet) return;
    ArmySheet.load().then(function () {
      cards.forEach(function (card) {
        var code = new URL(card.dataset.army).searchParams.get('army');
        var box = card.querySelector('.ap-army-sheet');
        box.innerHTML = ArmySheet.html(18, code);
        ArmySheet.wire(box);
      });
    });
  });
}
