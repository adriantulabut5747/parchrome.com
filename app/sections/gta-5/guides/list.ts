// Every GTA 5 guide, newest first for the lobby, in reading order for the hub: [slug, name on the card, one line, picture].
export const GUIDES = [
  ['first-hours', 'The first hours', 'What to do first, and what can wait.', 'first-hours'], ['tips', 'Tips the game never tells you', 'Short ones that save time, money and deaths.', 'tips'], ['mistakes', 'Mistakes nearly everyone makes', 'Four of them can’t be undone.', 'mistakes'], ['shortcuts', 'Shortcuts and controls', 'Every button, drawn as yours.', 'shortcuts'],
  ['money', 'Getting rich', 'What pays, and what is worth buying.', 'money'], ['endings', 'The three endings', 'What each one costs. Spoilers stay hidden.', 'endings'],
  ['100-percent', 'The road to 100%', 'What counts, in the quickest order.', '100-percent'], ['collectibles', 'Every collectible', 'What they are for and where to start.', 'collectibles'], ['stunt-jumps', 'All 50 stunt jumps', 'How to land them, with a list to tick.', 'stunt-jumps'], ['rampages', 'All five rampages', 'Where they are and how to get gold.', 'rampages'], ['stores', 'Robbing the stores', 'Do it clean, and don’t lose count.', 'stores'], ['gold-medals', 'Gold medals', 'Flight school, shooting, races, triathlon.', 'gold-medals'],
  ['achievements', 'Story achievements', 'The quick ones, and the ones you can miss.', 'achievements'], ['epsilon', 'The Epsilon Program', 'Eight missions and $2.1 million.', 'epsilon'], ['coming-back', 'Coming back', 'The buttons and the story so far.', 'coming-back'],
] as const;
export const card = ([slug, title, sub, pic]: (typeof GUIDES)[number]) => ({ href: '/gta-5/guides/' + slug, title, sub, img: `/aaa/gta-5/art/${pic}-s.webp` });
/** Where most players stop, by Steam's own numbers: those guides go on top. */
export const HARD = ['gold-medals', 'stores', 'stunt-jumps', 'rampages', 'money', 'achievements'];
