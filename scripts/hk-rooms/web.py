# the web versions of the rooms: three sizes in AVIF, with soft edges where a room's picture is cut off. Can be stopped and started again
import json,os,sys,re,math,time,numpy as np
from multiprocessing import Pool
from PIL import Image
from cuts import cut
OUT='web'; S={r['scene']:r for r in json.load(open('scan.json'))}
def ease(t): t=np.clip(t,0,1); return t*t*t*(t*(6*t-15)+10)
def soft(r,PX): # 1 inside, 0 at the edge; short at the doors, so a room never ends in a hard line
    w,h=S[r]['w'],S[r]['h']; F=min(9,w/6,h/6); X=(np.arange(w*PX)+.5)/PX; Y=(np.arange(h*PX)+.5)/PX; g=S[r]['gates'] # Y from the top
    def side(length,at,where): # how much of this edge fades, along it
        k=np.ones(len(length),np.float32)
        for q in where: k*=1-(1-ease((np.abs(length-q)-5)/6)).astype(np.float32)
        return k
    m=np.ones((h*PX,w*PX),np.float32); GX=[(q[1],h-q[2]) for q in g]
    for d,keep,ax in ((X,side(Y,0,[y for x,y in GX if x<8]),1),(w-X,side(Y,0,[y for x,y in GX if x>w-8]),1),(Y,side(X,0,[x for x,y in GX if y<8]),0),(h-Y,side(X,0,[x for x,y in GX if y>h-8]),0)):
        f,g2=ease(d/F).astype(np.float32),ease(d/2.4).astype(np.float32); m*=(f[None,:]*keep[:,None]+g2[None,:]*(1-keep[:,None])) if ax==1 else (f[:,None]*keep[None,:]+g2[:,None]*(1-keep[None,:]))
    return m*cut(r,w,h,PX)
def one(r):
    import ctypes; ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(),0x4000)
    try:
        if os.path.exists(f'{OUT}/{r}.json'): return r,0
        have=json.load(open(f'out/{r}.json'))['have']; w,h=S[r]['w'],S[r]['h']; PX=64; full=np.zeros((h*PX,w*PX,3),np.uint8); os.makedirs(f'{OUT}/{r}',exist_ok=True)
        for t in have: i,j=map(int,t.split('-')); a=np.asarray(Image.open(f'out/{r}/{t}.webp').convert('RGB')); full[j*1024:j*1024+a.shape[0],i*1024:i*1024+a.shape[1]]=a
        M=soft(r,8); kx=np.arange(8*w); n=0
        for y in range(0,h*PX,1024): # the mask is made at an eighth and stretched, strip by strip
            y1=min(h*PX,y+1024); q=np.asarray(Image.fromarray(M).resize((w*PX,y1-y),Image.BILINEAR,(0,y/8,w*8,y1/8))); full[y:y1]=(full[y:y1]*q[...,None]+.5).astype(np.uint8)
        im=Image.fromarray(full); mask=[]
        for k,big in ((64,im),(32,im.reduce(2)),(8,im.reduce(8))):
            if k==8: big.save(f'{OUT}/{r}.avif',quality=66,speed=5,max_threads=2); n+=os.path.getsize(f'{OUT}/{r}.avif'); continue
            for y in range(0,big.height,1024):
                for x in range(0,big.width,1024):
                    c=big.crop((x,y,min(x+1024,big.width),min(y+1024,big.height))); ok=max(q[1] for q in c.getextrema())>=8
                    if k==64: mask.append(ok)
                    if ok: f=f'{OUT}/{r}/{k}-{x//1024}-{y//1024}.avif'; c.save(f,quality=66 if k==64 else 60,speed=6,max_threads=1); n+=os.path.getsize(f)
        bits=''.join('%x'%sum(b<<i for i,b in enumerate(mask[q:q+4])) for q in range(0,len(mask),4)); json.dump(dict(tiles=bits,size=n),open(f'{OUT}/{r}.json','w')); return r,n
    except Exception as e: return r,repr(e)[:200]
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True); L=[r for f in ('lay.json','lay-wp.json') if os.path.exists(f) for r in json.load(open(f))['at']]; rooms=sys.argv[1:] or [r for r in L if os.path.exists(f'out/{r}.json')]; t=time.time()
    with Pool(1 if len(rooms)<4 else 4) as P:
        for r,n in P.imap_unordered(one,rooms):
            if n: print(r,n if isinstance(n,str) else f'{n//1024} KB',round(time.time()-t),flush=True)
    print('done',len(rooms),round(time.time()-t),'s')
