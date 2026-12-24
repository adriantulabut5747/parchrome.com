# 1-layers.py: arlecchino.png cut into parts along the art's own outlines, each with what it hid painted in: layers.npz, and a check of the rest pose
import numpy as np,cv2
from scipy import ndimage as nd
from PIL import Image
from skimage.graph import route_through_array
A=np.array(Image.open('arlecchino.png').convert('RGBA')); H,W=A.shape[:2]; al=A[...,3].astype(np.float32)/255
al[(al<.2)&(cv2.dilate((al>.6).astype(np.uint8),np.ones((5,5)))==0)]=0     # a faint haze by her hair tie
rgb=cv2.bilateralFilter(A[...,:3],5,16,2).astype(np.float32)             # the site saved it with 256 colours: this takes the dots off the flat parts and leaves the lines
Lum=cv2.cvtColor(A[...,:3],cv2.COLOR_RGB2GRAY).astype(np.float32)*al+255*(1-al)
line=cv2.morphologyEx(Lum,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))-Lum     # how much darker than what is round it
cost=1/(1+line/7)+.02
def wire(p):                    # from point to point along the outlines; straight where there is nothing of hers
    o=[]
    for (x0,y0,*straight),(x1,y1,*_) in zip(p,p[1:]+p[:1]):
        x0,x1=[int(np.clip(x,0,W-1)) for x in (x0,x1)]; y0,y1=[int(np.clip(y,0,H-1)) for y in (y0,y1)]
        if straight or al[y0,x0]<.1 and al[y1,x1]<.1: o+=[(x0,y0),(x1,y1)]; continue
        m=14; a,b,c,d=max(min(x0,x1)-m,0),max(x0,x1)+m,max(min(y0,y1)-m,0),max(y0,y1)+m
        o+=[(x+a,y+c) for y,x in route_through_array(cost[c:d+1,a:b+1],(y0-c,x0-a),(min(y1,H-1)-c,min(x1,W-1)-a),geometric=True)[0]]
    return cv2.fillPoly(np.zeros((H,W),np.uint8),[np.array(o,np.int32)],1)>0
P=dict(
  lock=[(968,197),(976,228),(990,262),(1015,300),(1033,330),(1040,350),(1050,380),(1062,404),(1084,436),(1108,459),(1140,474),(1183,478),(1152,468),(1125,447),(1104,425),(1084,399),(1083,374),(1064,350),(1047,320),(1031,283),(1022,255),(1008,222),(996,205),(982,196)],
  front=[(958,205),(957,270),(960,320),(962,352),(974,385),(990,403),(1009,416),(990,411),(968,402),(977,412),(957,405),(962,413),(940,400),(927,388),(925,415),(918,440),(905,440),(870,360),(870,280),(895,195)],
  tie=[(1231,509),(1226,492),(1222,474),(1209,462),(1209,448),(1217,435),(1228,424),(1243,417),(1243,395),(1245,372),(1253,350),(1266,328),(1282,305),(1303,285),(1316,270),(1345,250),(1375,237),(1399,232),(1480,270),(1485,300),(1400,275),(1350,300),(1312,356),(1288,402),(1284,440),(1288,474),(1278,486),(1268,474),(1258,474),(1245,483),(1238,495),(1237,508)],
  tail=[(1237,506),(1246,522),(1262,547),(1285,581),(1307,608),(1330,632),(1352,652),(1375,672),(1398,695),(1411,713),(1440,770),(1500,800),(1530,800),(1540,900),(1600,1020),(1645,1060),(1650,1319),(2553,1319),(2553,480),(1430,480),(1300,470),(1288,480),(1278,484),(1268,474),(1258,474),(1245,483),(1238,495)],
  hook=[(1567,878),(1590,919),(1620,953),(1650,975),(1690,998),(1725,1007),(1750,1009),(1765,1007),(1790,998),(1820,978),(1840,950),(1836,870),(1870,870),(1875,1040),(1820,1075),(1752,1075),(1752,1067),(1708,1054),(1690,1060),(1640,1030),(1580,960),(1555,890)],
  fe=[(552,1063),(560,1050),(590,1048),(620,1034),(650,1018),(685,1014),(725,1024),(768,1049),(790,1052),(840,1055),(890,1045),(895,1070),(800,1165),(740,1165),(640,1130),(600,1127),(579,1127),(574,1108),(565,1086)],
  ru=[(500,945),(536,985),(522,986),(540,998),(563,1007),(564,1030),(560,1050),(552,1063),(565,1086),(574,1108),(579,1127),(572,1155),(561,1172),(549,1183),(549,1200),(541,1221),(515,1227),(498,1240),(470,1245),(425,1210),(330,1200),(330,1040),(350,940),(455,912),(480,918)],
  ri=[(579,1128),(600,1128),(615,1150),(625,1200),(710,1280),(710,1319),(490,1319),(500,1240),(516,1228),(541,1221),(549,1200),(549,1183),(561,1172),(572,1155)],
  fC=[(335,1191),(345,1180),(352,1168),(365,1157),(385,1150),(402,1145),(412,1135),(420,1120),(428,1105),(437,1090),(455,1083),(465,1095),(470,1110),(470,1130),(468,1145),(460,1152),(445,1155),(430,1157),(420,1162),(412,1170),(395,1177),(375,1181),(355,1187)],
  fB=[(245,1095),(262,1106),(275,1118),(290,1120),(305,1138),(312,1146),(330,1149),(343,1158),(365,1152),(390,1147),(392,1175),(345,1197),(325,1197),(285,1180),(245,1130)],
  fD=[(395,1178),(412,1171),(421,1163),(432,1158),(450,1154),(460,1153),(457,1166),(450,1177),(441,1189),(432,1199),(420,1212),(385,1245),(352,1275),(335,1305),(315,1318),(312,1265),(340,1225),(372,1188)],
  fA=[(356,1036,1),(355.5,1052,1),(359,1064,1),(366,1074,1),(378,1076),(397,1077),(382,1084),(378,1096),(366,1108),(377,1108),(385,1095),(398,1080),(415,1067),(427,1079),(436,1090),(428,1105),(420,1120),(412,1135),(402,1145),(385,1150),(365,1153),(349,1159),(335,1162),(310,1140),(312,1090),(340,1035)],
  dark=[(927,388),(940,396),(957,407),(946,422),(937,435),(950,449),(964,457),(971,470),(987,475),(990,487),(1000,497),(1008,513),(1016,526),(1000,534),(985,545),(975,541),(960,543),(943,556),(929,574),(926,594),(890,604),(850,617),(842,602),(890,566),(842,566),(842,548),(924,480),(922,440),(920,410)],
  under=[(1006,532),(1050,519),(1075,505),(1088,501),(1110,492),(1130,478),(1150,466),(1168,459),(1185,457),(1200,461),(1215,475),(1226,500),(1300,520),(1500,600),(2553,600),(2553,1319),(0,1319),(0,620),(850,620),(890,606),(926,594),(929,574),(943,556),(960,543),(975,541)])   # under: her collar and all below it
def masks():
    w={k:wire(v) for k,v in P.items()}; on=al>.004; dk=line>14; M={}; taken=np.zeros((H,W),bool)
    for k in ('fC','fB','fA','fD','ru','lock','tie','hook','tail','fe','ri','front','dark'):     # front ones first
        m=w[k]&on&~taken
        if k=='fA': m&=~((rgb[...,0]>rgb[...,2]*1.6+8)&(np.arange(W)[None]>358))     # the red behind her thumb is her cuff's
        if k not in('tail','dark','ri','fA'): m=(m|(cv2.dilate(m.astype(np.uint8),np.ones((5,5)))>0)&dk&on)&~taken     # an outline belongs whole to what lies in front
        M[k]=m; taken|=m
    M['body']=w['under']&on&~taken; M['head']=on&~taken&~M['body']
    yy,xx=np.mgrid[:H,:W]; o=(cv2.dilate(M['head'].astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))>0)&M['dark']&(Lum<62)&(line>9)&(yy>395)&(xx<1012); o&=cv2.morphologyEx((M['head']|o).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))>0; M['head']|=o; M['dark']&=~o      # the line of her nose, lips and chin is her face's, not the hair's behind it
    lost=np.zeros((H,W),bool)
    for k in M:                 # crumbs go to the nearest part
        l,n=nd.label(M[k],np.ones((3,3)))
        if n<2: continue
        big=np.bincount(l.ravel())>dict(body=900,head=900,tail=500).get(k,150); big[0]=False; lost|=M[k]&~big[l]; M[k]=M[k]&big[l]
    for k,by in (('body',('tail','tie','lock','front')),('head',('tail','tie','lock','front')),('ru',('ri',))):   # nor does it keep a hair-thin line along the edge of a part in front
        o=cv2.morphologyEx(M[k].astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5))); t=M[k]&(cv2.dilate(o,np.ones((3,3)))==0)&(cv2.dilate(np.any([M[j] for j in by],0).astype(np.uint8),np.ones((7,7)))>0); lost|=t; M[k]=M[k]&~t
    near=np.argmin([nd.distance_transform_edt(~m) for m in M.values()],0)
    for i,k in enumerate(M): M[k]=M[k]|(lost&(near==i))
    return M
M=masks(); on=al>.004
# --- eye: her lashes are a part of their own. What is behind them becomes skin, and the open eye a hole with the white, the iris and a lid behind it
poly=lambda p,b=1.:cv2.GaussianBlur(cv2.fillPoly(np.zeros((H*4,W*4),np.uint8),[np.round(np.array(p)*4).astype(np.int32)],255),(0,0),b*4)[::4,::4].astype(np.float32)/255
EX0,EX1,EY0,EY1=950,1046,304,396; q=(slice(EY0,EY1),slice(EX0,EX1)); e=rgb[q].copy(); yy,xx=np.mgrid[EY0:EY1,EX0:EX1].astype(np.float32)
HOLE=[(1026,321),(1014,331),(1003,337),(995,345),(990,354),(987.5,363),(987,373),(988.5,381),(992.7,377),(997,370.5),(1001.5,363.5),(1008,353.5),(1012,346),(1017.5,337),(1026,323.5)]      # the open eye, with a little of it under the lashes
LASH=[(1036,312),(1024,317),(1002,330),(993,321),(992.5,334),(978,344),(971,345),(976,352),(966,370),(977,380),(983,388),(988.5,380),(988.6,368),(991.4,357),(995.5,350),(1000,345),(1005,339.5),(1010,336),(1016,332),(1022,326.5),(1029,320),(1036,316)]
# --- what each part hid: its own colours carried on under the parts in front of it
grow=lambda m,n:cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*n+1,2*n+1)))>0
UNDER=dict(dark=dict(head=14,front=14,body=14),head=dict(front=16,lock=40,tie=30,body=12),body=dict(lock=14,tie=14,tail=24,fe=14,ru=12,ri=12),ri=dict(ru=16,fe=12),fe=dict(ru=16),ru=dict(fA=26,fB=26,fC=26,fD=26),
  fA=dict(fB=18,fC=18),fB=dict(fC=34),fD=dict(fC=20),tail=dict(tie=22,hook=26))
ROOT=dict(front=lambda y:y<238,lock=lambda y:y<212)                      # where a lock grows out of her hair the hair below it keeps its own pixels: nothing moves there, and no seam can show
Y=np.arange(H)[:,None]; L={}
for k,m in M.items():
    a=m.astype(np.float32); col=rgb.copy()
    if k in UNDER:
        up=np.zeros((H,W),bool); near=up.copy(); U=up.copy(); reach=np.zeros((H,W),np.float32)
        for f,n in UNDER[k].items():
            root=ROOT[f](Y)&M[f] if f in ROOT and k=='head' else up; a=np.maximum(a,root); U|=M[f]&~root; reach[M[f]&~root]=n; near|=grow(M[f]&~root,1 if f in('front','lock') else 2)
        ys,xs=np.where(U&grow(m,60)); s_=(slice(max(ys.min()-70,0),ys.max()+70),slice(max(xs.min()-70,0),xs.max()+70)); own=grow((m|(a>0))[s_],1)
        d,(iy,ix)=nd.distance_transform_edt(U[s_],return_indices=True); up=up.copy(); up[s_]=U[s_]&(d<=reach[s_])&own[iy,ix]      # straight in from its own edge, never sideways past it
        edge=near&m; bad=(up|edge).astype(np.uint8); known=(m&~edge)|(a>0)&~up
        ys,xs=np.where(up|edge); y0,y1,x0,x1=max(ys.min()-20,0),ys.max()+21,max(xs.min()-20,0),xs.max()+21; b=(slice(y0,y1),slice(x0,x1))
        img=rgb[b].copy(); out=~known[b]                                    # everything that is not its own counts as unknown, or the colours next door bleed in
        far=cv2.distanceTransform(out.astype(np.uint8),cv2.DIST_L2,3)>1; w=known[b].astype(np.float32); c=img*w[...,None]; fill=np.zeros_like(img); done=np.zeros(w.shape,np.float32); sig=1.2
        while sig<40: ww=cv2.GaussianBlur(w,(0,0),sig); cc=cv2.GaussianBlur(c,(0,0),sig); t=np.clip(ww*14,0,1)*(1-done); fill+=t[...,None]*cc/(ww[...,None]+1e-6); done+=t; sig*=1.45
        fill/=done[...,None]+1e-6; paint=np.where(known[b][...,None],img,fill).clip(0,255).astype(np.uint8)
        near_unknown=(bad[b]>0); tele=cv2.inpaint(paint,near_unknown.astype(np.uint8),4,cv2.INPAINT_TELEA).astype(np.float32) # carries lines a little way on
        d=cv2.distanceTransform(near_unknown.astype(np.uint8),cv2.DIST_L2,3); mix=np.clip((16-d)/10,0,1)[...,None]; z=col[b]; r=tele*mix+fill*(1-mix); z[near_unknown]=r[near_unknown]; col[b]=z
        a=np.maximum(a,up)
    soft=cv2.GaussianBlur(a,(0,0),.7); inner=grow(al<.99,2)
    L[k]=np.dstack([col.clip(0,255),np.where(inner&(a>0),np.minimum(al,1)*np.where(a>0,1,0),np.where(a>0,np.maximum(soft,.0),0)*1.)*255])
    # an edge against nothing keeps the art's own softness; an edge against another part gets a soft one of its own
    lone=L[k][...,:3]; far=(L[k][...,3]>0)&(al<.5); near_=grow((al>.9)&(a>0),3); solid=cv2.GaussianBlur(((al>.9)&(a>0)).astype(np.float32),(0,0),1.5)[...,None]; pick=cv2.GaussianBlur(col*((al>.9)&(a>0))[...,None],(0,0),1.5)/(solid+1e-5)
    fr=(al<.9)&(a>0)&(solid[...,0]>.02); lone[fr]=pick[fr]                # the colour of a half-clear edge comes from her, so no light or dark fringe on the red
L['dark'][:,:930,3]*=M['dark'][:,:930]                                    # nothing painted in beyond the light strand at her nose: it would show on the red when the lock in front swings
for y in range(383,426):                                                 # and its outline, which went with that lock
    x=920+int(np.argmax(L['dark'][y,920:960,3]>128)); L['dark'][y,x:x+3,:3]=[[30,28,34],[34,32,38],[84,84,94]]; L['dark'][y,x-1,3]*=.5
# --- the eye, in its own small picture
skin=np.array([254.,241.,232.]); lu=lambda c:c@np.array([.299,.587,.114]); hd=L['head'][q][...,:3].copy()
g=poly(LASH,.6)[q]; a=np.clip((236-lu(e))/(236-60),0,1)*np.clip(g*1.3,0,1); a[M['front'][q]|M['lock'][q]]=0; a=np.where(a<.04,0,a); lashc=((e-(1-a)[...,None]*skin)/np.maximum(a,.05)[...,None]).clip(0,255)
L['lash']=np.zeros((H,W,4),np.float32); L['lash'][q]=np.dstack([lashc,a*255])
hole=poly(HOLE,.45)[q]
lower=poly([(1029,321),(1019,336.5),(1013,346),(1009,353.5),(1002.5,363.5),(998,370.5),(993.5,377),(988,384),(985,392),(1012,392),(1040,340),(1036,318)],.3)[q]>.5      # the line of her lower lid and all beyond it stay as drawn
wipe=((grow(a>.04,4)|(hole>.5))&~grow(lower,3)).astype(np.uint8)
w=(1-cv2.dilate(wipe,np.ones((3,3))).astype(np.float32))*(np.abs(hd-skin).max(-1)<22); sk=np.zeros_like(hd); done=np.zeros_like(w)
for sg in (1.5,3,6,12): ww=cv2.GaussianBlur(w,(0,0),sg); u=np.clip(ww*20,0,1)*(1-done); sk+=u[...,None]*cv2.GaussianBlur(hd*w[...,None],(0,0),sg)/(ww[...,None]+1e-6); done+=u
wp=cv2.GaussianBlur(wipe.astype(np.float32),(0,0),.7)[...,None]; wp=np.where(wipe[...,None]>0,1,wp*(~grow(lower,3))[...,None]); face=hd*(1-wp)+sk/(done[...,None]+1e-6)*wp        # plain skin, from the skin round it only
L['head'][q]=np.dstack([face,L['head'][q][...,3]*(1-hole)])
in_=hole>.5; corner=poly([(1008.6,332),(1030,314),(1034,330),(1012.5,350),(1010.2,341)],.35)[q]                                          # the far corner of the eye with its light stays put; the iris slides beside it
white=in_&(lu(e)>150)&(xx<1001)&(yy>352)&~(g>.3); irisin=(poly([(1024,322),(1003,336),(995.6,346),(993.2,351),(993,357),(994.4,363.5),(997.6,370),(1002,364),(1008.5,354),(1012.5,346.5),(1018,337.5)],.35)[q]>.5)
u8=e.clip(0,255).astype(np.uint8); keep=cv2.erode(white.astype(np.uint8),np.ones((3,3)))>0; ball=cv2.GaussianBlur(cv2.inpaint(u8,(~keep).astype(np.uint8),5,cv2.INPAINT_TELEA).astype(np.float32),(0,0),.8); ball=np.where(white[...,None],e,ball)
dark_=cv2.GaussianBlur(cv2.inpaint(u8,(~(in_&(corner>.8)&(lu(e)<250))).astype(np.uint8),4,cv2.INPAINT_TELEA).astype(np.float32),(0,0),.5); dk_=cv2.GaussianBlur((corner>.5).astype(np.float32),(0,0),.5); m_=np.clip((xx-1000)/5,0,1); ball=ball*(1-m_[...,None])+np.where((corner>.5)[...,None],e,np.array([16,15,20]))*m_[...,None]
L['ball']=np.zeros((H,W,4),np.float32); L['ball'][q]=np.dstack([ball,grow(in_,5)*255.])
red_=(e[...,0]>e[...,1]*2.2)&(e[...,0]>90); known=irisin&(corner<.05)&(cv2.erode(irisin.astype(np.uint8),np.ones((3,3)))>0)&((lu(e)<105)|red_)&(((xx-1026)*.816+(yy-322)*.577)<np.interp(((xx-1026)*-.577+(yy-322)*.816)/71,[0,.25,.5,.75,1],[0,1,2,2.5,2])+.6)
ir=cv2.inpaint(u8,(~known).astype(np.uint8),3,cv2.INPAINT_TELEA).astype(np.float32); calm=cv2.GaussianBlur(ir,(0,0),1.6); calm*=np.minimum(1,62/np.maximum(lu(calm),1))[...,None]; ir=np.where(known[...,None],e,calm)
left=poly([(1000,300),(1000,338),(995.2,345),(992.9,351),(992.7,357),(994.1,363.5),(997.4,370.5),(1001,376),(1040,380),(1040,352),(1013,350),(1010.6,341),(1009,332),(1012,300)],.5)[q]
L['iris']=np.zeros((H,W,4),np.float32); L['iris'][q]=np.dstack([ir,left*255])
# the lid: skin a touch darker towards her lashes, hidden behind the face while the eye is open
U=((xx-1026)*-.577+(yy-322)*.816)/71; V=(xx-1026)*.816+(yy-322)*.577; vl=np.interp(U,[-.1,0,.25,.5,.75,1,1.15],[-3,-3,-9.5,-13,-10.5,-5,-4])
lid=(V<vl+1.5)&(V>vl-30)&(U>-.12)&(U<1.12); tone=skin[None,None]*(1-.10*np.exp(-((V-vl)/7)**2))[...,None]*np.array([1,.985,.98]); L['lid']=np.zeros((H,W,4),np.float32); L['lid'][q]=np.dstack([tone,cv2.GaussianBlur(lid.astype(np.float32),(0,0),.6)*255])
ORDER=['dark','ball','iris','lid','head','lash','front','body','ri','fe','ru','fA','fB','fD','fC','tail','hook','tie','lock']
np.savez('layers.npz',order=np.array(ORDER),**{k:L[k].clip(0,255).round().astype(np.uint8) for k in ORDER})
def over(d,s): sa=s[...,3:]/255.; return np.dstack([s[...,:3]*sa+d[...,:3]*(1-sa),sa+d[...,3:]*(1-sa)])
if __name__=='__main__':
    rest=np.zeros((H,W,4),np.float32)
    for k in ORDER: rest=over(rest,L[k].clip(0,255))
    bg=np.array([152,26,40],np.float32); R=rest[...,:3]+bg*(1-rest[...,3:]); O=rgb*al[...,None]+bg*(1-al[...,None]); D=np.abs(R-O).max(-1); print('rest vs still: mean %.2f, over 25: %.3f%%'%(D.mean(),(D>25).mean()*100))
    Image.fromarray(R.clip(0,255).astype(np.uint8)).save('rest.png'); Image.fromarray((D*4).clip(0,255).astype(np.uint8)).save('diff.png')
