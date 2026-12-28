// Armor & charms: pick how you play and get the set and charms for it, then every set and the charms worth having.
import { useState } from 'react';
import { Section, Seg, to } from '~/sections/aaa';
import { ART, GotPage, HOME, sources } from '../core';
import SRC from '../data/sources.json';

type Style = 'stealth' | 'bow' | 'melee' | 'lethal';
const PICKS: Record<Style, { set: string; why: string; charms: string; early?: string }> = {
  stealth: { set: 'Ghost Armor', why: 'Enemies take longer to see you, Ghost Stance needs fewer kills, and kills can frighten the man next to you into running.', charms: 'Charm of Hoori-no-Mikoto (grass kills keep you hidden) and Charm of Silence from the fox dens.', early: 'Before Act 2 ends, Ronin Attire does the same job: slower detection and more sword damage.' },
  bow: { set: "Tadayori's Armor", why: 'Faster draw and reload, a longer slow-motion aim, and headshots fill that slow motion back up.', charms: 'Charm of Izanagi (headshots can give the arrow back).', early: "In New Game+, the Archery Master's Attire does the same with bigger numbers." },
  melee: { set: "Gosaku's Armor", why: 'Breaking a guard is faster, and killing a staggered enemy heals you. That keeps you fighting without stopping to heal.', charms: 'Charm of Amaterasu (kills heal you) and Charm of Inari’s Might (much more health and damage).', early: 'Sakai Clan Armor is the plain alternative: more sword damage, more health, and longer Standoff chains.' },
  lethal: { set: "Gosaku's or Samurai Clan Armor", why: 'On Lethal, enemies hit about twice as hard and parry windows shrink, so the sets that keep you alive matter most. This is our pick; no two guides name one set.', charms: 'Charm of Mizu-no-Kami (wider parry and dodge timing) and Charm of Izanami (Iron Will brings you back at half health).', early: 'Sarugami Armor from Iki is strong too, but only if you parry perfectly almost every time.' },
};

const SETS: { name: string; how: string; does: string; up: string; where?: string }[] = [
  { name: "Traveler's Attire", how: 'The first merchant you speak to in Act 1 gives it to you.', does: 'No fighting bonus. The controller buzzes near artifacts and the wind can lead you to them. Wear it to hunt collectibles.', up: 'Upgradable' },
  { name: 'Samurai Clan Armor', how: 'Free from the Golden Temple armorer during the Tale of Lady Masako, Act 1.', does: 'You take less damage, get more health, and getting hit builds Resolve.', up: 'Upgradable' },
  { name: 'Ronin Attire', how: 'Story reward from Blood on the Grass, Act 1.', does: 'More sword damage, and enemies take longer to notice you.', up: 'Upgradable' },
  { name: "Tadayori's Armor", how: 'Mythic Tale: The Legend of Tadayori, Izuhara.', does: 'The archer set: faster draw and reload, longer slow-motion aim, headshots refill it.', up: 'Upgradable; last level in New Game+', where: 'mythic-tales#mythic-the-legend-of-tadayori' },
  { name: "Gosaku's Armor", how: 'Mythic Tale: The Unbreakable Gosaku, Toyotama.', does: 'Guards break faster, a little more health, and killing a staggered enemy heals you.', up: 'Upgradable', where: 'mythic-tales#mythic-the-unbreakable-gosaku' },
  { name: 'Kensei Armor', how: 'Mythic Tale: The Six Blades of Kojiro, Toyotama.', does: 'More Resolve, and ghost weapons hit harder; an enemy they hit deals less damage and takes more.', up: 'Upgradable', where: 'mythic-tales#mythic-the-six-blades-of-kojiro' },
  { name: 'Sakai Clan Armor', how: 'Story: Ghosts from the Past, the start of Act 2.', does: 'More sword damage and health, a longer Standoff chain, and a chance to frighten enemies after a Standoff.', up: 'Four levels' },
  { name: 'Ghost Armor', how: 'Story: From the Darkness, the end of Act 2.', does: 'Enemies take longer to see you, Ghost Stance comes sooner, and kills can frighten the man next to you.', up: 'Four levels; a fifth in New Game+' },
  { name: "Mongol Commander's Armor", how: 'Tale: Fit for the Khan, Kamiagata. You gather its parts from Mongol camps.', does: 'More health, much less damage taken, and Mongols are very slow to notice you outside a fight.', up: 'Cannot be upgraded' },
  { name: 'Fundoshi', how: 'Rest at every hot spring on Tsushima.', does: 'Mostly a joke outfit, but running is silent.', up: 'No upgrades', where: 'map' },
  { name: 'Sarugami Armor', how: 'Iki Mythic Tale: The Legend of Black Hand Riku.', does: 'A normal parry is turned off. Perfect parries start a counter chain, perfect dodges hurt nearby enemies, and the perfect windows are wider.', up: 'Upgradable', where: 'mythic-tales#mythic-the-legend-of-black-hand-riku' },
  { name: 'Sakai Horse Armor', how: 'Iki Mythic Tale: The Legacy of Kazumasa Sakai.', does: 'For your horse: a stronger charge, and you are harder to knock off.', up: 'Dyes from the Crimson Dye merchant', where: 'mythic-tales#mythic-the-legacy-of-kazumasa-sakai' },
];

const CHARMS: [name: string, does: string, where: string][] = [
  ['Charm of Inari', 'More supplies, hides, bamboo and yew wood from everything you pick up. Get it first.', 'Arrow Peak Shrine, Izuhara'],
  ['Charm of Mizu-no-Kami', 'Parries, perfect parries and perfect dodges are easier to time.', 'Spring Falls Shrine, Izuhara'],
  ['Charm of Izanami', 'Iron Will brings you back at half health.', 'Marsh Rock Shrine, Toyotama'],
  ['Charm of Izanagi', 'A headshot can give the arrow back.', 'Winding Mountain Shrine'],
  ['Charm of Hoori-no-Mikoto', 'Kills from tall grass keep you hidden.', 'Turtle Rock Shrine'],
  ['Charm of Amaterasu', 'Every kill gives some health back.', 'Golden Summit Shrine'],
  ["Charm of Inari's Might", 'A big boost to health and sword damage.', 'Fox dens: comes after 20, and grows with more'],
  ['Charm of Silence', 'Enemies notice you more slowly, and you gain much more Resolve.', 'Fox dens: comes after 24, and grows with more'],
  ['Charm of Reflexive Sight', 'When an enemy is about to spot you, your aim snaps to him so you can act first.', 'Nakajima Shrine, Iki'],
];

export function Armor() {
  const [style, setStyle] = useState<Style>('stealth'), p = PICKS[style];
  const go = (w: string) => w === 'map' ? `${HOME}/map` : `${HOME}/tools/${w}`;
  return (
    <GotPage title="Armor & charms" art={ART('bamboo')} intro="Tell us how you fight and get the set and charms for it. Then every armor set, where it comes from, and the charms worth a slot." sources={sources([...SRC.armor, ...SRC.charms, SRC.guides[68], SRC.guides[26]])}>
      <Section id="pick" title="How do you play?" sub="Our pick for each style, from what the sets do.">
        <Seg label="Your style" items={[['stealth', 'Sneaky'], ['bow', 'Bow'], ['melee', 'Sword'], ['lethal', 'Lethal']] as const} value={style} pick={setStyle} />
        <article className="aa-box got-stance" aria-live="polite">
          <header><small>Wear</small><h3>{p.set}</h3></header>
          <p>{p.why}</p>
          <dl><div><dt>Charms</dt><dd>{p.charms}</dd></div>{p.early && <div><dt>Also</dt><dd>{p.early}</dd></div>}</dl>
        </article>
        <p className="aa-note got-gap">You can change armor any time from the gear menu, even mid-fight. Many players keep two sets and swap: Ghost Armor to clear a camp quietly, then a fighting set when the alarm goes.</p>
      </Section>
      <Section id="sets" title="Every armor set" sub={`${SETS.length} sets that change how you play, in the order you can get them.`}>
        <ul className="got-armor">{SETS.map(s => (
          <li key={s.name} className="aa-box"><h3>{s.name}</h3><p>{s.does}</p><dl><div><dt>Get it</dt><dd>{s.how}</dd></div><div><dt>Upgrades</dt><dd>{s.up}</dd></div></dl>
            {s.where && <a className="aa-key is-small" {...to(go(s.where))}>{s.where === 'map' ? 'Hot springs on the map' : 'How to get it'}</a>}</li>
        ))}</ul>
      </Section>
      <Section id="charms" title="Charms worth a slot" sub="Major charms change how you play. Most come from Shinto shrine climbs.">
        <ul className="got-armor">{CHARMS.map(([n, d, w]) => <li key={n} className="aa-box"><h3>{n}</h3><p>{d}</p><dl><div><dt>Where</dt><dd>{w}</dd></div></dl></li>)}</ul>
        <p className="aa-note got-gap">Fox dens open your charm slots first, then give the two fox charms above. All 49 give the Wolf of Tsushima mask. The shrine climbs are on our <a {...to(`${HOME}/tools/shrines`)}>shrines page</a>.</p>
      </Section>
      <Section id="baku" title="Baku the Voiceless" sub="Only in New Game+. He sells for Ghost Flowers.">
        <div className="aa-box got-pad aa-read"><section>
          <p>The tale <b>Echoes Between Worlds</b> leads you to Baku in southern Izuhara. He has hats, masks, armor dyes, new charms and curses, and two outfits.</p>
          <ul><li><b>Deadly Rival’s Attire:</b> Ryuzo’s look, with more health, sword and ghost weapon damage. 25 flowers.</li><li><b>Archery Master’s Attire:</b> Ishikawa’s look, the bow set with bigger numbers. 25 flowers.</li><li><b>Charm of Canine Recruitment:</b> pet Mongol guard dogs and they fight for you. 25 flowers.</li></ul>
          <p>Buying anything from him gives the trophy Grand Opening. Finishing the story again gives A Legend for All Time. Neither is needed for the platinum.</p>
        </section></div>
      </Section>
    </GotPage>
  );
}
