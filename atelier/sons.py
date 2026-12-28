"""Fabrique les boucles de sons/ à partir des enregistrements libres listés dans credits.txt.
Usage : python3 sons.py DOSSIER_DES_WAV   (fichiers NUMERO.wav, banque FSD50K)
Chaque boucle se raccorde à elle-même : la fin se fond dans le début. Le tour en secondes va dans son.js."""
import subprocess,sys,os,re,numpy as np
SR=32000;D=sys.argv[1]
def lis(i,hp=60):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','%s/%s.wav'%(D,i),'-ac','1','-ar',str(SR),'-af','highpass=f=%d,highpass=f=%d'%(hp,hp),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float)
    return a[int(.3*SR):-int(.3*SR)]
def boucle(a,f=1.6):
    n=int(f*SR);L=len(a)-n;t=np.linspace(0,np.pi/2,n);y=a[:L].copy();y[:n]=a[:n]*np.sin(t)+a[L:]*np.cos(t);return y
niv=lambda a,db:a*10**(db/20)/np.sqrt((a**2).mean())
def pose(L,a,quand):
    y=np.zeros(L)
    for s,v in quand:
        k=(int(s*SR)+np.arange(len(a)))%L;y[k]+=a*v
    return y
pluie=boucle(lis('387225'));feu=boucle(lis('418274',90));riv=boucle(lis('411844'))
tour=lambda a,n:np.tile(a,n//len(a)+1)[:n]
orage=boucle(lis('237725',40));marteau=boucle(lis('420102')[:int(15.5*SR)],1)
B={'feu':niv(feu,-26),'pluie':niv(pluie,-26),'riviere':niv(riv,-26),'nuit':niv(boucle(lis('20127',200)),-30),'oiseaux':niv(boucle(lis('346933',150)),-28),'mer':niv(boucle(lis('392078')),-25),'vent':niv(boucle(lis('333900')),-25),'foule':niv(boucle(lis('260123',90)),-28)}
B['orage']=niv(orage,-24)+niv(boucle(lis('387225')[:len(orage)+int(1.6*SR)]),-29)
B['marteau']=niv(marteau,-31)+niv(boucle(lis('418274',90)[:len(marteau)+int(1.6*SR)]),-33)
g=lis('249806',150);n=int(.02*SR);g[:n]*=np.linspace(0,1,n);g[-n:]*=np.linspace(1,0,n)
B['gouttes']=niv(pose(len(riv),g,[(0,1),(4.7,.5),(8.9,.8),(13.1,.4),(17.6,.9)]),-31)+niv(riv,-40)
os.makedirs('../sons',exist_ok=True);T={}
for k,a in B.items():
    m=abs(a).max();a=np.tanh(a/.6)*.6 if m>.6 else a
    T[k]=round(len(a)/SR,4);x=np.concatenate([a,a[:SR]])
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','56k','../sons/%s.mp3'%k],input=x.astype('f4').tobytes(),check=True)
s=open('../son.js').read()
for k,t in T.items(): s,c=re.subn(r'\b%s: \[[\d.]+,'%k,'%s: [%s,'%(k,t),s);assert c==1,k
open('../son.js','w').write(s);print(T)
