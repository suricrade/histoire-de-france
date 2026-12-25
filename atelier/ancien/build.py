import re,json,os
O='../data/'
def num(x):
    x=x.strip(); a=x.startswith('~'); x=x.lstrip('~')
    return (float(x) if '.' in x else int(x)) if x else None, a
sans=lambda s: re.sub(r',? (à|vers) \d+ ans','',s)
def path(s): return [[num(p.split(':')[0])[0],p.split(':')[1]] for p in s.split(';')]
def dump(n,rows):
    open(O+n,'w').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in rows)+'\n]\n')
L=lambda f:[l.rstrip('\n').split('|') for l in open(f) if l.strip()]
dump('lieux.json',[dict(id=a,n=b,auj=c,lon=float(d),lat=float(e),r=int(f)) for a,b,c,d,e,f in L('lieux.txt')])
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
dump('figures.json',F)
M=[]
for i,n,fa,b,d,ro,ca,pe,me,co,no,pa in L('membres.txt'):
    M.append(dict(id=i,n=n,fam=fa,b=num(b)[0],d=num(d)[0],role=ro,mort=sans(ca),pere=pe,mere=me,co=co,note=no,p=path(pa)))
dump('membres.json',M)
R=[];g=''
for l in open('dirigeants.txt'):
    l=l.rstrip('\n')
    if l[0]=='#': g=l[1:];continue
    i,n,a,b=l.split('|');R.append(dict(id=i,n=n,a=int(a),b=int(b) if b else None,g=g))
dump('dirigeants.json',R)
dump('drapeaux.json',[dict(a=int(a),n=n,k=k,t=t) for a,n,k,t in L('drapeaux.txt')])
dump('chapitres.json',[dict(n=int(a),t=b,s=c,pret=a=='1') for a,b,c in L('chapitres.txt')])
al={m['id']:[m['n'].split()[0]] for m in M}
al.update(lucius2=['Lucius le Jeune'],taurus=['Taurus','Caius Julius Taurus'],taurus2=['Taurus'],titusf=['Titus'],marcus=['Marcus'],vitalis=['Vitalis'],severus=['Severus'],taurina=['Taurina'],severa=['Severa'],florens=['Florens'],luciusj=['Lucius Julius Taurus','Lucius Taurus'],luciusp=['fils Lucius'],lucius=['Lucius'],quintus=['Quintus'],gaius=['Gaius'])
ids={f['id'] for f in F}; lieux={l[0] for l in L('lieux.txt')}
S=[];Q=[];part=0;cur=None;ptitle='';py=''
txt=''.join(open('ch01%s.txt'%c).read() for c in 'abc')
for l in txt.split('\n'):
    if not l: continue
    if l[0]=='=': part+=1;ptitle,py=l[1:].split('|');S.append(dict(k='part',part=part,t=ptitle,an=py))
    elif l[0]=='@':
        v,t,li,ti=l[1:].split('|');assert li in lieux,li
        cur=dict(k='scene',id='1-%d'%(1+sum(x['k']=='scene' for x in S)),part=part,v=v,an=float(t),lieu=li,t=ti,x=[],vrai='');S.append(cur)
    elif l[:2]=='V:': cur['vrai']=l[2:]
    elif l[:2]=='Q:':
        q=l[2:].split('|');assert len(q)==6,q;Q.append(dict(part=part,q=q[0],r=q[1:5],e=q[5]))
    else: cur['x'].append(l)
last=0
for s in S:
    if s['k']!='scene':continue
    assert s['an']>=last,(s['id'],s['an'],last);last=s['an']
    t=' '.join(s['x']);
    for i in re.findall(r'\{(\w+):',t): assert i in ids,i
    fig=list(dict.fromkeys(re.findall(r'\{(\w+):',t)))
    p=re.sub(r'\{\w+:[^}]*\}','',t);mem=[]
    y=s['an']
    for m in sorted(M,key=lambda m:-len(al[m['id']][0])):
        if m['b']>y or (m['d'] and m['d']<y-.35): continue
        if m['id']=='titusf' and s['v']!='M': continue
        if m['id'] in('taurus2',) and y<39: continue
        if m['id']=='gaius' and s['v'] not in 'M': continue
        if m['id']=='lucius' and s['v'] in 'DW': continue
        if m['id']=='marcus' and s['v']!='M':continue
        for a in al[m['id']]:
            if re.search(r'(?<!\w)'+a+r'(?!\w)',p): mem.append(m['id']);p=p.replace(a,'') if ' ' in a else p;break
    s['m']=mem;s['f']=fig
    print(s['id'],s['an'],s['v'],s['lieu'],mem,fig)
S+= [dict(k='quiz',**q) for q in Q]
dump('chapitre-01.json',S)
print(len(F),sum(f['niv']=='O' for f in F),os.path.getsize(O+'chapitre-01.json'))
