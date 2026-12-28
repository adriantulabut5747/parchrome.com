// Every flyting of Valhalla: a few words of each insult, and the answer that wins. Two sources agree on each answer (PowerPyx, 100% Guides).
export interface Rival { id: string; name: string; /** Region. */ where: string; /** How to find them, and what is odd about them. */ find: string; /** The second in the video of all flytings. */ at: number; /** [the insult ends or begins like this, the answer] */ rounds: readonly (readonly [says: string, answer: string])[] }
export const VERSES = { id: 'ByWec5lbFLI', by: '100% Guides' };
export const RIVALS: readonly Rival[] = ([
  ['alvis', 'Alvis', 'Norway', 'In Rygjafylke at the start of the game. Missed him? He comes to Ravensthorpe later.', 0, [
    ['be careful in choosing the words that you say', 'I’ll recall what you told me, I enter the fray.'], ['if I tell you you’re foolish and stupid and dull', 'Then I’ll tell you you’ve nothing inside of your skull.'], ['I look eagerly forward to seeing how you fare', 'I will fight you with flourish and best you with flair.']]],
  ['manning', 'Manning, Fighter of Wolves', 'Norway', 'Rygjafylke.', 129, [
    ['muscles as massive as mine', 'What you make up in muscles, you’re lacking in spine.'], ['my features are fair', 'They seem perfectly placed to give children a scare.'], ['someone so witty and quick', 'No, you’re quite like your arms: just incredibly thick.']]],
  ['jungulf', 'Jungulf', 'Ledecestrescire', 'He fights with words the way others fight with axes.', 246, [
    ['sparred against champions and bested each one', 'O, to beat such a braggart will surely be fun.'], ['a misfit, a half-wit, a foolish old grouse', 'You’re a weakling, a milksop, a cadger, a louse.'], ['greatest of flyters, a master of verse', 'Your pride is appalling, and your rhyming is worse.']]],
  ['fergal', 'Fergal the Faceless', 'Grantebridgescire', 'Only there after you finish the region’s story. The woman nearby gives you the key to his house. No answer is wrong here.', 355, []],
  ['augusta', 'Augusta the Cheerful', 'Lunden', 'Everything is upside down with her: the kindest answer wins.', 556, [
    ['her first line', 'You’re the picture of elegance, beauty and grace.'], ['rapt with excitement when you came along', 'O, your valour’s the subject of story and song.'], ['a great talent for flyting and rhyme', 'It is truly a pleasure, my partner’s sublime.']]],
  ['hogg', 'Hogg the Burly', 'Oxenefordscire', 'Outside Oxeneford.', 685, [
    ['would you battle a dragon? Then challenge me not', 'You’re barely an insect, a fly that I’ll swat.'], ['a strength that would scare off a bear', 'You’re possessed of a baldness that’s scared off your hair.'], ['heart of a lion, the loins of a horse', 'You’ve the brain of a donkey, to challenge a Norse.']]],
  ['chadwick', 'Chadwick, Monger of Gossip', 'East Anglia', 'He only repeats what others say about you.', 791, [
    ['they say Eivor’s a clod', 'Then you’re speaking to fools, and their knowledge is flawed.'], ['a coward who runs from a fight', 'And they’re sorely mistaken, I’m known for my might.'], ['terribly dense', 'Then you’ve clearly misheard them, my wit is immense.']]],
  ['ove', 'Ove the Scarred', 'Sciropescire', 'In Quatford. When the verses are over he wants a fist fight.', 893, [
    ['feared by all men, be they Northern or Saxon', 'And your thick little skull’s fit for grinding my axe on.'], ['I’m tougher than you', 'Test your might against mine, and we’ll see how you do.'], ['dispense with these poems and have a real row', 'If it’s fighting you want, I shall take you on now.']]],
  ['quiescis', 'Brother Quiescis', 'Cent', 'A monk who has sworn to be silent. Acolyte Alwin speaks for him.', 1003, [
    ['a milksop and boor', 'Though you speak through another, your writing’s still poor.'], ['to silence I’ve vowed', 'Though you choose to be quiet, your folly is loud.'], ['you’re as dim as they come', 'With such drivel to speak, I see why you keep mum.']]],
  ['thor', 'Thor', 'Asgard', 'In the mythical story that starts with the Seer.', 1203, [
    ['I’ll show you my might', 'O beware what you ask for, I’ll finish the fight.'], ['a decrepit old clod', 'I’m as wise as an owl, you’re a fool of a god.'], ['will soon meet his end', 'Well, your victory’s not what my visions portend.']]],
  ['ellette', 'Lady Ellette', 'Essexe', 'In Colcestre. Her herald speaks for her.', 1325, [
    ['my verses are known all across this great land', 'For they put all who hear them to sleep.'], ['our skills are too deeply mismatched', 'I’ll defeat you and banish all doubt.'], ['till you beg me to stop', 'Lend a salve, for your words make me ill.']]],
  ['hertha', 'Hertha the Very High', 'Jorvik', 'She stands on a wall.', 1451, [
    ['I make fools of them all', 'The one fool that I see here is up on that wall.'], ['how above you I stand', 'Then enjoy while you can, a great fall is at hand.'], ['being tiny, an ant in the loam', 'What’s it like feigning hugeness? You’re naught but a gnome.']]],
  ['borghild', 'Borghild the Alewife’s Bane', 'Eurvicscire', 'She is too drunk to rhyme. The first answer is right every time.', 1570, [
    ['your face is a wreck, you’re a blight on the Norse', 'I must remind you of your mother!'], ['pig-headed, ugly excuse for a dame', 'Now to look upon you leaves both my eyes in pain.'], ['I’m a champion, a winner', 'Try saying that again, but uncrossing your eyes.']]],
  ['stigr', 'Stigr the Amorous', 'Snotinghamscire', 'In Hemthorpe. He may ask you to spend the night. You can say no.', 1693, [
    ['not in your belt but your head', 'Yes, with words I’ll ensnare you and put you to bed.'], ['I can say that I’m hung', 'I’m as good with my lips as I am with my tongue.'], ['instead of just telling, I’ll happily show', 'While I doubt you can take me, I’ll give you a go.']]],
  ['ratatosk', 'Ratatosk', 'Jotunheim', 'A squirrel. In the mythical story.', 1849, [
    ['slain and undone by my cutting wit', 'I should like to see you try.'], ['words so sharp', 'They’re too dull to conquer me.'], ['a fat-headed fool and a puny god', 'I grow weary of your squeak.']]],
  ['fenn', 'Fenn the Wistful', 'Hamtunscire', 'North of the border with Wincestre.', 1948, [
    ['the blood of one thousand dead men', 'To wear blood is a joy, I’m quite striking in red.'], ['the killing, the torture, the slaves', 'It is not mine to judge, only fill up the graves.'], ['one life to live, so why throw it away', 'To ensure that I’ll sit in Valhalla one day.']]],
] as const).map(([id, name, where, find, at, rounds]) => ({ id: 'fly-' + id, name, where, find, at, rounds }));
