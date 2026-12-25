// The painted icon of each part of a guide, and one of Konami's pictures for some: LOOKS[guide][part] = [icon, picture].
// Where both games have a part of the same name, "part:delta" is the one of Snake Eater Delta.
import type { Which } from './core';

type Look = readonly [icon: string, pic?: string];
export const LOOKS: Record<string, Record<string, Look>> = {
  'play-order': { two: ['play-order', 'd4'], release: ['clock'], story: ['tape', 'v4'], where: ['bag'] },
  'before-you-start': { setup: ['first-hours', 'v3'], first: ['binos', 'v5'], know: ['tips'], 'setup:delta': ['styles', 'd2'], 'first:delta': ['eye', 'd8'], 'know:delta': ['tips'] },
  'common-mistakes': { base: ['generator', 'v6'], field: ['soldier', 'v7'], story: ['tape'], gone: ['mistakes'], sneak: ['eye', 'd6'], body: ['cure', 'd5'], miss: ['mistakes'], style: ['camo'] },
  'where-players-stop': { numbers: ['steps'], six: ['bolt', 'v2'], twelve: ['night', 'v3'], end: ['file-46'], 'numbers:delta': ['steps'], pain: ['hornet', 'd7'], fear: ['crossbow'], 'end:delta': ['scope', 'd4'] },
  'coming-back': { hands: ['hand'], where: ['map', 'v7'], 'where:delta': ['map', 'd4'], 'story-0': ['tape', 'v1'], 'story-1': ['bandana', 'v4'], 'story-2': ['heli', 'v3'], 'story-3': ['file-46', 'v5'], 'story-1:delta': ['jump', 'd1'], 'story-2:delta': ['monkey', 'd3'], 'story-3:delta': ['mountain', 'd2'], 'story-4:delta': ['flower', 'd9'], first: ['first-hours'] },
  'delta-stealth': { number: ['camo', 'd2'], grab: ['hand', 'd6'], far: ['mk22', 'd8'], tricks: ['box'], seen: ['mistakes'] },
  'delta-healing': { bars: ['heart'], cure: ['cure'], food: ['ration', 'd8'], bad: ['mushroom'], run: ['bag'] },
  'delta-last-chances': { how: ['save-files'], one: ['house', 'd6'], two: ['truck'], three: ['mushroom', 'd4'], four: ['door'], five: ['key', 'd2'], six: ['c4'] },
  'delta-tips': { watch: ['camera'], guards: ['guard', 'd4'], body: ['heart', 'd5'], save: ['save-files'], secret: ['easter-eggs'] },
  'delta-second-run': { levels: ['steps'], question: ['cap'], plus: ['again', 'd3'], plan: ['stopwatch'] },
  'delta-foxhound': { rules: ['medal'], watch: ['camera'], ready: ['bag', 'd3'], load: ['save-files'], kills: ['mistakes'], else: ['aim', 'd1'] },
  'v-stealth': { look: ['binos', 'v7'], time: ['night', 'v1'], in: ['run'], cut: ['bolt'], seen: ['mistakes', 'v3'], learn: ['guard'] },
  'v-shortcuts': { box: ['box'], out: ['heli', 'v3'], base: ['helipad', 'v6'], work: ['tools'], wait: ['cigar'] },
  'v-side-ops': { first: ['side-ops'], smith: ['rifle', 'v4'], money: ['diamond'], story: ['tape', 'v8'], fun: ['photo'] },
  'v-quiet': { get: ['scope'], use: ['aim', 'v7'], bond: ['heart'], leave: ['mistakes'], back: ['again'] },
  'v-tips': { watch: ['camera'], fight: ['soldier', 'v7'], home: ['shower', 'v5'], set: ['tools'], more: ['tips'] },
  'v-true-ending': { list: ['file-46'], skip: ['run'], stuck: ['fix'], quiet: ['scope', 'v5'], after: ['gift'] },
};
export const look = (slug: string, part: string, w: Which) => { const g = LOOKS[slug]; return g?.[part + ':' + w] ?? g?.[part]; };
