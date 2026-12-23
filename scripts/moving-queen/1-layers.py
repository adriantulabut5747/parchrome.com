# splits the still into layers, each with what it hid painted in: layers.npz (rgb+a per layer) and a check of the rest pose
import numpy as np,cv2
from PIL import Image
A=np.array(Image.open('aq.png').convert('RGBA'))[:2060]; H,W=A.shape[:2]; rgb=A[...,:3].astype(np.float32); al=A[...,3].astype(np.float32)/255
poly=lambda *p:cv2.fillPoly(np.zeros((H,W),np.uint8),[np.array(p,np.int32)],1).astype(bool)
hsv=cv2.cvtColor(A[...,:3],cv2.COLOR_RGB2HSV).astype(int); r,g,b=[rgb[...,i] for i in range(3)]
violet=(b>g*1.12+2)&(b>r*.98)                    # hair, against skin, cloth, gold and wood
near=lambda m,n:cv2.dilate(m.astype(np.uint8),np.ones((n,n)))>0
S1=[(790,300),(747,330),(738,450),(738,560),(733,622),(720,670),(700,705),(675,735),(645,770),(610,800),(575,820),(545,842),(515,867),(485,892),(455,922),(425,952),(400,990),(380,1022),(370,1058),(382,1078),(402,1066),(432,1036),(462,1011),(502,976),(541,942),(572,936),(612,926),(645,908),(662,893),(700,864),(734,834),(759,794),(774,749),(786,699),(792,655),(792,640),(801,600),(806,560),(812,420),(806,385),(800,330)]
S2=[(796,628),(792,655),(786,699),(774,749),(759,794),(734,834),(700,864),(662,893),(625,921),(585,945),(560,965),(560,1000),(590,1030),(640,1015),(690,985),(745,900),(812,850),(815,790),(822,740),(829,690),(822,650),(806,622)]
SR=[(1240,357),(1232,320),(1221,278),(1245,280),(1266,294),(1292,312),(1312,350),(1316,400),(1325,450),(1334,500),(1340,550),(1338,592),(1320,622),(1303,655),(1272,692),(1232,732),(1191,767),(1151,788),(1101,809),(1061,830),(1016,850),(1002,846),(1026,825),(1054,803),(1022,829),(987,855),(952,876),(912,907),(882,933),(862,950),(846,940),(858,908),(873,874),(893,844),(918,818),(943,794),(968,773),(993,744),(1024,718),(1053,688),(1092,643),(1130,603),(1160,562),(1184,524),(1200,486),(1206,450),(1208,400),(1206,378),(1222,372)]
RB=[(1318,618),(1345,680),(1362,740),(1376,795),(1352,803),(1343,833),(1322,864),(1300,884),(1276,898),(1248,896),(1240,878),(1210,848),(1186,822),(1160,803),(1140,795),(1191,767),(1232,732),(1272,692),(1303,655)]
BACK=[(822,640),(829,690),(822,740),(815,790),(812,850),(935,805),(931,760),(925,730),(905,704),(860,690),(835,665)]
BOW=[(170,1000),(330,1020),(420,1078),(440,1080),(470,1050),(520,1050),(600,1075),(633,1104),(1207,1382),(1213,1428),(1180,1345),(1121,1335),(1150,1334),(1200,1307),(1250,1267),(1287,1233),(1304,1204),(1300,1175),(1283,1142),(1268,1104),(1271,1062),(1287,1033),(1325,1000),(1367,970),(1417,945),(1458,928),(1483,920),(1530,930),(1540,1030),(1500,1040),(1471,1050),(1417,1071),(1371,1096),(1408,1133),(1442,1175),(1458,1217),(1467,1267),(1462,1317),(1446,1367),(1417,1417),(1402,1437),(1383,1475),(1342,1508),(1302,1537),(1312,1564),(1250,1585),(1246,1590),(1262,1650),(1275,1733),(1275,1783),(1262,1825),(1225,1854),(1183,1869),(1146,1858),(1108,1825),(1042,1787),(958,1733),(929,1727),(875,1746),(792,1771),(708,1785),(600,1791),(480,1790),(330,1740),(200,1790),(90,1860),(0,1860),(0,1700),(180,1600),(400,1590),(600,1597),(625,1592),(692,1571),(750,1546),(770,1547),(812,1510),(800,1490),(783,1487),(771,1475),(758,1460),(746,1463),(733,1457),(723,1474),(719,1481),(667,1446),(625,1417),(600,1392),(560,1400),(400,1375),(230,1310),(160,1110)]
HAND=[(716,1482),(722,1468),(732,1456),(746,1461),(758,1456),(773,1470),(785,1484),(802,1488),(818,1506),(800,1530),(770,1549),(752,1549),(735,1520),(722,1505)]
CAPE=[(935,796),(880,803),(840,814),(815,826),(795,838),(775,850),(752,864),(730,885),(706,903),(697,918),(686,940),(676,962),(668,985),(662,1002),(720,1010),(935,900),(960,800)]
HULL=dict(body=[(640,1090),(660,1250),(657,1440),(627,1590),(592,1790),(508,2060),(1275,2060),(1302,1840),(1402,1840),(1500,1760),(1518,1690),(1505,1630),(1405,1440),(1445,1370),(1480,1290),(1491,1150),(1488,1000),(1483,920),(1440,850),(1362,793),(1320,880),(1240,890),(1200,840),(1150,800),(1120,795),(1060,799),(1000,797),(935,790),(700,880),(660,1000)],
  head=[(640,-5),(1400,-5),(1330,440),(1240,440),(1235,540),(1205,620),(1150,690),(1090,730),(1075,815),(931,815),(931,801),(926,801),(925,760),(912,722),(880,712),(845,696),(815,668),(799,644),(748,632),(705,625),(700,560),(720,440),(640,300)],
  s2=[(780,600),(850,600),(850,800),(800,880),(720,960),(700,1000),(600,1040),(540,1000),(560,940),(700,850),(760,760)],
  back=[(765,600),(830,600),(940,680),(960,820),(900,860),(770,870),(765,775),(738,765),(752,690)], rb=[(1100,700),(1294,572),(1317,630),(1390,790),(1370,840),(1320,900),(1240,910),(1120,810)])
v=near(al<.99,7)&poly((778,765),(840,765),(840,850),(765,850)); rgb[v]=(24,14,46); al[v]=1; A[v]=(24,14,46,255); r,g,b=[rgb[...,i] for i in range(3)]; violet|=v      # a pin-prick of nothing beside her neck
def refine(p,lo=7,it=4):        # the outline drawn by hand, pulled on to the real edge
    m=poly(*p); k=np.ones((2*lo+1,)*2,np.uint8); x0,y0,x1,y1=[*np.min(p,0)-40,*np.max(p,0)+40]; q=(slice(max(y0,0),min(y1,H)),slice(max(x0,0),min(x1,W)))
    t=np.where(m,cv2.GC_PR_FGD,cv2.GC_PR_BGD).astype(np.uint8); t[cv2.erode(m.astype(np.uint8),k)>0]=1; t[cv2.dilate(m.astype(np.uint8),k)==0]=0; t[al<.02]=0
    t=t[q].copy(); cv2.grabCut(np.ascontiguousarray(A[q][...,2::-1]),t,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK)
    o=np.zeros((H,W),bool); o[q]=np.isin(t,(1,3)); o=cv2.morphologyEx(o.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))>0; return o
bow=refine(BOW)|(poly(*HAND)&(r>g*1.15))
hair=lambda p,far:poly(*p)&~bow&(violet|~near(~violet&(al>.5)&~poly(*p),1))
sr=poly(*SR)&(violet|((rgb.max(-1)<46)&(np.arange(H)[:,None]<600))); sr=cv2.morphologyEx(sr.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5)))>0; n,l,st,_=cv2.connectedComponentsWithStats(sr.astype(np.uint8)); sr=l==1+st[1:,4].argmax()
s1=poly(*S1)&~bow&~((r>b*1.06)&(r>60))&~((r>b*.97)&(r>90)); s1=cv2.morphologyEx(s1.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))>0; n,l,st,_=cv2.connectedComponentsWithStats(s1.astype(np.uint8)); s1=l==1+st[1:,4].argmax()
green=(((g>b*.93)&(g>r*1.04))|((g>b*.7)&(g>r*1.12)))&(np.arange(H)[:,None]>700); cape=poly(*CAPE)
s2=poly(*S2)&~s1&~bow&~cape&~green; rb=poly(*RB)&~sr&~green; back=poly(*BACK)&~s1&~s2&~green&~cape&~near((r>70)&(r>b*.9),5)
head=poly((640,-5),(1400,-5),(1400,640),(1230,735),(1000,800),(925,800),(925,730),(905,704),(860,690),(835,665),(815,640),(796,640),(700,700),(640,600))&~sr&~s1&~s2&~rb&~back&~green&~cape
neck=poly((905,700),(1100,700),(1060,810),(925,806))&~sr&~green&~back&~cape; head|=neck
body=(al>.004)&~bow&~sr&~s1&~s2&~rb&~back&~head
order=[('back',back,46),('rb',rb,46),('s2',s2,34),('head0',None,0),('body',body,60),('head',head,46),('s1',s1,0),('sr',sr,0),('bow',bow,0)]
from scipy import ndimage as nd
M=dict(back=back,rb=rb,s2=s2,body=body,head=head,s1=s1,sr=sr,bow=bow); lost=np.zeros((H,W),bool)
for k in M:                      # crumbs left between two outlines go to whichever layer is nearest
    l,n=nd.label(M[k]); big=np.bincount(l.ravel())>(1500 if k in('body','head') else 400); big[0]=False; lost|=M[k]&~big[l]; M[k]=M[k]&big[l]
near_=np.argmin([nd.distance_transform_edt(~m) for m in M.values()],0)
for i,k in enumerate(M): M[k]=M[k]|(lost&(near_==i))
JAW=[(805.5,624.5),(812.5,641),(820,653.8),(828.8,665.5),(840,676),(855,686),(872.5,695.8),(890,703),(905.5,708),(915,720),(922,732.5),(925.5,747.5),(928,765),(928.5,785),(928,801)]   # traced: the light along her jaw and neck is hers, not the hair's
box=poly((804,625),(1000,625),(1000,800),(804,800)); big=cv2.fillPoly(np.zeros((H*4,W*4),np.uint8),[np.round(np.array(JAW+[(1012,801),(1012,624.5)])*4).astype(np.int32)],255); skin=cv2.resize(big,(W,H),interpolation=cv2.INTER_AREA)>127
hers=box&skin&~M['s1']&~M['sr']&~(M['body']&~(rgb.max(-1)>105)); away=box&~skin&M['head']; d1,d2=[nd.distance_transform_edt(~M[k]) for k in ('s2','back')]
for k in M: M[k]=M[k]&~hers&~away
M['head']|=hers; M['s2']|=away&(d1<=d2); M['back']|=away&(d2<d1)
out=M['head']&~poly(*HULL['head']); d1,d2=[nd.distance_transform_edt(~M[k]) for k in ('s1','sr')]; M['head']&=~out; M['s1']|=out&(d1<=d2); M['sr']|=out&(d2<d1)
L={}; rest=np.zeros((H,W,4),np.float32)
front={'back':['s1','s2','sr','body','head','rb'],'rb':['sr','body'],'s2':['body','s1','head'],'body':['sr','bow','s1'],'head':['sr','s1','body']}
def fill(m,grow):               # its own colours, from 7px inside, carried `grow` px under the layers in front (worked out at a quarter size)
    q=cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*grow+1,)*2))>0; core=(cv2.erode(m.astype(np.uint8),np.ones((13,13)))>0).astype(np.float32)
    size=(W//4,H//4); w=cv2.resize(core,size,interpolation=cv2.INTER_AREA); c=cv2.resize(rgb*core[...,None],size,interpolation=cv2.INTER_AREA); out=np.zeros_like(c); done=np.zeros_like(w); sig=1.
    while sig<60:
        ww=cv2.GaussianBlur(w,(0,0),sig); cc=cv2.GaussianBlur(c,(0,0),sig); k=np.clip(ww*8,0,1)*(1-done); out+=k[...,None]*cc/(ww[...,None]+1e-6); done+=k; sig*=1.5
    return q,cv2.resize(out/(done[...,None]+1e-6),(W,H),interpolation=cv2.INTER_LINEAR)
for k,m in M.items():
    grow=next(o[2] for o in order if o[0]==k); q,c=fill(m,max(grow,6))
    if k=='head': w=np.clip((np.arange(480)[:,None,None]-325)/60,0,1); c[:480,1240:]=c[:480,1240:]*(1-w)+np.array([98,71,37])*w     # the inside of the crown beside her hair
    if k=='head': c=c*(1-.6*(cv2.GaussianBlur(near(M['s1'],15).astype(np.float32),(0,0),4)*np.clip((np.arange(W)[None]-772)/22,0,1)*np.clip((np.arange(H)[:,None]-425)/30,0,1)*(np.arange(H)[:,None]<660)))[...,None]   # the hair's shadow on her cheek
    a=np.where(m,1.,0.).astype(np.float32); a=cv2.GaussianBlur(a,(0,0),.9)
    if grow:
        under=np.zeros((H,W),bool)
        for f in front[k]: under|=M[f]
        band=cv2.GaussianBlur(near(under,7).astype(np.float32),(0,0),1.5)[...,None]
        if k=='back': under|=al<.99            # the slits of nothing between the strands become dark hair
        under&=poly(*HULL[k])
        if k=='head': under&=~poly((1250,405),(1400,405),(1400,700),(1250,700))   # nothing of hers is there, and it would show past the hair
        a=np.maximum(a,cv2.GaussianBlur((q&(under|m)).astype(np.float32),(0,0),1.2)*(near(under,3)|m)); 
    a=np.where(near(al<.99,5)&~((k=='back')&poly(*HULL['back'])),a*al,a)
    keep=m[...,None]; col=np.where(keep,rgb*(1-band)+c*band if grow else rgb,c); L[k]=np.dstack([col.clip(0,255),a*255]).astype(np.uint8)
np.savez('layers.npz',**L)
def over(d,s): sa=s[...,3:]/255.; return np.dstack([s[...,:3]*sa+d[...,:3]*(1-sa),sa+d[...,3:]*(1-sa)])
for k in ['back','rb','s2','head','body','s1','sr','bow']: rest=over(rest,L[k].astype(np.float32))
bg=np.array([152,26,40],np.float32); R=rest[...,:3]+bg*(1-rest[...,3:]); O=rgb*al[...,None]+bg*(1-al[...,None]); D=np.abs(R-O).max(-1); print('rest vs still: mean %.2f, over 25: %.3f%%'%(D.mean(),(D>25).mean()*100))
Image.fromarray(R.clip(0,255).astype(np.uint8)).save('rest.png'); Image.fromarray((D*4).clip(0,255).astype(np.uint8)).save('diff.png')
S=np.zeros((H,W*4//2,3),np.uint8); T=[]
for k in ['back','rb','s2','head','body','s1','sr','bow']:
    s=L[k].astype(np.float32); T.append(cv2.resize((s[...,:3]*s[...,3:]/255+np.array([110,110,110])*(1-s[...,3:]/255)).astype(np.uint8),None,fx=.42,fy=.42,interpolation=cv2.INTER_AREA))
Image.fromarray(np.vstack([np.hstack(T[:4]),np.hstack(T[4:])])).save('exploded.png')
