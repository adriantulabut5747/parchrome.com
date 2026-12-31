// Every cheat of San Andreas. The PC codes were run through the game's own check (tests/gta-sa.test.mjs does it again): it only
// keeps a number for each code, so the short code and Rockstar's own word both work. The buttons are those of the PS2.
export type Version = 'de' | 'og';
export interface Cheat {
  word: string; /** Rockstar's own word for it. */ say?: string; icon: string; name: string; does: string;
  /** The buttons in short, as in ../gta-5/cheatList.ts: X cross, C circle, S square, T triangle, 1 L1, 2 L2, 3 R1, 4 R2, U D L R the D-pad. */ code?: string;
  /** "og": no longer in the Definitive Edition. "de": new there. */ only?: Version; /** Guides disagree if the Definitive Edition still has it. */ unsure?: true;
  /** On a PC only the Definitive Edition knows the word; the buttons are old. */ late?: true;
}
const c = (word: string, say: string, icon: string, name: string, does: string, code?: string, more: Partial<Cheat> = {}): Cheat => ({ word, say: say || undefined, icon, name, does, code, ...more });
// The name is all the small list shows: what it does, in as few words as it takes. (Some lists have the buttons of VKYPQCF down as taxis with nitro.)
const OG = { only: 'og' } as const, DE = { only: 'de' } as const, MAYBE = { unsure: true } as const, LATE = { late: true } as const;

export const CHEATS: readonly (readonly [group: string, icon: string, rows: readonly Cheat[]])[] = [
  ['CJ', 'gunman', [
    c('HESOYAM', 'INEEDSOMEHELP', 'cash', 'Health, armor and $250,000', 'Also repairs your car.', '341XLDRULDRU'),
    c('BAGUVIX', 'NOONECANHURTME', 'shield', 'Bullets don’t hurt you', 'Explosions, falls and drowning still do.', 'DXRLR3RDUT', OG),
    c('YECGAA', 'ROCKETMAN', 'jetpack', 'Jetpack', 'Walk into it and fly.', 'UDLR1234UDLR'),
    c('AIYPWZQP', 'LETSGOBASEJUMPING', 'parachute', 'Parachute', 'It lands on your back.', 'LR12344UDR1'),
    c('LFGMHAL', 'KANGAROO', 'jump', 'Super jump', 'About ten times as high.', 'UUTTUULRS44'),
    c('IAVENJQ', 'STINGLIKEABEE', 'fist', 'Super punch', 'One punch is enough. Theirs is enough for you too.', 'ULXT3CCC2'),
    c('CVWKXAM', 'MANFROMATLANTIS', 'scuba', 'Never run out of air', 'Swim under water as long as you like.', 'DL1DD4D2D'),
    c('AEDUWNV', 'IAMNEVERHUNGRY', 'fruit', 'Never hungry', 'CJ doesn’t have to eat.', 'S23TUS2UX', OG),
    c('MUNASEF', 'TAKEACHILLPILL', 'pill', 'Slow motion and harder hits', 'Like the adrenaline pills in the game.', 'XXS31XDLX', OG),
    c('SZCMAWO', '', 'rampages', 'CJ dies', 'He wakes up at the hospital.', 'R2D3LL3121'),
    c('EXPANDDOME', '', 'face', 'Big heads', 'Everyone gets one.', 'UUDDLRLRCX', DE),
  ]],
  ['CJ’s stats', 'dumbbell', [
    c('JYSDSOD', 'BUFFMEUP', 'dumbbell', 'Full muscle', '', 'TUULRSCL'),
    c('BTCDBCB', 'WHOATEALLTHEPIES', 'fruit', 'Full fat', '', 'TUULRSCD'),
    c('KVGYZQK', 'LEANANDMEAN', 'run', 'Skinny', 'No fat and no muscle.', 'TUULRSCR'),
    c('VKYPQCF', 'ICANGOALLNIGHT', 'heart', 'Full stamina', 'Run, swim and cycle much longer.', 'UXTXTXS4R'),
    c('OGXSDAG', 'WORSHIPME', 'people', 'Full respect', 'More of your gang can follow you.', '13TD4X1U2211'),
    c('EHIBXQS', 'HELLOLADIES', 'eye', 'Full sex appeal', 'Every girlfriend says yes.', 'CTTUC32UT111'),
    c('NCSGDAG', 'PROFESSIONALKILLER', 'aim', 'Best aim with every gun', 'Faster shots, more range, and two small guns at once.', 'DSXL34LDD111'),
    c('VQIMAHA', 'NATURALTALENT', 'driver', 'Best driving and flying', 'It opens the airports early too.', 'S2X322L3R111'),
  ]],
  ['Weapons', 'guns', [
    c('LXGIWYL', 'THUGSARMOURY', 'guns', 'Weapons 1 (AK-47, rockets)', 'Also a bat, pistol, shotgun, Micro SMG, rifle, Molotovs and a spray can.', '3414LDRULDRU'),
    c('KJKSZPJ', 'PROFESSIONALSKIT', 'blade', 'Weapons 2 (sniper, grenades)', 'Also a knife, Desert Eagle, sawn-off shotgun, Tec-9, M4 and flamethrower.', '3414LDRULDDL'),
    c('UZUMYMW', 'NUTTERSTOYS', 'blast', 'Weapons 3 (chainsaw, SMG)', 'Also a silenced pistol, combat shotgun, M4, heat-seeking rockets and satchels.', '3414LDRULDDD'),
    c('WANRLTW', 'FULLCLIP', 'barrel', 'Endless ammo', 'You never reload. Nobody else does either.', '13S3L43LSD11'),
    c('OUIQDMW', 'IWANNADRIVEBY', 'aim', 'Aim any gun from the car', 'You get a Micro SMG if you have no gun for it.', 'UUS2RX3D4C', OG),
  ]],
  ['Police', 'police', [
    c('ASNAEB', 'TURNDOWNTHEHEAT', 'star-minus', 'No wanted level', 'The police forget you at once.', '33C4UDUDUD'),
    c('AEZAKMI', 'IDOASIPLEASE', 'shield', 'Freeze your wanted level', 'Lose your stars first, and the police leave you alone.', 'CRCRLSTU'),
    c('OSRBLHH', 'TURNUPTHEHEAT', 'star-plus', 'Two more stars', '', '33C4LRLRLR'),
    c('LJSPQK', 'BRINGITON', 'police', 'Six stars', 'Tanks and jets come for you.', 'CRCRLSXD'),
  ]],
  ['Get a vehicle', 'sports', [
    c('JUMPJET', '', 'plane', 'Fighter jet (Hydra)', 'It has rockets and takes off straight up.', 'TTSCX11DU'),
    c('OHDUDE', '', 'heli', 'Attack helicopter (Hunter)', 'With rockets and a minigun.', 'CX1CC1C34211'),
    c('AIWPRTON', 'TIMETOKICKASS', 'tank', 'Tank (Rhino)', '', 'CC1CCC123TCT'),
    c('AGBDLCID', 'MONSTERMASH', 'rare-cars', 'Monster truck', '', 'RU333DTTXC11'),
    c('KGGGDKP', 'IWANTTOHOVER', 'speed', 'Hovercraft (Vortex)', 'Drives on land and on water.', 'TTSCX12DD'),
    c('URKQSRK', 'FLYINGTOSTUNT', 'duster', 'Stunt plane', '', 'CU12D311LLXT'),
    c('AKJJYGLC', 'FOURWHEELFUN', 'dirtbike', 'Quad bike', '', 'LLDDUUSCT34'),
    c('PDNEJOH', 'VROCKPOKEY', 'race', 'Race car (Hotring A)', '', '3C4R12XXS3'),
    c('VPJTQWV', 'JUSTTRYANDSTOPME', 'race', 'Race car (Hotring B)', '', '41CR13RUC4'),
    c('CQZIJMB', 'OLDSPEEDDEMON', 'muscle', 'Crash car (Bloodring Banger)', '', 'D3C22X31LL'),
    c('KRIJEBR', 'CELEBRITYSTATUS', 'limo', 'Limousine (Stretch)', '', '4U2LL31CR'),
    c('AQTBCODX', 'WHERESTHEFUNERAL', 'tomb', 'Hearse (Romero)', '', 'D4D32L31LR'),
    c('JQNTDMH', '', 'coupe', 'Off-road car (Rancher)', '', 'URR1RUS2'),
    c('RZHSUEW', '18HOLES', 'golf', 'Golf cart (Caddy)', '', 'C1U32X31CX'),
    c('AMOMHRER', 'HITTHEROADJACK', 'truck', 'Tanker truck', 'With the trailer behind it.', '3ULR4URSR211'),
    c('UBHYZHQ', 'TRUEGRIME', 'truck', 'Garbage truck (Trashmaster)', '', 'C3C3LL31CR'),
    c('EEGCYXT', 'ITSALLBULL', 'impound', 'Bulldozer (Dozer)', '', '411RRUUX1L'),
  ]],
  ['How cars drive', 'wheel', [
    c('RIPAZHA', 'CHITTYCHITTYBANGBANG', 'plane', 'Cars fly', 'Go fast, then pull up like a plane.', 'SD2U1CUXL', MAYBE),
    c('AFSNMSMW', 'FLYINGFISH', 'seaplane', 'Boats fly', '', '4CU1R3RUST'),
    c('DRIVEONWATER', '', 'swim', 'Cars drive on water', '', 'R4C32S34', LATE),
    c('PGGOMOY', 'STICKLIKEGLUE', 'wheel', 'Perfect handling', 'Cars stick to the road. The horn makes them hop.', 'T33L3141'),
    c('COXEFGU', 'SPEEDFREAK', 'fire', 'Every car has nitro', '', 'LT31USTDC211'),
    c('TAXINITRO', '', 'speed', 'Taxis have nitro and hop', '', undefined, DE),
    c('JCNRUAD', 'TOUCHMYCARYOUDIE', 'shield', 'Your car can’t break', 'Cars that it hits blow up. Turn it on before you get in.', '122UDDU344'),
    c('JHJOECW', 'CJPHONEHOME', 'bmx', 'Bicycles jump very high', 'Hold the jump, then let go.', 'TSCCSCC12234'),
    c('CPKTNWT', 'ALLCARSGOBOOM', 'blast', 'Blow up all cars near you', 'Yours too, so get out first.', '423124STCT21'),
    c('XICWMD', 'WHEELSONLYPLEASE', 'ghost', 'Invisible cars', 'You only see the wheels and the driver.', 'T1T4S11', OG),
    c('BSXSGGC', 'BUBBLECARS', 'moon', 'Cars float away when hit', '', 'S4DDLDLL2X', OG),
  ]],
  ['Traffic', 'coupe', [
    c('GUSNHDE', 'EVERYONEISRICH', 'sports', 'Only sports cars', 'The quickest way to fill a garage.', 'U13URUX2X1'),
    c('BGKGTJH', 'EVERYONEISPOOR', 'docker', 'Only cheap cars', '', '2R1UX1243111'),
    c('LLQPFBN', 'PINKISTHENEWCOOL', 'limo', 'Only pink cars', '', 'C1D2LX31RC'),
    c('IOWDLAC', 'SOLONGASITSBLACK', 'limo', 'Only black cars', '', 'C2U3LX31LC'),
    c('YLTEICZ', 'ALLDRIVERSARECRIMINALS', 'mistakes', 'Angry drivers', 'They ram each other and you.', '4C32L3142'),
    c('ZEIIVG', 'DONTTRYANDSTOPME', 'run', 'Every light is green', '', 'R3U22L3133'),
    c('THGLOJ', 'GHOSTTOWN', 'ghost', 'Empty streets', 'Nobody on foot, and few cars.', 'XDU4DT1TL'),
  ]],
  ['People and gangs', 'people', [
    c('SJMAHPE', 'WANNABEINMYGANG', 'people', 'Recruit anyone (pistol)', 'Aim at someone and call them, like your own gang.', 'DSU44URRU'),
    c('BMTPWHR', 'NOONECANSTOPUS', 'people', 'Recruit anyone (AK-47)', 'The same, with a better gun.'),
    c('ZSOXFSQ', 'ROCKETMAYHEM', 'people', 'Recruit anyone (rocket launcher)', 'The same, with rockets.', '444X2141DX', MAYBE),
    c('IOJUFZN', 'STATEOFEMERGENCY', 'fire', 'Riots everywhere', 'Stays on for good once you save.', '2R1TRR31R111'),
    c('FOOOXFT', 'SURROUNDEDBYNUTTERS', 'guns', 'Everyone has a weapon', '', '43XTXTUD'),
    c('BAGOWPG', 'STOPPICKINGONME', 'fist', 'Everyone attacks you', 'Stays on for good once you save.', 'DUUUX4322'),
    c('BGLUAWML', 'ATTACKOFTHEVILLAGEPEOPLE', 'aim', 'Everyone shoots at you', 'Stays on for good once you save.', 'X1USDX2TD311'),
    c('AJLOJYQY', 'ROUGHNEIGHBOURHOOD', 'golf', 'Everyone fights with golf clubs', 'Stays on for good once you save.', 'DLULX4321'),
    c('ASBHGRB', 'BLUESUEDESHOES', 'party', 'Everyone is Elvis', '', '1CT11S2UDL'),
    c('MROEMZH', 'ONLYHOMIESALLOWED', 'people', 'Gang members everywhere', '', 'LRRRLXDUSR', MAYBE),
    c('BIFBUZZ', 'BETTERSTAYINDOORS', 'guns', 'Only gangs on the streets', 'They fight each other.', '2U33L334RD'),
    c('DOTHEPIMPCHEAT', '', 'cash', 'Prostitutes pay you', '', 'R22D2UU24', LATE),
  ]],
  ['Themes', 'party', [
    c('CIKGCGX', 'LIFESABEACH', 'sun', 'Beach party', 'Swimwear and beach cars.', 'UUDDSC13TD'),
    c('PRIEBJ', 'CRAZYTOWN', 'party', 'Clown town', 'Clowns, hot dog vans and karts.', 'TT1SSCSDC'),
    c('FVTMNBZ', 'HICKSVILLE', 'tractor', 'Farm town', 'Farmers and their cars, and CJ in overalls.', 'TLS4U2D1X111', MAYBE),
    c('AFPHULTL', 'NINJATOWN', 'blade', 'Ninja town', 'Black bikes, and everyone has a sword.', 'XXD42C3CS', MAYBE),
    c('BEKKNQV', 'LOVECONQUERSALL', 'eye', 'Adults only', 'Rubber suits for everyone, CJ too.', 'SRSS2XTXT', MAYBE),
  ]],
  ['Weather and time', 'weather', [
    c('AFZLLQLL', 'PLEASANTLYWARM', 'sun', 'Sunny', '', '4X11222T'),
    c('ICIKPYH', 'TOODAMNHOT', 'sun', 'Very sunny', '', '4X11222D'),
    c('ALNSFMZO', 'DULLDULLDAY', 'weather', 'Cloudy', '', '4X11222S'),
    c('AUIFRVQS', 'STAYINANDWATCHTV', 'weather', 'Rain', ''),
    c('MGHXYRM', 'SCOTTISHSUMMER', 'power', 'Thunderstorm', '', '4X11222C'),
    c('CFVFGMJ', 'CANTSEEWHEREIMGOING', 'gas', 'Fog', '', '4X11222X'),
    c('CWJXUOC', 'SANDINMYEARS', 'weather', 'Sandstorm', '', 'UD11221234'),
    c('OFVIAC', 'DONTBRINGONTHENIGHT', 'night', 'Always evening', 'The clock stops at nine.', 'LL23RSS12X'),
    c('XJVSNAJ', 'NIGHTPROWLER', 'moon', 'Always midnight', '', 'S13RXU1LL', OG),
    c('YSOHNUL', 'TIMEJUSTFLIESBY', 'clock', 'The clock runs faster', '', 'CC1S1SSS1TCT'),
    c('PPGWJHT', 'SPEEDITUP', 'run', 'Faster game', '', 'TURD21S'),
    c('LIYOAAY', 'SLOWITDOWN', 'slow', 'Slow motion', '', 'TURDS43'),
  ]],
];

/** What not to use where: the cheat, the mission, and what goes wrong. */
export const TROUBLE: readonly (readonly [cheat: string, where: string, what: string])[] = [
  ['HESOYAM', 'Just Business and End of the Line', 'It breaks the bike or the car you sit in, and the mission fails.'],
  ['LXGIWYL, KJKSZPJ, UZUMYMW', 'Air Raid', 'Your minigun turns into another weapon, and you can’t win.'],
  ['KJKSZPJ', 'Tagging Up Turf', 'The spray can is gone, and the mission fails.'],
  ['AEZAKMI', 'Mike Toreno', 'The mission stops after the first marker. Switch the cheat off.'],
  ['OSRBLHH and LJSPQK', '555 We Tip', 'The mission fails at once.'],
  ['IOJUFZN and AJLOJYQY', 'Madd Dogg and Tanker Commander', 'Riots make both impossible.'],
  ['CPKTNWT', 'Reuniting the Families', 'Sweet’s car blows up with you in it.'],
  ['Any theme', 'Valet parking', 'You lose the uniform, and the job ends.'],
];
