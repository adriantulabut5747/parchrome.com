import { CanPage, wiki } from '../CanPage';
import { PICS, TOPICS } from './can';

export const CanI = () => (
  <CanPage game="zero-dawn" name="Zero Dawn" topics={TOPICS} pics={PICS} sources={[wiki('New_Game%2B'), wiki('Difficulty'), wiki('Override'), wiki('The_Looming_Shadow'), wiki('Rost'), wiki('Nil'), wiki('Seyka'), ['PowerPyx: trophy guide', 'https://www.powerpyx.com/horizon-zero-dawn-trophy-guide-roadmap/'], ['Steam forum: is there a respec?', 'https://steamcommunity.com/app/1151640/discussions/0/4300445879347905416'], ['Prima Games: how to start The Frozen Wilds', 'https://primagames.com/tips/horizon-zero-dawn-how-start-frozen-wilds'], ['PlayStation: help for the Remastered', 'https://www.playstation.com/en-us/support/games/horizon-zero-dawn-remastered/'], ['Steam forum: PS4 save to PC', 'https://steamcommunity.com/app/2561580/discussions/0/4634860082274827548']]} />
);
