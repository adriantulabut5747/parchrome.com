# 4-finish.py <frames> <out>   the loop twice, with the crown's glint, and the Royal Cloak the second time only; then queen.webm and queen.webp (its first frame)
import numpy as np,cv2,sys,subprocess
from multiprocessing import Pool
F,O=sys.argv[1:3]; FPS,N,W,H=60,480,830,1030; S=.5; VIOLET=np.array([196,178,240],np.float32); step=lambda a,b,x:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
rng=np.random.default_rng(4); noise=lambda g:cv2.resize(rng.random((H//g+3,W//g+3)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
n1=noise(190); yy,xx=np.mgrid[:H,:W].astype(np.float32); roll=lambda n,dx,dy:np.roll(n,(int(dy)%H,int(dx)%W),(0,1))
def frame(i):
    t=i%N/FPS; im=cv2.imread(f'{F}/{i%N:04d}.png',cv2.IMREAD_UNCHANGED).astype(np.float32); c=im[...,2::-1].copy(); a=im[...,3]/255
    g=(xx+yy*.45-(560-110+(t-3.75)/.75*430))/34; gold=np.clip((c[...,0]-c[...,2]*1.25)/40,0,1)*(yy<188)*step(3.7,3.85,t)*(1-step(4.35,4.5,t)); c+=(np.exp(-g*g)*gold*.55)[...,None]*(c*.8+np.array([40,34,20]))
    if i>=N and 4.2<t<7.0:
        out=t<5.6; ease=lambda u:.6*u+.4*u*u*(3-2*u); p=ease(np.clip((t-(4.2 if out else 5.95))/1.05,0,1))*1.36-.18; v=(H-yy)/H+.16*(n1-.5)-.10*(xx/W-.5); d=(v-p)*H           # the edge climbs from the bow to the crown
        vis=step(-44,44,d) if out else 1-step(-44,44,d); edge=.8*np.exp(-(d/20)**2)
        k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)); rim=np.clip(a-cv2.erode(cv2.GaussianBlur(a,(0,0),.8),k),0,1); L=c.mean(-1); lines=np.clip(cv2.GaussianBlur(np.abs(cv2.Laplacian(cv2.GaussianBlur(L*a,(0,0),1.6),cv2.CV_32F)),(0,0),1.)/9,0,1)
        sh=.7+.6*(cv2.GaussianBlur(np.sin((yy*.9+xx*.35)/38-t*5+n1*5),(0,0),2)*.5); ghost=np.clip(.085*a+(.30*rim+.10*lines*a)*sh,0,.5)
        mix=(1-vis)[...,None]; gc=c*.45+VIOLET*.55; c=c*(1-mix)+gc*mix; c=c*(1-(edge*.55)[...,None])+VIOLET*(edge*.55)[...,None]; a=a*vis+ghost*(1-vis)+edge*a*.16*(1-vis)
    a=np.clip(a,0,1); b=cv2.GaussianBlur(a,(0,0),3); s=cv2.GaussianBlur(c*a[...,None],(0,0),3)/(b[...,None]+1e-4); w=np.clip(b*40,0,1)[...,None]; q=np.clip(a*12,0,1)[...,None]
    c=c*q+(1-q)*(s*w+np.array([44,34,52])*(1-w)); a[a<.012]=0
    return np.dstack([c,a*255]).clip(0,255).round().astype(np.uint8).tobytes()
if __name__=='__main__':
    bt='colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv'; some=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else None
    with Pool(5) as p:
        if some:
            from PIL import Image
            for i,b in zip(some,p.imap(frame,some)): Image.frombytes('RGBA',(W,H),b).save(f'{O}/{i:04d}.png')
            sys.exit()
        cmd=f'ffmpeg -y -v error -f rawvideo -pix_fmt rgba -s {W}x{H} -r {FPS} -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuva420p,setparams={bt} -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 34 -deadline good -cpu-used 3 -row-mt 1 -threads 4 -g 9999 -auto-alt-ref 0 {O}/queen.webm'.split()
        ff=subprocess.Popen(cmd,stdin=subprocess.PIPE)
        for i,b in enumerate(p.imap(frame,range(2*N),4)):
            ff.stdin.write(b)
            if not i:
                from PIL import Image
                Image.frombytes('RGBA',(W,H),b).save(f'{O}/queen.webp',quality=88,method=6)
        ff.stdin.close(); ff.wait()
