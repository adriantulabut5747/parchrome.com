"""The character art in the header of every Genshin character page: app/sections/gi/art/hero/<picture name>.webp.
Cut from the wish splash in public/images/genshin/splash/, or from Project Amber (gi.yatta.moe) when that one is missing.
Run after new characters come in with an import (needs Pillow): python scripts/gi-heroes.py [--all]"""
import io, re, sys, urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'app/sections/gi/art/hero'
OUT.mkdir(parents=True, exist_ok=True)

for page in sorted((ROOT / '.legacy/content').glob('genshin-impact__characters__*.html')):
    found = re.search(r'cp-cv-av[^>]*><img src="[^"]*UI_AvatarIcon_(\w+)\.png', page.read_text('utf8'))
    if not found:
        continue
    name = found[1]
    out = OUT / f'{name}.webp'
    if out.exists() and '--all' not in sys.argv:
        continue
    mine = ROOT / f'public/images/genshin/splash/{name}.webp'
    if mine.exists():
        im = Image.open(mine)
    else:
        ask = urllib.request.Request(f'https://gi.yatta.moe/assets/UI/UI_Gacha_AvatarImg_{name}.png', headers={'User-Agent': 'Mozilla/5.0'})
        im = Image.open(io.BytesIO(urllib.request.urlopen(ask, timeout=60).read()))
    w, h = im.size
    # Every splash stands its figure in the same place, so one window fits all: head to knees, with the effects around it.
    im.convert('RGBA').crop((int(.2 * w), int(.03 * h), int(.8 * w), int(.75 * h))).resize((720, 432), Image.LANCZOS).save(out, 'WEBP', quality=62, alpha_quality=60, method=5)
    print(name)
