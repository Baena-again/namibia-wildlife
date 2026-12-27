"""Fit the painted landscapes (1024 x 1536) to the app's scenes: open sky for the title, a shorter middle distance, bare ground at the foot.
usage: paisajes.py <folder with <zone>.png> <output folder>"""
import cv2,sys,os,numpy as np
from PIL import Image
# seam: (x, y) line where the lower part starts · lift: rows of water or trees removed · foot: rows cut from the ground
SPEC={'iguazu':dict(seam=[(0,1232),(250,1232),(330,1296),(1024,1296)],lift=205,foot=50)}
H=1600
src,dst=sys.argv[1:3]
for z,q in SPEC.items():
    if not os.path.exists(f'{src}/{z}.png'): continue
    im=cv2.imread(f'{src}/{z}.png').astype(np.float32);h,w=im.shape[:2]
    line=np.interp(np.arange(w),*zip(*q['seam'])) if q.get('seam') else None
    if line is not None:
        up=im[:h-q['lift']];lo=im[q['lift']:];y=np.arange(h-q['lift'])[:,None]
        m=np.clip((y-(line[None]-q['lift'])+14)/28,0,1);m=(m*m*(3-2*m))[...,None].astype(np.float32);im=up*(1-m)+lo*m
    im=im[:im.shape[0]-q.get('foot',0)];n=H-im.shape[0]
    # more sky: carry the top colour upwards, with the grain of the paper
    top=cv2.GaussianBlur(im[:160],(0,0),40);base=np.repeat(top[:1],n,0);g=im[:160]-top;g=np.concatenate([g[::-1],g]*(n//320+2))[-n:]
    if n>0: im=np.concatenate([base+g,im])
    cv2.imwrite('/tmp/_p.png',im.clip(0,255).astype(np.uint8));o=Image.open('/tmp/_p.png').convert('RGB');os.remove('/tmp/_p.png')
    o.save(f'{dst}/{z}.webp',quality=82,method=6);print(z,o.size,os.path.getsize(f'{dst}/{z}.webp')//1024,'KB')
