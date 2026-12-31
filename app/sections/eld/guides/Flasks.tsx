// Flasks: what you have now and what is missing, every Sacred Tear and Golden Seed with its map, and the best mixes for the third flask.
import { Page, Section, useTicks } from '~/sections/aaa';
import { Pic } from '../bits';
import { BLUE, charges, RED } from '../count';
import { ELD } from '../data';
import { Item, kindOf, PinRows, worth } from '../pinRows';
import { At, L } from './bits';

const cut = (n: string) => n.replace(/^[^:]+: /, '');
const TEARS = kindOf('tear').map(p => ({ id: p.id, name: cut(p.name), sub: p.also, what: p.how })), SEEDS = kindOf('seed').map(p => ({ id: p.id, name: cut(p.name), sub: p.also, what: p.how, note: worth(p) > 1 && 'Two seeds', n: worth(p) }));
function Now() {
  const t = useTicks(), seeds = SEEDS.reduce((n, p) => n + (t.has(p.id) ? p.n : 0), 0), tears = t.count(TEARS.map(p => p.id)), [sips, more] = charges(seeds);
  return (
    <div className="aa-box eld-tally">
      <div><Pic i={383} size={56} /><p><b>{sips} of 14 drinks</b><span>{more ? `${more} more Golden ${more > 1 ? 'Seeds' : 'Seed'} for the next one` : 'All of them. Leave the other seeds where they are'}</span><i aria-hidden="true"><u style={{ transform: `scaleX(${sips / 14})` }} /></i></p></div>
      <div><Pic i={384} size={56} /><p><b>Flask +{tears}</b><span>Red heals {RED[tears]}, blue gives {BLUE[tears]} FP{tears < 12 && `. The next tear: ${RED[tears + 1]} and ${BLUE[tears + 1]}`}</span><i aria-hidden="true"><u style={{ transform: `scaleX(${tears / 12})` }} /></i></p></div>
    </div>
  );
}
const MIXES = [
  ['For anyone', [[408, 'Opaline Bubbletear', 'b1043330800', 'Takes most of one hit'], ['crystal', 'Greenburst Crystal Tear', 'b1047400800', 'Stamina comes back faster']]],
  ['For casters', [[425, 'Cerulean Hidden Tear', 'b1037540810', 'For ten seconds nothing costs FP. Cast your biggest spell']]],
  ['For heavy weapons', [[426, 'Stonebarb Cracked Tear', 'b1051400800', 'Breaks stance faster'], ['crystal', 'Spiked Cracked Tear', 'oc-spiked-cracked-tear', 'Charged attacks hit harder']]],
  ['For fast weapons', [[413, 'Thorny Cracked Tear', 'b1050570850', 'More damage while you keep hitting']]],
  ['For Mohg', [[427, 'Purifying Crystal Tear', 'oc-purifying-crystal-tear', 'Takes away the curse that kills most people in that fight']]],
] as const;

export const Flasks = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Flasks" art="/aaa/elden-ring/photos/jars.webp" noButtons noSpoilers intro="Golden Seeds give you more drinks. Sacred Tears make each one stronger. Tick what you have, and see what is still missing."
    sources={[['Elden Ring Wiki: Flask of Crimson Tears', 'https://eldenring.wiki.gg/wiki/Flask_of_Crimson_Tears'], ['Elden Ring Wiki: Flask of Cerulean Tears', 'https://eldenring.wiki.gg/wiki/Flask_of_Cerulean_Tears'], ['Gamer Tag Mythras: flask upgrades', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-flask-upgrade-guide'], ['Shacknews: Sacred Flask', 'https://shacknews.com/article/128970/how-to-upgrade-the-sacred-flask-elden-ring'], ['Windows Central: Flask of Wondrous Physick', 'https://www.windowscentral.com/elden-ring-flask-wondrous-physick'], ['PC Gamer: Crystal Tears', 'https://pcgamer.com/elden-ring-tears-locations-sacred-crystal-flask-of-wondrous-physick'], ['SegmentNext: Physick mixes', 'https://segmentnext.com/elden-ring/items/best-flask-of-wondrous-physick-mixes']]}>
    <Section id="now" title="What you have now" sub="Counted from your ticks below, on the map, or from the save check. Rest at a grace and pick Flasks to use them.">
      <Now />
      <p className="aa-note eld-foot">You start with four drinks. If you fight with a weapon, two blue ones are enough: one for your spirit and one for a skill. If you cast, start with half and half. You can change it at every grace.</p>
    </Section>
    <Section id="tears" title="All 12 Sacred Tears" sub="Each one lies at the feet of a statue in a church. The first four are in the first two areas, and they help the most."><PinRows list={TEARS} what="churches, by name or area" tick="Found" /></Section>
    <Section id="physick" title="The Flask of Wondrous Physick" sub="A third flask with one drink for each rest. You mix two Crystal Tears in it at a grace, and you can change the mix.">
      <ul className="eld-cards">{MIXES.map(([who, tears]) => <li key={who} className="aa-box"><h3>{who}</h3>{tears.map(([i, n, pin, does]) => <Item key={n} i={i} name={<At pin={pin}>{n}</At>}>{does}</Item>)}</li>)}
        <li className="aa-box"><h3>Where the flask is</h3><Item i={24} name={<At pin="t1046387100">Third Church of Marika</At>}>In the stone basin, in the east of Limgrave. Most tears come from the big tree monsters under the small golden trees. <L at="map?kind=crystal">The ones that lie around</L></Item></li></ul>
    </Section>
    <Section id="seeds" title="Every Golden Seed" sub="Look for small glowing golden trees beside the road. You need 30 of the 45, so you can miss a third of them. The last one is a gift you can pick when you make your character."><PinRows list={SEEDS} what="places, by name or area" tick="Found" /></Section>
    <Section id="help" title="Two talismans that help">
      <ul className="eld-cards is-two"><li className="aa-box"><Item i={18610} name={<L at="tools/items?q=crimson%20seed%20talisman">Crimson Seed Talisman</L>}>Red flasks heal 20% more. The expansion has a +1 for 30%.</Item></li><li className="aa-box"><Item i={18620} name={<L at="tools/items?q=cerulean%20seed%20talisman">Cerulean Seed Talisman</L>}>The same for blue ones, with the same +1.</Item></li></ul>
    </Section>
  </Page>
);
