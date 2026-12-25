# Range une image fabriquée. Usage : python3 images.py source.png nom   (nom : l-frene, l-lyon-nuit, s-1d-0)
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB');im.save('../images/%s.webp'%sys.argv[2],quality=80,method=6)
