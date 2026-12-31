import json,sys
from concurrent.futures import ProcessPoolExecutor
src=open('room2.py',encoding='utf8').read(); head=src[:src.index("items=[]\n")]
WHO=json.load(open('who2.json'))
def one(s):
    from UnityPy.helpers.TypeTreeGenerator import TypeTreeGenerator
    import io,contextlib; g=TypeTreeGenerator('2020.2.2f1'); g.load_local_dll_folder('G:/Hollow Knight/hollow_knight_Data/Managed'); sys.argv=['x',s,'out']; N={'__name__':'f','GEN':g}; out=[]
    with contextlib.redirect_stdout(io.StringIO()): exec(compile(head,'r','exec'),N)
    np=N['np']; import UnityPy.classes as UC; from PIL import Image
    for go,name in WHO[s]:
        try:
            L=sorted((t for t in N['chars'] if t['m_GameObject']['m_PathID'] in N['byGo'] and N['world'](N['byGo'][t['m_GameObject']['m_PathID']])[1]),key=lambda t:abs(N['world'](N['byGo'][t['m_GameObject']['m_PathID']])[0][0,3]-go[0])+abs(N['world'](N['byGo'][t['m_GameObject']['m_PathID']])[0][1,3]-go[1])); print([N['go'][q['m_GameObject']['m_PathID']]['m_Name'] for q in L[:6]],file=sys.stderr); t=L[0]
            co=N['deref'](t['collection']); cd=co.read_typetree(); D=cd['spriteDefinitions'][t['_spriteId']]; mt=co.assets_file; mp=D['material'] if D['material']['m_PathID'] else cd['materials'][D['materialId']]
            mo=UC.PPtr(m_FileID=mp['m_FileID'],m_PathID=mp['m_PathID'],assetsfile=mt).deref(mt); ma=mo.read(); tx=[v for k,v in ma.m_SavedProperties.m_TexEnvs if str(getattr(k,'name',k))=='_MainTex'][0].m_Texture; T=N['pic'](tx,mo.assets_file)
            u=np.array([[q['x']*T.width,(1-q['y'])*T.height] for q in D['uvs']]); v=np.array([[q['x'],q['y']] for q in D['positions']]); A=np.linalg.lstsq(np.c_[u,np.ones(len(u))],v,rcond=None)[0]
            lo,hi=np.floor(u.min(0)).astype(int),np.ceil(u.max(0)).astype(int); im=T.crop((*lo,*hi))
            if abs(A[0,1])>abs(A[0,0]): im=im.transpose(Image.ROTATE_90 if A[0,1]>0 else Image.ROTATE_270); 
            b=im.getchannel('A').getbbox(); im=im.crop(b); im.save(f'faces/{name}.png'); out.append((name,im.size,A.round(4).tolist()[:2]))
        except Exception as e: out.append((name,repr(e)[:90]))
    return out
if __name__=='__main__':
    import os; os.makedirs('faces',exist_ok=True)
    with ProcessPoolExecutor(1,max_tasks_per_child=1) as P:
        for r in P.map(one,WHO): print(*r,sep='\n',flush=True)
