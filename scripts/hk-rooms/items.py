import json,re,time,sys
from multiprocessing import Pool
import scan as SC, UnityPy
from UnityPy.helpers.TypeTreeGenerator import TypeTreeGenerator
WANT=re.compile(r'shiny|chest|heart piece|vessel frag|dream plant|bench|stag|grub|cornifer|inspect|tram|lift|npc|ghost|tablet|geo rock|lore|shop|sly|iselda|seer|quirrel|zote|elderbug|hot spring|spa|mush|toll|secret|item|relic|egg|scream|fountain|statue|well|tuk|cloth|myla|mask maker|midwife|nailmaster|jiji|jinn|divine|hornet',re.I)
KEYS={b'Trinket Num':0,b'Charm ID':0,b'Convo Name':1,b'Game Text Convo':1,b'Item Name':1,b'PD Bool Name':1,b'PlayerData Bool':1,b'playerData':1,b'Station Position Number':0,b'Sheet Name':1}
gen=None
def one(i):
    global gen
    if gen is None: gen=TypeTreeGenerator('2020.2.2f1'); gen.load_local_dll_folder(SC.G+'Managed')
    try:
        e=UnityPy.load(SC.G+f'level{i}'); e.typetree_generator=gen; f=list(e.files.values())[0]; O=f.objects; go={}; out=[]
        tr={}
        for p,o in O.items():
            t=o.type.name
            if t=='GameObject': d=o.read_typetree(); go[p]=(d['m_Name'],d['m_IsActive'])
            elif t in ('Transform','RectTransform'): tr[p]=o.read_typetree()
        by={t['m_GameObject']['m_PathID']:p for p,t in tr.items()}
        def pos(p):
            x=y=0; ch=[]; q=p
            while q: ch.append(q); q=tr[q]['m_Father']['m_PathID']
            import math; X=Y=R=0; sx=sy=1; on=True; nm=[]
            for q in reversed(ch):
                t=tr[q]; l,s,r=t['m_LocalPosition'],t['m_LocalScale'],t['m_LocalRotation']; a,b=l['x']*sx,l['y']*sy; X+=a*math.cos(R)-b*math.sin(R); Y+=a*math.sin(R)+b*math.cos(R); R+=2*math.atan2(r['z'],r['w']); sx*=s['x']; sy*=s['y']; g=go[t['m_GameObject']['m_PathID']]; on&=bool(g[1]); nm.append(g[0])
            return round(X,1),round(Y,1),on,'/'.join(nm)
        for o in O.values():
            if o.type.name!='MonoBehaviour': continue
            h=o.parse_monobehaviour_head(); g=h.m_GameObject.m_PathID
            if g not in by or not WANT.search(go[g][0]) or h.m_Script.read().m_ClassName!='PlayMakerFSM': continue
            raw=o.get_raw_data(); w=[t.decode() for t in re.findall(rb'[A-Za-z][ -~]{3,60}',raw[:200])]; v={}
            for k,txt in KEYS.items():
                for m in re.finditer(re.escape(k)+rb'\0{%d}\0{4}[\0\1]\0{3}\0{4}'%(-len(k)%4),raw):
                    q=int.from_bytes(raw[m.end():m.end()+4],'little')
                    if txt and 0<q<80: v[k.decode()]=raw[m.end()+4:m.end()+4+q].decode('latin1')
                    elif not txt and 0<q<9999: v[k.decode()]=q
            out.append([*pos(by[g]),w[0] if w else '',v])
        return SC.scenes[i],out
    except Exception as x: return SC.scenes[i],repr(x)[:200]
if __name__=='__main__':
    t=time.time(); rooms={l.strip() for l in open('rooms.txt')}; ids=[i for i,s in enumerate(SC.scenes) if s in rooms]
    with Pool(2) as P: r=dict(P.imap_unordered(one,ids,chunksize=6))
    json.dump(r,open('items.json','w')); print(len(r),[k for k,v in r.items() if isinstance(v,str)][:5],round(time.time()-t),'s')
