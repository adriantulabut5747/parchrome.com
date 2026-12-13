// Runs the leather dye finder away from the page (735,000 mixes), so the page keeps responding.
import { find } from './leather';
import { near } from '../dyes';

self.onmessage = (e: MessageEvent<{ cols: number[]; target: number }>) => {
  postMessage(find(e.data.cols, e.data.target, near));
};
