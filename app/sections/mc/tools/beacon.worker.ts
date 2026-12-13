// Runs the beacon search away from the page, so the page keeps responding (12.2 million stacks at 6 glass).
import { search } from './beaconSearch';

self.onmessage = (e: MessageEvent<{ cols: number[]; target: number; max: number }>) => {
  postMessage(search(e.data.cols, e.data.target, e.data.max, 24));
};
