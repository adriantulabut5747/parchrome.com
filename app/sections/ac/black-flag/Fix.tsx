// Fix my game: Resynced's problems in the shared box (../Fixer).
import { Section } from '~/sections/aaa';
import { AcPage } from '../core';
import { Fixer } from '../Fixer';
import { FIXES, pic } from './fixes';

export const NEWS = 'https://www.ubisoft.com/en-us/game/assassins-creed/news/', U108 = ['Ubisoft: update 1.0.8', NEWS + '5Z1RxwznM6CcrkSEVoibmh/ac-black-flag-resynced-title-update-108-patch-notes'] as const, U109 = ['PlayStation Universe: update 1.0.9, the full list', 'https://www.psu.com/news/assassins-creed-black-flag-resynced-update-1-0-9-brings-huge-list-of-bug-fixes-read-the-full-patch-notes/'] as const;
export const FixPage = () => (
  <AcPage game="black-flag" checked="2026-12-30" title="Fix my game" art="fix" at="50% 45%" noButtons noSpoilers intro="Pick what is wrong and do one step at a time. Try the game after each one. For PC, Steam Deck and consoles."
    sources={[U109, U108, ['Ubisoft: update 1.0.4', NEWS + '1hIM6iUW8BpcjMU2YP7Epi/ac-black-flag-resynced-title-update-104-patch-notes'], ['Ubisoft on Steam: updates 1.0.5 to 1.0.7 and what your PC needs', 'https://store.steampowered.com/news/app/3751950'], ['GamesRadar: the weekend the servers were down', 'https://www.gamesradar.com/games/assassin-s-creed/assassins-creed-black-flag-resynced-was-briefly-unplayable-over-the-weekend-on-pc-despite-being-a-single-player-offline-game/'], ['Driver Easy: crashes and the DirectX 12 error', 'https://www.drivereasy.com/knowledge/how-to-fix-assassins-creed-black-flag-resynced-crashing/'], ['PixelNitro: the crash after the first chapter', 'https://pixelnitro.com/?p=10202'], ['Sportsdunia: why the picture is blurry', 'https://www.sportsdunia.com/gaming/assassins-creed-black-flag-resynced-settings-and-upscaling-modes'], ['Prima Games: where the saves are', 'https://primagames.com/tips/assassins-creed-black-flag-resynced-save-file-location-pc'], ['RPG Site: consoles and moving a save', 'https://www.rpgsite.net/feature/20866-assassins-creed-black-flag-resynced-is-stunning-on-all-three-consoles'], ['Steam forum: no window on Linux', 'https://steamcommunity.com/app/3751950/discussions/0/572669207837360036/'], ['Twisted Voxel: on a Steam Deck', 'https://twistedvoxel.com/assassins-creed-black-flag-resynced-best-settings-guide-pc-steam-deck/']]}>
    <Section id="problem" title="What is wrong?">
      <Fixer fixes={FIXES} pic={pic} help={['Ubisoft’s help', 'https://www.ubisoft.com/help/assassins-creed-black-flag-resynced']} last="Write to Ubisoft, and say what you have tried already. That saves you a round of the same steps." />
    </Section>
  </AcPage>
);
