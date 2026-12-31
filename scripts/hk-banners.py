"""The banners of the Hollow Knight pages, cut from the makers' own screenshots (Steam) and the lobby's photos.
python -I scripts/hk-banners.py <folder with the collected pictures>   ->  public/aaa/hollow-knight/banners/<page>[-ss].webp"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

RAW, ROOT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent
HK, SS, HOME, OUT = '367520-', '1030300-', ROOT / 'public/aaa/home', ROOT / 'public/aaa/hollow-knight/banners'
# page: (picture, "~" in front = mirrored, how far down the cut starts, 0 to 1 of the room there is, how much of the left stays out). The game's own health bar at the top left stays out.
CUTS = {
    'archive': (HK + '07', .62), 'map': (HK + '04', .55), 'bosses': (HK + '02', .55), 'builds': (HK + '08', .5), 'abilities': (HK + '03', .55), 'endings': (HK + '12', .54),
    'steel-soul': (HK + '11', .62), 'items': (HK + '09', .775, .25), 'mods': (HK + '10', .75), 'save-files': (HK + '14', .6), 'fix': (HK + '06', .62), 'save-check': (HK + '13', .54),
    'resources': ('~hk/side', .32), 'tools': ('hk/t1', .6), 'hits': (HK + '00', .6), 'next': (HK + '01', .88),
    'archive-ss': (SS + '06', .62), 'map-ss': (SS + '00', .75), 'bosses-ss': (SS + '03', .08, .25), 'builds-ss': (SS + '01', .62), 'abilities-ss': (SS + '05', .6), 'endings-ss': (SS + '09', .62),
    'steel-soul-ss': ('ss/t1', .8), 'items-ss': ('ss/calm', .75), 'songs': (SS + '08', .62), 'wishes': (SS + '07', .62), 'reelbugs': ('bay', .5), 'mods-ss': (SS + '02', .75), 'save-files-ss': ('ss/t1', .8), 'save-check-ss': (SS + '09', .75), 'hits-ss': ('~' + SS + '04', .27, .3), 'next-ss': ('~' + SS + '02', .55),
}
def cut(page): # the four that go across a whole hub page keep their full width
    name, down, *left = CUTS[page]; flip, name = name[0] == '~', name.lstrip('~')
    f = HOME / f'{name}.webp' if '/' in name else RAW / 'ssw/sea-of-sorrow_bay.webp' if name == 'bay' else RAW / f'steam/{name}.jpg'
    im = Image.open(f).convert('RGB'); im = im.crop((round(im.width * sum(left)), 0, *im.size)); im = im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im; w, h = im.size; tall = round(w * 0.36); y = round((h - tall) * down)
    im.crop((0, y, w, y + tall)).resize((wide := w if page in ('map', 'map-ss', 'save-check', 'mods') else 1400, round(wide * 0.36)), Image.LANCZOS).save(OUT / f'{page}.webp', quality=80, method=4)
with ThreadPoolExecutor(3) as run: list(run.map(cut, CUTS))
print(len(CUTS), 'banners,', sum((OUT / f'{p}.webp').stat().st_size for p in CUTS) // 1024, 'KB')
