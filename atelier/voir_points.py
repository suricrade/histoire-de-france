# Dessine les points sur chaque décor, pour vérifier à l'œil. Usage : python3 voir_points.py dossier_de_sortie
import sys
import json
from PIL import Image,ImageDraw,ImageFont
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
D=json.load(open('../data/decors.json'));S=[]
for d,l in D.items():
    im=Image.open(f'../images/l-{d}.webp').convert('RGB');G=ImageDraw.Draw(im)
    for x,y,n,*_ in l:
        X=x*im.width/100;Y=y*im.height/100;G.ellipse([X-9,Y-9,X+9,Y+9],fill='red',outline='white',width=3);G.text((X,Y+10),n,font=f,fill='yellow',stroke_width=3,stroke_fill='black',anchor='ma')
    S.append(im)
for i in range(0,len(S),2):
    m=Image.new('RGB',(1344,768*2));[m.paste(x,(0,768*k)) for k,x in enumerate(S[i:i+2])];m.save(sys.argv[1]+f'/points{i//2}.png')
print(len(S),{k:len(v) for k,v in D.items()})
