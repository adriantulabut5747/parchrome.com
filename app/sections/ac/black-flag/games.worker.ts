import { best, type GameId, type State } from './games';
onmessage = (e: MessageEvent<{ n: number; id: GameId; s: State }>) => postMessage({ n: e.data.n, got: best(e.data.id, e.data.s) });
