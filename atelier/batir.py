# Fabrique data/ à partir des textes. Usage : python3 batir.py
import re,json,os
O='../data/'
def num(x):
    x=x.strip(); a=x.startswith('~'); x=x.lstrip('~')
    return (float(x) if '.' in x else int(x)) if x else None, a
sans=lambda s: re.sub(r',? (à|vers) \d+ ans','',s)
def path(s): return [[num(p.split(':')[0])[0],p.split(':')[1]] for p in s.split(';')]
def dump(n,o):
    if isinstance(o,list): t='[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in o)+'\n]\n'
    else: t=json.dumps(o,ensure_ascii=False,separators=(',',':'))
    open(O+n,'w').write(t)
L=lambda f:[l.rstrip('\n').split('|') for l in open(f) if l.strip()]
lx=L('lieux.txt');lieux={l[0] for l in lx}
dump('lieux.json',[dict(id=a,n=b,auj=c,lon=float(d),lat=float(e),r=int(f)) for a,b,c,d,e,f in lx])
F=[]
for i,n,lv,fr,b,d,ro,ca,su,pa in L('figures.txt'):
    B,ba=num(b);D,da=num(d);F.append(dict(id=i,n=n,niv=lv,fr=int(fr),b=B,ba=ba,d=D,da=da,role=ro,mort=sans(ca),vie=su,ch=1,p=path(pa)))
names={f['n'] for f in F}
for l in open('avenir.txt'):
    c,r=l.strip().split('|',1)
    for x in r.split(';'):
        lv,n,fr,b,d,ro=x.split('|')
        if n in names: continue
        names.add(n);B,ba=num(b);D,da=num(d) if d else (None,False)
        F.append(dict(id='av%d'%len(F),n=n,niv=lv,fr=int(fr),b=B,ba=ba,d=D,da=da,role=ro,ch=int(c)))
dump('figures.json',F);figs={f['id']:f for f in F}
R=[];g=''
for l in open('dirigeants.txt'):
    l=l.rstrip('\n')
    if l[0]=='#': g=l[1:];continue
    i,n,a,b=l.split('|');R.append(dict(id=i,n=n,a=int(a),b=int(b) if b else None,g=g))
dump('dirigeants.json',R)
IMG={f.rsplit('.',1)[0]:f for f in os.listdir('../drapeaux')}
D=[]
for x in L('drapeaux.txt'):
    q,a,n,k,v,t=x[:6]; D.append(dict(q=q,a=int(a),n=n,v=v,t=t,f=IMG[k] if k!='none' else ''))
    if len(x)>7: D[-1].update(i=IMG[x[6]],l=x[7])
D.sort(key=lambda d:d['a']); dump('drapeaux.json',D)
import hashlib
dump('images.json',{f[:-5]:hashlib.md5(open('../images/'+f,'rb').read()).hexdigest()[:8] for f in sorted(os.listdir('../images')) if f.endswith('.webp')})
dump('credits.json',[l.strip() for l in open('credits.txt',encoding='utf8') if l.strip()])
dump('chapitres.json',[dict(n=int(a),t=b,s=c) for a,b,c in L('chapitres.txt')])
ev=[dict(a=int(a),t=t) for a,t in L('frise.txt')];assert [e['a'] for e in ev]==sorted(e['a'] for e in ev);dump('frise.json',ev)
fi=[dict(id=a,th=b,t=c,x=d) for a,b,c,d in L('fiches.txt')];dump('fiches.json',fi);fids={f['id'] for f in fi}
# récit
G=[]
for i,n,f,b,d,ro,pe,me,co,dis,pa in L('gens-01.txt'):
    B=num(b)[0];P=path(f'{B}:'+pa)
    for _,l in P: assert l in lieux,l
    G.append(dict(id=i,n=n,fam=f,b=B,d=num(d)[0],dis=num(dis)[0],role=ro,pere=pe,mere=me,co=co,p=P))
gids={g['id'] for g in G};AN=[];cur=None;vu=set()
for l in ''.join(open('recit-01-%s.txt'%c).read() for c in 'abc').split('\n'):
    if not l.strip(): continue
    if l[0]=='=': a,t=l[1:].split('|');AN.append(dict(a=int(a),x=t,s=[]))
    elif l[0]=='@':
        i,v,li,de,q,ti=l[1:].split('|');assert li in lieux,li;assert i not in vu;vu.add(i)
        cur=dict(id=i,v=v,l=li,d=de,q=q,t=ti,x=[],vrai='',r=[]);AN[-1]['s'].append(cur)
    elif l[:2]=='V:': cur['vrai']=l[2:]
    elif l[:2]=='R:':
        p,t=l[2:].split('|');assert p in gids or p in figs,p;cur['r'].append([p,t])
    else: cur['x'].append(l)
# les pages : on coupe là où le texte source avait une ligne vide
brut=''.join(open('recit-01-%s.txt'%c).read() for c in 'abc');k=0
S=[s for a in AN for s in a['s']]
for bloc in re.split(r'^@',brut,flags=re.M)[1:]:
    b=bloc.split('\n=')[0];corps=b.split('\n',1)[1];corps=re.split(r'^V:',corps,flags=re.M)[0]
    S[k]['x']=[p.strip().split('\n') for p in re.split(r'\n\s*\n',corps) if p.strip()];k+=1
mots=0
for s in S:
    t=' '.join(p for pg in s['x'] for p in pg);n=len(t.split());mots+=n;s['m']=max(1,round(n/200))
    for i in re.findall(r'\{(\w+):',t): assert i in figs or i in gids,i
    for i in re.findall(r'\[(\w+):',t): assert i in fids,i
    assert s['vrai'] and s['r'],s['id']
quiz=[dict(q=a,r=[b,c,d,e],e=f) for a,b,c,d,e,f in L('quiz-01.txt')] if os.path.exists('quiz-01.txt') else []
dump('recit-01.json',dict(gens=G,ans=AN,quiz=quiz))
print(len(S),'moments,',mots,'mots,',len(fi),'fiches,',len(F),'figures,',len(quiz),'questions')
