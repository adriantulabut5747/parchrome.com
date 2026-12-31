"""Hollow Knight's and Silksong's own pictures, made small for the pages: public/aaa/hollow-knight/art/<id>.webp.
python -I scripts/hk-art.py <folder with the collected pictures> [folder with the two calculators (scripts/hk-map.py) = only the bosses]
A boss, charm, ability, tool or crest is named after its pin on the map. The art is Team Cherry's; the folders it was collected
from: Szymekk8461/hallownest-tracker-v1, iamwyza/HollowKnightRandomizerTracker (MIT), br3zzly/silksong-completionist (MIT), silksongwiki.com."""
import json, re, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
try: import pillow_avif  # noqa: F401  only older Pillows need it
except ImportError: pass

RAW, ROOT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/aaa/hollow-knight/art'
SZ, PH = RAW / 'try/Szymekk8461__hallownest-tracker-v1/assets', RAW / 'try/Szymekk8461__hallownest-tracker-v1/pharloom/assets'
WY, W, BUGS = RAW / 'try/iamwyza__HollowKnightRandomizerTracker/images', RAW / 'ssw', RAW / 'sscomp/src/assets/reelbugs'
key = lambda s: re.sub(r'[^a-z0-9]', '', re.sub(r"['’]", '', s.lower()))
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', re.sub(r"['’]", '', s.lower())).strip('-')
index = lambda d: {key(p.stem.replace('_Icon', '').replace('_Inventory', '')): p for p in d.glob('*.png')}
missing, jobs = [], ThreadPoolExecutor(3)

def save(*a): jobs.submit(make, *a)
def wiki(name): # silksongwiki.com has most of Silksong's things twice the size
    m = re.fullmatch(r'(?:item-ss|ss-tool)-(.+)', name)
    return [W / f'db_{m[1]}.avif'] if m and m[1] not in ('voltvessels', 'spool-fragment') else [] # these two show something else there
def seen(p): # how big the drawing in a file is, without its empty border
    box = Image.open(p).convert('RGBA').getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    return max(box[2] - box[0], box[3] - box[1]) if box else 0
def make(src, name, size, square=False):
    src = max([p for p in (src, *wiki(name)) if p and Path(p).exists()], key=seen, default=None)
    if src is None or not Path(src).exists(): return missing.append(name)
    im = Image.open(src).convert('RGBA')
    box = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    if box: im = im.crop(box)
    if name.startswith('song-'): # plain white signs, 71 pixels high: three times larger, with their edges drawn sharp again
        im = im.resize((im.width * 3, im.height * 3), Image.LANCZOS); im.putalpha(im.getchannel('A').point(lambda a: max(0, min(255, (a - 128) * 3 + 128))))
    if max(im.size) > size: im.thumbnail((size, size), Image.LANCZOS)
    if square: # every one in the middle of the same square, so a grid of them lines up
        side = max(im.size); bg = Image.new('RGBA', (side, side)); bg.paste(im, ((side - im.width) // 2, (side - im.height) // 2)); im = bg
    im.save(OUT / f'{name}.webp', quality=88, method=4) # 6 is twenty times slower

pins = {g: json.loads((ROOT / f'app/sections/hk/map-{g}.json').read_text(encoding='utf8')) for g in ('hk', 'ss')}
bosses = {'hk': index(SZ / 'bosses'), 'ss': index(PH / 'bosses')}
ODD = {'boss-hornet-1': 'hornetprotector', 'boss-hornet-2': 'hornetsentinel', 'boss-watcher-knights': 'watcherknight', 'boss-grey-prince-zote': 'greyprincezotecircle', 'ss-boss-lace-2': 'lace2', 'boss-soul-warrior-2': 'soulwarrior', 'boss-radiance': 'radiance', 'boss-nightmare-king': 'nightmareking', 'boss-zote': 'zotecircle', 'boss-oblobbles': 'oblobble', 'ss-boss-moss-mother-2': 'mossmother', 'ss-boss-moss-mother-3': 'mossmother', 'ss-boss-skull-tyrant-2': 'skulltyrant', 'ss-boss-savage-beastfly-2': 'savagebeastfly2'}
OUT.mkdir(parents=True, exist_ok=True)
for g, d in bosses.items():
    for p in pins[g]:
        if p['kind'] == 'boss': save(d.get(ODD.get(p['id'], key(p['name']))) or (SZ / 'hunters-journal/Pale_Lurker.png' if p['id'] == 'boss-pale-lurker' else RAW / 'sscomp/src/assets/journal/Craggler.png'), p['id'], 150)

# bosses with no place on the map: most of them fight only in Godhome
for id, f in {'oro-mato': 'Brothers_Oro_&_Mato_Icon', 'sheo': 'Paintmaster_Sheo_Icon', 'sly': 'Great_Nailsage_Sly_Icon', 'winged-nosk': 'Winged_Nosk_Icon', 'sisters-of-battle': 'Sisters_of_Battle_Icon', 'pure-vessel': 'Pure_Vessel_Icon', 'absolute-radiance': 'Absolute_Radiance_Icon'}.items(): save(SZ / f'bosses/{f}.png', id, 150)
save(RAW / 'sscomp/src/assets/journal/Huge_Flea.png', 'ss-boss-huge-flea', 150)
save(RAW / 'try/zheyuanzhou__Hollow-Knight-Resources/Bestiary Sprites/bestiary__0002_grimmkin_tall_portrait.png', 'grimmkin', 150)

# the whole figure from the game's own journal, for the top of each boss guide: public/aaa/hollow-knight/boss/<id>.webp
if len(sys.argv) > 2:
    CALC, FIG = Path(sys.argv[2]), OUT.parent / 'boss'; FIG.mkdir(exist_ok=True)
    HE, SE = CALC / 'betorzdev_hallownest-calculator/assets/enemies', CALC / 'betorzdev_pharloom-calculator/assets/journal/art'
    HF = {'hornet-1': 'hornet-protector', 'hornet-2': 'hornet-sentinel', 'collector': 'the-collector', 'radiance': 'the-radiance', 'zote': 'zote-the-mighty', 'soul-warrior-2': 'soul-warrior', 'grimmkin': 'grimmkin-nightmare', 'nightmare-king': 'nkg'}
    SF = dict(x.split(':') for x in 'moss-mother:mossbone_mother moss-mother-2:mossbone_mother moss-mother-3:mossbone_mother bell-beast:bone_beast lace:lace lace-2:lace fourth-chorus:song_golem savage-beastfly:bone_flyer_giant savage-beastfly-2:bone_flyer_giant sister-splinter:splinter_queen skull-tyrant:skull_king skull-tyrant-2:skull_king moorwing:vampire_gnat widow:spinner_boss great-conchflies:coral_conch_driller_giant raging-conchfly:coral_conch_driller_giant last-judge:last_judge phantom:phantom cogwork-dancers:clockwork_dancer trobbio:trobbio trobbio-2:tormented_trobbio forebrothers:dock_guard_thrower unravelled:conductor_boss lugoli:roachkeeper_chef father-flame:wisp_pyre_effigy groal:swamp_shaman craggler:roof_crab voltvyrm:zap_core_enemy first-sinner:first_weaver broodmother:slab_fly_broodmother second-sentinel:song_knight silk:silk_boss bell-eater:giant_centipede lost-garmond:garmond crawfather:crawfather zango:blue_assistant watcher:coral_warrior_grey palestag:cloverstag_white clover-dancers:clover_dancer gurr:bone_hunter_trapper pinstress:pinstress_boss seth:seth nyleth:flower_queen karmelita:hunter_queen khann:coral_king abersham:gull_boss plasmalax:blueblood_whale dreadclaw:pirate_boss_kelp blueblood:pirate_boss plasmidia:blueblood_angel shakra:shakra garmond-and-zaza:garmond_zaza summoned-saviour:abyss_mass lost-lace:lost_lace huge-flea:giant_flea'.split())
    for n in range(5): save(CALC / f'betorzdev_hallownest-calculator/assets/nails/{n}.png', f'nail-{n}', 300); save(CALC / f'betorzdev_pharloom-calculator/assets/needles/{n}.png', f'needle-{n}', 420)
    for id in [p['id'] for p in pins['hk'] if p['kind'] == 'boss'] + 'oro-mato sheo sly winged-nosk sisters-of-battle pure-vessel absolute-radiance grimmkin'.split():
        n = id.removeprefix('boss-'); save(HE / f'{HF.get(n, n)}.png', '../boss/' + id, 440)
    for n, f in SF.items(): save(SE / f'name_{f}.webp', '../boss/ss-boss-' + n, 440)
    jobs.shutdown(); print(len(list(FIG.glob('*.webp'))), 'figures; missing:', missing); sys.exit()

# which numbered file is which charm, 1 to 40: matched against the named, smaller pictures of the first folder
CHARM = '1 0 27 2 18 8 22 24 25 20 19 7 17 13 14 31 30 16 4 3 5 21 9 10 11 33 26 32 29 34 6 15 12 23 28 - 37 38 39 40_4'.split()
for n, f in enumerate(CHARM, 1): save(WY / ('Kingsoul.png' if f == '-' else f'charmSprite{f}.png'), f'charm-{n}', 132, True)

wy = lambda s: WY / f'{s} - Copy.png'
for id, f in {'dash': SZ / 'abilities/Mothwing_Cloak.png', 'claw': wy('items__0003_mantis-claw'), 'heart': wy('items__0000_crystal-heart'), 'wings': wy('items__0002_emperor-wings'), 'isma': wy('items__0001_acid-armour'), 'shade': wy('items__0004_shade_cloak'), 'dream-nail': WY / 'DreamNail2.png', 'spirit': WY / 'Inv_0025_spell_fireball_01.png', 'soul': WY / 'Inv_0025_spell_fireball_01_level2.png', 'dive': WY / 'Inv_0026_spell_quake_01.png', 'dark': WY / 'Inv_0026_spell_quake_01_level2.png', 'wraiths': WY / 'Inv_0024_spell_scream_01.png', 'shriek': WY / 'Inv_0024_spell_scream_01_level2.png', 'cyclone': WY / 'Inv_0023_inv_whirlwind_skill.png', 'dash-slash': WY / 'Inv_0022_inv_uppercut_skill.png', 'great-slash': WY / 'Inv_0021_inv_dash_strike_skill.png'}.items(): save(f, id, 156, True)
B = PH / 'abilities'
for id, f in {'dash': 'Swift_Step_Splash', 'drift': "Drifter's_Cloak_Art", 'cling': 'Cling_Grip_Splash', 'needolin': 'Needolin_Splash', 'strike': 'Needle_Strike_Art', 'clawline': 'Clawline_Splash', 'fay': 'Faydown_Cloak_Art', 'soar': 'Silk_Soar_Splash', 'sylphsong': 'Sylphsong_Splash', 'everbloom': 'Everbloom_Art', 'silkspear': 'Silkspear', 'thread-storm': 'Thread_Storm', 'cross-stitch': 'Cross_Stitch', 'sharpdart': 'Sharpdart', 'rune-rage': 'Rune_Rage', 'pale-nails': 'Pale_Nails'}.items(): save(B / f'{f}.png', 'ss-' + id, 240, True)
for id, f in {'song-vault': "Vaultkeeper's_Melody_Art", 'song-core': "Architect's_Melody_Art", 'song-hall': "Conductor's_Melody_Art"}.items(): save(B / f'{f}.png', id, 260)

tools = index(PH / 'charms')
for p in pins['ss']:
    if p['kind'] == 'tool': save(tools.get(key(p['name'])) or W / 'db_cogwork-wheel.avif', p['id'], 132, True)
for c in 'Hunter Reaper Wanderer Beast Witch Architect Shaman Seafarer'.split(): save(PH / f'charms/{c}_Crest_Inventory.png', 'crest-' + c.lower(), 420)

for f in BUGS.glob('*.png'): save(f, 'ss-reelbug-' + slug(f.stem), 120)
for f in (PH / 'quests').glob('*.png'): save(f, 'quest-' + slug(f.stem.replace('_Quest_Icon', '')), 96)

C, D, E = SZ / 'collectibles', PH / 'collectibles', PH / 'side-collectibles'
db = lambda s: W / f'db_{s}.avif'
ITEMS = {'quill': wy('inv_item__0004_quill'), 'map-and-quill': wy('inv_item_map_quill_combined'), 'ss-map': db('map'), 'ss-architects-key': D / "Architect's_Key.png", 'ss-surgeons-key': D / "Surgeon's_Key.png", 'ss-researchers-key': D / "Researcher's_Key.png", 'ss-brig-key': D / 'Brig_Key.png', 'ss-key-of-indolent': db('key-of-indolent'), 'ss-key-of-heretic': db('key-of-heretic'), 'ss-key-of-apostate': db('key-of-apostate'), 'grimm-flame': WY / 'flamesCollected.png', 'simple-key': wy('inv_Waterways_Key'), 'shopkeepers-key': wy('inv_item__0002_storeroom_key'), 'elegant-key': WY / 'Elegant_Key.png', 'love-key': wy('inv_Love_Key'), 'city-crest': wy('inv_item_city_key'), 'tram-pass': wy('inv_item__0001_tram_pass'), 'lumafly-lantern': wy('item_examples_0001_a'), 'kings-brand': wy('inv_white_brand'), 'pale-ore': wy('inv_item__0009_ore'), 'mask-shard': C / 'Mask_Shard.png', 'vessel-fragment': wy('Inventory_soul_vessel_level_01'), 'charm-notch': C / 'Charm-notch.png', 'rancid-egg': wy('inv_rancid_egg'), 'wanderers-journal': wy('inv_item__0013_wanderers-journal'), 'hallownest-seal': wy('inv_item__0012_hallownest-seal'), 'kings-idol': wy('inv_item__0010_Kings_idol'), 'arcane-egg': wy('inv_item__0011_arcane-egg'), 'godtuner': SZ / 'dreams-trials/Godtuner.png', 'collectors-map': wy('inv_item__0008_jar_col_map'), 'grub': C / 'Grub.png',
    'ss-craftmetal': D / 'Craftmetal.png', 'ss-pale-oil': D / 'Pale_Oil.png', 'ss-shell-shard': db('shell-shards'), 'ss-memory-locket': D / 'Memory_Locket.png', 'ss-mask-shard': D / 'Mask_Shard_(Silksong).png', 'ss-spool-fragment': D / 'Spool_Fragment.png', 'ss-simple-key': db('simple-key'), 'ss-rosary-string': db('rosary-string'), 'ss-twisted-bud': db('twisted-bud'), 'ss-lost-flea': D / 'Flea.png', 'ss-silkeater': db('silkeater'), 'ss-crafting-kit': db('crafting-kit-upgrade'), 'ss-tool-pouch': db('tool-pouch'), 'ss-white-key': D / 'White_Key.png', 'ss-silver-bell': db('silver-bell'), 'ss-key-slab': D / 'Slab_Keys.png', 'ss-everbloom-item': D / 'Everbloom.png', 'ss-beast-shard': db('beast-shard'), 'ss-shard-bundle': db('shard-bundle'), 'ss-arcane-egg': E / 'Arcane_Egg_Silksong.png', 'ss-lava-and-lifeblood-lure': D / 'Linecaster_Lure_&_Net.png', 'ss-bedchamber-key': D / 'Bedchamber_Key.png', 'ss-reelers-memento': E / "Reeler's_Memento.png", 'ss-cylinder': E / 'Sacred_Cylinder.png'}
for n, f in ITEMS.items(): save(f, 'item-' + n, 132, True)
for n in ('Herrah', 'Lurien', 'Monomon'): save(SZ / f'dreams-trials/{n}.png', n.lower(), 150)
save(PH / 'journal/Lost_Lace.png', 'lost-lace', 150) if (PH / 'journal/Lost_Lace.png').exists() else None
for n in ('The_Hollow_Knight', 'Radiance'): save(SZ / f'bosses/{n}_Icon.png', slug(n), 150)
jobs.shutdown()
print(len(list(OUT.glob('*.webp'))), 'pictures,', sum(f.stat().st_size for f in OUT.glob('*.webp')) // 1024, 'KB; missing:', missing)
