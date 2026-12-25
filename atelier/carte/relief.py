import numpy as np,math,os,sys,subprocess
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
def tx(lon,z): return (lon+180)/360*2**z
def ty(lat,z): r=math.radians(lat); return (1-math.asinh(math.tan(r))/math.pi)/2*2**z
def get(a):
    z,x,y=a; f=f"tiles/{z}_{x}_{y}.png"
    if not os.path.exists(f) or os.path.getsize(f)<100:
        subprocess.run(["curl","-sS","--retry","3","-o",f,f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],check=True)
    return np.asarray(Image.open(f).convert("RGB")).astype(float)
def build(name,z,w,s,e,n,ex,q):
    x0,x1=int(tx(w,z)),math.ceil(tx(e,z)); y0,y1=int(ty(n,z)),math.ceil(ty(s,z))
    x1=min(x1,2**z);y1=min(y1,2**z);y0=max(y0,0)
    L=[(z,x,y) for y in range(y0,y1) for x in range(x0,x1)]
    with ThreadPoolExecutor(16) as p: T=list(p.map(get,L))
    nx=x1-x0; A=np.vstack([np.hstack(T[i*nx:(i+1)*nx]) for i in range(y1-y0)])
    h=A[...,0]*256+A[...,1]+A[...,2]/256-32768
    hh=np.maximum(h,0)
    gy,gx=np.gradient(hh); k=ex; nz=1/np.sqrt((gx*k)**2+(gy*k)**2+1)
    az=math.radians(315); alt=math.radians(45)
    sh=(math.sin(alt)*nz+math.cos(alt)*nz*k*(-gx*math.sin(az)*1+gy*math.cos(az)*1)*1)
    sh=np.clip(sh/math.sin(alt),0,1.7)
    st=[(0,(214,226,170)),(150,(232,232,178)),(400,(243,226,160)),(900,(226,190,120)),(1700,(190,146,96)),(2600,(214,200,188)),(3600,(250,250,250)),(9000,(255,255,255))]
    xs=[a for a,_ in st]; C=np.stack([np.interp(hh,xs,[c[i] for _,c in st]) for i in range(3)],-1)
    s2=np.where(sh<1,.45+.55*sh,1+.25*(sh-1))[...,None]
    im=Image.fromarray(np.clip(C*s2,0,255).astype('uint8'))
    im.save(f"out/{name}.jpg",quality=q,optimize=True,progressive=True)
    W=4096; t=W/2**z; print(name,im.size,os.path.getsize(f"out/{name}.jpg")//1024,"KB box",[x0*t,y0*t,(x1-x0)*t,(y1-y0)*t])
build("relief-monde",3,-180,-60,180,80,.0012,80)
build("relief-europe",6,-12,29,47,60,.006,80)
build("relief-france",8,-6,41,10.5,52,.018,82)
