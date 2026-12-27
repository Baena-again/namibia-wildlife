"""Fit the painted landscapes (1024 x 1536) to the app's scenes: open sky for the title, a shorter middle distance, bare ground at the foot.
usage: paisajes_pintados.py <folder with <zone>.png> <output folder>"""
import cv2,sys,os,numpy as np
from PIL import Image
# flip: mirror it, so the tall tower leaves room for the title · trees: row where the search for tree tops starts; they move up over the walls
# mast: x0, x1, y1 of a lightning rod to shorten
# behind: place id, x, top, height, haze: a landmark standing behind the trees
# seam: (x, y) line where the lower part starts · lift: rows of water or trees removed · foot: rows cut from the ground
SPEC={'iguazu':dict(seam=[(0,1232),(250,1232),(330,1296),(1024,1296)],lift=205,foot=50),
 'buenos-aires':dict(flip=1,mast=(860,950,62),trees=790,behind=('obelisco',150,262,560,.24),lift=250,foot=60),
 'patagonia':dict(seam=[(0,1244),(1024,1244)],lift=176,foot=54),
 'perito-moreno':dict(foot=170)}
H=1600
src,dst=sys.argv[1:3]
for z,q in SPEC.items():
    if not os.path.exists(f'{src}/{z}.png'): continue
    im=cv2.imread(f'{src}/{z}.png').astype(np.float32);h,w=im.shape[:2]
    if q.get('flip'): im=im[:,::-1].copy()
    if q.get('mast'):
        a,b,c=q['mast'];n=b-a;f=np.clip((c-np.arange(c+16))/16+1,0,1)[:,None,None];e=np.minimum(np.arange(n),np.arange(n)[::-1]).clip(0,10)[None,:,None]/10
        im[:c+16,a:b]=im[:c+16,a:b]*(1-f*e)+im[:c+16,a-n-20:b-n-20]*f*e
    line=np.interp(np.arange(w),*zip(*q['seam'])) if q.get('seam') else None
    if line is not None:
        up=im[:h-q['lift']];lo=im[q['lift']:];y=np.arange(h-q['lift'])[:,None]
        m=np.clip((y-(line[None]-q['lift'])+14)/28,0,1);m=(m*m*(3-2*m))[...,None].astype(np.float32);im=up*(1-m)+lo*m
    if q.get('behind'):
        i,x,y,hh,hz=q['behind'];o=Image.open(f'{dst}/../places/{i}.webp').convert('RGBA');o=o.resize((round(o.width*hh/o.height),hh),Image.LANCZOS)
        o=np.asarray(o).astype(np.float32);a=o[...,3:]/255;c=o[...,2::-1]*(1-hz)+np.median(im[:80,:80],(0,1))*hz
        v=im[y:y+hh,x:x+o.shape[1]];v[:]=v*(1-a)+c*a
    if q.get('trees'):
        b,g,r=cv2.split(cv2.GaussianBlur(im,(0,0),1));k=((g-b>38)&(g>r-4)).astype(np.uint8);k[:q['trees']]=0
        k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((3,3)));n,l,st,_=cv2.connectedComponentsWithStats(k)
        for i in range(1,n):
            if st[i,4]<400: k[l==i]=0
        m=np.maximum.accumulate(k,0).astype(np.float32);m=cv2.GaussianBlur(m,(0,0),.8)[q['lift']:,:,None];im=im[:h-q['lift']]*(1-m)+im[q['lift']:]*m
    im=im[:im.shape[0]-q.get('foot',0)];n=H-im.shape[0]
    # more sky: carry the top colour upwards, with the grain of the paper
    clean=im[:160,:640];clean=np.concatenate([clean,clean[:,::-1]],1)[:,:w] if q.get('mast') else im[:160];top=cv2.GaussianBlur(clean,(0,0),40);base=np.repeat(cv2.GaussianBlur(im[:1],(301,1),0),n,0);g=clean-top;g=np.concatenate([g[::-1],g]*(n//320+2))[-n:]
    if n>0: im=np.concatenate([base+g,im])
    cv2.imwrite('/tmp/_p.png',im.clip(0,255).astype(np.uint8));o=Image.open('/tmp/_p.png').convert('RGB');os.remove('/tmp/_p.png')
    o.save(f'{dst}/{z}.webp',quality=82,method=6);print(z,o.size,os.path.getsize(f'{dst}/{z}.webp')//1024,'KB')
