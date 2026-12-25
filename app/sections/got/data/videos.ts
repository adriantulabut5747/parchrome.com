// PowerPyx's guide videos, each about one thing, so they start at 0:00. Titles and channel checked with YouTube's own oEmbed.
import type { Clip } from '~/sections/aaa';
const v = (id: string, title: string): Clip => ({ id, by: 'PowerPyx', title });
export const VIDEO = {
  shrines: v('u2ucCqsFlFY', 'All Shinto shrine locations'), altars: v('q-neqJy91lg', '10 hidden altar locations'), duels: v('2U5c5f9_kb8', 'All duel locations'),
  uchitsune: v('6XQ45T4ruDQ', 'The Curse of Uchitsune, the whole tale'), tadayori: v('oZQOFZk8SCo', 'The Legend of Tadayori, the whole tale'), flame: v('vU9ubU8KxJs', 'The Undying Flame and the climb of Mount Jogaku'),
  riku: v('1OtMmxIHo9E', 'The Legend of Black Hand Riku, the whole tale'), kazumasa: v('rK9pR_TOr0E', 'The Legacy of Kazumasa Sakai and the horse armor'),
  sanctuaries: v('8lNwD6mNJtI', 'All animal sanctuary locations on Iki'), monkey: v('PxxFb_H3lm0', 'The Monkey See trophy on Saruiwa'), cove: v('qnitnSBwf-Y', 'All bokken duels at the Hidden Cove'),
  foxes: v('SU5fM7YCkWg', 'All 49 Inari shrines'), bamboo: v('8s-FsMVXxTk', 'All 16 bamboo strikes'), springs: v('u4FrE33Hzo0', 'All 18 hot springs'),
  archery: v('sNV7c6E94a8', 'All 8 archery challenges on Iki'), forgotten: v('kFldjEjCSG0', 'All forgotten shrines on Iki and their answers'), pillars: v('kqJKgSKh6Qo', 'All 23 pillars of honor'),
  witness: v('DgizIkHiycY', 'The Witness Protection trophy'), wrist: v('eaP_OQDw3fY', 'The All in the Wrist trophy'), fall: v('eIKAahVAY0E', 'The Have a Nice Fall trophy'),
  gifted: v('aUWdOG5c35Y', 'The Gifted trophy'), dirge: v('Ws2ftqgVQ-U', 'The Dirge of the Fallen Forge trophy'), merchants: v('02ofiezsT9I', 'Iki’s dye and horse armor merchants'),
} as const;
