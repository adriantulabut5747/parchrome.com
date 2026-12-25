// The painted icon of each part of a guide, and an official picture for some of them: looks[guide][part] = [icon, picture]; "@michael" is a face.
type Look = readonly [icon: string, pic?: string];
export const LOOKS: Record<string, Record<string, Look>> = {
  'first-hours': { who: ['people', 'pair'], 'first-money': ['cash'], 'do-early': ['clock', 'franklin'], wait: ['mistakes'], jewel: ['heists'] },
  tips: { police: ['police', 'chase'], fights: ['guns', 'fire'], cars: ['sports', 'car'], skills: ['run'], time: ['night'] },
  mistakes: { 'cant-undo': ['mistakes'], money: ['cash'], time: ['clock', 'traffic'], cheats: ['cheats'] },
  shortcuts: { hidden: ['star-plus'], foot: ['run'], car: ['sports'], air: ['plane'], menus: ['phone'] },
  money: { big: ['stocks', 'villa'], heists: ['heists'], once: ['bag'], again: ['truck'], own: ['house', 'street'] },
  endings: { before: ['endings'], a: ['opt-a'], b: ['opt-b'], c: ['opt-c'], after: ['stocks', 'sign'] },
  '100-percent': { counts: ['100-percent'], story: ['missions', 'crew'], franklin: ['people', 'franklin'], flight: ['plane', 'train'], collect: ['collectibles', 'cable'], hobbies: ['triathlon'], once: ['save-check'], reward: ['achievements'] },
  collectibles: { all: ['collectibles'], first: ['part', 'coast'], fly: ['bridge', 'dusk'], jumps: ['stunt-jumps', 'bike'], sea: ['barrel', 'lighthouse'], phone: ['camera'], last: ['golden'] },
  'stunt-jumps': { rules: ['stunt-jumps'], ready: ['streetbike'], far: ['speed'], video: ['camera'], list: ['save-check'] },
  rampages: { how: ['rampages'], gold: ['gold-medals'], five: ['guns'], missed: ['clock'] },
  stores: { steps: ['stores', 'walk'], again: ['face'], why: ['100-percent'], list: ['save-check'] },
  'gold-medals': { need: ['gold-medals'], fly: ['plane'], range: ['aim'], race: ['race'], tri: ['triathlon'], missions: ['missions'] },
  achievements: { gone: ['mistakes'], story: ['missions'], easy: ['clock'], money: ['cash'], long: ['achievements'], cheats: ['cheats'] },
  epsilon: { before: ['cash'], start: ['epsilon'], cars: ['sports'], robes: ['robe'], desert: ['sun'], end: ['bag'], tracts: ['tract'], video: ['fix'] },
  'coming-back': { hands: ['shortcuts'], where: ['map', 'desert'], 'story-1': ['@michael', 'michael'], 'story-2': ['@trevor', 'trevor'], 'story-3': ['@franklin', 'rifle'], now: ['first-hours', 'dusk'] },
};
export const iconAt = (n: string) => (n[0] === '@' ? `/aaa/gta-5/faces/${n.slice(1)}.webp` : `/aaa/gta-5/icons/${n}.svg`);
