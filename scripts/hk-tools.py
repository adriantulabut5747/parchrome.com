"""The numbers behind two tools: app/sections/hk/hits.json (every boss's health, for Hits to Kill) and
app/sections/hk/open.json (what each place asks, for Where to Go Next).
python -X utf8 scripts/hk-tools.py <folder>   with the same two checkouts as hk-map.py (betorzdev, MIT). They are read as text, never run.
What a place asks: the solved needs of the unmodified game, joined with the needs on our own map, so of two the stricter one counts."""
import importlib.util, json, os, re, sys

spec = importlib.util.spec_from_file_location('hkmap', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hk-map.py'))
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
const, slug, H, S = m.const, m.slug, m.H, m.S
DATA = os.path.join(m.HERE, 'app', 'sections', 'hk')
read = lambda f: json.load(open(os.path.join(DATA, f), encoding='utf8'))
def write(f, rows): open(os.path.join(DATA, f), 'w', encoding='utf8', newline='\n').write('{\n' + ',\n'.join(f' {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in rows.items()) + '\n}\n')
whole = lambda v: [whole(x) for x in v] if isinstance(v, list) else int(v) if isinstance(v, float) and v == int(v) else v

# ---- hits.json: [[part, health or its five by nail level, how many at once], ...], then Godhome or Act 3, then Silksong's five resistances ----
ODD = {'boss-hornet-1': 'hornet-protector', 'boss-hornet-2': 'hornet-sentinel', 'boss-hollow-knight': 'hollow-knight', 'boss-radiance': 'the-radiance', 'boss-collector': 'the-collector', 'boss-nightmare-king': 'nkg', 'boss-zote': 'zote-the-mighty', 'boss-soul-warrior-2': 'soul-warrior',
       'ss-boss-moss-mother': 'moss-mother-ruined-chapel', 'ss-boss-moss-mother-2': 'moss-mother-weavenest-atla', 'ss-boss-moss-mother-3': 'moss-mother-act-3-moss-grotto', 'ss-boss-savage-beastfly': 'savage-beastfly-chapel-of-the-beast', 'ss-boss-savage-beastfly-2': 'savage-beastfly-far-fields',
       'ss-boss-skull-tyrant-2': 'skull-tyrant', 'ss-boss-great-conchflies': 'great-conchfly', 'ss-boss-forebrothers': 'forebrothers-signis-and-gron', 'ss-boss-unravelled': 'the-unravelled', 'ss-boss-lugoli': 'disgraced-chef-lugoli', 'ss-boss-father-flame': 'father-of-the-flame', 'ss-boss-groal': 'groal-the-great',
       'ss-boss-lace-2': 'lace-the-cradle', 'ss-boss-silk': 'grand-mother-silk', 'ss-boss-zango': 'plasmified-zango', 'ss-boss-watcher': 'watcher-at-the-edge', 'ss-boss-gurr': 'gurr-the-outcast', 'ss-boss-trobbio-2': 'tormented-trobbio', 'ss-boss-seth': 'shrine-guardian-seth', 'ss-boss-karmelita': 'skarrsinger-karmelita',
       'ss-boss-khann': 'crust-king-khann', 'ss-boss-abersham': 'abersham-the-insatiable', 'ss-boss-blueblood': 'captain-blueblood'}
FREE = {'oro-mato', 'sheo', 'sly', 'pure-vessel', 'sisters-of-battle', 'winged-nosk', 'absolute-radiance', 'ss-boss-huge-flea'}
def hits():
    foes = {f['id']: f for f in const(H, 'enemies.js', 'FOES')}; out = {}
    def bars(ph): # the phases of one health bar are one bar; a new body, armour or a second fighter has its own
        got = []
        for x in ph:
            for p in x['parts']:
                n = p.get('name', {}).get('en', ''); n = '' if n.startswith('Phase') else n.replace("'", '’')
                if not n and got: got[-1][1] = whole(got[-1][1] + p['hp'])
                elif got and got[-1][:2] == [n, whole(p['hp'])]: got[-1][2] += 1
                else: got.append([n, whole(p['hp']), 1])
        return got
    for i in [p['id'] for p in read('map-hk.json') if p['kind'] == 'boss'] + sorted(x for x in FREE if not x.startswith('ss-')):
        f = foes[ODD.get(i, i.removeprefix('boss-'))]
        if i == 'boss-watcher-knights': world = [['Knight', whole(f['phases'][0]['parts'][0]['hp']), 6]]
        elif i == 'boss-hollow-knight': world = [['', 1000, 1], ['If it gets up again', 250, 1]] # its fourth phase
        else: world = bars(f['phases']) if f.get('phases') else [['', whole(f['hp']), 1]]
        row = {'hp': world}
        for k, ph in ('at', 'phasesAt'), ('asra', 'phasesAsra'):
            if f.get(k): row[k] = bars(f[ph]) if f.get(ph) else [['', whole(f[k]), 1]]
        out[i] = row
    out['grimmkin'] = {'hp': [[n, whole(foes['grimmkin-' + n.lower()]['hp']), 1] for n in ('Novice', 'Master', 'Nightmare')], 'each': True} # three fights, not one
    foes = {f['id']: f for f in const(S, 'enemies.js', 'FOES')}; cut = m.Lit(open(os.path.join(S, 'js/phases.js'), encoding='utf8').read(), 0)
    cut.i = cut.t.index('SS.phases = ') + len('SS.phases = '); cut = cut.value()
    parts = {'cogwork-dancers': [['Both dancers', 630, 1], ['The one that is left', 180, 1]], 'forebrothers-signis-and-gron': [['Signis', 720, 1], ['Gron', 520, 1]], 'father-of-the-flame': [['Arm', 100, 4], ['Core', 250, 1]]}
    for i in [p['id'] for p in read('map-ss.json') if p['kind'] == 'boss'] + ['ss-boss-huge-flea']:
        k = ODD.get(i, i.removeprefix('ss-boss-')); f = foes[k]; hp = f.get('hp') or f['bt']
        b = parts.get(k) or ([['Part %d' % (n + 1), whole(x), 1] for n, x in enumerate(cut[k]['bars'])] if cut.get(k, {}).get('bars') else [['', whole(hp), 1]])
        if k == 'clover-dancers': b = [['Each half of the fight', 580, 2]]
        row = {'hp': b, 'mods': whole(f['mods'])}
        if f.get('hp') and f.get('bt') and i != 'ss-boss-skull-tyrant-2': row['late'] = [['', whole(f['bt']), 1]]
        if k == 'captain-blueblood': row['hp'] = [['At Pharloom Bay', 400, 1], ['On Hatchery Rock', 1600, 1]]; row['each'] = True
        out[i] = row
    write('hits.json', out); print(len(out), 'bosses')

# ---- open.json: what a place asks. Every entry must hold; a|b means one of them. "also" is what no ability opens ----
NAMES = {'hk': {'Mothwing Cloak': 'dash', 'Mantis Claw': 'claw', 'Crystal Heart': 'heart', 'Monarch Wings': 'wings', 'Isma’s Tear': 'isma', 'Shade Cloak': 'shade', 'Desolate Dive': 'dive', 'Howling Wraiths': 'wraiths', 'Dream Nail': 'dream-nail', 'Awoken Dream Nail': 'dream-nail-2', 'Lumafly Lantern': 'lantern',
                'Tram Pass': 'tram', 'Simple Key': 'simple', 'Shopkeeper’s Key': 'shop-key', 'Elegant Key': 'elegant', 'Love Key': 'love', 'King’s Brand': 'brand', 'Grimmchild': 'charm-40'},
         'ss': {'Swift Step': 'ss-dash', 'Drifter’s Cloak': 'ss-drift', 'Cling Grip': 'ss-cling', 'Needolin': 'ss-needolin', 'Clawline': 'ss-clawline', 'Faydown Cloak': 'ss-fay', 'Silk Soar': 'ss-soar', 'Silkspear': 'ss-silkspear', 'Everbloom': 'ss-everbloom', 'Act 2': 'act2', 'Act 3': 'act3',
                'Key of Indolent': 'ss-key-indolent', 'Key of Heretic': 'ss-key-heretic', 'Key of Apostate': 'ss-key-apostate', 'Architect’s Key': 'ss-key-architect', 'Surgeon’s Key': 'ss-key-surgeon', 'White Key': 'ss-key-white'}}
WIDE = {'all three Dreamers': ['dreamer-lurien', 'dreamer-monomon', 'dreamer-herrah'], 'All three nail arts': ['cyclone', 'dash-slash', 'great-slash']}
def clauses(text, names):
    need, also = [], []
    for part in re.split(r';\s*', text.strip().rstrip('.')):
        alt = re.search(r' \(or do without it with (.+)\)$', part); part = part[:alt.start()] if alt else part
        any_of = ' or ' in part and ' and ' not in part
        bits = [re.sub(r'^(a|the) ', '', b.strip()) for b in re.split(r', and |, | and | or ', part) if b.strip()]
        ids = [names.get(b) for b in bits]
        if any_of and all(ids): need.append(set(ids)); continue
        for b, i in zip(bits, ids):
            wide = next((v for k, v in WIDE.items() if k.lower() == b.lower()), None)
            if i: need.append({i})
            elif wide: need += [{x} for x in wide]
            else: also.append(b)
        if alt: # "Mantis Claw and Mothwing Cloak (or do without it with X and Y)": the last one, or X and Y
            last = need.pop(); need += [last | {names[x]} for x in re.split(r', | and ', alt[1])]
    return need, also
def least(need): # a wider choice says nothing next to a narrower one
    need = [c for n, c in enumerate(need) if not any(d < c or (d == c and k < n) for k, d in enumerate(need))]
    return ['|'.join(sorted(c)) for c in sorted(need, key=lambda c: (len(c), sorted(c)))]

CODE = {'claw': 'claw', 'wings': 'wings', 'cdash': 'heart', 'tear': 'isma', 'dash': 'dash', 'shade': 'shade', 'dive': 'dive', 'scream': 'wraiths', 'lantern': 'lantern', 'tram': 'tram', 'simple': 'simple', 'shopkey': 'shop-key', 'elegant': 'elegant', 'love': 'love', 'brand': 'brand',
        'dreamnail': 'dream-nail', 'awoken': 'dream-nail-2', 'lurien': 'dreamer-lurien', 'monomon': 'dreamer-monomon', 'herrah': 'dreamer-herrah'}
AT = {'charm-1': 'Sly', 'charm-2': 'Iselda', 'charm-4': 'Sly', 'charm-15': 'Sly', 'charm-26': 'Sly', 'charm-37': 'Sly', 'charm-23': 'Leg_Eater', 'charm-24': 'Leg_Eater', 'charm-25': 'Leg_Eater', 'charm-35': 'Grubfather', 'charm-3': 'Grubfather', 'charm-30': 'Seer', 'charm-40': 'Grimmchild',
      'white-queen': 'Queen_Fragment', 'white-king': 'King_Fragment', 'mask-grubfather': 'Grubfather', 'ore-grubfather': 'Grubfather', 'mask-sly': 'Sly', 'mask-sly-2': 'Sly', 'vessel-sly': 'Sly', 'mask-sly-key': 'Sly_(Key)', 'mask-sly-key-2': 'Sly_(Key)', 'vessel-sly-key': 'Sly_(Key)',
      'mask-seer': 'Seer', 'vessel-seer': 'Seer', 'ore-seer': 'Seer', 'key-basin': 'Simple_Key-Basin', 'key-city': 'Simple_Key-City', 'key-lurker': 'Simple_Key-Lurker', 'key-sly': 'Sly', 'lantern': 'Sly', 'elegant': 'Sly',
      'dash': 'Mothwing_Cloak', 'claw': 'Mantis_Claw', 'heart': 'Crystal_Heart', 'wings': 'Monarch_Wings', 'isma': "Isma's_Tear", 'shade': 'Shade_Cloak', 'spirit': 'Vengeful_Spirit', 'soul': 'Shade_Soul', 'dive': 'Desolate_Dive', 'dark': 'Descending_Dark', 'wraiths': 'Howling_Wraiths', 'shriek': 'Abyss_Shriek',
      'cyclone': 'Cyclone_Slash', 'crest': 'City_Crest', 'tram': 'Tram_Pass', 'shop-key': "Shopkeeper's_Key", 'love': 'Love_Key', 'brand': "King's_Brand", 'collector-map': "Collector's_Map",
      # a boss stands where its prize lies
      'boss-false-knight': 'City_Crest', 'boss-brooding-mawlek': 'Mask_Shard-Brooding_Mawlek', 'boss-hornet-1': 'Mothwing_Cloak', 'boss-mantis-lords': 'Mark_of_Pride', 'boss-soul-master': 'Desolate_Dive', 'boss-flukemarm': 'Flukenest', 'boss-dung-defender': "Defender's_Crest", 'boss-broken-vessel': 'Boss_Essence-Lost_Kin',
      'boss-hornet-2': "King's_Brand", 'boss-watcher-knights': 'Lurien', 'boss-uumuu': 'Monomon', 'boss-nosk': 'Pale_Ore-Nosk', 'boss-traitor-lord': 'Queen_Fragment', 'boss-grimm': 'Grimmchild', 'boss-nightmare-king': 'Grimmchild', 'boss-collector': "Collector's_Map", 'boss-hive-knight': 'Hiveblood',
      'boss-pale-lurker': 'Simple_Key-Lurker', 'boss-soul-warrior': 'Boss_Geo-Sanctum_Soul_Warrior', 'boss-soul-warrior-2': 'Boss_Geo-Elegant_Soul_Warrior', 'boss-zote': 'Pale_Ore-Colosseum', 'boss-oblobbles': 'Pale_Ore-Colosseum', 'boss-god-tamer': 'Charm_Notch-Colosseum'}
AWAKE = {'boss-broken-vessel', 'boss-watcher-knights', 'boss-uumuu'} # the prize is reached in a dream, the boss itself is not
KIND = {'mask': 'Mask_Shard', 'vessel': 'Vessel_Fragment', 'ore': 'Pale_Ore', 'notch': 'Charm_Notch', 'root': 'Whispering_Root'}
GOALS = {'hk': 'boss ability grub charm mask vessel ore notch root dreamer key'.split(), 'ss': 'boss ability crest tool flea mask spool locket craft oil key wish'.split()}
# what entering an area asks in Silksong, from the same source
AREA = {'Deep Docks': 'Silkspear', 'Weavenest Atla': 'Needolin', 'Cogwork Core': 'Act 2', 'Whispering Vaults': 'Act 2', 'Mount Fay': 'Act 2, Clawline', 'Wisp Thicket': 'Act 2, Faydown Cloak', 'Blasted Steps': 'Cling Grip', 'Underworks': 'Act 2', 'Whiteward': 'Act 2, White Key', 'High Halls': 'Act 2, Clawline',
        'Memorium': 'Act 2, Faydown Cloak', 'Choral Chambers': 'Act 2', 'Sands of Karak': 'Act 2, Clawline', 'Putrified Ducts': 'Act 2, Faydown Cloak', 'Sinner’s Road': 'Cling Grip', 'Bilewater': 'Cling Grip', 'The Cradle': 'Act 2', 'The Abyss': 'Act 3', 'Verdania': 'Act 3'}
def opened():
    place = {slug(k): v for k, v in const(H, 'requires.js', 'PLACES').items()}; out, alone = {}, []
    for p in read('map-hk.json'):
        i, k = p['id'], p['kind']
        if k not in GOALS['hk']: continue
        need, also = clauses(p.get('needs', ''), NAMES['hk']); rest = i[len(k) + 1:] if i.startswith(k + '-') else i
        src = next((place[slug(c)] for c in (AT.get(i), i, p['name'], KIND.get(k, '') + '-' + rest, 'Boss_Essence-' + rest, 'Boss_Geo-' + rest) if c and slug(c) in place), None)
        if src is None: src = place['salubra'] if 'Salubra' in p['how'] or i.startswith('notch-salubra') else alone.append(i) or {'n': []}
        for c in src['n']:
            ids = {CODE.get(x) for x in c.split('|')}
            if c in ('sly', 'fireball|scream') or (c == 'dash' and k == 'boss' and p['id'] not in AT): continue # Sly is met on the way; the other two are advice for the fight
            if i in AWAKE and c == 'dreamnail': continue
            need.append(ids - {None})
        out[i] = {'n': least(need), **({'also': ', '.join(also)} if also else {})}
    for p in read('map-ss.json'):
        if p['kind'] not in GOALS['ss']: continue
        need, also = clauses(p.get('needs', ''), NAMES['ss'])
        area = 'Act 2, Faydown Cloak' if p.get('sheet') == 'ss-sea' else AREA.get(p['area'], '')
        need += [{NAMES['ss'][x]} for x in area.split(', ') if x]
        if 'Act 3' in p['how']: need.append({'act3'})
        if {'act3'} in need: need = [c for c in need if c != {'act2'}]
        need = [c - {p['id']} for c in need if p['id'] not in c or len(c) > 1] # a key inside the area it opens
        out[p['id']] = {'n': least(need), **({'also': ', '.join(also)} if also else {})}
    write('open.json', out); print(len(out), 'places; on our own word:', alone)

hits(); opened()
