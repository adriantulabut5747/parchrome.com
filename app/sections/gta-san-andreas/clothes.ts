// What the six clothes shops of San Andreas sell: each piece with its price and the points it gives. Numbers and pictures: Grand Theft Wiki (CC BY-SA 3.0).
// The best of each kind has the same numbers in the GTA Wiki's table from the game's own files. Pictures: public/aaa/gta-san-andreas/wear/<id>.webp
export type Kind = 'top' | 'legs' | 'shoes' | 'face' | 'watch' | 'chain' | 'hat';
export interface Piece { id: string; shop: string; kind: Kind; name: string; price: number; respect: number; looks: number }
export const KINDS: readonly (readonly [Kind, string])[] = [['top', 'Top'], ['legs', 'Pants'], ['shoes', 'Shoes'], ['face', 'Glasses'], ['watch', 'Watch'], ['chain', 'Chain'], ['hat', 'Hat']];
const slug = (s: string) => s.toLowerCase().replace(/[’'.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** [its id, its name, what opens it] */
export const SHOPS = [['binco', 'Binco', 'Nines and AK’s'], ['sub', 'Sub Urban', 'Nines and AK’s'], ['pro', 'ProLaps', 'Nines and AK’s'], ['zip', 'ZIP', 'Are You Going to San Fierro?'], ['vic', 'Victim', 'Learning to Fly'], ['did', 'Didier Sachs', 'Saint Mark’s Bistro']] as const;
/** kind | name | dollars | respect | sex appeal */
const ROWS: Record<string, string> = {
  binco: `top|Black Tank|10|2|3
top|L.S. T-Shirt|10|0|0
top|White Tank|10|2|3
top|White T-Shirt|15|0|0
top|Checkered Shirt|20|3|0
top|Sharps T-Shirt|20|2|0
top|Combat Jacket|30|10|0
top|Eris T-Shirt|35|15|7
top|Eris T-Shirt2|35|5|7
top|Green Shirt|40|15|3
top|Green Hoody|45|15|5
top|Track Top|70|5|9
legs|Beige Pants|35|1|0
legs|Green Track Pants|40|9|2
legs|Gray Pants|55|0|1
legs|Olive Pants|55|5|1
legs|Urban Camo|55|2|1
legs|Woodland Camo|55|6|1
legs|Blue Jeans|60|0|0
legs|Green Jeans|60|15|5
legs|Sweat Pants|60|3|2
legs|Track Pants|70|5|5
shoes|Flip-Flops|15|0|0
shoes|Sandals|15|0|0
shoes|Sandal & Socks|20|0|0
shoes|Black Low-Tops|50|1|1
shoes|Blue Low-Tops|50|1|1
shoes|Green Low-Tops|50|3|1
shoes|Hi-Top Kicks|50|2|1
shoes|Cowboy Boots|100|1|2
shoes|Hi-Top Sneaks|100|3|2
chain|Dogtags|10|1|0
chain|Africa Pendant|12|1|1
watch|Pink Watch|15|0|0
watch|Yellow Watch|15|0|0
face|Eyepatch|5|0|0
face|Joke Glasses|10|0|0
face|Joke Mask|20|0|0
face|Black Rag|50|1|0
face|Blue Rag|50|1|0
face|Green Rag|50|2|0
face|Red Rag|50|1|0
hat|Trucker Hat|5|0|0
hat|Cowboy Hat|10|0|0
hat|Leopard Cowboy|10|0|0
hat|Watch Cap|15|2|0
hat|Black Rag Back|25|1|1
hat|Black Rag Front|25|1|1
hat|Blue Rag Back|25|1|1
hat|Blue Rag Front|25|1|1
hat|Green Rag Back|25|3|2
hat|Green Rag Front|25|3|1
hat|Red Rag Back|25|1|1
hat|Red Rag Front|25|1|1`,
  sub: `top|White Heat T|35|5|0
top|Bobo Ape T|115|17|13
top|Red Bobo T|80|12|12
top|Base 5 T|80|15|12
top|Suburban T|60|15|10
top|Mercury Hood|70|15|10
top|Base 5 Hood|105|20|14
top|Rockstar Hood|120|17|15
top|Vest & T-Shirt|30|0|0
top|Green Windbreaker|30|13|5
top|Blk (Black) Windbreaker|30|5|5
top|Rockstar Sweat|60|10|10
legs|Gray Shorts|30|0|0
legs|Olive Shorts|30|5|0
legs|Gray Chonglers|50|2|1
legs|Green Chonglers|50|6|0
legs|Red Chonglers|50|6|2
legs|Blue Chonglers|50|2|2
legs|Green Shorts|30|0|5
legs|Red Jeans|60|0|0
shoes|Black Hi-Tops|55|2|1
shoes|Red Hi-Tops|55|2|1
shoes|Orange Hi-Tops|50|2|1
shoes|White Low-Tops|70|2|2
shoes|Gray Low-Tops|65|2|1
shoes|Black Low-Tops|65|2|2
shoes|White Hi-Tops|80|3|2
shoes|Strap Sneakers|80|3|2
chain|Silver Cuban|200|2|2
chain|L.S. Chain|50|2|0
watch|Face Watch|70|1|2
watch|Face Black|120|2|2
face|Red Tint|200|1|1
face|Blue Tint|220|1|1
hat|Red Cap|40|1|0
hat|Red Cap (Back)|40|1|0
hat|Red Cap (Side)|40|1|0
hat|Red Cap (Tilt)|40|1|0
hat|Red Cap (Up)|40|1|0
hat|Blue Cap|40|1|0
hat|Blue Cap (Back)|40|1|0
hat|Blue Cap (Side)|40|1|0
hat|Blue Cap (Tilt)|40|1|0
hat|Blue Cap (Up)|40|1|0
hat|Black Skully|60|1|0
hat|Green Skully|60|3|0`,
  pro: `top|Rimmers Jacket|150|5|5
top|R-Star Jacket|200|10|5
top|Dribblers Vest|30|7|5
top|Saint’s Shirt|30|7|5
top|69-ers T-Shirt|50|7|5
top|ProLaps T-Shirt|50|7|10
top|ProLaps Black T|50|7|10
top|Bandits Top|70|7|5
top|Track Top|85|10|15
top|Leisure Top|30|0|0
top|Slappers Top|150|5|2
top|Baseball T|80|10|5
legs|Track Pants|100|5|5
legs|Blk (Black) Track Pants|120|5|5
legs|Blu (Blue) Track Pants|140|5|5
legs|Ball Shorts|60|5|1
legs|Boxing Shorts|60|5|1
legs|Dribbler Shorts|60|5|1
legs|Leisure Pants|50|0|0
shoes|Mid-Top Sneaker|115|5|3
shoes|Black Hi-Tops|70|3|2
shoes|Blue Hi-Tops|65|2|2
shoes|Green Hi-Tops|60|5|2
shoes|Red Sneakers|80|2|3
shoes|Blue Sneakers|75|2|2
shoes|White Sneakers|70|2|2
shoes|White Mid-Tops|70|4|2
shoes|Black Mid-Tops|70|4|2
shoes|Boxing Shoes|70|0|0
chain|Stop Watch|20|0|0
chain|Saints Chain|25|1|0
watch|Pro-Laps White|440|0|0
watch|Pro-Laps Black|770|1|0
face|Aviators|150|1|2
face|Sun Glasses|150|2|2
hat|Green Cap|40|1|0
hat|Green Cap (Back)|40|1|0
hat|Green Cap (Side)|40|1|0
hat|Green Cap (Tilt)|40|1|0
hat|Green Cap (Up)|40|1|0
hat|Boxing Helmet|80|0|0
hat|Hockey Mask|40|2|0
hat|Fullface Helmet|150|2|1
hat|MotoX Helmet|100|0|0
hat|Helmut|100|1|0`,
  zip: `top|Blue Hoody|65|5|5
top|Black Hoody|65|5|5
top|Striped T-Shirt|10|5|5
top|Brown Shirt|40|5|10
top|Sky Blue Shirt|40|7|10
top|Yellow Shirt|40|7|10
top|Gray Shirt|40|7|10
top|Plaid Shirt|20|3|0
top|Cream Logo T|35|0|5
top|Gray Logo T|35|0|5
top|Jean Jacket|90|10|20
top|Bowling Shirt|70|7|13
legs|Beige Khakis|150|10|7
legs|Olive Khakis|150|10|7
legs|Black Khakis|150|8|8
legs|Blue Khakis|150|8|7
legs|Beige Shorts|80|6|3
legs|Blue Shorts|80|6|3
shoes|Gray Boots|125|5|5
shoes|Red Boots|135|5|5
shoes|Brown Boots|115|2|4
shoes|Hiking Boots|110|4|2
chain|Leaf Chain|100|2|1
chain|Gold Cuban|350|2|2
watch|Zip Blue|100|2|2
watch|Zip Gold|220|2|2
face|Black Shades|100|2|2
face|Brown Shades|150|2|2
hat|Black Sun Hat|20|2|2
hat|Plaid Sun Hat|20|2|2
hat|Cap|40|1|0
hat|Cap (Back)|40|1|0
hat|Cap (Side)|40|1|0
hat|Cap Tilted|40|1|0
hat|Cap Rim Up|40|1|0`,
  vic: `top|Hooded Jacket|75|17|15
top|Gray Jacket|1620|20|25
top|Black Jacket|300|10|20
top|Biker Jacket|320|17|15
top|Chore Coat|320|15|10
top|Hawaiian Shirt|200|7|13
top|Blue Hawaiian|300|7|13
top|Sports Jacket|450|13|17
top|Madd Tagg T|30|5|5
top|Green Tagg T|30|5|5
top|Loc-Down T|200|5|5
top|Loc-Down Vest|300|5|5
legs|Leather Pants|875|8|8
legs|Gray Pants|800|8|10
legs|Black Pants|800|8|10
legs|Jean Shorts|1000|9|7
shoes|Cowboy Boots|500|4|5
shoes|Biker Boots|145|3|3
shoes|Snake Skin|1000|5|5
chain|Silver Chain|450|2|1
chain|Gold Chain|550|2|2
watch|Gold Gnocchi|1500|1|2
watch|Silver Gnocchi|3000|2|2
face|Black Shades|500|2|2
face|Green Tint|400|2|2
hat|Red Beret|900|1|3
hat|Black Beret|900|1|3
hat|Black Cap|40|2|0
hat|Black Cap (Back)|40|2|0
hat|Black Cap (Side)|40|1|0
hat|Black Cap (Tilt)|40|1|0
hat|Black Cap (Up)|40|1|0`,
  did: `top|Tweed Jacket|5500|25|25
top|Red Jacket|4000|23|25
top|Blue Jacket|3000|22|25
top|Yellow Jacket|6000|25|25
top|Tuxedo|7000|20|25
top|Green Jacket|5500|25|15
top|Letterman Top|1525|15|5
legs|Red Pants|2000|9|10
legs|Blue Pants|2500|9|10
legs|Yellow Pants|4000|10|10
legs|Tweed Pants|3000|10|10
legs|Tuxedo Pants|3000|9|10
legs|Green Pants|1500|10|6
shoes|Black Shoes|2500|5|5
shoes|Brown Shoes|1100|4|5
shoes|Spats|350|5|5
chain|Cross Chain|5000|2|2
chain|Dollar Chain|2000|2|2
watch|Gold Crowex|8000|3|3
watch|Silver Crowex|5000|3|3
face|Black Shades|600|1|2
face|Black Rim|800|2|2
hat|Dark Trilby|300|3|2
hat|Light Trilby|300|3|2
hat|Black Derby|500|1|2
hat|Red Derby|600|2|3
hat|Blue Derby|600|2|2
hat|Yellow Derby|700|3|2
hat|Green Derby|550|3|2
hat|Gray Boater|800|3|2
hat|Black Boater|700|3|2`,
};
export const PIECES: Piece[] = SHOPS.flatMap(([shop]) => ROWS[shop].split('\n').map(l => { const [kind, name, price, respect, looks] = l.split('|'); return { id: `${shop}-${kind}-${slug(name)}`, shop, kind: kind as Kind, name, price: +price, respect: +respect, looks: +looks }; }));
/** The best piece of each kind for what you want. Of two that give the same, the cheaper one. `most`: the most one piece may cost. */
export const best = (by: 'looks' | 'respect', most = Infinity) => Object.fromEntries(KINDS.filter(([k]) => k !== 'hat').map(([k]) => [k, PIECES.filter(p => p.kind === k && p.price <= most).sort((a, b) => b[by] - a[by] || a.price - b.price)[0].id])) as Partial<Record<Kind, string>>;
