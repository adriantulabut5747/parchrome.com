# every scene: its size, its doors and where they lead, and every thing in it with its place
import UnityPy, json, os, sys, time, math
from multiprocessing import Pool
from UnityPy.helpers.TypeTreeGenerator import TypeTreeGenerator
G='G:/Hollow Knight/hollow_knight_Data/'
scenes=[s.split('/')[-1][:-6] for s in json.load(open('scenes.json'))]
SKIP={'NonBouncer','PlayFromRandomFrameMecanim','ParticleSystemAutoRecycle','TownGrass','MaskByYPos','ObjectBounce','GateSnap','SetZ','SetParticleScale','HazardRespawnMarker','CameraLockArea','PlayMakerFixedUpdate','PlayMakerCollisionEnter2D','PlayMakerUnity2DProxy','tk2dSpriteAnimator','GrassBehaviour','GrassSpriteBehaviour','GrassWind','InfectedEnemyEffects','DamageEffectTicker','Climber','Crawler'}
gen=None
def one(i):
    global gen
    if gen is None: gen=TypeTreeGenerator('2020.2.2f1'); gen.load_local_dll_folder(G+'Managed')
    try:
        e=UnityPy.load(G+f'level{i}'); e.typetree_generator=gen; f=list(e.files.values())[0]; O=f.objects; tr={}; go={}; mb=[]
        for p,o in O.items():
            t=o.type.name
            if t=='Transform': tr[p]=o.read_typetree()
            elif t=='GameObject': d=o.read_typetree(); go[p]=(d['m_Name'],d['m_IsActive'],d['m_Tag'])
            elif t=='MonoBehaviour': mb.append(o)
        by={t['m_GameObject']['m_PathID']:p for p,t in tr.items()}; W={}
        def world(p): # x, y, turn, scale, on
            if p in W: return W[p]
            t=tr[p]; l=t['m_LocalPosition']; s=t['m_LocalScale']; q=t['m_LocalRotation']; r=2*math.atan2(q['z'],q['w']); a=bool(go[t['m_GameObject']['m_PathID']][1]); nm=go[t['m_GameObject']['m_PathID']][0]; fa=t['m_Father']['m_PathID']
            if fa in tr:
                X,Y,R,sx,sy,A,N=world(fa); x,y=l['x']*sx,l['y']*sy; W[p]=(X+x*math.cos(R)-y*math.sin(R),Y+x*math.sin(R)+y*math.cos(R),R+r,sx*s['x'],sy*s['y'],a and A,N+'/'+nm)
            else: W[p]=(l['x'],l['y'],r,s['x'],s['y'],a,nm)
            return W[p]
        out=dict(scene=scenes[i],level=i,gates=[],things={}); 
        for o in mb:
            h=o.parse_monobehaviour_head(); c=h.m_Script.read().m_ClassName; g=h.m_GameObject.m_PathID
            if c=='tk2dTileMap': d=o.read_typetree(); out['w'],out['h']=d['width'],d['height']; continue
            if g not in by or c in SKIP: continue
            w=world(by[g])
            if c=='TransitionPoint': d=o.read_typetree(); out['gates'].append([go[g][0],round(w[0],2),round(w[1],2),d['targetScene'],d['entryPoint'],w[5]])
            else:
                k=out['things'].setdefault(str(g),[w[6],round(w[0],2),round(w[1],2),w[5],[]]); 
                if c not in k[4]: k[4].append(c)
        out['things']=list(out['things'].values()); return out
    except Exception as x: return dict(scene=scenes[i],level=i,err=repr(x)[:200])
if __name__=='__main__':
    t=time.time(); ids=[i for i,s in enumerate(scenes) if not s.startswith(('Cinematic','Menu','GG_','End','Perma','_test','Pre_','Quit','Beta'))]; ids+= [i for i,s in enumerate(scenes) if s in('GG_Atrium','GG_Waterways','GG_Lurker','GG_Pipeway','GG_Atrium_Roof','GG_Workshop','GG_Spa','GG_Blue_Room')]
    with Pool(4) as P: r=P.map(one,ids,chunksize=4)
    json.dump(r,open('scan.json','w')); bad=[x for x in r if 'err' in x]; print(len(r),'scenes',round(time.time()-t),'s','bad',bad[:5],'no size',[x['scene'] for x in r if 'w' not in x][:40]); print(os.cpu_count())
