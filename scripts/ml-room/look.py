# Adds the parts up as the page's shader does, to look at the room without a browser.
# Usage: python look.py <work folder> <out.png> [which lamps are on, 1111111111]
import sys
from pathlib import Path
import cv2, numpy as np
OUT = Path(sys.argv[1]); on = [int(c) for c in (sys.argv[3] if len(sys.argv) > 3 else '1' * 10)]
load = lambda n: np.load(OUT / f'{n}.npy').astype(np.float32)
c = load('light-moon'); warm = np.array([1.0, .72, .42], np.float32)
for i, k in enumerate(on):
    if k and (OUT / f'light-{i}.npy').exists(): c = c + load(f'light-{i}') * warm * k
c = c * 1.0; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14) # ACES
cv2.imwrite(sys.argv[2], (np.clip(c, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)[..., ::-1])
