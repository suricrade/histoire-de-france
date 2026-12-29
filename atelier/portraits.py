# Légendes des portraits : data/portraits.json, d'après portraits-source.json (id -> fichier Commons, licence, auteur, date).
# Tant que portraits/id.webp n'existe pas, le téléphone charge l'image chez Wikimedia (autorisé) et la garde.
# Usage : python3 portraits.py   (après batir.py)
import json,re,os,html
S=json.load(open('portraits-source.json'));F={f['id']:f for f in json.load(open('../data/figures.json'))}
NON=set(open('portraits-refuses.txt').read().split()) if os.path.exists('portraits-refuses.txt') else set()
# id|légende|i (imaginé après la mort) m (montre la suite : menu seulement)
MAIN={l.split('|')[0]:l.rstrip('\n').split('|')[1:] for l in open('portraits-legendes.txt')} if os.path.exists('portraits-legendes.txt') else {}
ROM={'I':1,'V':5,'X':10}
def rom(r): v=[ROM[c] for c in r];return sum(-a if i+1<len(v) and v[i+1]>a else a for i,a in enumerate(v))
def date(t):
    t=re.sub(r'date ?QS:.*','',t).strip(' .;')
    if re.search(r'\d{4}-\d\d-\d\d|Prise le|\d{1,2} \w+ (19[3-9]|20)\d\d|téléverse|:\d\d',t): return None,''
    m=re.search(r'([IVX]+)e siècle',t)
    if m: return rom(m[1])*100-50,t
    m=re.findall(r'\b(\d{4})\b',t)
    if m: return int(m[-1]),re.sub(r'\b0(\d{3})\b',lambda k:'an '+k[1].lstrip('0') if len(t)==4 else k[1],t)
    m=re.search(r'\b(\d{2,3})\b',t);return (int(m[1]),t) if m and re.search('ap\\.|entre|vers',t) else (None,'')
o={}
for i,(fich,lic,aut,dat,url) in S.items():
    if i in NON or i not in F: continue
    ici=os.path.exists('../portraits/%s.webp'%i)
    f=F[i];y,d=date(dat)
    m=re.fullmatch(r'(\D*?)\b([IVX]+)e siècle.*',d)
    if m: d='%de siècle'%rom(m[2])
    elif d and (len(d)>24 or re.search('[a-zA-Z.]{3}|-\\d\\d$',re.sub('[Vv]ers|entre|années|avant|après','',d))): d=str(y)
    d=re.sub(r'\bVers','vers',d);aut=html.unescape(aut);aut=re.sub(r'[Aa]nonyme.*|[Aa]nonymous.*|.*non identifié.*|.*pas pu être.*|Unidentified.*|Unknown.*|Inconnu.*|Original téléversé par |photographer: |Photographe inconnu|User:|\[1\].*|\(Life time.*?\)|w:| 2006$|Lieu de naiss.*','',aut);aut=aut.split(' / ')[0]
    aut=re.sub(r'(Auteur|Artiste) inconnu.*|Anonyme.*|Unknown.*','',aut).strip(' ,;.');aut='' if re.search(r'Propre travail|http|talk\)',aut) else aut[:70]
    mort=f['d'] if f['d'] is not None else 9999
    # date moderne et personne ancienne : l'auteur cité est le photographe de l'œuvre
    photo=(y is None or y>1930) and mort<1840
    libre=re.search('Public|CC0|restric',lic)
    if i in MAIN: s=MAIN[i][0]+('' if libre or not aut else '. Photo : '+aut)
    elif photo: s='Photo de l’œuvre : '+aut if aut else 'Œuvre ancienne, auteur inconnu'
    else: s=', '.join(x for x in [aut or 'Auteur inconnu',d] if x)
    r=dict(f='portraits/'+i+'.webp' if ici else url,s='%s. Wikimedia Commons, %s.'%(s,'domaine public' if re.search('Public|CC0|restric',lic) else lic.replace('Attribution','libre avec mention de l’auteur')))
    if i in MAIN:
        for c in MAIN[i][1]: r[c]=1
    elif y and y<=2030 and not photo and y>mort+30: r['i']=1
    r['s']=r['s'].replace('Etching by G. Mochetti after drawing by ','').replace(' siècle','\u00a0siècle')
    o[i]=r
# Personnes seulement nommées (cites-01.txt) : id|légende|i ou m, une ligne par portrait, image toujours gardée ici
for l in open('portraits-cites.txt'):
    if l[0]=='#': continue
    i,s,*c=l.rstrip('\n').split('|');assert os.path.exists('../portraits/%s.webp'%i),i
    o[i]=dict(f='portraits/%s.webp'%i,s=s,**{x:1 for x in c if x})
o['auguste']['f']+='?v=2' # recadré : l'adresse change pour que les téléphones prennent la nouvelle
json.dump(o,open('../data/portraits.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(o),'portraits,',sum('i' in v for v in o.values()),'imaginés plus tard')
