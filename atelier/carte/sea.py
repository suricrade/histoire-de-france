import re
src=open('relief.py').read().split('build("relief-monde"')[0]
src=src.replace("    im=Image.fromarray(np.clip(C*s2,0,255).astype('uint8'))","""    d=np.maximum(-h,0); sst=[(0,(168,216,220)),(60,(138,200,210)),(200,(108,180,196)),(1500,(62,134,160)),(4000,(38,102,132)),(8000,(26,78,108))]
    xs2=[a for a,_ in sst]; SC=np.stack([np.interp(d,xs2,[c[i] for _,c in sst]) for i in range(3)],-1)
    mask=landmask(x0,y0,x1,y1,z,h.shape)[...,None]
    im=Image.fromarray(np.clip(C*s2*mask+SC*(1-mask),0,255).astype('uint8'))
    if out: im=im.resize(out,Image.LANCZOS)""").replace("def build(name,z,w,s,e,n,ex,q):","def build(name,z,w,s,e,n,ex,q,out=None):")
src=src.replace("def build(","""import json
from PIL import ImageDraw
LAND=json.load(open('land10.geojson'))
def landmask(x0,y0,x1,y1,z,sh):
    im=Image.new('L',(sh[1],sh[0]),0);D=ImageDraw.Draw(im);u=2**z/4096
    R=json.load(open('rings.json'));H=[]
    f=lambda r:[((a*u-x0)*256,(b*u-y0)*256) for a,b in r]
    def ar(r): return sum(r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1] for i in range(len(r)))
    for r in R:
        q=f(r)
        if ar(r)>0: D.polygon(q,fill=255)
        else: H.append(q)
    for q in H: D.polygon(q,fill=0)
    from PIL import ImageFilter
    return np.asarray(im.filter(ImageFilter.GaussianBlur(.7))).astype(float)/255
def build(""",1)
src+='''
build("relief-monde",4,-180,-60,180,80,.0016,82,(3072,2304))
build("relief-europe",6,-12,29,47,60,.006,82)
build("relief-france",8,-6,41,10.5,52,.018,82,(2496,2304))
'''
exec(src)
