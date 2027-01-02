# Range une image dans la réserve et refait la galerie. Usage : python3 reserve.py source.png numéro   (le numéro de RESERVE.md)
import sys,re,os
from PIL import Image
L=[l.rstrip('\n').split('|') for l in open('RESERVE.md') if re.match(r'\d{3}\|',l)];assert all(len(l)==5 for l in L),[l for l in L if len(l)!=5]
N={l[0]:l for l in L};assert len(N)==len(L),'numéro en double'
if len(sys.argv)>2:
    l=N[sys.argv[2]];i=Image.open(sys.argv[1]).convert('RGB');n=2;f='../reserve/%s-%s.webp'%(l[0],l[2])
    while os.path.exists(f): f='../reserve/%s-%s-%d.webp'%(l[0],l[2],n);n+=1
    i.save(f,quality=82,method=6);print(f)
T={};F=sorted(f for f in os.listdir('../reserve') if f.endswith('.webp'))
for f in F: T.setdefault(f[:3],[]).append(f)
o=['# La réserve','','Des images d\'époque fabriquées d\'avance, un peu chaque jour. Elles ne sont pas encore dans l\'appli : on pioche dedans quand l\'histoire arrive à cette date.','','%d images, %d scènes sur %d.'%(len(F),len(T),len(L)),'']
for l in L:
    if l[0] in T: o+=['## %s, %s'%(l[1],l[3]),'']+['![%s](%s)'%(l[3],f) for f in T[l[0]]]+['']
open('../reserve/README.md','w').write('\n'.join(o))
print(len(F),'images ; prochaines :',[l[0]+' '+l[3] for l in L if l[0] not in T][:6])
