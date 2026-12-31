s=open('room2.py',encoding='utf8').read()
i=s.index("BLUR=blurZ; tset=time.time()"); j=s.index("import json,shutil",i)
gl='''BLUR=blurZ; tset=time.time()
# the drawing itself runs on the graphics card, one piece after another, as the game does it
import moderngl
VS="""#version 330
in vec2 p; uniform vec2 size; void main(){ gl_Position=vec4(p/size*2.-1.,0,1); }"""
CUB="""float w(float x){ x=abs(x); return x<1. ? (1.5*x-2.5)*x*x+1. : x<2. ? ((-.5*x+2.5)*x-4.)*x+2. : 0.; }
vec4 cubic(sampler2D t,vec2 q){ ivec2 n=textureSize(t,0); q-=.5; vec2 f=fract(q); ivec2 b=ivec2(floor(q)); vec4 s=vec4(0); for(int j=-1;j<3;j++) for(int i=-1;i<3;i++) s+=texelFetch(t,clamp(b+ivec2(i,j),ivec2(0),n-1),0)*w(float(i)-f.x)*w(float(j)-f.y); return clamp(s,0.,1.); }"""
PIECE=f"""#version 330
uniform sampler2D t; uniform sampler2D under; uniform mat3 m; uniform vec4 col; uniform int mode; out vec4 o; {CUB}
void main(){{ vec2 q=(m*vec3(gl_FragCoord.xy,1)).xy; ivec2 n=textureSize(t,0); if(q.x<0.||q.y<0.||q.x>=float(n.x)||q.y>=float(n.y)) discard; vec4 c=cubic(t,q); vec3 rgb=c.rgb*col.rgb*col.a; float a=c.a*col.a;
 if(mode<2){{ o=vec4(rgb,a); return; }}
 vec3 v=texelFetch(under,ivec2(gl_FragCoord.xy),0).rgb, k=rgb/max(a,1e-4); vec3 r=mode==2 ? mix(1.-2.*(1.-v)*(1.-k),2.*v*k,lessThan(v,vec3(.5))) : clamp(v+2.*k-1.,0.,1.); o=vec4(v+a*(r-v),1); }}"""
BLURFS="""#version 330
uniform sampler2D under; uniform ivec2 d; uniform float sg; out vec4 o; void main(){ ivec2 n=textureSize(under,0),p=ivec2(gl_FragCoord.xy); vec3 s=vec3(0); float W=0.; for(int i=-24;i<25;i++){ float k=exp(-float(i*i)/(2.*sg*sg)); W+=k; s+=k*texelFetch(under,clamp(p+d*i,ivec2(0),n-1),0).rgb; } o=vec4(s/W,1); }"""
LAST="""#version 330
uniform sampler2D under; uniform sampler2D lut; uniform float SAT,GAIN,LIFT; uniform vec2 at; out vec4 o; float R(vec2 p){ uvec2 q=uvec2(p); uint h=q.x*1597334677u^q.y*3812015801u; h=(h^(h>>15))*2246822519u; h=(h^(h>>13))*3266489917u; return float((h^(h>>16))>>8)/16777216.; }
void main(){ vec3 c=clamp(texelFetch(under,ivec2(gl_FragCoord.xy),0).rgb,0.,1.); ivec3 i=ivec3(round(c*8192.)); c=vec3(texelFetch(lut,ivec2(i.r,0),0).r,texelFetch(lut,ivec2(i.g,0),0).g,texelFetch(lut,ivec2(i.b,0),0).b); float g=dot(c,vec3(.3,.59,.11)); c=clamp(g+(c-g)*SAT,0.,1.); c=pow(clamp(c*GAIN,0.,1.),vec3(LIFT))*255.; c+=mix(vec3(0),vec3(R(gl_FragCoord.xy+at)),greaterThan(c,vec3(.5))); o=vec4((min(floor(c),255.)+.25)/255.,1); }"""
if 'KEEP' not in globals(): KEEP={}
if 'gl' not in KEEP:
    X=moderngl.create_standalone_context(); KEEP.update(gl=X,P={k:X.program(vertex_shader=VS,fragment_shader=f) for k,f in dict(piece=PIECE,blur=BLURFS,last=LAST,black="#version 330\\nout vec4 o; void main(){ o=vec4(0,0,0,1); }").items()})
X,P=KEEP['gl'],KEEP['P']; quadB=X.buffer(reserve=32,dynamic=True); QV={k:X.vertex_array(P[k],[(quadB,'2f','p')]) for k in ('piece','blur','last')}
grid=np.linspace(0,1,8193,dtype=np.float32); lut=X.texture((8193,1),3,np.stack([curve(scene[k+'Channel'],grid) for k in ('red','green','blue')],-1).astype(np.float32).tobytes(),dtype='f4'); lut.filter=(moderngl.NEAREST,)*2
tcache={}
def texOf(key,im,nw,nh):
    k=(key,nw,nh)
    if k not in tcache:
        q=im.convert('RGBa'); q=q.resize((nw,nh),Image.LANCZOS) if (nw,nh)!=im.size else q; tcache[k]=X.texture((nw,nh),4,q.tobytes())
    return tcache[k]
def quad(a,b,c,d): quadB.write(np.array([a,b,c,b,a,d,c,d],np.float32).tobytes())
def draw(x0,y0,x1,y1):
    Wd,Hg=round((x1-x0)*PX),round((y1-y0)*PX); A,B2=[X.texture((Wd,Hg),4,dtype='f4') for _ in 'ab']; fa,fb=X.framebuffer([A]),X.framebuffer([B2]); fa.clear(0,0,0,1); fa.use(); X.enable(moderngl.BLEND)
    for p in P.values():
        if 'size' in p: p['size'].value=(Wd,Hg)
    S=np.array([[PX,0,-x0*PX],[0,-PX,y1*PX],[0,0,1]]); blurZ=BLUR; ground_=sorted(ground,key=lambda g:g[:3])
    def lay(g):
        q=np.c_[(g[3][:,0]-x0)*PX,(y1-g[3][:,1])*PX].astype(np.float32); ix=np.array(g[4],np.int64).ravel()
        if not len(ix): return
        b=X.buffer(q[ix].tobytes()); v=X.vertex_array(P['black'],[(b,'2f','p')]); X.blend_func=moderngl.ONE,moderngl.ZERO; v.render(moderngl.TRIANGLES); v.release(); b.release()
    for i,s,B,lo,hi in todo:
        if blurZ<1e8 and (i[:2]>(0,0) or i[:2]==(0,0) and -i[2]<=blurZ): # what lies behind this depth is out of focus
            X.blend_func=moderngl.ONE,moderngl.ZERO; quad(0,0,Wd,Hg); P['blur']['under'].value=0; P['blur']['sg'].value=.101*PX
            for src,dst,d in ((A,fb,(1,0)),(B2,fa,(0,1))): src.use(0); dst.use(); P['blur']['d'].value=d; QV['blur'].render(moderngl.TRIANGLE_STRIP)
            blurZ=1e9
        while ground_ and ground_[0][:3]<=i[:3]: lay(ground_.pop(0))
        a0,b0=max(0,math.floor((lo[0]-x0)*PX)),max(0,math.floor((y1-hi[1])*PX)); a1,b1=min(Wd,math.ceil((hi[0]-x0)*PX)+1),min(Hg,math.ceil((y1-lo[1])*PX)+1)
        if a1<=a0 or b1<=b0: continue
        Q=S@B; im=s[1]; sc=max(1e-6,math.sqrt(abs(np.linalg.det(Q[:2,:2]))))
        if sc<1e-4: continue
        nw,nh=(max(1,round(im.width*sc)),max(1,round(im.height*sc))) if sc<.85 else im.size; Q=Q@np.diag([im.width/nw,im.height/nh,1])
        try: I=np.linalg.inv(Q)
        except np.linalg.LinAlgError: continue
        c=i[4]['m_Color']; name=(' '.join(shader(i[4]['m_Materials'][0])) if i[4]['m_Materials'] else '').lower(); amb=AMB if 'sprites/lit' in name else (1,1,1); mode=1 if 'add' in name else 2 if 'overlay' in name else 3 if 'linearlight' in name else 0
        texOf(id(s),im,nw,nh).use(0); p=P['piece']; p['t'].value=0; p['under'].value=1; p['m'].write(I.T.astype(np.float32).tobytes()); p['col'].value=(c['r']*amb[0],c['g']*amb[1],c['b']*amb[2],c['a']); p['mode'].value=mode
        if mode>1: X.copy_framebuffer(fb,fa); B2.use(1); fa.use(); X.blend_func=moderngl.ONE,moderngl.ZERO
        else: X.blend_func=(moderngl.ONE,moderngl.ONE) if mode==1 else (moderngl.ONE_MINUS_DST_COLOR,moderngl.ONE) if 'screen' in name else (moderngl.ONE,moderngl.ONE_MINUS_SRC_ALPHA)
        quad(a0,b0,a1,b1); QV['piece'].render(moderngl.TRIANGLE_STRIP)
    for g in ground_: lay(g)
    out=X.texture((Wd,Hg),4); fo=X.framebuffer([out]); fo.use(); X.blend_func=moderngl.ONE,moderngl.ZERO; A.use(0); lut.use(1); p=P['last']; p['under'].value=0; p['lut'].value=1; p['SAT'].value=.82; p['GAIN'].value=1.5; p['LIFT'].value=LIFT; p['at'].value=(x0*PX+9e3,9e3-y1*PX); quad(0,0,Wd,Hg); QV['last'].render(moderngl.TRIANGLE_STRIP)
    r=np.frombuffer(fo.read(components=4,alignment=1),np.uint8).reshape(Hg,Wd,4)[...,:3]
    for o in (A,B2,fa,fb,out,fo): o.release()
    return r
'''
s=s[:i]+gl+s[j:]
s=s.replace("shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT)","[t.release() for t in tcache.values()]; tcache.clear(); quadB.release(); lut.release(); shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT)",1)
open('room3.py','w',encoding='utf8').write(s)
