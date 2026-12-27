"""Cut the painted landmarks out of their cream paper: smooth edges, no pale rim, paper removed between columns and cables.
usage: edificios.py <folder with t-<id>.png, enlarged 2x> <output folder>"""
import cv2,sys,os,numpy as np
from PIL import Image
# foot: where the ground line is cut · walls: at the foot, left and right limits (drops the ground shadow) · crop: x0,y0,x1,y1 kept
SPEC={
'obelisco':dict(foot=.893,walls=(.28,.70),xs=.62),'casa-rosada':dict(foot=0.979,walls=(0.0308,0.9700)),'teatro-colon':dict(foot=0.978,walls=(0.0424,0.9545)),
'palacio-barolo':dict(foot=0.9812,walls=(0.0626,0.9287)),'congreso':dict(foot=.938,walls=(.04,.962)),'cementerio-recoleta':dict(foot=0.961,walls=(0.0393,0.9607)),
'ateneo-grand-splendid':dict(solid=1,crop=(.07,.075,.93,.885)),'floralis-generica':dict(foot=.925,crop=(.05,0,.95,1),holes=1,leaves=1,fade=.09),
'planetario':dict(foot=.912,crop=(.04,0,.955,1),holes=1,leaves=1,fade=.08),'puente-de-la-mujer':dict(foot=.90,crop=(.04,0,.96,1),cables=1,deck=.655,fade=.09),
'malba':dict(foot=.922,walls=(.026,.976)),'caminito':dict()}
src,dst=sys.argv[1:3];os.makedirs(dst,exist_ok=True)
EL=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
for n,q in SPEC.items():
    im=cv2.imread(f'{src}/t-{n}.png');h,w=im.shape[:2];F=im.astype(np.float32)
    # the paper is not perfectly even: take its colour from the four borders
    B=np.median(np.concatenate([F[:8].reshape(-1,3),F[:h//3,:8].reshape(-1,3),F[:h//3,-8:].reshape(-1,3)]),0)
    lab=lambda x:cv2.cvtColor((x/255).astype(np.float32),cv2.COLOR_BGR2LAB)
    D=np.linalg.norm(lab(cv2.GaussianBlur(F,(0,0),.8))-lab(B.reshape(1,1,3)),axis=2)
    foot=int(h*q.get('foot',1))
    if q.get('solid'): a=np.ones((h,w),np.float32);col=F
    else:
        ink=(D>7).astype(np.uint8);ink=cv2.morphologyEx(ink,cv2.MORPH_CLOSE,EL(2))
        k,l,st,_=cv2.connectedComponentsWithStats(ink);ink=(l==1+st[1:,4].argmax()).astype(np.uint8)
        if q.get('deck'): y=int(h*q['deck']);ink[y:foot,int(w*.02):int(w*.98)]=1
        p=cv2.copyMakeBorder(ink,1,1,1,1,cv2.BORDER_CONSTANT);cv2.floodFill(p,None,(0,0),2);s=(p[1:-1,1:-1]!=2).astype(np.uint8)
        if q.get('holes') or q.get('cables'):
            pap=cv2.morphologyEx((D<4.5).astype(np.uint8),cv2.MORPH_OPEN,EL(2))*s
            k,l,st,_=cv2.connectedComponentsWithStats(pap)
            if q.get('holes'):
                # paper is plain; pale stone and metal have grain
                for i in range(1,k):
                    if st[i,4]>150: s[cv2.dilate((l==i).astype(np.uint8),EL(1))>0]=0
        if q.get('walls'):
            t=foot-int(h*.07);x0,x1=(int(w*v) for v in q['walls']);s[t:,:x0]=0;s[t:,x1:]=0
        s=cv2.morphologyEx(s,cv2.MORPH_OPEN,EL(1))
        # colour: near the edge use the colour a few pixels inside, so no paper is left in it
        core=cv2.erode(s,EL(3));band=((cv2.dilate(s,EL(2))>0)&(core==0)).astype(np.uint8)
        inn=cv2.inpaint(im,(1-core)*cv2.dilate(band,EL(2)),3,cv2.INPAINT_TELEA).astype(np.float32)
        geo=cv2.GaussianBlur(cv2.erode(s,EL(1)).astype(np.float32),(0,0),1.1)
        # keep the drawn outline; replace only pixels paler than the inside
        lum=lambda x:x@np.array([.114,.587,.299],np.float32)
        t=np.clip((lum(F)-lum(inn))/14,0,1)*band;t=cv2.GaussianBlur(t,(0,0),.7)[...,None]
        col=F*(1-t)+inn*t;a=np.clip(geo*1.25-.1,0,1)
        if q.get('leaves'):
            # specks of paper between leaves: paint them with the leaves around
            L=lab(F);leaf=((L[...,1]<-4)&(L[...,2]>10)).astype(np.float32)
            sp=((D<26)&(L[...,0]>78)&(cv2.GaussianBlur(leaf,(0,0),7)>.42)&(s>0)).astype(np.uint8)
            fix=cv2.inpaint(col.clip(0,255).astype(np.uint8),cv2.dilate(sp,EL(2)),3,cv2.INPAINT_TELEA).astype(np.float32)
            m=cv2.GaussianBlur(cv2.dilate(sp,EL(1)).astype(np.float32),(0,0),.8)[...,None];col=col*(1-m)+fix*m
        if q.get('cables'):
            # sky between mast and deck: a cable is a thin grey line, its strength is its opacity
            hole=max(range(1,k),key=lambda i:st[i,4] if st[i,0]>w*.3 else 0)
            tri=np.array([[.76,.03],[.44,.60],[.45,.625],[.80,.625],[.815,.55],[.815,.335]])*[w,h]
            m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[tri.astype(np.int32)],1)
            sky=(cv2.morphologyEx((D<9).astype(np.uint8),cv2.MORPH_CLOSE,EL(5))*m)
            k2,l2,s2,_=cv2.connectedComponentsWithStats(sky);sky=(l2==1+s2[1:,4].argmax()).astype(np.float32)
            sky=cv2.GaussianBlur(sky,(0,0),.8);dk=lum(B.reshape(1,1,3))-lum(F)
            # houses on the horizon are not cables: keep them painted
            solid=cv2.morphologyEx(((dk>9)|(D>7)).astype(np.uint8),cv2.MORPH_OPEN,EL(3));solid[:int(h*.50)]=0
            solid=cv2.GaussianBlur(cv2.dilate(solid,EL(2)).astype(np.float32),(0,0),.8);sky=sky*(1-solid);line=np.clip((dk-1.5)/20,0,1)
            a=a*(1-sky)+np.minimum(a,1)*0+sky*line;g=np.array([120,118,116],np.float32);sk=sky[...,None];col=col*(1-sk)+g*sk
    if q.get('fade'):
        cx0,_,cx1,_=q['crop'];u=np.arange(w)/w;f=np.clip(np.minimum(u-cx0,cx1-u)/q['fade'],0,1);a=a*(f*f*(3-2*f))[None].astype(np.float32)
        if n=='puente-de-la-mujer': v=np.clip((foot/h-np.arange(h)/h)/.07,0,1);a=a*(v*v*(3-2*v))[:,None].astype(np.float32)
    x0,y0,x1,y1=q.get('crop',(0,0,1,1));o=np.dstack([col[...,::-1],a*255]).clip(0,255).astype(np.uint8)[int(h*y0):min(foot,int(h*y1)),int(w*x0):int(w*x1)]
    Y=np.flatnonzero((o[...,3]>20).any(1));X=np.flatnonzero((o[...,3]>20).any(0));o=o[Y[0]:Y[-1]+1,X[0]:X[-1]+1]
    i=Image.fromarray(o)
    if q.get('xs'): i=i.resize((int(i.width*q['xs']),i.height),Image.LANCZOS)
    i.thumbnail((1200,1200),Image.LANCZOS);i.save(f'{dst}/{n}.webp',quality=86,method=6);print(n,i.size,os.path.getsize(f'{dst}/{n}.webp')//1024,'KB')
