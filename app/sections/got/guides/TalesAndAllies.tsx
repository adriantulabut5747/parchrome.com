import { ART, Fig, Go, GotGuide } from '../core';

const ALLIES: [who: string, tales: string, last: string, gets: string, trophy: string][] = [
  ['Sensei Ishikawa', '8 tales, from The Sensei and the Student', 'Laid to Rest', 'A ranged charm and a half bow dye', 'The Unbending Archer'],
  ['Lady Masako', '8 tales, from The Headman', 'The Sister Betrayed', 'The Adachi Half Mask and a stealth charm', 'The Vengeful Warrior'],
  ['Yuna', '4 tales: The Tale of Yuna, Silent Death, The Black Wolf, Message in Blood', 'Message in Blood', 'A ranged charm and 2 silk', 'The Headstrong Thief'],
  ['Kenji', '3 tales: Servant of the People, Nattou and the Sake Seller, The Delicate Art of Negotiation', 'The Delicate Art of Negotiation', 'A melee charm and 6 leather', 'None of its own'],
  ['Norio', '9 tales, from The Last Warrior Monk', 'This Threefold World', 'The Chaos Headband and a charm', 'The Warrior Monk'],
];

export function TalesAndAllies() {
  return (
    <GotGuide title="Tales and allies" art={ART('ishikawa')} sources={[60, 47, 46, 56, 62, 18, 30, 22, 63, 49, 64, 21, 65, 23, 20]}
      intro="Every ally’s chain of tales, what the last one gives, and how many tales there are in all."
      lead={<p><b>In short:</b> Tsushima has 61 side tales and 7 Mythic Tales; Iki adds 9 main, 7 side and 2 Mythic Tales. Each ally’s last tale gives a charm and a lot of Legend, and silk for your armor comes from these tales.</p>}
      parts={[
        { id: 'allies', title: 'Each ally’s tales', body: <><Fig k="traveler" />
          <table>
            <thead><tr><th scope="col">Ally</th><th scope="col">The last tale gives</th><th scope="col">Trophy</th></tr></thead>
            <tbody>{ALLIES.map(([w, , last, g, tr]) => <tr key={w}><th scope="row">{w}</th><td>{last}: {g}</td><td>{tr}</td></tr>)}</tbody>
          </table>
          <ul>{ALLIES.map(([w, t]) => <li key={w}><b>{w}:</b> {t}.</li>)}</ul>
          <p>Some guides count one more tale for Ishikawa and Masako, because they include the story missions that introduce them.</p>
        </> },
        { id: 'when', title: 'When to do them', body: <p>An ally’s tales open a few at a time as the story moves on. Do the ones on offer before each act’s last mission: they give gear, charms and Legend that make the next act easier. All of them stay open after the story too.</p> },
        { id: 'all', title: 'Every tale for the trophy', body: <p>Finishing all 61 side tales gives <b>Helping Sword Hand</b>, a gold trophy. Mythic Tales count apart: all seven give <b>Teller of Tales</b>, and each one is solved on our <Go href="tools/mythic-tales">Mythic Tales page</Go>.</p> },
        { id: 'iki', title: 'On Iki', body: <p>The Tales of Iki trophy, Friend to All Raiders, needs the 9 main, 7 side and 2 Mythic Tales. The small unwritten tales count for a trophy of their own, Common Courtesy. Players report that one as buggy, so keep a save by hand before the last of them.</p> },
      ]} />
  );
}
