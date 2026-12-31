// Fix my game: Elden Ring's problems in the box every Triple A game shares.
import { Fixer } from '~/sections/ac/Fixer';
import { Page, Section, Tips } from '~/sections/aaa';
import { at, L } from './bits';
import { ELD } from './data';
import { FIXES, pic } from './fixes';

const KEEN = 'https://www.keengamer.com/articles/features/troubleshooting/';
const SOURCES = [
  ['Bandai Namco: patch notes 1.12.3', 'https://www.bandainamcoent.com/news/elden-ring-patch-notes-version-1-12-3'], ['KeenGamer: the anti-cheat won’t start', KEEN + '5-ways-to-fix-the-elden-ring-easy-anti-cheat-launch-error-on-windows-pcs'], ['The Windows Club: the anti-cheat won’t start', 'https://www.thewindowsclub.com/elden-ring-easy-anti-cheat-launch-error-failed-to-initialize-the-game-launcher'], ['KeenGamer: inappropriate activity', KEEN + '5-ways-to-fix-the-elden-ring-inappropriate-activity-detected-error-on-a-windows-pc'], ['Windows Report: it doesn’t open', 'https://windowsreport.com/elden-ring-not-opening/'],
  ['KeenGamer: stutter', KEEN + '6-ways-you-can-fix-elden-ring-stuttering-and-fps-drops-on-a-windows-pc'], ['HotHardware: stutter', 'https://hothardware.com/news/is-elden-ring-stuttering-on-your-pc-try-these-simple-fixes'], ['PC Gamer: the best settings', 'https://www.pcgamer.com/elden-ring-best-settings/'], ['KitGuru: what each preset gives you', 'https://www.kitguru.net/components/graphic-cards/dominic-moass/elden-ring-pc-performance-analysis/'], ['Sportskeeda: crashes', 'https://sportskeeda.com/esports/elden-ring-crashing-stuttering-errors-pc-possible-fixes-reasons'],
  ['Overkill: Steam Deck', 'https://overkill.wtf/elden-ring-shadow-of-the-erdtree-best-settings-steam-deck'], ['The Backdash: Steam Deck', 'https://thebackdash.com/tech/elden-ring-shadow-of-the-erdtree-steam-deck/'], ['PC Gamer: controllers', 'https://www.pcgamer.com/elden-ring-controller-not-working-try-this-fix'], ['Dot Esports: controllers', 'https://dotesports.com/general/news/how-to-fix-controller-not-working-in-elden-ring'],
  ['Destructoid: a broken save', 'https://www.destructoid.com/how-to-fix-elden-ring-and-shadow-of-the-erdtree-corrupted-save-files/'], ['Push Square: the PS4 version on a PS5', 'https://www.pushsquare.com/news/2022/02/playing-elden-rings-ps4-version-on-ps5-might-be-your-best-bet-for-a-stable-framerate'], ['Can I Play That: the menus', 'https://caniplaythat.com/2022/02/28/elden-ring-accessibility-menu-deep-dive/'], ['Siliconera: PS4 and PS5 saves', 'https://www.siliconera.com/?p=904531'], ['MeinMMO: smoother on consoles', 'https://mein-mmo.de/en/how-you-can-play-elden-ring-smoother-on-the-ps5-and-xbox-series-x,795317'],
] as const;
export const FixPage = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Fix my game" art="/aaa/elden-ring/photos/volcano-manor.webp" intro="Pick what is wrong and do one step at a time. Try the game after each one. For PC, Steam Deck and consoles." sources={SOURCES} noButtons noSpoilers>
    <Section id="problem" title="What is wrong?">
      <Fixer fixes={FIXES} pic={pic} help={['Bandai Namco’s help', 'https://service-en.bandainamcoent.eu/']} last="Write to Bandai Namco. Say what you play on, what you see and which steps you already did." />
    </Section>
    <Section id="also" title="Not a mistake of the game" sub="Three things people often take for one.">
      <Tips tips={[
        ['It won’t go over 60 frames', 'The limit is built in on every platform. Only a mod takes it off, and that means playing offline.', at('hidden-rules')],
        ['The expansion doesn’t show up', <>It has no line of its own in the menu. You get in through the game, after two bosses. <L at="tools/can-i#dlc">How to start it</L></>, at('fragment')],
        ['A person or a door is gone', <>Most people move on when you beat a boss or rest at a grace. <L at="tools/quests">Quests</L> says where each one waits, and when they leave for good.</>, at('quests')],
      ]} />
    </Section>
  </Page>
);
