import os
from PIL import Image, ImageSequence, ImageDraw
import numpy as np, cv2
g=Image.open(os.path.join(os.path.dirname(__file__),'../../public/icons/jett-valorant.gif'))
F=np.stack([np.array(f.convert('RGB')) for f in ImageSequence.Iterator(g)]);np.save('gif.npy',F);print(F.shape)
G=np.stack([cv2.GaussianBlur(f,(0,0),1) for f in F]).astype(np.float32)
sd=G.std(0).mean(-1);cv2.imwrite('sd.png',cv2.resize(np.clip(sd*4,0,255).astype(np.uint8),(1280,720)))
d=[float(np.abs(G[i]-G[0])[60:330,180:460].mean()) for i in range(len(G))];print('vs f0',[round(x,1) for x in d[::12]])
print('loop',d[-1],d[1],d[2]);n=[float(np.abs(G[i]-G[i-1]).mean()) for i in range(1,len(G))];print('step max',sorted([(round(x,2),i+1) for i,x in enumerate(n)])[-8:], 'zero',sum(x<.02 for x in n))
o=Image.new('RGB',(320*5,300*4))
for k in range(20):
    i=k*18;im=Image.fromarray(F[i][20:360,160:480]).resize((320,340)).crop((0,0,320,300));ImageDraw.Draw(im).text((4,4),str(i),fill='yellow');o.paste(im,((k%5)*320,(k//5)*300))
o.save('sheet.png')
