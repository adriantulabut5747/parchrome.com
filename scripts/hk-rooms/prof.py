import cProfile,pstats,sys
from UnityPy.helpers.TypeTreeGenerator import TypeTreeGenerator
G='G:/Hollow Knight/hollow_knight_Data/'; GEN=TypeTreeGenerator('2020.2.2f1'); GEN.load_local_dll_folder(G+'Managed'); sys.argv=['x',sys.argv[1],'proof']
code=compile(open(sys.argv[0] and 'room2.py',encoding='utf8').read(),'room2.py','exec'); P=cProfile.Profile(); P.enable()
try: exec(code,{'__name__':'r','GEN':GEN})
except SystemExit: pass
P.disable(); pstats.Stats(P).sort_stats('tottime').print_stats(14)
