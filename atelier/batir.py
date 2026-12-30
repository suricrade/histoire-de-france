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
for i,n,f,b,d,ro,pe,me,co,dis,pa in L('gens-01.txt'): # père@moment : lien caché jusqu'à ce moment ; disparition-retour
    B=num(b)[0];P=path(f'{B}:'+pa)
    for _,l in P: assert l in lieux,l
    (dis,ret),(pe,cache)=(dis+'-').split('-')[:2],(pe+'@').split('@')[:2]
    G.append(dict(id=i,n=n,fam=f,b=B,d=num(d)[0],dis=num(dis)[0],role=ro,pere=pe,mere=me,co=co,p=P))
    if ret: G[-1]['ret']=float(ret)
    if cache: G[-1]['ps']=cache
gids={g['id'] for g in G};AN=[];cur=None;vu=set()
for l in ''.join(open('recit-01-%s.txt'%c).read() for c in '0abcdefg').split('\n'):
    if not l.strip(): continue
    if l[0]=='=': a,t=l[1:].split('|');a,b=(re.findall(r'^-\d+|\d+',a)*2)[:2];AN.append(dict(a=int(a),b=int(b),x=t,s=[]))
    elif l[0]=='@':
        i,v,li,de,q,ti=l[1:].split('|');assert li in lieux,li;assert i not in vu;vu.add(i)
        cur=dict(id=i,v=v,l=li,d=de,q=q,t=ti,x=[],vrai='',r=[]);AN[-1]['s'].append(cur)
    elif l[:2]=='V:': cur['vrai']=l[2:]
    elif l[:2]=='R:':
        p,t=l[2:].split('|');assert p in gids or p in figs,p;cur['r'].append([p,t])
    else: cur['x'].append(l)
# les pages : on coupe là où le texte source avait une ligne vide
brut=''.join(open('recit-01-%s.txt'%c).read() for c in '0abcdefg');k=0
S=[s for a in AN for s in a['s']]
for bloc in re.split(r'^@',brut,flags=re.M)[1:]:
    b=bloc.split('\n=')[0];corps=b.split('\n',1)[1];corps=re.split(r'^V:',corps,flags=re.M)[0]
    S[k]['x']=[p.strip().split('\n') for p in re.split(r'\n\s*\n',corps) if p.strip()];k+=1
# la version courte (courts.txt) : même balises, mêmes pages
KO={}
for bloc in re.split(r'^@',open('courts.txt').read(),flags=re.M)[1:]:
    i,c=bloc.split('\n',1);KO[i]=[p.strip().split('\n') for p in re.split(r'\n\s*\n',c) if p.strip()]
assert set(KO)=={s['id'] for a in AN if 1<a['a']<=10 for s in a['s']},'versions courtes : il en manque ou il y en a en trop'
for i,c in KO.items(): n=len(' '.join(p for g in c for p in g).split());assert 130<=n<=260,(i,n)
assert all(x['a']<0 or y['a']==x['b']+1 for x,y in zip(AN,AN[1:])),'il manque des années'
for a in AN:
    for s in a['s']: # dans un passage, chaque moment dit lui-même son année
        assert int(re.match(r'\d+',s['id'])[0])==max(0,a['a']) or a['b']>a['a'],s['id']
        assert a['b']==a['a'] or re.search(r'\b\d\d\b',s['q']),('année absente',s['id'],s['q'])
# la date de chaque moment (t0, t1), pour que la carte montre les gens là où le récit vient de les laisser
MOIS={m:i for i,m in enumerate('janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split())}
SAIS={'printemps':.33,'foins':.45,"l'été|en été|moisson":.55,'automne|vendange':.8,'hiver':.1}
def dates(a,q,av):
    q=q.lower();y=[int(x) for x in re.findall(r"\b(\d\d)\b(?! (?:au|%s))"%'|'.join(MOIS),q)] if a['b']>a['a'] else []
    y=[x for x in y if a['a']<=x<=a['b']] or [a['a']]
    m=[(v+.5)/12 for k,v in MOIS.items() if re.search(r'\b%s\b'%k,q)]+[.975 if k=='hiver' and 'cœur' in q else v for k,v in SAIS.items() if re.search(k,q)]
    if m: return y[0]+min(m),y[-1]+max(m)
    if a['b']==a['a']: return (a['a']+.03,a['a']+.97) if re.search("fil de l'ann|même année",q) else (min(av+.04,a['a']+.96),min(av+.045,a['a']+.965)) # « Trois jours après »
    return (y[0]+.03,y[-1]+.97) if y[0]!=y[-1] else (y[0]+.45,y[0]+.55)
VIS={};PG={g['id']:g for g in G}|figs;ABS={l[0]:[x.split(',') for x in l[1:]] for l in L('absents.txt') if l[0][0]!='#'};notes=[]
def ou(p,t):
    r=p[0][1]
    for x,l in p:
        if x<=t: r=l
    return r
for a in AN:
    av=a['a']+.03
    for s in a['s']:
        t0,t1=dates(a,s['q'],av);av=max(av,t1) if a['a']==a['b'] else av;s['j']=round(t1,3)
        hors,la=ABS.get(s['id'],([],[]))
        for i in dict.fromkeys([r[0] for r in s['r']]+la):
            if not i or i in hors: continue
            g=PG[i];p=g['p']
            if g['b']>t1: notes.append(s['id']+' : '+i+' pas encore né');continue
            if g['d'] is not None and g['d']<t0-.06: notes.append(s['id']+' : '+i+' déjà mort');continue
            if s['l'] in {ou(p,t0+(t1-t0)*k/200) for k in range(201)} and ou(p,t1)!=s['l']: continue
            d0=max([t0]+[x[4]+.01 for x in VIS.get(i,[])[-1:] if x[4]<t1]) # un moment ne recouvre pas celui qu'on vient de lire
            VIS.setdefault(i,[]).append((d0,max(t1,t0+.06)+.03,s['l'],s['id'],t1))
for i,v in VIS.items(): # un aller, puis un retour là où le trajet général le place
    p=PG[i]['p'];T=sorted({x for x,_ in p}|{round(x,3) for a,b,*_ in v for x in(a,b)});n=[]
    for x in T:
        l=next((l for a,b,l,*_ in reversed(v) if round(a,3)<=x<round(b,3)),ou(p,x))
        if not n or n[-1][1]!=l: n.append([x,l])
    PG[i]['p']=n
print('étapes ajoutées aux trajets :',sum(map(len,VIS.values())));print('à vérifier :',notes)
dump('figures.json',F)
mots=0
# vraies personnes : chaque fois qu'on les nomme, le nom devient {id:nom} et prend la couleur or, argent ou bronze
CI=[];formes={'Auguste':'auguste','Livie':'livie','Tibère':'tibere','Varus':'varus','Yeshoua':'jesus','Jésus':'jesus','Maryam':'marie','Germanicus':'germanicus','Wang Mang':'wangmang','Arminius':'arminius','Archélaos':'archelaus','Ovide':'ovide','Licinus':'licinus'};ici={'3e':{'Antipas':'antipas'},'10b':{'Agrippine':'agrippine1'},'9a':{'Agrippine':'agrippine1'}}
for i,n,lv,da,ro,t,fs in L('cites-01.txt')[1:]:
    assert lv in 'OAB' and (i not in figs or figs[i]['niv']==lv),i;CI.append(dict(id=i,n=n,niv=lv,da=da,ro=ro,t=t))
    for f in fs.split(';'):
        if ':' in f: m,f=f.split(':');ici.setdefault(m,{})[f]=i
        else: formes[f]=i
cids={c['id'] for c in CI};ANM={s['id']:a for a in AN for s in a['s']}
# après l'an 10 : les noms des figures nouvelles (avant, les mêmes mots désignaient d'autres gens)
APRES={'Ponce Pilate':'pilate','Pilate':'pilate','Marie Madeleine':'madeleine','Séjan':'sejan','Julius Sacrovir':'sacrovir','Sacrovir':'sacrovir','Julius Florus':'florus','Caligula':'caligula','Claude':'claude','Messaline':'messaline','Sénèque':'seneque','Burrus':'burrus','Néron':'neron','Boudicca':'boudicca','Zénodore':'zenodore','Vindex':'vindex','Verginius Rufus':'verginius','Galba':'galba','Othon':'othon','Vitellius':'vitellius','Fabius Valens':'valens','Valens':'valens','Mariccus':'mariccus','Julius Classicus':'classicus','Classicus':'classicus','Julius Sabinus':'sabinus','Sabinus':'sabinus','Éponine':'eponine','Vespasien':'vespasien','Titus':'titus','Domitien':'domitien','Agricola':'agricola','Nerva':'nerva','Trajan':'trajan','Plutarque':'plutarque','Martial':'martial','Juvénal':'juvenal','Pline le Jeune':'plinejeune','Épictète':'epictete','Valerius Asiaticus':'asiaticus','Asiaticus':'asiaticus','Civilis':'civilis','Gan Ying':'ganying','Hérode Antipas':'antipas','Caius Julius Rufus':'rufus'}
for m in ('14c','15b','22a','31a'): ici.setdefault(m,{})['Agrippine']='agrippine1'
for m in ('49b','59a'): ici.setdefault(m,{})['Agrippine']='agrippine2'
ici.setdefault('14a',{})['Caius']='caligula';ici.setdefault('14b',{}).update({'Julia':'julie'});ici.setdefault('21c',{})['Florus']='florus'
ici.setdefault('56a',{})['Paul']='paul'
ici.setdefault('64a',{}).update({'Pierre':'pierre','Paul':'paul'})
PAS={'6d':{'César'},'79a':{'César'},'96a':{'César'},'92a':{'César','Auguste'}} # là, « César » veut dire l'empereur
def nomme(t,m=''):
    d={**formes,**(APRES if m in ANM and ANM[m]['a']>10 else {}),**ici.get(m,{})}
    for x in PAS.get(m,()): d.pop(x)
    return re.sub(r'(\[[^\]]*\]|\{[^}]*\})|(?<!\w)('+'|'.join(sorted(map(re.escape,d),key=len,reverse=True))+r')(?!\w)',lambda k:k[1] or '{%s:%s}'%(d[k[2]],k[2]),t)
# personnages inventés : leur nom prend la couleur de leur famille et ouvre leur fiche
FAMN={'Lucius Cassius Philo':'philon','Lucius Cassius Faber':'lucius','petit Lucius':'lucius2','Julia Vitalis':'vitalis','Julia Taurina':'taurina','Caius Julius Taurus':'taurus','Caius Julius Severus':'severus','Lucius le Jeune':'lucius2','Caius Julius Cintus':'cintus','Caius Julius Cintullus':'cintullus','Tiberius Claudius Dannillos':'dannillos','Julia Severa':'juliasevera','Salomé':'salome'}
FAMN.update({n.capitalize():n for n in gids if n not in ('lucius2','lucius3','juliasevera')})
NAIS={g['id']:g['b'] for g in G};AUTRE={'39b':{'Lucius':'lucius2'},'65a':{'Lucius':'lucius2'},'100a':{'Lucius':'lucius3'}} # un même prénom, une autre personne
RF=re.compile(r'(\[[^\]]*\]|\{[^}]*\})|(?<![\w~])('+'|'.join(sorted(FAMN,key=len,reverse=True))+r')(?!\w)')
def famille(t,m=''): # ~Nom : ce n'est pas la personne de l'arbre, ou il ne faut pas encore le dire
    fin=ANM[m]['b'] if m in ANM else 10;au=AUTRE.get(m,{})
    t=re.sub(r"(s'appellera|s'appelle) Lucius(?=, (?:dit-il|comme son père))",r'\1 {lucius2:Lucius}',t).replace("Lucius Cassius, c'est le nom","{lucius:Lucius Cassius}, c'est le nom")
    t=re.sub(r'\[(\w+):('+'|'.join(sorted(FAMN,key=len,reverse=True))+r') ',r'\2 [\1:',t) # un nom en tête d'une fiche passe devant
    def g(k):
        if k[1]: return k[1]
        if k[2]=='petit Lucius': return 'petit {lucius2:Lucius}'
        i=au.get(k[2],FAMN[k[2]]);return k[2] if NAIS[i]>fin+1 else '{%s:%s}'%(i,k[2])
    return RF.sub(g,t).replace('~','')
dejanom=set()
for s in S:
    s['x']=[[nomme(p,s['id']) for p in pg] for pg in s['x']];s['vrai']=nomme(s['vrai'],s['id'])
    s['x']=[[famille(p,s['id']) for p in pg] for pg in s['x']];s['vrai']=famille(s['vrai'],s['id'])
    if s['id'] in KO: s['k']=[[famille(nomme(p,s['id']),s['id']) for p in pg] for pg in KO[s['id']]]
    c=[i for i in dict.fromkeys(re.findall(r'\{(\w+):',' '.join(p for pg in s['x'] for p in pg))) if i not in gids]
    s['c']=c;s['n']=[i for i in c if i in cids and i not in dejanom];dejanom|=set(c)
    s['c']+=[i for i in dict.fromkeys(re.findall(r'\{(\w+):',s['vrai'])) if i not in gids and i not in c]
for a in AN: a['x']=nomme(a['x'])
for f in fi: f['x']=nomme(f['x'])
# mots difficiles : le premier de chaque moment devient ¤numéro:mot¤ et s'explique au toucher
MOTS=[l.split('|') for l in open('mots.txt').read().strip().split('\n')]
dump('mots.json',[[t,d] for _,t,d in MOTS])
forme={f:n for n,(fs,_,_) in enumerate(MOTS) for f in fs.split(',')}
RM=re.compile(r'(\[[^\]]*\]|\{[^}]*\})|(?<!\w)('+'|'.join(sorted((('['+f[0].upper()+f[0]+']' if f[0].islower() else f[0])+re.escape(f[1:]) for f in forme),key=len,reverse=True))+r')(?!\w)')
utiles=set()
def explique(t,deja,sauf=()):
    def g(m):
        if m[1]: return m[1]
        f=m[2]; n=forme[f] if f in forme else forme[f[0].lower()+f[1:]]
        if n in deja or MOTS[n][1] in sauf: return m[0]
        deja.add(n);utiles.add(n);return '¤%d:%s¤'%(n,f)
    return RM.sub(g,t)
for s in S:
    t=' '.join(p for pg in s['x'] for p in pg);n=len(re.sub(r'\{\w+:','{',t).split());mots+=n;s['m']=max(1,round(n/200))
    for i in re.findall(r'\{(\w+):',t): assert i in figs or i in gids or i in cids,i
    for i in re.findall(r'\[(\w+):',t): assert i in fids,i
    assert s['vrai'] and s['r'],s['id']
    s['lx']=sorted({forme.get(f,forme.get(f[0].lower()+f[1:])) for _,f in RM.findall(re.sub(r'\[\w+:([^\]]*)\]',r'\1',t+' '+s['vrai'])) if f});utiles|=set(s['lx'])
    if 'k' in s:
        k=' '.join(p for pg in s['k'] for p in pg);s['mk']=max(1,round(len(k.split())/200*1.0+.4))
        for i in re.findall(r'\{(\w+):',k): assert i in figs or i in gids or i in cids,i
        for i in re.findall(r'\[(\w+):',k): assert i in fids and '['+i+':' in t,('fiche absente du récit entier',s['id'],i)
        s['nk']=[i for i in s['n'] if '{'+i+':' in k]
        s['lk']=sorted({forme.get(f,forme.get(f[0].lower()+f[1:])) for _,f in RM.findall(re.sub(r'\[\w+:([^\]]*)\]',r'\1',k+' '+s['vrai'])) if f})
        dk=set();s['k']=[[explique(p,dk) for p in pg] for pg in s['k']]
    deja=set();s['x']=[[explique(p,deja) for p in pg] for pg in s['x']];s['vrai']=explique(s['vrai'],deja)
# les fiches de vie quotidienne aussi, sauf le mot dont elles parlent
for f in fi: f['x']=explique(f['x'],set(),(f['t'],))
dump('fiches.json',fi)
# les décors : un point = une chose visible, et un texte qui parle de cette chose
DEC={};NOMS=dict(re.findall(r"(\w+): '([^']*)'",re.search(r"noms = \{(.*?)\};",open('../lieux.js').read())[1]))
for l in L('decors.txt'):
    if l[0][0]=='#': continue
    k,x,y,n,t=l[:5];p=l[5] if len(l)>5 else '';x,y=float(x),float(y)
    assert k in NOMS and (os.path.exists('../images/l-%s.webp'%k) or os.path.exists('../images/l-%s-nuit.webp'%k)),k
    assert 3<x<97 and 3<y<97 and len(t.split())>=45,('point trop au bord ou texte trop court',k,n,len(t.split()))
    assert not p or p in fids,p
    for q in DEC.get(k,[]): assert q[2]!=n and (abs(q[0]-x)>7 or abs(q[1]-y)>6),('points collés',k,n,q[2])
    DEC.setdefault(k,[]).append([x,y,n,explique(famille(t),set()),p])
sans={f[2:-5] for f in os.listdir('../images') if f.startswith('l-') and not f.endswith('-nuit.webp')}-set(DEC)
if sans: print('ATTENTION, décors sans points, donc pas visitables :',sans)
dump('decors.json',DEC)
# Avant Jésus : les longs textes facultatifs (avant.txt). @id|période|titre|accroche, ou @id|famille|période|titre|accroche
AV=[]
for bloc in re.split(r'^@',open('avant.txt').read(),flags=re.M)[1:]:
    h,c=bloc.split('\n',1);h=h.split('|');f=h.pop(1) if h[1] in('P','M','R') else '';c,v=re.split(r'^V:',c.strip(),flags=re.M);dj={forme['Bretagne'],forme['province']} # ici, la Bretagne est la nôtre
    p=[l if l[:3]=='## ' else explique(famille(nomme(l)),dj) for l in c.split('\n') if l.strip()]
    AV.append(dict(id=h[0],q=h[1],t=h[2],a=h[3],f=f,x=p,vrai=explique(famille(nomme(v.strip())),dj),m=max(1,round(len(c.split())/200))))
dump('avant.json',AV)
print('mots jamais utilisés :',[m[1] for n,m in enumerate(MOTS) if n not in utiles])
# fiches des personnages inventés : la dernière dont le moment est vécu
CH=['metier','allure','habits','caractere','aime','craint','journee','epoque'];PE={};ids=[s['id'] for s in S]
for l in open('persos-01.txt'):
    if l[0]=='#': continue
    x=l.rstrip('\n').split('|');assert len(x)==10,(len(x),x[:2]);assert x[0] in gids and (x[1] in ('','avant') or x[1] in ids),x[:2] # avant : seulement dans le prologue
    PE.setdefault(x[0],[]).append(dict(m=x[1],**{c:v for c,v in zip(CH,x[2:]) if v}))
assert set(PE)==gids,gids-set(PE)
quiz=[dict(q=a,r=[b,c,d,e],e=f) for a,b,c,d,e,f in L('quiz-01.txt')] if os.path.exists('quiz-01.txt') else []
for l in open('corps-01.txt'):
    if l[0]=='#': continue
    i,m,c=l.rstrip('\n').split('|');e=[e for e in PE[i] if e['m']==m];assert e,(i,m);e[0]['corps']=c
assert all('corps' in PE[i][0] for i in PE)
SENS=dict(l.rstrip('\n').split('|') for l in open('noms-01.txt'));assert set(SENS)==gids
for i in PE: PE[i][0]['nom']=SENS[i]
# Un quiz par année
QA=[];an=0;num={};ids={s['id'] for a in AN for s in a['s']}
for l in open('quiz-ans.txt'):
    l=l.rstrip('\n')
    if not l or l[0]=='#': continue
    if l[0]=='=': an=int(re.match(r'-?\d+',l[1:])[0]);continue
    c=l.split('|');m,t=c[:2];assert m in ids and ANM[m]['a']==an,l
    n=num[an]=num.get(an,0)+1;q=dict(i='%d-%d'%(an,n),a=an,m=m,t=t)
    if t=='Q': _,_,q['q'],*q['r'],q['e']=c;assert len(q['r'])==4 and len(set(q['r']))==4,l
    elif t=='P': _,_,q['p'],*q['r'],q['e']=c;q['q']='Qui est-ce ?';assert len(q['r'])==4 and os.path.exists('../portraits/%s.webp'%q['p']),l
    elif t=='V': _,_,q['q'],v,q['e']=c;assert v in('vrai','faux'),l;q['v']=v=='vrai'
    elif t=='O': _,_,q['q'],o,q['e']=c;q['r']=o.split(';');assert len(q['r'])==4,l
    elif t=='I': _,_,q['q'],o,*q['r'],q['e']=c;q['ind']=o.split(';');assert len(q['ind'])==4 and len(q['r'])==4 and not any(q['r'][0] in x for x in q['ind']),l
    elif t=='C': _,_,q['q'],o,x,q['e']=c;q['r']=o.split(';')+[x];assert len(set(q['r']))==6,l
    else: raise Exception(l)
    QA.append(q)
assert set(num)==set(a['a'] for a in AN) and all(v>=(10 if a<=10 else 6) for a,v in num.items()),num
dump('recit-01.json',dict(gens=G,ans=AN,quiz=quiz,quizans=QA,persos=PE,cites=CI))
# chaque fiche doit parler de l'endroit où on l'ouvre (ou.txt)
REG={d:r for r,l in dict(gaule='frene maison lyon atelier bains villa autel quais vienna massilia tuilerie champ autun langres cachette potiers',rome='rome palais palatin forum jardins',judee='nazareth jerusalem bethleem',pompei='pompei',nola='nola',ailleurs='golfe londres ephese mer',chine='changan',rhin='camp foret').items() for d in l.split()}
OU={l[0]:(l[1],(l[2] if len(l)>2 else '').split()) for l in L('ou.txt') if l[0][0]!='#'}
assert set(OU)<=fids,set(OU)-fids
NOM=dict(gaule=r'Gaule|gaulois|Lugdunum|Lyon',rome=r'\bRome\b',judee='Nazareth|Jérusalem')
for f in fi:
    for r,m in NOM.items(): assert not re.search(m,f['t']) or f['id'] in OU and OU[f['id']][0]==r,('titre qui nomme un lieu, à mettre dans ou.txt',f['id'])
ouv=[(k,q[4],'décor %s, « %s »'%(k,q[2])) for k,v in DEC.items() for q in v if q[4]]
for s_ in S:
    for f in re.findall(r'\[(\w+):',' '.join(t for g_ in s_['x'] for t in g_)):
        if f in fids and s_['id'] not in OU.get(f,('',[]))[1]: ouv.append((s_['d'],f,'moment '+s_['id']))
perdues=fids-{f for _,f,_ in ouv}-{f for s_ in S for f in re.findall(r'\[(\w+):',s_['vrai']+str(s_['x']))}
assert not perdues,('fiches que rien n\'ouvre',perdues)
faux=['%s ouvre %s, qui parle de : %s'%(q,f,OU[f][0]) for d,f,q in ouv if f not in fids or f in OU and OU[f][0]!=REG[d]]
assert not faux,'\n'.join(faux)
print(len(S),'moments,',mots,'mots,',len(fi),'fiches,',len(F),'figures,',len(quiz),'+',len(QA),'questions')
