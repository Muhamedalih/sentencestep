# python fix-meaning.py <stage> "word=new Arabic meaning." ...  (changes the meaning column only)
import sys,io,os
n=sys.argv[1]; m=dict(a.split('=',1) for a in sys.argv[2:])
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'stages',f'{n}.txt')
t=io.open(p,encoding='utf8').read().split('\n')
for i,l in enumerate(t):
    c=l.split('|')
    if len(c)==6 and c[0] in m: c[2]=m.pop(c[0]); t[i]='|'.join(c)
io.open(p,'w',encoding='utf8',newline='\n').write('\n'.join(t))
if m: print('not found',list(m))
