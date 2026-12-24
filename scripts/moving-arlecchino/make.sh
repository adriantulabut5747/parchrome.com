#!/bin/bash
# The moving Arlecchino of the home page on PCs: one still cut into layers, moved in Blender, with a flame in her hand once a
# loop; and the Court of Fontaine behind her (the last two lines, which work alone).
# About 8 minutes, 2 GB of scratch files.
#   ART=<her full-size picture, see-through, 2554x1320 .png> BLENDER=<blender 5.2> bash scripts/moving-arlecchino/make.sh <empty scratch folder>
# The picture is on HoYoverse's own site: genshin.hoyoverse.com, Characters, Snezhnaya, Arlecchino. Its terms don't allow changing it without their permission.
# Needs ffmpeg and Python with numpy, scipy, opencv-python, scikit-image and pillow. It leaves arlecchino.webm, arlecchino.webp (the
# still, the video's first frame) and city.webp in the scratch folder: copy them to app/sections/home/art/.
# The timing of the glance, the blinks, the fingers and the flame is in 2-pose.py, the flame's light in 4-finish.py. rest.png and diff.png show the
# parts put together again and how far that is from the still.
set -e
here=$(cd "$(dirname "$0")" && pwd); cd "$1"; cp "$ART" arlecchino.png; cp "$here/3-render.py" . # it looks for the layers beside itself
python "$here/1-layers.py"; python "$here/2-pose.py"; mkdir -p f; out=$(pwd -W 2>/dev/null || pwd)/f
for k in 0 1; do "$BLENDER" -b --factory-startup -P 3-render.py -- "$out" 0.8 $k 960 2 & done; wait
python "$here/4-finish.py" f .
"$BLENDER" -b --factory-startup -P "$here/5-city.py" -- "${out%/f}/city.png" 3400 1000 16
python "$here/6-reds.py" city.png .
