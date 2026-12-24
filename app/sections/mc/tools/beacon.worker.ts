// Runs the beacon search away from the page (800,000 stacks at 5 glass).
import { search } from './beaconSearch';

self.onmessage = (e: MessageEvent<{ cols: number[]; target: number; max: number }>) => {
  const { cols, target, max } = e.data;
  postMessage({ target, best: search(cols, target, max, 24) });
};
