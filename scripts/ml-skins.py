# Writes app/data/ml-skins.json and the pictures of every Mobile Legends skin:
#   public/ml-skins/s/<id>.webp  the card, 240 x 390
#   public/ml-skins/l/<id>.webp  the whole picture, 1120 x 630, loaded when a skin is opened
# The list comes from the Mobile Legends wiki (CC BY-SA, credited on the page) through MLBBDex's open data on GitHub,
# and the newest skins from a second list built on it. Pictures are Moonton's.
# Usage: python scripts/ml-skins.py [list]   ("list" writes the list and leaves the pictures alone). Needs Pillow.
# Pictures already on disk are kept, so a later run only fetches what is new.
import io, json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT, PUB = ROOT / 'app/data/ml-skins.json', ROOT / 'public/ml-skins'
DEX = 'https://raw.githubusercontent.com/achedon12/mlbb/develop/'
MORE = 'https://raw.githubusercontent.com/atdevsmyid/mlbb-skin-assets/HEAD/'
TIERS = ['Supreme', 'Grand', 'Exquisite', 'Deluxe', 'Exceptional', 'Common']
# skins the list has no tier for: every other skin of that series has this one
TIER_OF = {'StarLight': 'Exceptional', 'Collector': 'Exquisite', 'Legend': 'Supreme', 'Epic': 'Deluxe', 'Special': 'Exceptional', 'Elite': 'Common', 'Soul Vessels': 'Grand', 'Naruto': 'Grand',
           'PRIME': 'Grand', 'M World Championship': 'Exceptional', 'MSC': 'Exceptional', 'Street Fighter': 'Grand'}
SERIES = {'Naruto Shippuden': 'Naruto', 'Soul Vessel': 'Soul Vessels', 'Neobeast 2': 'Neobeast', 'Valentine 2026': 'Valentine', 'Golden Month 2026': 'Golden Month', 'AS': 'ALLSTAR', 'AS 2024': 'ALLSTAR', 'AS 2025': 'ALLSTAR',
          'ALLSTAR 2024': 'ALLSTAR', 'Pacquiao Licensed': 'Manny Pacquiao', 'Mythic 2023': 'Mythic', 'Mythic 2024': 'Mythic', 'Mythic 2025': 'Mythic', 'Double 11': '11.11', 'Luckybox': 'Lucky Box',
          'Collector 10th': 'Collector', 'Collector Titans': 'Collector', 'Special 10th': 'Special', 'Epic 10th': 'Epic', 'Legend Nexus Sea': 'Nexus Sea', 'SEASONS': 'Season'}
# what the lists get wrong, checked against the patch notes
FIX = {('balmond', 'Ironhide Berserker'): {'release': '2025-12-18'}, ('miya', 'Arrow of Springs'): {'release': '2026-02-20'}}
MONTHS = 'January February March April May June July August September October November December'.split()


def get(url, tries=3):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={'user-agent': 'fan-page-build/1.0'}), timeout=40) as r:
            return r.read()
    except Exception:
        if tries == 1:
            raise
        return get(url, tries - 1)


def how(x, series):
    """How a player gets it, in a few plain words. Diamonds are kept apart, as a number."""
    o = (x['price'].get('other') or '').strip()
    if m := re.fullmatch(r'(\d{4})/(\d\d) StarLight (?:Member|Reward)', o):
        return f'StarLight reward, {MONTHS[int(m[2]) - 1]} {m[1]}'
    if m := re.fullmatch(r'Season (\d+)', o):
        return f'Season {m[1]} reward'
    if m := re.fullmatch(r'S(\d+) First Recharge', o):
        return f'First top-up of Season {m[1]}'
    if m := re.fullmatch(r'(?:Obtained via|Available via) the (.+)', o):
        o = m[1]
    o = re.sub(r'^MLBB (?:[X×&]|x) ', '', o)
    if o and o != 'Limited-time Event':
        return o[0].upper() + o[1:]
    if m := re.fullmatch(r'S(\d+)', x['label'] or ''):
        return f'Season {m[1]} reward'
    if x['price'].get('mc'):
        return 'Magic Wheel, for 200 Magic Cores'
    if x['price'].get('mythcoin'):
        return '40 Mythic Coins'
    if x['price'].get('lg'):
        return 'Shop, for ' + x['price']['lg'] + ' Lucky Gems'
    if x['price'].get('ticket'):
        return 'Shop, for ' + x['price']['ticket'] + ' Tickets'
    return {'Collector': 'Collector draw event', 'Lucky Box': 'Lucky Box', 'StarLight': 'StarLight reward', 'Zodiac': 'Zodiac Summon', 'Legend': 'Magic Wheel'}.get(series, '')


def build():
    skins = json.loads(get(DEX + 'src/data/game/skins.json'))
    seen = json.loads(get(DEX + 'src/data/game/visuals.json'))
    heroes = json.loads((ROOT / 'app/data/mobile-legends.json').read_text('utf8'))['heroes']
    slug = lambda n: re.sub(r'[^a-z0-9]+', '-', n.lower())
    ix = {slug(h['n']): i for i, h in enumerate(heroes)}
    key = lambda h, n: (h, re.sub(r'[^a-z0-9]', '', n.lower()))
    rows, have = [], {}
    for h, l in skins.items():
        for x in l:
            k = key(h, x['name'])
            if k in have:
                continue  # listed twice, the first one has the right day
            have[k] = 1
            v = seen['heroes'].get(h, {}).get('skins', {}).get(x['id'])
            big = seen['illustrations'].get(h, {}).get(x['name'])
            rows.append((h, x, v and DEX + 'public' + v, big and DEX + 'public' + big))
    for x in json.loads(get(MORE + 'skins_db.json')).values():
        if x.get('hero_slug') and x.get('image') and key(x['hero_slug'], x['name']) not in have:
            rows.append((x['hero_slug'], {'id': str(x['id']), 'name': x['name'], 'release': x.get('release'), 'availability': x.get('availability'), 'rarity': x.get('rarity'), 'label': x.get('tag'), 'price': {}}, f"{MORE}images/{x['id']}.webp", None))
    # the oldest names of a hero's own look have no tier and no series
    out, pics, names = [], [], []
    for h, x, card, big in rows:
        x.update(FIX.get((h, x['name']), {}))
        s = SERIES.get(x['label'], x['label'])
        if s:
            for a, b in ((r'S\d+', 'Season'), (r'M\d', 'M World Championship'), (r'MSC \d+', 'MSC'), (r'\d+th Anniversary', 'Anniversary')):
                s = b if re.fullmatch(a, s) else s
        if s in ('Limited', 'MCGG'):
            s = None
        tier = x['rarity'] if x['rarity'] in TIERS else TIER_OF.get(s)
        if s and not tier:
            raise SystemExit(f"{h} {x['name']}: no tier for {s}")
        if s and s not in names:
            names.append(s)
        day = x['release'] if x['release'] and re.fullmatch(r'\d{4}(-\d\d){0,2}', x['release']) else (x['release'] or '')[:4]
        dm = int(x['price'].get('dm') or 0)
        # [id, hero, name, day, tier (-1 is the hero's own look), series, in the shop, diamonds, how to get it, has a whole picture]
        out.append([int(x['id']), ix[h], x['name'].strip(), day, TIERS.index(tier) if tier else -1, names.index(s) if s else -1, int(x['availability'] == 'Available'), dm if tier else 0, (how(x, s) or ('' if dm or x['availability'] == 'Limited' else 'Not known')) if tier else '', int(bool(big))])
        pics.append((int(x['id']), card, big))
    out.sort(key=lambda r: (r[3] or '0', r[0]), reverse=True)
    rows = ',\n'.join('  ' + json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in out)
    OUT.write_text('{\n "tiers": %s,\n "series": %s,\n "skins": [\n%s\n ]\n}\n' % (json.dumps(TIERS), json.dumps(names, ensure_ascii=False), rows), 'utf8', newline='\n')
    print(len(out), 'skins,', sum(r[4] >= 0 for r in out), 'without the heroes\' own looks', flush=True)
    return pics


def save(raw, file, size, q):
    im = Image.open(io.BytesIO(raw)).convert('RGB')
    w, h = im.size
    a = size[0] / size[1]
    cut = (min(w, h * a), min(h, w / a))  # trims a pixel or two, or a card out of a whole picture
    x, y = (w - cut[0]) / 2, (h - cut[1]) / 2
    im.resize(size, Image.LANCZOS, box=(x, y, x + cut[0], y + cut[1])).save(file, quality=q, method=6)


def fetch(job):
    i, card, big = job
    s, l = PUB / f's/{i}.webp', PUB / f'l/{i}.webp'
    try:
        whole = get(big) if big and (not l.exists() or not card and not s.exists()) else None
        if whole and not l.exists():
            save(whole, l, (1120, 630), 60)
        if not s.exists():
            save(get(card) if card else whole, s, (240, 390), 72)
        return 1
    except Exception as e:
        return f'{i}: {e}'


if __name__ == '__main__':
    pics = build()
    if 'list' not in sys.argv:
        for d in 'sl':
            (PUB / d).mkdir(parents=True, exist_ok=True)
        bad = 0
        with ThreadPoolExecutor(10) as pool:
            for n, r in enumerate(pool.map(fetch, pics), 1):
                if r != 1:
                    bad += 1
                    print(r, flush=True)
                if n % 200 == 0:
                    print(n, 'of', len(pics), flush=True)
        print('pictures done,', bad, 'missing')
