#!/bin/bash
# The moving Archer Queen of the home page on PCs: one still cut into layers, moved in Blender, then her Royal Cloak;
# and the wood, moon and mist behind her (the last two lines, which work alone).
# About 6 minutes, 0.6 GB of scratch files.
#   ART=<Archer_Queen_4 of fankit.supercell.com, the 3262x3262 .png> BLENDER=<blender 5.2> bash scripts/moving-queen/make.sh <empty scratch folder>
# Needs ffmpeg and Python with numpy, scipy, opencv-python and pillow. It leaves queen.webm, queen.webp (the still,
# the video's first frame), wood.webp, moon.webp and mist.webp in the scratch folder: copy them to app/sections/home/art/.
# The timing of the eyes, the head, the smirk and the blinks is in 2-pose.py, the cloak's in 4-finish.py.
set -e
here=$(cd "$(dirname "$0")" && pwd); cd "$1"; python -c "import sys; from PIL import Image; a = Image.open(sys.argv[1]).convert('RGBA'); a.crop(a.getchannel('A').getbbox()).save('aq.png')" "$ART"; cp "$here/3-render.py" . # it looks for the layers beside itself
python "$here/1-layers.py"; python "$here/2-pose.py"; mkdir -p f; out=$(pwd -W 2>/dev/null || pwd)/f
for k in 0 1; do "$BLENDER" -b --factory-startup -P 3-render.py -- "$out" 0.5 $k 480 2 & done; wait
python "$here/4-finish.py" f .
"$BLENDER" -b --factory-startup -P "$here/5-wood.py" -- "${out%/f}/wood.png" 3400 1000 16
python "$here/6-reds.py" wood.png .
