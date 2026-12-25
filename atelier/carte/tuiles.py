import json,sys,random
src=open('sea.py').read().split("src+='''")[0].replace("from skimage","#")
exec(src.replace("exec(src)",""))            # construit src (relief + mer)
exec(src.split('build("relief')[0])
from skimage.graph import route_through_array
from scipy.ndimage import gaussian_filter,label
from PIL import ImageDraw,ImageFilter
OUT='/home/user/histoire-de-france/carte/t'
ST=[(0,(214,226,170)),(150,(232,232,178)),(400,(243,226,160)),(900,(226,190,120)),(1700,(190,146,96)),(2600,(214,200,188)),(3600,(250,250,250)),(9000,(255,255,255))]
SST=[(0,(168,216,220)),(60,(138,200,210)),(200,(108,180,196)),(1500,(62,134,160)),(4000,(38,102,132)),(8000,(26,78,108))]
EX={7:.0105,9:.03,10:.05,11:.075,12:.105,13:.17}
def ramp(st,v): xs=[a for a,_ in st]; return np.stack([np.interp(v,xs,[c[i] for _,c in st]) for i in range(3)],-1)
def wx(lon): return (lon+180)/360*4096
def wy(lat): return ty(lat,0)*4096
def noise(X,Y,s):
    X=X/s;Y=Y/s;i=np.floor(X);j=np.floor(Y);f=X-i;g=Y-j;f=f*f*(3-2*f);g=g*g*(3-2*g)
    H=lambda a,b:(np.sin(a*127.1+b*311.7)*43758.5453)%1
    return (H(i,j)*(1-f)+H(i+1,j)*f)*(1-g)+(H(i,j+1)*(1-f)+H(i+1,j+1)*f)*g
SITES=[(4.820,45.760,.55),(4.858,45.884,.17),(4.722,45.905,.2),(4.829,45.772,.3),(4.765,45.893,.1),(4.875,45.525,.35)]
def boise(X,Y):
    n=.6*noise(X,Y,1.3)+.3*noise(X,Y,.45)+.1*noise(X,Y,.15)
    for lo,la,r in SITES: n=n-.7*np.exp(-((X-wx(lo))**2+(Y-wy(la))**2)/(r*r))
    return n
rivs={}
def zone(z,w,s,e,n,bois=0,fleuves=None,lac=None,q=80):
    qu=q
    x0,x1=int(tx(w,z))//2*2,-(-int(math.ceil(tx(e,z)))//2)*2; y0,y1=int(ty(n,z))//2*2,-(-int(math.ceil(ty(s,z)))//2)*2
    L=[(z,x,y) for y in range(y0,y1) for x in range(x0,x1)]
    with ThreadPoolExecutor(24) as p: T=list(p.map(get,L))
    nx=x1-x0;A=np.vstack([np.hstack(T[i*nx:(i+1)*nx]) for i in range(y1-y0)]);del T
    h=A[...,0]*256+A[...,1]+A[...,2]/256-32768;del A
    g=gaussian_filter(h,.7 if z>10 else .4)
    if not lac: g=np.maximum(g,0)
    k=EX[z];gy,gx=np.gradient(g);nz=1/np.sqrt((gx*k)**2+(gy*k)**2+1);az=math.radians(315);al=math.radians(45)
    sh=np.clip((math.sin(al)*nz+math.cos(al)*nz*k*(gx*math.sin(-az)*1*1+gy*math.cos(az))*1)/math.sin(al),0,1.7)
    C=ramp(ST,np.maximum(h,0))*np.where(sh<1,.45+.55*sh,1+.25*(sh-1))[...,None]
    m=landmask(x0,y0,x1,y1,z,h.shape)[...,None]
    C=C*m+ramp(SST,np.maximum(-h,0))*(1-m)
    if lac:
        W=np.zeros(h.shape,bool)
        for a,b in lac: W|=(h>a)&(h<b)
        lb,c=label(W);sz=np.bincount(lb.ravel());ok=sz>4000;ok[0]=False;W=gaussian_filter(ok[lb].astype(float),1.2)[...,None]
        C=C*(1-W)+np.array([112,184,200])*W
    im=Image.fromarray(np.clip(C,0,255).astype('uint8'));D=ImageDraw.Draw(im,'RGBA');u=2**z*256/4096
    P=lambda lo,la:((tx(lo,z)-x0)*256,(ty(la,z)-y0)*256)
    if fleuves:
        for nom,pts,larg in fleuves:
            st=4;hs=h[::st,::st];bas=np.minimum(gaussian_filter(hs,1),hs);cost=.15+np.clip(bas-np.percentile(bas,1),0,400)**1.6
            chem=[]
            for a,b in zip(pts,pts[1:]):
                pa,pb=[tuple(max(0,min(d-1,int(v/st))) for v,d in zip(P(*q)[::-1],hs.shape)) for q in(a,b)]
                chem+=route_through_array(cost,pa,pb,fully_connected=True,geometric=True)[0]
            c=np.array(chem,float);c=np.stack([gaussian_filter(c[:,i],9,mode='nearest') for i in(1,0)],1)*st
            rivs[nom]=[(x0*256+a,y0*256+b,z) for a,b in c[::6]]
        for nom,pts,larg in fleuves:
            l=[(a/2**(Z-z)-x0*256,b/2**(Z-z)-y0*256) for a,b,Z in rivs[nom]]
            for w_,col in((larg*u*1.5,(66,122,140,255)),(larg*u,(118,190,206,255))):
                D.line(l,fill=col,width=max(2,int(w_)),joint='curve')
                r=w_/2
                for a,b in l: D.ellipse((a-r,b-r,a+r,b+r),fill=col)
    if bois:
        c=.034;ax,ay=x0*4096/2**z,y0*4096/2**z;bx,by=x1*4096/2**z,y1*4096/2**z
        I,J=np.meshgrid(np.arange(math.floor(ax/c),bx/c),np.arange(math.floor(ay/c),by/c))
        H=lambda s:(np.sin(I*12.9898+J*78.233+s)*43758.5453)%1
        X=(I+H(1))*c;Y=(J+H(2))*c;B=boise(X,Y);px=(X-ax)*u;py=(Y-ay)*u
        a=np.asarray(im);ys=np.clip(py.astype(int),0,a.shape[0]-1);xs=np.clip(px.astype(int),0,a.shape[1]-1);eau=(a[ys,xs,2].astype(int)>a[ys,xs,0]+18)
        for r,(la) in ((0,0),):
            pass
        if u>=200:
            for lo,la,R in SITES:                      # champs en lanières autour des lieux
                random.seed(int(lo*1000));cx,cy=(wx(lo)-ax)*u,(wy(la)-ay)*u
                for _ in range(int(46*R/.2)):
                    t=random.random()*6.28;d=(.35+random.random())*R*u*.8;w_,h_=random.uniform(.03,.06)*u,random.uniform(.012,.025)*u;ro=random.choice([.3,.3+1.57,.45])
                    x,y=cx+math.cos(t)*d,cy+math.sin(t)*d
                    if not(0<x<a.shape[1] and 0<y<a.shape[0]) or a[int(y),int(x),2]>int(a[int(y),int(x),0])+18: continue
                    q=[(x+math.cos(ro)*p*w_-math.sin(ro)*o*h_,y+math.sin(ro)*p*w_+math.cos(ro)*o*h_) for p,o in((-1,-1),(1,-1),(1,1),(-1,1))]
                    D.polygon(q,fill=random.choice([(226,196,96,190),(190,190,92,190),(176,140,92,190),(206,206,120,190)]),outline=(120,100,50,120))
        o=np.argsort(py.ravel());s1=H(3).ravel()
        for i in o:
            if eau.ravel()[i] or B.ravel()[i]<.5+.05*(s1[i]-.5): continue
            x,y=px.ravel()[i],py.ravel()[i];r=c*u*(.42+.25*s1[i]);v=int(26*s1[i])
            D.ellipse((x-r*.7,y-r*.2,x+r*1.3,y+r*1.1),fill=(40,50,20,80))
            D.ellipse((x-r,y-r,x+r,y+r),fill=(74+v,104+v,50,255));D.ellipse((x-r*.75,y-r*.85,x+r*.25,y+r*.1),fill=(112+v,142+v,72,255))
    os.makedirs(f'{OUT}/{z}',exist_ok=True);tot=0;noms=[]
    for j in range(0,y1-y0,2):
        for i in range(0,x1-x0,2):
            f=f'{OUT}/{z}/{(x0+i)//2}_{(y0+j)//2}.webp';im.crop((i*256,j*256,i*256+512,j*256+512)).save(f,quality=qu,method=4);tot+=os.path.getsize(f);noms.append(f)
    print(z,im.size,len(noms),tot//1024,'Ko',flush=True)
    b=x0//2,y0//2,x1//2,y1//2
    im.resize((im.width//4,im.height//4)).save(f'out/z{z}_{b[0]}.jpg')
    return [z,*b]
def ecrit(res): json.dump(dict(z=res,riv={k:[[round(a*16/2**Z,3),round(b*16/2**Z,3)] for a,b,Z in v] for k,v in rivs.items()}),open('out/tuiles_%s.json'%sys.argv[1],'w'))
if sys.argv[1]=='a': ecrit([zone(7,-12,29,43,60,q=78)])
if sys.argv[1]=='b': ecrit([zone(9,-6,41,10.5,52,q=78)])
if sys.argv[1]=='c':
    S=('saone',[(4.755,46.14),(4.735,46.0),(4.75,45.9),(4.83,45.80),(4.812,45.765),(4.818,45.735)],.022);R=('rhone',[(5.24,45.80),(5.0,45.82),(4.87,45.79),(4.84,45.75),(4.818,45.735),(4.82,45.6),(4.87,45.525),(4.77,45.41)],.034)
    a=zone(12,4.4,45.42,5.2,46.12,1,[S,R]);b=zone(13,4.62,45.66,4.98,45.99,1,[S,R]) if 0 else None
    rv=dict(rivs)
    ecrit([a])
if sys.argv[1]=='d': ecrit([zone(11,34.95,32.45,35.75,33.0,lac=[(-216,-206)]),zone(11,35.0,31.6,35.45,31.95,lac=[(-460,-400)]),zone(11,12.2,41.6,12.8,42.1),zone(10,6.1,51.3,8.7,52.7)])
