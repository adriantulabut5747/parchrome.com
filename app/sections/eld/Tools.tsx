// Tools: the page that lists them all.
import { Page, ToolIndex } from '~/sections/aaa';
import { Sec } from './bits';
import { CHECKED, ELD } from './data';
import './eld.css';

export const Tools = () => (
  <Page game={ELD} className="eld-page" checked={CHECKED} title="Tools" art="/aaa/elden-ring/photos/sunset-duel.webp" intro="Everything you look up while you play. What you tick stays on this device, and every page knows it." noButtons noSpoilers>
    <Sec id="all" ico="tools" title="All tools" sub="Free, no account, and they work on your phone beside the game."><ToolIndex /></Sec>
  </Page>
);
