// The painted icon of each part of a guide, and an official picture for some of them: looks[guide][part] = [icon, picture]; "@michael" is a face.
type Look = readonly [icon: string, pic?: string];
export const LOOKS: Record<string, Record<string, Look>> = {
  endings: { before: ['endings'], a: ['opt-a'], b: ['opt-b'], c: ['opt-c'], after: ['stocks', 'sign'] },
  collectibles: { all: ['collectibles'], first: ['part', 'coast'], fly: ['bridge', 'dusk'], jumps: ['stunt-jumps', 'bike'], sea: ['barrel', 'lighthouse'], phone: ['camera'], last: ['golden'] },
  'stunt-jumps': { rules: ['stunt-jumps'], ready: ['streetbike'], far: ['speed'], video: ['camera'], list: ['save-check'] },
  rampages: { how: ['rampages'], gold: ['gold-medals'], five: ['guns'], missed: ['clock'] },
  stores: { steps: ['stores', 'walk'], again: ['face'], why: ['100-percent'], list: ['save-check'] },
  'gold-medals': { need: ['gold-medals'], fly: ['plane'], range: ['aim'], race: ['race'], tri: ['triathlon'], missions: ['missions'] },
  achievements: { gone: ['mistakes'], story: ['missions'], easy: ['clock'], money: ['cash'], long: ['achievements'], cheats: ['cheats'] },
  epsilon: { before: ['cash'], start: ['epsilon'], cars: ['sports'], robes: ['robe'], desert: ['sun'], end: ['bag'], tracts: ['tract'], video: ['fix'] },
};
export const iconAt = (n: string) => (n[0] === '@' ? `/aaa/gta-5/faces/${n.slice(1)}.webp` : `/aaa/gta-5/icons/${n}.svg`);
