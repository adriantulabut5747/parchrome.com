# The Mobile Legends war room

It stands behind the win rate and star calculators, the hero roulette and the rank tracker.

The room in `app/sections/ml/art/room/` is our own: built and rendered in 3D, with no picture from the game in it. The page mixes
its light live (`app/sections/ml/room.ts`), so it is saved in parts: `flat` is every surface's plain colour, `moon` is the
moonlight, `lamps` is one grey sheet with the light of each of the ten lamps on its own, and `room` is all of it added up with
every lamp on, for the first moment and for browsers without WebGL. `pc` shows the whole room, `phone` only the board and the table.

`layout.py` says where things are. The lamps' places are also written in the shader (`room.ts`), the board's and the beam's in
`warroom.css`, and the two crops in `WarRoom.tsx`: change them together.

To make it again you need Python with numpy, OpenCV and Pillow, and Blender 5 with a graphics card. Keep the work folder outside
the repo.

1. `node scans.mjs <work>` fetches the stone and wood from Poly Haven.
2. `python drawn.py <work>` draws the night, the map on the table and the moon's window.
3. `blender -b -P scene.py -- <work> 48` renders the twelve parts, about ten minutes. Name parts after the number to render only
   those (`moon`, `flat`, `0` to `9`), with 14 instead of 48 for a quick look.
4. `python look.py <work> look.png 1111111000` adds up what is there, with the lamps you choose.
5. `python pictures.py <work>` saves what the page loads.

The rank stairs (`scripts/ml-stairs/`, for `/mobile-legends/ranks`) are made in the same five steps: use the `scene.py` there, and give
`pictures.py` that folder after the work folder. `kit.py` here holds what every scene shares: stone, wood, shapes, the moon, the camera
and the rendering in parts. Where the stairs' lamps, badges and steps are is in their `layout.py` and again in `RanksPage.tsx`.

Scans: Poly Haven (polyhaven.com), CC0, no credit needed. The full list is in `scans.mjs`.
