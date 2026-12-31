// Screenshots by players from Steam's public pages (picture 'mgv-c-<name>'), and the page of each one.
import type { Source } from '~/sections/aaa';
const ID: Record<string, string> = {
  'birthday-5': '3617001567',
  'birthday-9': '3520858469',
  'box-6': '3759581798',
  'boxslide-2': '3459498064',
  'cigar-10': '3556857904',
  'dhorse-1': '181142704',
  'dhorse-5': '3550322484',
  'dhorse-6': '3579065043',
  'gold-10': '3812251342',
  'gunsm-1': '181142704',
  'jackal-1': '181142704',
  'jackal-9': '528617658',
  'jacket-10': '2182729962',
  'kojima-2': '3724798925',
  'ninja-10': '661784043',
  'ocelotm-6': '3794247082',
  'pt-5': '3782986662',
  'puppy-5': '3531268383',
  'puppy-6': '2667985676',
  'puppy-7': '3849652469',
  'shower-7': '1803063612',
  'water-1': '181142704',
  'water-5': '3564237209',
  'worm-5': '1649272016',
};
/** The sources of the player screenshots a page shows. */
export const by = (...names: string[]): Source[] => names.map((n, i) => [`Photo by a player on Steam, ${i + 1}`, 'https://steamcommunity.com/sharedfiles/filedetails/?id=' + ID[n]]);
