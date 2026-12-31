import UnityPy,os
from PIL import Image
G='G:/Hollow Knight/hollow_knight_Data/'; e=UnityPy.load(G+'resources.assets'); os.makedirs('pins',exist_ok=True); atl={}; tex={}; ims=[]
for o in e.objects:
    if o.type.name!='Sprite': continue
    n=o.peek_name() or ''
    if not n.lower().startswith(('pin_','shade_pin')): continue
    d=o.read(); r=d.m_RD; at=d.m_SpriteAtlas
    if at and at.m_PathID:
        if at.m_PathID not in atl: x=at.read(); atl[at.m_PathID]={str(q[0]):q[1] for q in x.m_RenderDataMap}
        r=atl[at.m_PathID][str(d.m_RenderDataKey)]
    k=r.texture.m_PathID
    if k not in tex: tex[k]=r.texture.read().image.convert('RGBA')
    T=tex[k]; q=r.textureRect; im=T.crop((round(q.x),T.height-round(q.y+q.height),round(q.x+q.width),T.height-round(q.y))); rot=(r.settingsRaw>>2)&15 if r.settingsRaw&1 else 0
    if rot: im=im.transpose({1:Image.FLIP_LEFT_RIGHT,2:Image.FLIP_TOP_BOTTOM,3:Image.ROTATE_180,4:Image.ROTATE_270}[rot])
    im.save(f'pins/{n}.png'); ims.append((n,im))
W=Image.new('RGB',(110*8,120*((len(ims)+7)//8)),(40,44,54))
from PIL import ImageDraw; D=ImageDraw.Draw(W)
for i,(n,im) in enumerate(sorted(ims,key=lambda x:x[0])): x,y=i%8*110,i//8*120; W.paste(im,(x+8,y+2),im); D.text((x+2,y+105),n[4:20],fill='white')
W.save('pins.png'); print(len(ims))
