"""The second at which each invoice, blueprint, key item and animal is shown, from the chapters of five YouTube videos.
All five are by PowerPyx: "Metal Gear Solid V: The Phantom Pain - All Blueprint Locations", "All Invoice Locations Afghanistan",
"All Invoice Locations Africa", "All Key Items" and "All Animal Locations". Read on 25 December 2026."""
BY = 'PowerPyx'
AT = {
  'rY0XNSqRgjU': {
    'blu-un-arc': 0, 'blu-bambetov': 36, 'blu-pb-shield': 77, 'blu-un-aam': 102, 'blu-isando': 136, 'blu-g44': 162, 'blu-stun-grenade': 195, 'blu-kabarga': 222, 'blu-uragan': 253,
    'blu-macht': 276, 'blu-brennan': 300, 'blu-flamethrower': 339, 'blu-riot-smg': 363, 'blu-antitheft': 469, 'blu-gun-cam': 496, 'blu-uav': 527},
  'Ub3E0GlVY0E': {
    'inv-central': 0, 'inv-serak': 28, 'inv-yakho': 49, 'inv-lamar': 69, 'inv-shago': 90, 'inv-wialo': 112, 'inv-comms': 134, 'inv-ghwandai': 155, 'inv-wakh': 176, 'inv-sakhra': 195,
    'inv-smasei': 214, 'inv-relay': 234},
  'p6YQsTkjZY4': {
    'inv-lufwa': 0, 'inv-kungenga': 28, 'inv-bampeve': 53, 'inv-mfinda': 75, 'inv-masa': 98, 'inv-kiziba': 119, 'inv-ditadi': 139, 'inv-nova': 162, 'inv-munoko': 183},
  'BxcoIXMCs4s': {
    'key-childrens-reward': 5, 'key-conch': 38, 'key-machete': 108, 'key-memento': 136, 'key-man-on-fire': 184, 'key-quiet-report': 229, 'key-handkerchief': 244, 'key-emmerich': 270,
    'key-first-aid': 491},
  'dEzPe4lioso': {
    'ani-gerbil': 0, 'ani-hedgehog-long': 35, 'ani-hedgehog-four': 65, 'ani-pika': 104, 'ani-raven': 137, 'ani-hornbill': 174, 'ani-black-stork': 205, 'ani-white-stork': 236, 'ani-jehuty': 295,
    'ani-griffon': 362, 'ani-lappet': 403, 'ani-martial-eagle': 453, 'ani-karakul': 488, 'ani-cashmere': 540, 'ani-nubian': 584, 'ani-boer': 635, 'ani-wild-ass': 674, 'ani-zebra': 714,
    'ani-okapi': 755, 'ani-gray-wolf': 799, 'ani-wild-dog': 848, 'ani-jackal': 890, 'ani-anubis': 926, 'ani-brown-bear': 982, 'ani-himalayan-bear': 1039, 'ani-deathstalker': 1127,
    'ani-emperor-scorpion': 1161, 'ani-ratsnake': 1195, 'ani-mamba': 1229, 'ani-tsuchinoko': 1260, 'ani-agama': 1297, 'ani-chameleon': 1330, 'ani-leopard-gecko': 1360,
    'ani-fat-tailed-gecko': 1394, 'ani-bullfrog': 1429, 'ani-russian-tortoise': 1465, 'ani-leopard-tortoise': 1501, 'ani-bechstein-bat': 1575, 'ani-hyrax': 1610, 'ani-pangolin': 1644,
    'ani-sand-cat': 1675, 'ani-caracal': 1708, 'ani-civet': 1741, 'ani-mongoose': 1770, 'ani-red-fox': 1801, 'ani-blanford-fox': 1829, 'ani-honey-badger': 1862},
}


def attach(pins):
  """Gives every pin that has a chapter its clip. A chapter with no pin is a typing mistake, so it stops the run."""
  by = {p['id']: p for p in pins}
  for video, chapters in AT.items():
    for id, at in chapters.items(): p = by['v-' + id]; p['video'] = dict(id=video, at=at, by=BY, title=p['name'])
