# Fabrique carte/rome.json : l'Empire romain change de forme au cours du siècle. Besoin de shapely. Usage : python3 empires.py
import json,math
from shapely.geometry import Polygon
from shapely.ops import unary_union
def lit(f): return {e['n']:e['p'] for e in json.load(open(f'../carte/monde-{f}.json'))}
def forme(p):
    return unary_union([Polygon([tuple(map(float,q.split(','))) for q in s.rstrip('Z').split('L')]).buffer(0) for s in p.split('M')[1:] if s.count('L')>1])
xy=lambda lo,la:((lo+180)/360*4096,(1-math.asinh(math.tan(la*math.pi/180))/math.pi)/2*4096)
zone=lambda *p: Polygon([xy(*q) for q in p])
A,B=lit('0001'),lit('0100');a,b=forme(A['Roman Empire']),forme(B['Roman Empire'])
germanie=max(a.difference(b).geoms,key=lambda g:g.area).buffer(.3)             # du Rhin à l'Elbe, perdue après Teutoburg
afrique=zone((-12,20),(-12,35.95),(-5.5,35.97),(-2,36.2),(1,37.2),(6.3,37.8),(6.3,20)) # Maurétanie, royaume allié jusqu'en 40
ile=b.difference(a).intersection(zone((-7,49.5),(-7,56),(1.9,56),(1.9,51.2),(1,50.5)))
sudest=ile.intersection(zone((-2.3,49.5),(-2.3,50.9),(-.6,52.4),(.4,53.2),(2.5,53.2),(2.5,49.5)))
fosse=ile.intersection(zone((-3.6,49.5),(-3.6,50.9),(-2.4,51.7),(-1.3,52.6),(-.5,53.6),(2.5,53.6),(2.5,49.5)))
judee,thrace,maur=forme(A['Judea']),forme(A['Odrysian Kingdom']),a.intersection(afrique)
base=a.difference(maur);u=lambda *g: unary_union([x.buffer(.25) for x in g]).buffer(-.25)
sans=base.difference(germanie)
E=[('Roman Empire',0,6,base),('Roman Empire',6,9.75,u(base,judee)),('Roman Empire',9.75,40.9,u(sans,judee)),('Roman Empire',40.9,43.6,u(sans,judee,maur)),
   ('Roman Empire',43.6,46,u(sans,judee,maur,sudest)),('Roman Empire',46,49,u(sans,judee,maur,sudest,thrace)),('Roman Empire',49,78,u(sans,judee,maur,fosse,thrace)),('Roman Empire',78,9999,u(sans,judee,maur,ile,thrace)),
   ('Judea',0,6,judee),('Odrysian Kingdom',0,46,thrace),('Mauretania',0,40.9,maur)]
def chemin(g):
    t='';gs=sorted(getattr(g,'geoms',[g]),key=lambda q:-q.area)
    for q in gs:
        if q.area<.3: continue
        for r in [q.exterior,*[i for i in q.interiors if Polygon(i).area>1]]: t+='M'+'L'.join('%g,%g'%(round(x,1),round(y,1)) for x,y in list(r.simplify(.05).coords)[:-1])+'Z'
    return t,gs[0].representative_point()
out=[]
for n,de,fi,g in E:
    p,c=chemin(g);out.append(dict(n=n,de=de,a=round(g.area,1),fin=fi,p=p,c=[round(c.x,1),round(c.y,1)]))
json.dump(out,open('../carte/rome.json','w'),separators=(',',':'));print(len(out),'formes',sum(len(o['p']) for o in out)//1000,'Ko')
