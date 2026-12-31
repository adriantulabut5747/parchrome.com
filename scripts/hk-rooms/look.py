# the whole layout as one picture, `k` pixels a unit, lighten, with room outlines if asked
import json,sys,numpy as np; from PIL import Image,ImageChops,ImageDraw
Image.MAX_IMAGE_PIXELS=None
def whole(L,S,k,names=False,edge=False):
    import os
    x0=min(p[0] for p in L.values())-6; x1=max(p[0]+S[r]['w'] for r,p in L.items())+6; y0=min(p[1] for p in L.values())-6; y1=max(p[1]+S[r]['h'] for r,p in L.items())+6
    im=Image.new('RGB',(round((x1-x0)*k),round((y1-y0)*k))); d=ImageDraw.Draw(im)
    for r,(x,y) in L.items():
        a=(round((x-x0)*k),round((y1-y-S[r]['h'])*k))
        if os.path.exists(f'out/{r}.png'): q=Image.open(f'out/{r}.png').convert('RGB'); q=q.resize((max(1,round(S[r]['w']*k)),max(1,round(S[r]['h']*k))),Image.BOX if k<8 else 0); b=(a[0],a[1],a[0]+q.width,a[1]+q.height); im.paste(ImageChops.lighter(im.crop(b),q),b)
        if edge: d.rectangle((a[0],a[1],a[0]+S[r]['w']*k,a[1]+S[r]['h']*k),outline=(90,90,120)); 
        if names: d.text((a[0]+3,a[1]+3),r,fill=(255,200,120))
    return im,(x0,y0,x1,y1)
if __name__=='__main__':
    S={r['scene']:r for r in json.load(open('scan.json'))}; L=json.load(open('lay-wp.json' if 'wp' in sys.argv else 'lay.json'))['at']; im,b=whole(L,S,float(sys.argv[1]),'n' in sys.argv,'e' in sys.argv); im.save(sys.argv[2]); print(im.size,b)
