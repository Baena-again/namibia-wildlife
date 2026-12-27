"""Cut the animals out of the painted plates, with real transparency in fur and feathers.
usage: animales.py <folder with a-<id>.png, enlarged 2x with a 32 px margin> <folder with rough cut-outs> <output folder> [<folder with outlines a-<id>.png>]
The outlines (animal white or opaque, ground shadow left out) repair bitten legs, see-through beaks and antlers and leftover shadow.
They come from the npm package @imgly/background-removal-node 1.4.5, run over the first folder:
  segmentForeground(blob,{model:'medium',output:{format:'image/png',quality:1}})"""
import cv2,sys,os,glob,numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
src,rough,dst=sys.argv[1:4];lines=sys.argv[4] if len(sys.argv)>4 else None
EL=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
lab=lambda x:cv2.cvtColor((x/255).astype(np.float32),cv2.COLOR_BGR2LAB)
# white plumage on cream paper: the rough outline decides, not the colour
WHITE={'black-necked-swan','upland-goose','andean-condor','black-chested-buzzard-eagle'}
# pale feet: no ground shadow removal by colour
PALE={'guanaco','jaguar','ocelot','culpeo-fox','south-american-grey-fox','puma','lesser-rhea','southern-lapwing','lowland-tapir'}
# sixth plate: painted without ground shadow
CLEAN={'torrent-duck','black-horned-capuchin','hilaires-turtle','red-brocket','south-andean-huemul','plush-crested-jay'}
SPECKS={'plush-crested-jay':[(300,695,370,730)],'torrent-duck':[(335,745,395,775)],'black-horned-capuchin':[(190,390,280,500),(480,520,530,680),(560,380,680,520)]}
# long dark fur and ragged feathers (x0,y0,x1,y1 as a share of the drawing): there the hair by hair matte stays, elsewhere the outline rules
HAIR={'azaras-agouti':[(0,0,1,.7)],'andean-condor':[(0,.33,1,.8)],'anhinga':[(0,.4,1,.87)],'black-horned-capuchin':[(0,0,1,.88)],'collared-peccary':[(0,0,1,.72)],
'coypu':[(.12,0,1,.79)],'crab-eating-fox':[(.24,0,1,.6),(.8,.5,1,1)],'culpeo-fox':[(.24,0,1,.55),(.72,.5,1,1)],'south-american-grey-fox':[(.28,.2,1,.5),(.74,.45,1,1)],
'brazilian-guinea-pig':[(0,0,1,.8)],'capybara':[(0,0,1,.75)],'ingrams-squirrel':[(.44,0,1,.9),(.2,.2,.5,.4)],'south-american-coati':[(.3,0,1,.9)],'lowland-tapir':[(.2,0,1,.12)],
'guanaco':[(.2,.1,1,.55)],'ocelot':[(.85,.2,1,1)],'red-brocket':[(0,.3,1,.65)],'plush-crested-jay':[(0,0,.4,.2)],'torrent-duck':[(.15,0,.5,.2)],'magellanic-woodpecker':[(0,.25,1,.8)]}
LONG={'ingrams-squirrel':30}                                       # depth in px of the long loose hair of a tail
# paper or ground shadow shut in between toes and legs: one point inside each (pixels of the finished drawing)
GAPS={'ingrams-squirrel':[(410,664),(436,658),(470,650)],'great-kiskadee':[(371,614),(403,620),(305,623)],'toco-toucan':[(527,604),(445,611)],'rufous-hornero':[(365,595),(308,596),(381,599)],'monk-parakeet':[(221,612),(200,614),(338,612)],'andean-condor':[(264,756)],
'plush-crested-jay':[(344,711)],'magellanic-woodpecker':[(222,753)],'black-chested-buzzard-eagle':[(293,723)],'red-crested-cardinal':[(266,676)],'upland-goose':[(223,552)],'black-necked-swan':[(239,550)],'torrent-duck':[(364,764)],'chilean-flamingo':[(225,586)]}
KEEP={'black-horned-capuchin'}                                    # already clean after the first pass
def refine(n,F,B,al,col,box):
    """second pass over the finished cut: only pixels of the plate come back, nothing is painted"""
    N=cv2.imread(f'{lines}/a-{n}.png',-1);N=(N[...,3] if N[...,3].min()<250 else N[...,0]).astype(np.float32)/255;h,w=N.shape
    D=np.linalg.norm(lab(cv2.GaussianBlur(F,(0,0),.7))-lab(B.reshape(1,1,3)),axis=2)
    if n=='torrent-duck': y,x=box[0]+690,box[1]+180;N[y:,x:x+350]=np.maximum(N[y:,x:x+350],np.clip((D[y:,x:x+350]-5)/5,0,1))      # grey webs
    k,l,st,_=cv2.connectedComponentsWithStats((N>.5).astype(np.uint8));s=(l==1+st[1:,4].argmax()).astype(np.uint8);d=cv2.distanceTransform(s,cv2.DIST_L2,5)
    def coat(core,g):                                            # colour of the solid part carried outwards, and how far it is from the paper
        _,lb=cv2.distanceTransformWithLabels(1-core,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
        sm=cv2.GaussianBlur(F*core[...,None],(0,0),g)/np.maximum(cv2.GaussianBlur(core.astype(np.float32),(0,0),g),1e-3)[...,None]
        pos=np.zeros((lb.max()+1,2),np.int32);yy,xx=np.nonzero(core);pos[lb[yy,xx]]=np.c_[yy,xx];nr=pos[lb]
        C=cv2.GaussianBlur(sm[nr[...,0],nr[...,1]],(0,0),1.5);v=C-B;vv=(v*v).sum(2)
        return C,np.clip(((F-B)*v).sum(2)/np.maximum(vv,1)*1.15-.05,0,1),cv2.GaussianBlur(np.clip((np.sqrt(vv)-55)/60,0,1).astype(np.float32),(0,0),3)
    core=(d>4).astype(np.uint8)
    core|=((d>=cv2.dilate(d,EL(1)))&(d>1.2)&(cv2.dilate(core,EL(6))==0)).astype(np.uint8)      # claws and beaks: their own middle line
    C,a,t=coat(core,2)
    new=t*a*np.clip(N/.35,0,1)+(1-t)*np.clip((N-.45)/.5,0,1)
    new=np.maximum(new,np.clip((d-1.5)/2.5,0,1)*np.clip((D-4)/6,0,1));new[d>4]=1
    q=np.maximum(new,.05)[...,None];ncol=np.where(((new<.98)&(new>.02))[...,None],np.clip((F-B*(1-q))/q,0,255),F);ncol=np.where((new<.35)[...,None],C,ncol)
    if n in HAIR:
        z=np.zeros((h,w),np.float32);y0,x0,bh,bw=box
        for a0,b0,a1,b1 in HAIR[n]: z[max(0,y0+int(b0*bh)-(32 if b0==0 else 0)):y0+int(b1*bh)+(32 if b1==1 else 0),max(0,x0+int(a0*bw)-(32 if a0==0 else 0)):x0+int(a1*bw)+(32 if a1==1 else 0)]=1
        r=LONG.get(n,14);Cw,aw,tw=coat((d>r).astype(np.uint8),4)
        old=al.copy();ocol=col.copy()
        pap=np.clip((D-4)/7,0,1)*1.                              # paper caught between hairs goes, pale hair stays
        m=(d<14)&(old>.9);old[m]=np.minimum(old,pap)[m];m&=old<.9;ocol[m]=Cw[m]
        if n in LONG:                                            # every hair by its own colour
            keep,kc=old,ocol;old=np.where(d>r,1,aw*np.clip((N-.02)/.1,0,1)).astype(np.float32);q=np.maximum(old,.05)[...,None];ocol=np.where((old<.98)[...,None],np.clip((F-B*(1-q))/q,0,255),F);ocol=np.where((old<.35)[...,None],Cw,ocol)
            body=np.arange(w)<box[1]+.44*box[3];old=np.where(body,keep,old);ocol=np.where(body[:,None],kc,ocol)
        old*=cv2.dilate((N>.12).astype(np.uint8),EL(3))
        up=np.clip((d-5)/3,0,1)*np.clip((D-(30 if n in LONG else 12))/8,0,1);ocol=np.where((up>old)[...,None],F,ocol);old=np.maximum(old,up);old[d>r]=1;ocol[d>r]=F[d>r]
        k=cv2.GaussianBlur(z,(0,0),5)*tw;kk=k[...,None];mix=k*old+(1-k)*new
        ncol=(ocol*(k*old)[...,None]+ncol*((1-k)*new)[...,None])/np.maximum(mix,1e-3)[...,None];new=mix
    if n in GAPS:
        L=lab(F);e=n in ('black-chested-buzzard-eagle','upland-goose','ingrams-squirrel');g=(D<(48 if e else 27))&(L[...,0]>(50 if e else 62))&(abs(L[...,1])<9)&(L[...,2]<(22 if e else 18));k,l=cv2.connectedComponents(g.astype(np.uint8),connectivity=4);hole=np.zeros((h,w),np.uint8);yy,xx=np.nonzero(g)
        for px_,py in GAPS[n]:
            j=((yy-box[0]-py)**2+(xx-box[1]-px_)**2).argmin();c=l[yy[j],xx[j]];y0,x0=max(0,yy[j]-14),max(0,xx[j]-34);hole[y0:y0+28,x0:x0+68]|=(l[y0:y0+28,x0:x0+68]==c).astype(np.uint8)
        new=new*(1-np.clip(cv2.GaussianBlur(cv2.dilate(hole,EL(1)).astype(np.float32),(0,0),.7)*1.1,0,1))
    if n in ('coypu','ocelot'): new[:,:box[1]+8]*=np.clip((np.arange(box[1]+8)-box[1])/8,0,1)              # whiskers longer than the frame fade out
    new[new<.04]=0;k,l,st,_=cv2.connectedComponentsWithStats((new>.1).astype(np.uint8));m=1+st[1:,4].argmax();new[(l!=m)&((l>0)|(cv2.dilate((l==m).astype(np.uint8),EL(3))==0))]=0
    # tips cut off by the old frame: fit the whole drawing into the same frame (about one per cent smaller)
    y0,x0,bh,bw=box;Y=np.flatnonzero((new>.3).any(1));X=np.flatnonzero((new>.3).any(0));t0,b0,l0,r0=min(Y[0],y0),max(Y[-1]+1,y0+bh),min(X[0],x0),max(X[-1]+1,x0+bw)
    if n not in ('coypu','ocelot') and max(y0-t0,b0-y0-bh,x0-l0,r0-x0-bw)>1:
        k=min(bh/(b0-t0),bw/(r0-l0));M=np.float32([[k,0,x0+(bw-k*(r0-l0))/2-k*l0],[0,k,y0+bh-k*b0]]);wa=lambda x:cv2.warpAffine(x,M,(w,h),flags=cv2.INTER_LANCZOS4)
        p=wa((ncol*new[...,None]).astype(np.float32));new=wa(new.astype(np.float32)).clip(0,1);new[new>.98]=1;ncol=p/np.maximum(new,1e-3)[...,None];print(n,'fitted',round(k,4))
    return new,ncol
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
    Y=np.flatnonzero((al>.1).any(1));X=np.flatnonzero((al>.1).any(0))
    if lines and n not in KEEP: al,col=refine(n,F,B,al,col,(Y[0],X[0],Y[-1]+1-Y[0],X[-1]+1-X[0]))      # same size and framing as before
    o=np.dstack([col[...,::-1],al*255]).clip(0,255).astype(np.uint8)[Y[0]:Y[-1]+1,X[0]:X[-1]+1]
    Image.fromarray(o).save(f'{dst}/{n}.webp',quality=84,method=6);return n,o.shape,(o.shape[0]/2-r.shape[0],o.shape[1]/2-r.shape[1])
if __name__=='__main__':
    os.makedirs(dst,exist_ok=True)
    with ProcessPoolExecutor(3) as e:
        for x in e.map(go,sorted(glob.glob(src+'/a-*.png'))): print(*x)
