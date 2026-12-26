# valorant-stage.py: the agents of the Valorant lobby's banner, cut from Riot's own portraits (valorant-api.com, 2048 x 1860)
# -> app/sections/valorant/cuts/<slug>.webp and boxes.json (where each cut sits in its portrait: x, y, w, h)
# Usage: python scripts/valorant-stage.py          every agent in public/valorant-roster.json
#        python scripts/valorant-stage.py hush     only these (a new agent; then give it a line in app/sections/valorant/idle.ts)
# Needs pillow.
import io, json, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent; OUT = ROOT / 'app/sections/valorant/cuts'
SCALE, EDGE, DOWN = .9, 16, 1240                                           # DOWN: how far under the top of the art the banner can show (--k in lobby.css)
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read()
api = {a['uuid']: a for a in json.loads(get('https://valorant-api.com/v1/agents?isPlayableCharacter=true'))['data']}

def cut(agent):
    im = Image.open(io.BytesIO(get(api[agent['id']]['fullPortraitV2'] or api[agent['id']]['fullPortrait']))).convert('RGBA')
    assert im.size == (2048, 1860), f"{agent['slug']}: the portrait is {im.size}, the numbers in idle.ts are for 2048 x 1860"
    x0, y0, x1, y1 = im.getchannel('A').point(lambda a: 255 * (a > 6)).getbbox()
    x0, y0, x1, y1 = max(0, x0 - EDGE), max(0, y0 - EDGE), min(2048, x1 + EDGE), min(1860, y0 + DOWN)
    c = im.crop((x0, y0, x1, y1)); c.resize((round(c.width * SCALE), round(c.height * SCALE)), Image.LANCZOS).save(OUT / f"{agent['slug']}.webp", quality=84, alpha_quality=90, method=6)
    return agent['slug'], [x0, y0, x1 - x0, y1 - y0]

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True); file = OUT / 'boxes.json'; boxes = json.loads(file.read_text()) if file.exists() else {}
    want = [a for a in json.loads((ROOT / 'public/valorant-roster.json').read_text(encoding='utf8')) if not sys.argv[1:] or a['slug'] in sys.argv[1:]]
    with ThreadPoolExecutor(6) as pool: boxes.update(pool.map(cut, want))
    file.write_text('{\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in sorted(boxes.items())) + '\n}\n')
    print(len(want), 'agents,', sum(p.stat().st_size for p in OUT.glob('*.webp')) // 1024, 'KB in all')
