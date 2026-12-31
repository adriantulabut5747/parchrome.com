# Draws every room, several at once: each run takes the next one nobody has. Can be stopped and started again.
import sys,os,json,gc,time,traceback,ctypes
ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(),0x4000)
from UnityPy.helpers.TypeTreeGenerator import TypeTreeGenerator
who=sys.argv[1]; OUTD=os.environ['OUTD']; os.makedirs(OUTD,exist_ok=True); G='G:/Hollow Knight/hollow_knight_Data/'; GEN=TypeTreeGenerator('2020.2.2f1'); GEN.load_local_dll_folder(G+'Managed')
code=compile(open('room4.py',encoding='utf8').read(),'room4.py','exec'); S={x['scene']:x for x in json.load(open('scan.json'))}
one=len(sys.argv)>2; rooms=sys.argv[2:] or [l.strip() for l in open('rooms.txt')]
def left(): 
    class M(ctypes.Structure): _fields_=[('n',ctypes.c_ulong),('load',ctypes.c_ulong)]+[(k,ctypes.c_ulonglong) for k in 'abcdefg']
    m=M(); m.n=ctypes.sizeof(m); ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m)); return m.b/1e9
done=0
for r in rooms:
    if os.path.exists(f'{OUTD}/{r}.json') and not one: continue
    if S[r]['w']*S[r]['h']>12000 and who!='a' and not one: continue
    try: os.close(os.open(f'{OUTD}/{r}.lock',os.O_CREAT|os.O_EXCL))
    except FileExistsError:
        if not one: continue
    while left()<1.5: time.sleep(10)
    sys.argv=['x',r,OUTD]; log=open(f'{OUTD}/log-{r}.txt','w'); so=sys.stdout; sys.stdout=log
    try: exec(code,{'__name__':'room','GEN':GEN})
    except SystemExit: pass
    except BaseException: traceback.print_exc(file=log); open(OUTD+'/bad.txt','a').write(r+'\n')
    sys.stdout=so; log.close(); print(open(f'{OUTD}/log-{r}.txt').read().strip().split('\n')[-1],flush=True); gc.collect(); done+=1
    if len(rooms)>9 and done==14: sys.exit(3) # a fresh start keeps the memory small
