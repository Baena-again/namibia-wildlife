"""Cut the buildings out of a painted plate. usage: edificios.py plate id[:xscale] ... (left to right)"""
import cv2,os,sys,numpy as np
os.makedirs("cut",exist_ok=True)
im=cv2.imread(sys.argv[1]);H,W=im.shape[:2]
bg=np.median(im[:12].reshape(-1,3),0)
lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32);d=np.linalg.norm(lab-np.median(lab[:12].reshape(-1,3),0),axis=2)
ink=(d>30).astype(np.uint8)
# columns with ink separate the buildings
col=cv2.dilate((ink.sum(0)>0).astype(np.uint8).reshape(1,-1),np.ones((1,31),np.uint8)).ravel()
e=np.flatnonzero(np.diff(np.r_[0,col,0]));runs=[(a,b) for a,b in zip(e[::2],e[1::2]) if b-a>60];print(runs)
for (a,b),spec in zip(runs,sys.argv[2:]):
    n,_,xs=spec.partition(':');a=max(0,a-40);b=min(W,b+40)
    c=im[:,a:b];m=ink[:,a:b].copy();h,w=m.shape
    # everything the outside can reach through pale pixels is background
    closed=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));p=cv2.copyMakeBorder(closed,1,1,1,1,cv2.BORDER_CONSTANT)
    f=p.copy();cv2.floodFill(f,None,(0,0),2);s=(f[1:-1,1:-1]!=2).astype(np.uint8)
    k,l,st,_=cv2.connectedComponentsWithStats(s);s=(l==1+st[1:,4].argmax()).astype(np.uint8)
    # ground shadow: rows at the foot that stick out beyond the walls just above
    ys=np.flatnonzero(s.any(1));y1=ys[-1];ref=int(y1-(y1-ys[0])*.07);r=np.flatnonzero(s[ref]);s[ref:,:max(0,r[0]-5)]=0;s[ref:,r[-1]+6:]=0
    al=cv2.GaussianBlur(cv2.erode(s,np.ones((2,2),np.uint8)).astype(np.float32),(0,0),.7)
    ys=np.flatnonzero(s.any(1));xs_=np.flatnonzero(s.any(0));sl=(slice(max(0,ys[0]-3),ys[-1]+4),slice(max(0,xs_[0]-3),xs_[-1]+4))
    o=np.dstack([c,al*255]).astype(np.uint8)[sl]
    if xs:o=cv2.resize(o,(int(o.shape[1]*float(xs)),o.shape[0]),interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'cut/{n}.png',o);print(n,o.shape)
