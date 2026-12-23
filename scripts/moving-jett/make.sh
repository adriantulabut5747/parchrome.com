#!/bin/bash
# The moving Jett of the home page on PCs: the moves of public/icons/jett-valorant.gif, measured frame by frame and
# given to the sharp cut-out the GIF was made from. About 6 minutes, 1.5 GB of scratch files.
#   ART=<the 2048x1860 cut-out, .webp> bash scripts/moving-jett/make.sh <empty scratch folder>
# Needs ffmpeg and Python with numpy, scipy, opencv-python, scikit-image and pillow. It leaves jett.webm and jett.webp
# (the still, the video's first frame) in the scratch folder: copy both to app/sections/home/art/.
# Another character: 1, 2, 4 and render.py's warp_body work on any still and its GIF; the sash, knife and wind are Jett's own.
set -e
here=$(cd "$(dirname "$0")" && pwd); cd "$1"
for step in 1-gif 2-align 3-sash 4-motion 5-sash-masks 6-sash-edges; do python "$here/$step.py"; done
truncate -s $((324 * 972 * 900 * 4)) frames.rgba
for k in 0 1 2; do python "$here/7-frames.py" $k 3 & done; wait
bt="colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv"
ffmpeg -y -v error -f rawvideo -pix_fmt rgba -s 900x972 -r 324000/5385 -stream_loop 1 -i frames.rgba \
  -vf "trim=start_frame=163:end_frame=487,setpts=PTS-STARTPTS,crop=856:972:0:0,scale=out_color_matrix=bt709:out_range=tv,format=yuva420p,setparams=$bt" \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 34 \
  -deadline good -cpu-used 3 -row-mt 1 -threads 2 -g 9999 -auto-alt-ref 0 jett.webm
