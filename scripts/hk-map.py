"""The two Hollow Knight games' own maps, and our pins moved onto them.

    python -X utf8 -I scripts/hk-map.py <folder> [out folder for the big pictures]

<folder> holds two checkouts by Albert (betorzdev, MIT), which read the map out of the game's files:
  betorzdev_hallownest-calculator  and  betorzdev_pharloom-calculator
Their tables are read as text here, nothing of theirs is run. The art is Team Cherry's.
Writes public/aaa/hollow-knight/map/*.webp and x, y in app/sections/hk/map-hk.json and map-ss.json, and prints
the names (`names`) for app/sections/hk/mapData.ts. A pin with no place stops the script.
"""
import json, math, os, re, sys
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
SRC, HERE = sys.argv[1], os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
H, S = (os.path.join(SRC, 'betorzdev_%s-calculator' % n) for n in ('hallownest', 'pharloom'))
OUT, DATA = os.path.join(HERE, 'public/aaa/hollow-knight/map'), os.path.join(HERE, 'app/sections/hk')


class Lit:
    """One JavaScript literal of plain values."""
    GAP, WORD, NUM = re.compile(r'(?:\s+|//[^\n]*|/\*.*?\*/)*', re.S), re.compile(r'[\w$.]+'), re.compile(r'-?[\w$.+]+')

    def __init__(self, t, i): self.t, self.i = t, i
    def gap(self): self.i = self.GAP.match(self.t, self.i).end()

    def value(self):
        self.gap(); c = self.t[self.i]
        if c in '{[':
            self.i += 1; out = {} if c == '{' else []
            while True:
                self.gap()
                if self.t[self.i] in '}]': self.i += 1; return out
                if c == '{':
                    if self.t[self.i] in '\'"`': k = self.string()
                    else: m = self.WORD.match(self.t, self.i); k = m[0]; self.i = m.end()
                    self.gap(); assert self.t[self.i] == ':'; self.i += 1; out[k] = self.value()
                else: out.append(self.value())
                self.gap()
                if self.t[self.i] == ',': self.i += 1
        if c in '\'"`': return self.string()
        m = self.NUM.match(self.t, self.i); self.i = m.end(); w = m[0]
        if w in ('null', 'undefined'): return None
        if w in ('true', 'false'): return w == 'true'
        return float(w)

    def string(self):
        q = self.t[self.i]; self.i += 1; out = ''
        while self.t[self.i] != q:
            if self.t[self.i] == '\\':
                n = self.t[self.i + 1]
                if n == 'u': out += chr(int(self.t[self.i + 2:self.i + 6], 16)); self.i += 6
                else: out += {'n': '\n'}.get(n, n); self.i += 2
            else: out += self.t[self.i]; self.i += 1
        self.i += 1; return out


def const(repo, file, name):
    t = open(os.path.join(repo, 'js', file), encoding='utf8').read()
    return Lit(t, re.search(r'(?:const |SS\.)' + re.escape(name) + r'\s*=\s*', t).end()).value()


def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower().replace("'", '').replace('’', '')).strip('-')


def spread(pins, w, h, gap):
    """Pushes pins that would lie over each other apart, a little at a time. `gap` in the picture's pixels."""
    at = [[p['x'] * w, p['y'] * h] for p in pins]
    for _ in range(400):
        moved = False
        for i, a in enumerate(at):
            for j in range(i):
                b = at[j]; dx, dy = a[0] - b[0], a[1] - b[1]; d = math.hypot(dx, dy)
                if d >= gap: continue
                if d < 0.01: dx, dy, d = math.cos(i * 2.4), math.sin(i * 2.4), 1
                k = (gap - min(d, gap) if d != 1 else gap) / 2 / d * 0.5 + 0.01; moved = True
                a[0] += dx * k; a[1] += dy * k; b[0] -= dx * k; b[1] -= dy * k
        if not moved: break
    for p, (x, y) in zip(pins, at): p['x'], p['y'] = round(min(max(x / w, 0.004), 0.996), 4), round(min(max(y / h, 0.004), 0.996), 4)


def save(im, name, width, big=None):
    im = im.convert('RGB')
    if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(os.path.join(OUT, name + '.webp'), quality=84, method=6)
    im.filter(ImageFilter.MaxFilter(3)).resize((1024, round(im.height * 1024 / im.width)), Image.LANCZOS).save( # the thin outlines would go dim
        os.path.join(OUT, name + '-s.webp'), quality=82, method=6)
    print(name, im.size, os.path.getsize(os.path.join(OUT, name + '.webp')) // 1024, 'KB')
    return im.size


def middle(rooms):
    """The middle of an area: its rooms' centres by their size."""
    t = sum(w * h for _, _, w, h in rooms) or 1
    return sum(x * w * h for x, _, w, h in rooms) / t, sum(y * w * h for _, y, w, h in rooms) / t


# ---- Hollow Knight ----
def hallownest():
    m = {n: const(H, 'map.js', n) for n in ('AREAS', 'ROOMS', 'PINS', 'PLACE_LABELS', 'BOUNDS', 'ANCHORS', 'HOSTS', 'BOXES', 'SPOTS', 'MARKS')}
    size, foes = const(H, 'scene-objects.js', 'SIZES'), const(H, 'scene-objects.js', 'ENEMIES')
    spots, spot_of = m['SPOTS'], {slug(k): v for k, v in m['SPOTS'].items()}
    pin = lambda kind, scene: next((p[2:4] for p in m['PINS'] if p[0] == kind and p[1] == scene), None)
    room = lambda s: (m['HOSTS'].get(s) or m['ANCHORS'].get(s) or m['ROOMS'][s][1:3])
    def foe(scene, name):
        for sc in (scene + '_boss', scene):
            row, b = next((r for r in foes.get(sc, []) if r[0] == name), None), m['BOXES'].get(scene)
            if row and b and sc in size: return b[0] + row[2] / size[sc][0] * b[2], b[1] + row[3] / size[sc][1] * b[3]
        return room(scene)
    bench = dict(zip('dirtmouth mato crossroads-hot-springs crossroads-stag salubra ancestral-mound waterfall stone-sanctuary greenpath-toll greenpath-stag lake-of-unn sheo queens-station leg-eater bretta mantis-village quirrel city-toll city-storerooms watchers-spire kings-station pleasure-house waterways deepnest-hot-springs failed-tramway basin-toll hidden-station oro camp hive peak-dark-room crystal-guardian grounds-stag grey-mourner gardens-cornifer gardens-toll gardens-stag'.split(),
                     'Town Cliffs_02 Crossroads_30 Crossroads_47 Crossroads_04 Crossroads_06 Fungus1_01b Fungus1_37 Fungus1_31 Fungus1_16_alt Fungus1_26 Fungus1_15 Fungus2_02 Fungus2_26 Fungus2_13 Fungus2_31 Ruins1_02 Ruins1_31 Ruins1_29 Ruins1_18_b Ruins2_08 Ruins_Bathhouse Waterways_02_b Deepnest_30_b Deepnest_14 Abyss_18 Abyss_22 Deepnest_East_06 Deepnest_East_13 Hive_01_b Mines_29 Mines_18 RestingGrounds_09 RestingGrounds_12 Fungus1_24 Fungus3_50 Fungus3_40'.split()))
    stag = dict(zip('dirtmouth crossroads greenpath queens-station queens-gardens city-storerooms kings-station resting-grounds distant-village hidden-station stag-nest'.split(),
                    'Town Crossroads_47 Fungus1_16_alt Fungus2_02 Fungus3_40 Ruins1_29 Ruins2_08 RestingGrounds_09 Deepnest_09 Abyss_22 Cliffs_02_b'.split()))
    boss = {'gruz-mother': ('Crossroads_04', 'BigFly'), 'false-knight': ('Crossroads_10', 'FalseKnight'), 'brooding-mawlek': ('Crossroads_09', 'Mawlek'), 'hornet-1': ('Fungus1_04', 'Hornet'), 'mantis-lords': ('Fungus2_15', 'Dummy'),
            'soul-master': ('Ruins1_24', 'MageLord'), 'crystal-guardian': ('Mines_18', 'MegaBeamMiner'), 'enraged-guardian': ('Mines_32', 'MegaBeamMiner'), 'flukemarm': ('Waterways_12', 'FlukeMother'), 'dung-defender': ('Waterways_05', 'DungDefender'),
            'broken-vessel': ('Abyss_19', 'InfectedKnight'), 'hornet-2': ('Deepnest_East_Hornet', 'Hornet'), 'watcher-knights': ('Ruins2_03', 'Dummy'), 'uumuu': ('Fungus3_archive_02', ''), 'nosk': ('Deepnest_32', 'MimicSpider'), 'traitor-lord': ('Fungus3_23', 'TraitorLord'),
            'grimm': ('Grimm_Main_Tent', ''), 'nightmare-king': ('Grimm_Main_Tent', ''), 'collector': ('Ruins2_11', 'JarCollector'), 'hive-knight': ('Hive_05', 'HiveKnight'), 'pale-lurker': ('GG_Lurker', 'PaleLurker'), 'failed-champion': ('Crossroads_10', ''),
            'soul-tyrant': ('Ruins1_24', ''), 'lost-kin': ('Abyss_19', ''), 'white-defender': ('Waterways_15', ''), 'grey-prince-zote': ('Room_Bretta', ''), 'vengefly-king': ('Fungus1_20_v02', 'BigBuzzer'), 'massive-moss-charger': ('Fungus1_29', 'MegaMossCharger'),
            'hollow-knight': ('Room_temple', ''), 'radiance': ('Room_temple', ''), 'soul-warrior': ('Ruins1_23', 'MageKnight'), 'soul-warrior-2': ('Ruins1_31b', 'MageKnight'), 'oblobbles': ('Room_Colosseum_Silver', ''), 'god-tamer': ('Room_Colosseum_Silver', ''), 'zote': ('Room_Colosseum_Bronze', '')}
    grave = {'elder-hu': 'Fungus2_32', 'xero': 'RestingGrounds_02', 'gorb': 'Cliffs_02', 'marmu': 'Fungus3_40', 'no-eyes': 'Fungus1_34', 'galien': 'Deepnest_40', 'markoth': 'Deepnest_East_10'}
    one = {'dash': 'Mothwing_Cloak', 'claw': 'Mantis_Claw', 'heart': 'Crystal_Heart', 'wings': 'Monarch_Wings', 'isma': "Isma's_Tear", 'shade': 'Shade_Cloak', 'spirit': 'Vengeful_Spirit', 'soul': 'Shade_Soul', 'dive': 'Desolate_Dive', 'dark': 'Descending_Dark',
           'wraiths': 'Howling_Wraiths', 'shriek': 'Abyss_Shriek', 'cyclone': 'Cyclone_Slash', 'dash-slash': 'Dash_Slash', 'great-slash': 'Great_Slash', 'crest': 'City_Crest', 'tram': 'Tram_Pass', 'shop-key': "Shopkeeper's_Key", 'love': 'Love_Key', 'brand': "King's_Brand",
           'godtuner': 'Godtuner', 'collector-map': "Collector's_Map", 'white-queen': 'Queen_Fragment', 'key-basin': 'Simple_Key-Basin', 'key-city': 'Simple_Key-City', 'key-lurker': 'Simple_Key-Lurker', 'key-sly': 'Sly', 'lantern': 'Sly', 'elegant': 'Sly',
           'cornifer-upper': 'Deepnest_Map-Upper', 'cornifer-right': 'Deepnest_Map-Right', 'mask-grubfather': 'Grubfather', 'ore-grubfather': 'Grubfather', 'charm-40': 'Grimmchild', 'charm-35': 'Grubfather', 'charm-26': 'Sly', 'charm-37': 'Sly', 'charm-15': 'Sly', 'charm-1': 'Sly', 'charm-4': 'Sly',
           'charm-23': 'Leg_Eater', 'charm-24': 'Leg_Eater', 'charm-25': 'Leg_Eater', 'charm-2': 'Iselda', 'root-ancestral-mound': 'Whispering_Root-Ancestral_Mound'}
    who = {'sly': pin('vendor', 'Town'), 'iselda': pin('npc', 'mapper'), 'salubra': pin('vendor', 'Crossroads_04'), 'leg-eater': m['MARKS']['people:legeater'], 'lemm': m['MARKS']['people:lemm'], 'nailsmith': pin('npc', 'nailsmith'),
           'grubfather': m['MARKS']['people:grubfather'], 'seer': pin('npc', 'dream_moth'), 'divine': room('Grimm_Divine'), 'jiji': pin('npc', 'jiji')}
    kinds = {'mask': 'Mask_Shard', 'vessel': 'Vessel_Fragment', 'ore': 'Pale_Ore', 'notch': 'Charm_Notch', 'root': 'Whispering_Root'}
    def place(p):
        i, k = p['id'], p['kind']; rest = i[len(k) + 1:] if i.startswith(k + '-') else i
        if i in one: return who.get(slug(one[i])) or spots[one[i]]
        if i == 'dream-nail': return m['MARKS']['c:dream-nail']
        if k == 'bench': return pin('bench', bench[rest]) if rest in bench else {'black-egg-temple': pin('blackegg', 'Crossroads_02'), 'archives': room('Fungus3_archive'), 'beasts-den': room('Deepnest_Spider_Town'), 'colosseum': room('Room_Colosseum_02')}[rest]
        if k == 'stag': return pin('stag', stag[rest])
        if k == 'grub': return m['MARKS'].get(i) or spot_of[i]
        if k == 'dreamer': return pin('dreamer', rest)
        if k == 'shop': return who[rest]
        if k == 'boss': return pin('grave', grave[rest]) if rest in grave else foe(*boss[rest])
        if k == 'cornifer': return spot_of[rest]
        if k == 'charm': return spot_of.get(slug(p['name'])) or who['salubra']
        if re.match(r'salubra|sly|seer|grubfather', rest): return who[re.match(r'salubra|sly|seer|grubfather', rest)[0]]
        return m['MARKS'].get(slug(kinds[k]) + '-' + rest) or spot_of[slug(kinds[k]) + '-' + rest]
    im = Image.open(os.path.join(H, 'map/hallownest-map.png')); b = m['BOUNDS']; W, Hh = im.size
    assert abs(W - 80 - (b[2] - b[0]) * 100) < 2 and abs(Hh - 80 - (b[3] - b[1]) * 100) < 2, 'the picture is cut another way'
    to = lambda x, y: (((x - b[0]) * 100 + 40) / W, ((b[3] - y) * 100 + 40) / Hh)
    w, h = save(im, 'hallownest', 4096)
    pins = json.load(open(DATA + '/map-hk.json', encoding='utf8')); mine = [p for p in pins if not p.get('sheet')]
    for p in mine: p['x'], p['y'] = to(*place(p)[:2])
    spread(mine, w, h, 15); write('map-hk.json', pins)
    names = [(n, *middle([r[1:5] for r in m['ROOMS'].values() if m['AREAS'][int(r[0])] == a]), 1) for a, n in
             zip(m['AREAS'], ['Forgotten Crossroads', 'Royal Waterways', 'Howling Cliffs', 'Kingdom’s Edge', 'Greenpath', 'Fog Canyon', 'Fungal Wastes', 'Queen’s Gardens', 'Deepnest', 'Dirtmouth', 'Resting Grounds', 'Crystal Peak', 'Ancient Basin', 'City of Tears'])]
    names += [(l['en'].replace('\n', ' ').replace("'", '’'), *m['ROOMS'][r][1:3], 0) for r, l in m['PLACE_LABELS'] if r in m['ROOMS']]
    names += [('The Hive', *middle([r[1:5] for k, r in m['ROOMS'].items() if k.startswith('Hive')]), 0)]
    return [(n, *to(x, y), big) for n, x, y, big in names]


# ---- Silksong ----
SEA = ['Bay_Fort', 'Bay_Island', 'Bay_Island_Clam', 'Bay_Island_Pillars', 'Bay_Island_Tavern', 'Bay_Island_Test', 'Bay_Island_Twins', 'Bay_Mansion', 'Galleon', 'Kelp_Forest']


def pharloom():
    M = const(S, 'map.js', 'map'); V = M['FREE']; hd = Image.open(os.path.join(S, 'assets/map/pieces-hd.webp')).convert('RGBA'); K = 2
    AT, XY, BOSS, EXTRA = (const(S, 'spots.js', n) for n in ('AT', 'XY', 'BOSSES', 'EXTRAS'))
    enter = {k.lower(): v for k, v in const(S, 'rooms.js', 'ENTRANCE').items()}; low = {k.lower(): v for k, v in M['ROOMS'].items()}
    def rule(c):
        if c is None or c is True or c is False: return c is not False
        k, a = c[0], c[1:]
        if k == 'flag': return V.get(a[0]) is True
        if k == 'is': return V.get(a[0]) == a[1]
        if k == 'not': return not rule(a[0])
        if k == 'all': return all(map(rule, a))
        if k == 'any': return any(map(rule, a))
        if k == 'has': return a[1] in str(V.get(a[0]) or '')
        raise ValueError(c)
    def whole(e):
        s, c = (next((i for i, r in enumerate(e.get(k) or []) if rule(r)), -1) for k in ('ws', 'wc'))
        return int(e['w'][s][c])
    def paint(areas):
        """The rooms of these areas on one picture, twice the map's pixels, and where it starts."""
        cells = [M['CELLS'][whole(e)] for e in M['PIECES'] if e['a'] in areas and whole(e) >= 0 and not e.get('dark') and not e.get('act3') and not rule(e.get('off') or False) and not rule(e.get('hide') or False)]
        x0, y0 = min(c[0] for c in cells), min(c[1] for c in cells); x1, y1 = max(c[0] + c[2] for c in cells), max(c[1] + c[3] for c in cells)
        im = Image.new('RGBA', (int((x1 - x0) * K), int((y1 - y0) * K)))
        for x, y, w, h, sx, sy in cells: im.alpha_composite(hd.crop(tuple(int(v * K) for v in (sx, sy, sx + w, sy + h))), (int((x - x0) * K), int((y - y0) * K)))
        return im, x0, y0
    def scene(s):
        s = s.lower()
        if s in enter: return scene(enter[s])
        while s not in low:
            assert '_' in s, s
            s = s.rsplit('_', 1)[0]
        x, y, w, h, _ = low[s]; return x + w / 2, y + h / 2
    tools, boss = AT['tools'], {b[0]: b[1] for b in BOSS}
    mapnames = {slug(e[4]['en']): (XY.get('extra:%d' % i) or e[3]) for i, e in reversed(list(enumerate(EXTRA))) if e[0] == 'map'}
    keys = {slug(e[4]['en']) + ':' + e[3].lower(): (XY.get('extra:%d' % i) or e[3]) for i, e in enumerate(EXTRA) if e[0] == 'key'}
    bench = dict(zip('bone-bottom ruined-chapel chapel-inside mosshome marrow-bells marrow-shakra marrow-shrine marrow-jail atla wormways-lab docks-shaft docks-shrine forge docks-church sauna diving-bell seamstress fields-bellway fields-shrine cindril fields-fort sprintmaster march shellwood-shrine greyroot shellwood-low shellwood-high bellhart widow bellhome greymoor-shrine greymoor-shakra halfway wisp verdania steps-bellway steps-low pinstress sinner lift confession halls-in first-shrine songclave spa dining underworks-out grand-bellway core cauldron whiteward halls-ventrica bile-bellway bile-east organ slab-arena slab-bellway slab-east fay-toll fay-top fay-warm fay-shakra coral-tower karak huntress ducts fleatopia cradle abyss-out abyss-end bay-house bay tavern gamorga manor fort fort-top depths ship-in ship-low'.split(),
                     'Bonetown Tut_03 Tut_04 Mosstown_02c Bone_01c_bot Bone_04 Bellshrine Bone_12 Weave_07 Crawl_08 Dock_01 Bellshrine_05 Room_Forge_right Dock_06_Church_Bench Dock_10 Room_Diving_Bell Bone_East_Umbrella Bellway_03 Bone_East_15_left Bone_East_Weavehome Bone_East_27_top Sprintmaster_Cave Ant_17 Bellshrine_03 Mosstown_03_bot Shellwood_08c Shellwood_01b Belltown Belltown_Shrine Belltown_Room_Spare Bellshrine_02 Greymoor_02 Halfway_01 Wisp_04 Clover_20 Bellway_08 Coral_02 Room_Pinstress Dust_10 Under_01b Under_08 Hang_01 Bellshrine_Enclave Song_Enclave Song_10 Song_18 Under_07b Bellway_City Cog_Bench Library_10 Ward_01 Hang_06b Bellway_Shadow Shadow_08_left Organ_01 Slab_16_bench Slab_06 Slab_20 Bellway_Peak Peak_12 Peak_07_bench Peak_02 Coral_Tower_01_Bench Bellshrine_Coral Room_Huntress Bellway_Aqueduct Aqueduct_05 Cradle_Destroyed_Challenge_Bench Abyss_09 Abyss_12 Bay_01_Main Bay_01_Main Bay_Island_Tavern_Interior Bay_Island_Basement Bay_Mansion_Interior_top Bay_Fort_14 Bay_Fort_12 Bay_Cave_Sub Bay_Ship_01 Bay_Ship_09'.split()))
    stag = dict(zip('bone-bottom marrow docks fields greymoor bellhart shellwood steps slab bilewater grand ducts'.split(), 'Bonetown Bone_05_right Bellway_02 Bellway_03 Bellway_04 Belltown Shellwood_19 Bellway_08 Slab_06 Bellway_Shadow Bellway_City Bellway_Aqueduct'.split()))
    tube = dict(zip('terminus memorium halls first-shrine choral grand underworks'.split(), 'Tube_Hub_right Arborium_Tube Hang_06b Song_Enclave_Tube Song_01b Bellway_City Under_22'.split()))
    one = {'dash': 'arts:swift-step', 'drift': 'bone_east_umbrella', 'cling': 'arts:cling-grip', 'needolin': 'arts:needolin', 'strike': 'room_pinstress', 'clawline': 'arts:clawline', 'fay': 'arts:faydown-cloak', 'soar': 'arts:silk-soar', 'sylphsong': 'arts:sylphsong', 'everbloom': 'Tut_04',
           'silkspear': 'skills:silkspear', 'thread-storm': 'skills:thread-storm', 'cross-stitch': 'Organ_01', 'sharpdart': 'skills:sharpdart', 'rune-rage': 'Slab_10b', 'pale-nails': 'skills:pale-nails',
           'crest-witch': 'crests:witch', 'crest-seafarer': 'crests:seafarer', 'crest-eva': 'person:eva',
           'key-simple-1': 'shop:pebb:0', 'key-simple-2': 'extra:1055', 'key-simple-3': 'shop:jubilana:2', 'key-simple-4': 'extra:1054', 'key-simple-5': 'bay_01_main', 'key-indolent': 'extra:1056', 'key-heretic': 'extra:1057', 'key-apostate': 'extra:1058', 'key-architect': 'shop:twelfth-architect:0',
           'key-white': 'extra:1060', 'key-surgeon': 'extra:1061', 'key-researcher': 'extra:1445', 'key-brig': 'extra:1446', 'key-bedchamber': 'extra:1447',
           'shop-pebb': 'shop:pebb:0', 'shop-forge': 'shop:forge-daughter:0', 'shop-mort': 'bone_east_10_room', 'shop-skarr': 'shop:mottled-skarr:0', 'shop-frey': 'shop:frey:0', 'shop-plinney': 'person:plinney', 'shop-relics': 'person:scrounge', 'shop-grindle': 'shop:grindle:0', 'shop-architect': 'shop:twelfth-architect:0',
           'shop-songclave': 'person:jubilana', 'shop-eva': 'person:eva', 'shop-squill': 'bay_01_main', 'shop-scratch': 'person:scratch',
           'wish-fleas': 'giver:bone_10', 'wish-spines': 'bone_east_umbrella', 'wish-alchemist': 'giver:crawl_08', 'wish-alchemy': 'giver:crawl_08', 'wish-pollip': 'giver:room_witch', 'wish-rebirth': 'giver:room_witch', 'wish-infestation': 'giver:belltown_room_doctor', 'wish-bugs': 'halfway_01',
           'wish-roach': 'dust_shack', 'wish-vassal': 'giver:coral_37', 'wish-broodfeast': 'room_huntress', 'wish-fastest': 'sprintmaster_cave', 'wish-passing': 'aqueduct_05', 'wish-reeler': 'giver:bay_mansion_interior', 'wish-adrift': 'giver:bay_island_tavern', 'wish-berries': 'giver:mosstown_02c', 'wish-taste': 'giver:song_09b'}
    rename = {'moss-mother': 'moss-mother-ruined-chapel', 'savage-beastfly': 'savage-beastfly-chapel-of-the-beast', 'great-conchflies': 'great-conchfly', 'forebrothers': 'forebrothers-signis-and-gron', 'unravelled': 'the-unravelled', 'lugoli': 'disgraced-chef-lugoli', 'father-flame': 'father-of-the-flame', 'groal': 'groal-the-great',
              'lace-2': 'lace-the-cradle', 'silk': 'grand-mother-silk', 'zango': 'plasmified-zango', 'watcher': 'watcher-at-the-edge', 'gurr': 'gurr-the-outcast', 'trobbio-2': 'tormented-trobbio', 'seth': 'shrine-guardian-seth', 'karmelita': 'skarrsinger-karmelita', 'khann': 'crust-king-khann', 'abersham': 'abersham-the-insatiable',
              'blueblood': 'captain-blueblood', 'moss-mother-2': 'moss-mother-weavenest-atla', 'moss-mother-3': 'moss-mother-act-3-moss-grotto', 'savage-beastfly-2': 'savage-beastfly-far-fields', 'skull-tyrant-2': 'skull-tyrant-bone-bottom'}
    first = {'mask': 0, 'spool': 20, 'locket': None, 'craft': 58, 'oil': 66, 'flea': 69}
    lockets = [i for i, p in enumerate(const(S, 'collectibles.js', 'PIECES')) if p[0] == 'memory-locket']
    board = {'Bellhart': 'board:belltown', 'Bone Bottom': 'board:bonetown', 'Choral Chambers': 'board:song_enclave', 'Pharloom Bay': 'board:bay_01'}
    at = lambda key: XY.get(key) or scene(key)
    def pin(kind, s): return next(p[1:3] for p in M['PINS'] if p[0] == kind and p[3] == s)
    def place(p):
        i, k = p['id'][3:], p['kind']; rest = i[len(k) + 1:] if i.startswith(k + '-') else i
        if i in one: return at(one[i])
        if k == 'bench': return pin(k, bench[rest])
        if k == 'stag': return pin('bellway', stag[rest])
        if k == 'tube': return pin('ventrica', tube[rest])
        if k in first: n = lockets[int(rest) - 1] if k == 'locket' else first[k] + int(rest) - 1; return XY.get('piece:%d' % n) or scene(AT['pieces'][str(n)])
        if k == 'tool': return XY.get('tools:' + rest) or scene(tools[rest])
        if k == 'crest': return scene(AT['crests'][rest])
        if k == 'boss': n = rename.get(rest, rest); return XY.get('boss:' + n) or scene(boss[n])
        if k == 'map':
            s = {'grotto': 'mosslands-map', 'atla': 'weavenest-atla-map', 'docks': 'deep-docks-map', 'fields': 'far-fields-map', 'march': 'hunters-march-map', 'steps': 'blasted-steps-map', 'sinner': 'sinners-road-map', 'fay': 'mount-fay-map', 'karak': 'sands-of-karak-map', 'gate': 'grand-gate-map', 'choral': 'choral-chambers-map', 'core': 'cogwork-core-map',
                 'vaults': 'whispering-vaults-map', 'halls': 'high-halls-map', 'ducts': 'putrified-ducts-map'}.get(rest, rest + '-map')
            v = mapnames[s]; return scene(v) if isinstance(v, str) else v
        if k == 'wish': return at(board[p['area']])
        raise KeyError(p['id'])
    pins = json.load(open(DATA + '/map-ss.json', encoding='utf8')); names = const(S, 'collectibles.js', 'AREAS')
    label = lambda s: s.replace("'", '’')
    # Pharloom
    land = [a for a in M['ZONES'] if a not in SEA and a != 'Dust Maze']; im, x0, y0 = paint(land); pad = 80
    big = Image.new('RGB', (im.width + 2 * pad, im.height + 2 * pad)); big.paste(im, (pad, pad), im); w, h = save(big, 'pharloom', 4096)
    to = lambda x, y: (((x - x0) * K + pad) / big.width, ((y - y0) * K + pad) / big.height)
    mine = [p for p in pins if not p.get('sheet')]
    for p in mine: p['x'], p['y'] = to(*place(p))
    spread(mine, w, h, 15)
    title = {'Abyss': 'The Abyss', 'Ant': 'Hunter’s March', 'Aqueduct': 'Putrified Ducts', 'Arborium': 'Memorium', 'Belltown': 'Bellhart', 'Blasted_Steps': 'Blasted Steps', 'Bone': 'The Marrow', 'Bonetown': 'Bone Bottom', 'Clover': 'Verdania', 'Cog': 'Cogwork Core', 'Coral_Caves': 'Sands of Karak', 'Cradle': 'The Cradle', 'Crawl': 'Wormways', 'Dock': 'Deep Docks',
             'Dust': 'Sinner’s Road', 'Greymoor': 'Greymoor', 'Hang': 'High Halls', 'Library': 'Whispering Vaults', 'Peak': 'Mount Fay', 'Pharloom_Bay': 'Pharloom Bay', 'Shellwood': 'Shellwood', 'Slab': 'The Slab', 'Song': 'Choral Chambers', 'Song_Gate': 'Grand Gate', 'Swamp': 'Bilewater', 'Under': 'Underworks', 'Ward': 'Whiteward', 'Weavehome': 'Weavenest Atla', 'Wilds': 'Far Fields', 'Wisp': 'Wisp Thicket'}
    def mid(a): return middle([(r[0] + r[2] / 2, r[1] + r[3] / 2, r[2], r[3]) for r in M['ROOMS'].values() if r[4] == a and r[2]])
    ss = [(n, *to(*mid(a)), 1) for a, n in title.items()]
    # The Sea of Sorrow: the game shows one island at a time, so they stand side by side here
    sea = [('Pharloom Bay', ['Pharloom_Bay']), ('Scourer’s Fort', ['Bay_Fort']), ('Gamorga', ['Bay_Island']), ('Drowned Depths', ['Kelp_Forest']), ('Saltbreak Manor', ['Bay_Mansion']), ('The Dauntilus', ['Galleon']),
           ('Clambite Cove', ['Bay_Island_Clam']), ('The Salty Shell', ['Bay_Island_Tavern']), ('Twin Isles', ['Bay_Island_Twins']), ('The Pillars', ['Bay_Island_Pillars']), ('Sharpshoal Reef', ['Bay_Island_Test'])]
    art = {n: paint(a) for n, a in sea}; print({n: v[0].size for n, v in art.items()}); print({k: v['en'] for k, v in names.items() if k.startswith('BAY') or 'PIRATE' in k})
    rows, gapx, gapy = [['Pharloom Bay', 'Gamorga'], ['Drowned Depths', 'Scourer’s Fort'], ['Saltbreak Manor', 'The Dauntilus', 'Sharpshoal Reef'], ['Clambite Cove', 'The Salty Shell', 'Twin Isles', 'The Pillars']], 170, 190
    wide = max(sum(art[n][0].width for n in r) + gapx * (len(r) - 1) for r in rows) + 2 * gapx
    tall = sum(max(art[n][0].height for n in r) for r in rows) + gapy * (len(rows) + 1)
    sheet = Image.new('RGB', (wide, tall)); y, where, sea_names = gapy, {}, []
    for r in rows:
        high = max(art[n][0].height for n in r); free = (wide - sum(art[n][0].width for n in r)) / (len(r) + 1); x = free
        for n in r:
            a = art[n][0]; px, py = round(x), round(y + (high - a.height) / 2); sheet.paste(a, (px, py), a); where[dict(sea)[n][0]] = (px, py, art[n][1], art[n][2]); x += a.width + free
            sea_names.append((n, (px + a.width / 2) / wide, (py - 60) / tall, 1))
        y += high + gapy
    w, h = save(sheet, 'sea-of-sorrow', 4096)
    def area(x, y): # the island whose room is closest
        return min((max(r[0] - x, 0, x - r[0] - r[2]) + max(r[1] - y, 0, y - r[1] - r[3]), r[4]) for r in M['ROOMS'].values() if r[4] in where)[1]
    mine = [p for p in pins if p.get('sheet')]
    for p in mine: x, y = place(p); px, py, ox, oy = where[area(x, y)]; p['x'], p['y'] = ((x - ox) * K + px) / wide, ((y - oy) * K + py) / tall
    spread(mine, w, h, 26 * w / 4096)
    write('map-ss.json', pins); return ss, sea_names


def write(name, pins):
    open(os.path.join(DATA, name), 'w', encoding='utf8', newline='\n').write('[\n' + ',\n'.join(json.dumps(p, ensure_ascii=False, separators=(',', ':')) for p in pins) + '\n]\n')


show = lambda rows: '[' + ', '.join("['%s', %.3f, %.3f%s]" % (n, x, y, '' if big else ', 1') for n, x, y, big in rows) + ']'
if __name__ == '__main__':
    print('hk', show(hallownest())); a, b = pharloom(); print('ss', show(a)); print('sea', show(b))
