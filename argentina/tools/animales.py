"""Cut the animals out of the painted plates, with real transparency in fur and feathers.
usage: animales.py <folder with a-<id>.png, enlarged 2x with a 32 px margin> <folder with rough cut-outs> <output folder>"""
import cv2,sys,os,glob,numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
src,rough,dst=sys.argv[1:4]
EL=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
lab=lambda x:cv2.cvtColor((x/255).astype(np.float32),cv2.COLOR_BGR2LAB)
# white plumage on cream paper: the rough outline decides, not the colour
WHITE={'black-necked-swan','upland-goose','andean-condor','black-chested-buzzard-eagle'}
# pale feet: no ground shadow removal by colour
PALE={'guanaco','jaguar','ocelot','culpeo-fox','south-american-grey-fox','puma','lesser-rhea','southern-lapwing','lowland-tapir'}
# sixth plate: painted without ground shadow
CLEAN={'torrent-duck','black-horned-capuchin','hilaires-turtle','red-brocket','south-andean-huemul','plush-crested-jay'}
SPECKS={'plush-crested-jay':[(300,695,370,730)],'torrent-duck':[(335,745,395,775)],'black-horned-capuchin':[(190,390,280,500),(480,520,530,680),(560,380,680,520)]}
def go(f):
    n=os.path.basename(f)[2:-4];F=cv2.imread(f).astype(np.float32);h,w=F.shape[:2]
    r=cv2.imread(f'{rough}/{n}.webp',-1)[...,3];g=np.zeros((h,w),np.uint8);g[32:32+2*r.shape[0],32:32+2*r.shape[1]]=cv2.resize(r,None,fx=2,fy=2)
    guard=cv2.dilate((g>60).astype(np.uint8),EL(16))          # keeps the neighbours on the plate out
    ring=(guard==0)&(cv2.dilate(guard,EL(12))>0);px=F[ring];B=np.median(px[px.min(1)>225],0)
    D=np.linalg.norm(lab(F)-lab(B.reshape(1,1,3)),axis=2);Ds=np.linalg.norm(lab(cv2.GaussianBlur(F,(0,0),1))-lab(B.reshape(1,1,3)),axis=2)
    ink=cv2.morphologyEx(((Ds>5)&(guard>0)).astype(np.uint8),cv2.MORPH_CLOSE,EL(2))
    p=cv2.copyMakeBorder(ink,1,1,1,1,cv2.BORDER_CONSTANT);cv2.floodFill(p,None,(0,0),2);s=(p[1:-1,1:-1]!=2).astype(np.uint8)
    # paper enclosed between legs and tail
    pap=cv2.morphologyEx((Ds<3).astype(np.uint8),cv2.MORPH_OPEN,EL(4))*s;k,l,st,_=cv2.connectedComponentsWithStats(pap)
    for i in range(1,k):
        if st[i,4]>700 and (g[l==i]<128).mean()>.5: s[cv2.dilate((l==i).astype(np.uint8),EL(2))>0]=0
    if n in WHITE|{'red-crested-cardinal','guanaco'}: s=s|cv2.erode((g>128).astype(np.uint8),EL(3 if n!='guanaco' else 5))
    else:
        pap=cv2.morphologyEx((Ds<7).astype(np.uint8),cv2.MORPH_OPEN,EL(2))*s;k,l,st,ce=cv2.connectedComponentsWithStats(pap)
        for i in range(1,k):
            # only small gaps between legs, never white plumage or a belly
            if n=='red-crested-cardinal' or n=='magellanic-woodpecker' and ce[i][1]<h*.85: continue
            if n=='ingrams-squirrel' and ce[i][0]<w*.6: continue
            if n in CLEAN:
                if st[i,4]>12 and ce[i][1]>h*.5 and not(n=='plush-crested-jay' and ce[i][0]>w*.6) and (Ds[l==i]<5).mean()>.2: s[cv2.dilate((l==i).astype(np.uint8),EL(2))>0]=0
                continue
            if st[i,4]>60 and ce[i][1]>h*(.1 if n=='ingrams-squirrel' and ce[i][0]>w*.6 else .5) and (Ds[l==i]<5).mean()>.35: s[cv2.dilate((l==i).astype(np.uint8),EL(1))>0]=0
    # soft ground shadow: pale, colourless, below the animal
    L=lab(F);s_op=cv2.morphologyEx(s,cv2.MORPH_OPEN,EL(3));k,l,st,_=cv2.connectedComponentsWithStats(s_op)
    body=(l==1+st[1:,4].argmax());low=np.zeros((h,w),bool);low[int(h*(.55 if n=='black-and-white-tegu' else .72)):]=1
    shade=low&(D<24)&(L[...,0]>74)&(g<200)
    if n in('red-crested-cardinal','chilean-flamingo','ingrams-squirrel'): low[:int(h*.86)]=0;shade&=low
    if n in PALE or n in WHITE:
        low[:]=False;foot=np.flatnonzero((g>128).any(1))[-1];low[foot-int(h*(.075 if n in WHITE else .1 if n=='jaguar' else .045)):]=True
        sat=cv2.GaussianBlur(F.max(2)-F.min(2),(0,0),1);tex=cv2.GaussianBlur(abs(L[...,0]-cv2.GaussianBlur(L[...,0],(0,0),3)),(0,0),3)
        sh=low&(D<34)&(L[...,0]>66)&(sat<42)&(tex<2.2);shade=cv2.morphologyEx(sh.astype(np.uint8),cv2.MORPH_OPEN,EL(2))>0;s[low&(Ds<7)]=0
    elif 1:
        flat=low&(D<30)&(L[...,0]>70)&(abs(L[...,1])<8)&(L[...,2]<16);shade|=cv2.morphologyEx(flat.astype(np.uint8),cv2.MORPH_OPEN,EL(4))>0
    if n in CLEAN: shade[:]=0
    if n=='hilaires-turtle':                                    # white tips of the barbels
        b=np.zeros((h,w),np.uint8)
        for p in ([(125,750),(164,755),(152,800),(149,842),(134,885),(119,904),(104,895),(104,858),(107,810)],[(197,755),(238,758),(235,810),(232,870),(228,903),(215,920),(201,910),(195,870),(196,810)]):
            cv2.fillPoly(b,[((np.array(p)-(0,460))/2.2+32).astype(np.int32)],1)
        s|=b
    s[shade]=0
    if n in('black-necked-swan','upland-goose'): s=cv2.erode(cv2.morphologyEx(s,cv2.MORPH_OPEN,EL(3)),EL(2))
    s=cv2.morphologyEx(s,cv2.MORPH_OPEN,EL(1));k,l,st,_=cv2.connectedComponentsWithStats(s);s=(l==1+st[1:,4].argmax()).astype(np.uint8)
    inside=cv2.distanceTransform(s,cv2.DIST_L2,5)
    core=((inside>(28 if n=='ingrams-squirrel' else 13))|((inside>4)&(D>38))).astype(np.uint8)
    # coat colour carried outwards from the solid part
    dist,lb=cv2.distanceTransformWithLabels(1-core,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    sm=cv2.GaussianBlur(F*core[...,None],(0,0),3)/np.maximum(cv2.GaussianBlur(core.astype(np.float32),(0,0),3),1e-3)[...,None]
    pos=np.zeros((lb.max()+1,2),np.int32);yy,xx=np.nonzero(core);pos[lb[yy,xx]]=np.c_[yy,xx];near=pos[lb];C=cv2.GaussianBlur(sm[near[...,0],near[...,1]],(0,0),2)
    v=C-B;vv=(v*v).sum(2);a=np.clip(((F-B)*v).sum(2)/np.maximum(vv,1)*1.18-.06,0,1)
    geo=np.clip(cv2.GaussianBlur(cv2.erode(s,EL(1)).astype(np.float32),(0,0),1.1)*1.25-.1,0,1)
    t=np.clip((np.sqrt(vv)-55)/60,0,1);t=t*(n not in ('black-necked-swan','upland-goose'));t=cv2.GaussianBlur(t.astype(np.float32),(0,0),4)   # pale coats: trust the outline instead
    if n=='hilaires-turtle': t[cv2.GaussianBlur(b.astype(np.float32),(0,0),2)>.3]=0
    band=(core==0);reach=cv2.dilate(s,EL(3))
    al=np.where(band,(t*a+(1-t)*geo)*reach,1.);al=np.minimum(al,np.clip(cv2.GaussianBlur(reach.astype(np.float32),(0,0),1.2)*1.3-.1,0,1))
    q=np.maximum(al,.05)[...,None];col=np.where((band*t>.02)[...,None],np.clip((F-B*(1-q))/q,0,255),F);col=np.where((al<.35)[...,None]&(t[...,None]>.5),C,col)
    if n in SPECKS:                                             # last crumbs of paper between toes and in the armpits
        m=np.zeros((h,w),np.float32)
        for x0,y0,x1,y1 in SPECKS[n]: m[32+y0:32+y1,32+x0:32+x1]=1
        al=al*(1-m*cv2.GaussianBlur(cv2.dilate(((L[...,0]>80)&(D<20)).astype(np.uint8),EL(1)).astype(np.float32),(0,0),.7))
    # pale scales and feathers taken for paper: close every small hole that is not a gap between legs
    hp=np.pad((al<.5).astype(np.uint8),1,constant_values=1);cv2.floodFill(hp,None,(0,0),2);k,l,st,ce=cv2.connectedComponentsWithStats((hp[1:-1,1:-1]==1).astype(np.uint8))
    for i in range(1,k):
        if st[i,4]<420 and not(np.median(Ds[l==i])<4.5 and ce[i][1]>h*.72): z=cv2.dilate((l==i).astype(np.uint8),EL(2))>0;al[z]=1;col[z]=F[z]
    # loose ground shadow: soft patches under the feet that hang from nothing solid
    solid=cv2.dilate(cv2.morphologyEx((al>.9).astype(np.uint8),cv2.MORPH_OPEN,EL(2)),EL(3));low2=np.zeros((h,w),bool);low2[int(h*.85):]=1;al=np.where(low2&(solid==0),0,al)
    al[al<.04]=0;k,l,st,_=cv2.connectedComponentsWithStats((al>.1).astype(np.uint8));m=1+st[1:,4].argmax();al[(l!=m)&(cv2.dilate((l==m).astype(np.uint8),EL(3))==0)]=0
    Y=np.flatnonzero((al>.1).any(1));X=np.flatnonzero((al>.1).any(0));o=np.dstack([col[...,::-1],al*255]).clip(0,255).astype(np.uint8)[Y[0]:Y[-1]+1,X[0]:X[-1]+1]
    Image.fromarray(o).save(f'{dst}/{n}.webp',quality=84,method=6);return n,o.shape,(o.shape[0]/2-r.shape[0],o.shape[1]/2-r.shape[1])
if __name__=='__main__':
    os.makedirs(dst,exist_ok=True)
    with ProcessPoolExecutor(3) as e:
        for x in e.map(go,sorted(glob.glob(src+'/a-*.png'))): print(*x)
