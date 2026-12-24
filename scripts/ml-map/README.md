# The Mobile Legends map

The map on the Strategy Planner and on Map and Timers is the game's own, Moonton's art. Adrian asked for the real one on
December 24, 2026 and pointed at the picture on mlbbhub.com, so the two sizes here come from there. Only the picture: the
texts, times and code are ours.

What is made from it, in `app/sections/ml/art/map/`:

- `map.webp`, `map-s.webp`: the whole map with more sky above it, without the Turtle and the Lord.
- `bare.webp`, `bare-s.webp`: the same with no camps and no turrets. The page lays pieces of it over whatever isn't there.
- `turtle.webp`, `lord.webp`: the two bosses cut out, so each can stand in the pit when its time comes.
- `things.webp`: fourteen close-ups in one row, for the lists.

To make them again after the game changes its map you need Python with numpy, OpenCV, Pillow, scipy and onnxruntime. Keep
the work folder outside the repo.

1. Save the two pictures as `strategy-map-2026-2400.png` (close) and `map-overview-2400.png` (from further away).
2. `python map.py <pictures> <lama_fp32.onnx> <work>` puts them together and paints out what comes and goes. LaMa
   (huggingface.co/Carve/LaMa-ONNX, 208 MB) needs about six minutes on a normal computer.
3. `python pictures.py <work>` saves the files above.
4. `python fit.py` works out where the ground lies in the picture, from the turrets' places. Its last two lines go into
   `app/sections/ml/view.ts`. Turrets, pits and camps have their places in `plan.ts` and `things.ts`.
5. `walls.json` has the walls nobody can walk through (one half, the other is the same turned round). `node --test
   tests/ml.test.mjs` checks that no ready plan walks through one.
