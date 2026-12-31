// The twenty big fights told move by move on the Bosses page.
/** The twenty fights told move by move, in the order you meet them: the boss's pin, then its name. */
export const FIGHTS: readonly (readonly [slug: string, pin: string, name: string])[] = [
  ['margit', 'b10000850', 'Margit'], ['godrick', 'b10000800', 'Godrick'], ['rennala', 'b14000800', 'Rennala'], ['radahn', 'b1252380800', 'Starscourge Radahn'], ['rykard', 'b16000800', 'Rykard'], ['morgott', 'b11000800', 'Morgott'],
  ['fire-giant', 'b1052520800', 'Fire Giant'], ['godskin-duo', 'b13000850', 'Godskin Duo'], ['maliketh', 'b13000800', 'Maliketh'], ['placidusax', 'b13000830', 'Placidusax'], ['mohg', 'b12050800', 'Mohg, Lord of Blood'], ['malenia', 'b15000800', 'Malenia'],
  ['hoarah-loux', 'b11050800', 'Godfrey'], ['elden-beast', 'b19000800', 'Radagon and the Elden Beast'], ['dancing-lion', 'b20000800', 'Dancing Lion'], ['rellana', 'b2048440800', 'Rellana'], ['messmer', 'b21010800', 'Messmer'], ['bayle', 'b2054390800', 'Bayle'], ['gaius', 'b2049480800', 'Commander Gaius'], ['last-dlc-boss', 'b20010800', 'Promised Consort Radahn'],
];
/** The fights told move by move on the Bosses page, by the boss's pin. */
export const BEAT: Record<string, string> = Object.fromEntries(FIGHTS.map(([slug, pin]) => [pin, slug]));
