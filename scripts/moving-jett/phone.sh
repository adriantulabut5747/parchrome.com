#!/bin/bash
# The phone banner: jett.webm laid on the red, the V and the black panel (phone-back.html) as one plain 1080px square, so
# iPhones can play it too. home.css shows it as wide as the screen. Run from the repo: bash scripts/moving-jett/phone.sh
# Needs ffmpeg with libvpx-vp9, Chrome (CHROME=its path) and Python with pillow. A new jett.webm or wall.webp: run it again.
set -e
art=app/sections/home/art; bt="colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv"
root=$(pwd -W 2>/dev/null || pwd); chrome=${CHROME:-"/c/Program Files/Google/Chrome/Application/chrome.exe"}
"$chrome" --headless --hide-scrollbars --window-size=360,360 --force-device-scale-factor=3 --screenshot="$root/phone-back.png" "file:///$root/scripts/moving-jett/phone-back.html"
lay="[1:v]scale=1107:-2:flags=lanczos,format=rgba[j];[0:v]format=rgba[b];[b][j]overlay=151:22:shortest=1:format=gbrp[o]"
ffmpeg -v error -y -loop 1 -framerate 21600/359 -i phone-back.png -c:v libvpx-vp9 -i $art/jett.webm \
  -filter_complex "$lay;[o]fps=30,scale=1080:1080:out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=$bt[v]" \
  -map "[v]" -c:v libx264 -preset slow -crf 25 -g 300 -movflags +faststart -an $art/jett-phone.mp4
ffmpeg -v error -y -i phone-back.png -c:v libvpx-vp9 -i $art/jett.webm -filter_complex "$lay" -map "[o]" -frames:v 1 phone-first.png
python -c "from PIL import Image; Image.open('phone-first.png').convert('RGB').save('$art/jett-phone.webp', quality=84, method=6)"
rm phone-back.png phone-first.png
