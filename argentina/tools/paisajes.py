import random,math
W,H=1200,560
def P(pts,c,extra=''): return f'<path class="{c}" {extra}d="M'+' '.join(f'{x:.0f} {y:.0f}' for x,y in pts)+'Z"/>'
def smooth(pts,c):
    d=f'M{pts[0][0]:.0f} {pts[0][1]:.0f}'
    for (a,b),(e,f) in zip(pts,pts[1:]): m=(a+e)/2; d+=f'C{m:.0f} {b:.0f} {m:.0f} {f:.0f} {e:.0f} {f:.0f}'
    return f'<path class="{c}" d="{d}L{W} {H} 0 {H}Z"/>'
def hills(y,amp,step,c,seed):
    r=random.Random(seed);n=W//step+1
    return smooth([(i*W/n,y+r.uniform(-amp,amp)) for i in range(n+1)],c)
def canopy(y,amp,rad,c,seed,x0=0,x1=W,bottom=H,f=None):
    r=random.Random(seed);x=x0;d=f'M{x0} {bottom}V{y}'
    while x<x1:
        w=r.uniform(.7,1.4)*rad;ny=(f(x+w) if f else y)+r.uniform(-amp,amp);d+=f'Q{x+w*.1:.0f} {ny-w*.75:.0f} {x+w*.5:.0f} {ny-w*.62:.0f}T{x+w:.0f} {ny:.0f}';x+=w
    return f'<path class="{c}" d="{d}V{bottom}Z"/>'
def wrap(name,body,wide=False):
    s=f'<svg viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect class="sky" width="{W}" height="{H}"/>'+''.join(body)+'</svg>'
    open(f'src/assets/scenes/{name}.svg','w').write(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));print(name,len(s))
# ---------------- Patagonia
def peak(cx,top,lw,rw,base,seed,rough=.12,shoulder=None):
    r=random.Random(seed);n=9
    def side(w,s):
        o=[]
        for i in range(1,n+1):
            t=i/n; k=(t**1.5 if shoulder is None else (t*.32 if t<.55 else .176+(t-.55)*1.83))
            o.append((cx+s*w*(k+r.uniform(-rough,rough)*.35*(1-t)),top+(base-top)*t+r.uniform(-5,5)*(t<1)))
        return o
    L,R=side(lw,-1),side(rw,1);mid=[(cx+(i%2*2-1)*r.uniform(2,.05*(lw+rw)+3)+ (rw-lw)*.10*i/n,top+(base-top)*i/n) for i in range(1,n+1)]
    out=[P([(cx,top)]+R+mid[::-1],'rockd'),P([(cx,top)]+L+mid[::-1],'rockl')]
    for i in range(3 if base-top>120 else 1):      # cracks and snow couloirs on the lit face
        t=r.uniform(.3,.6);y=top+(base-top)*t;x=cx-lw*.13*(i+.6);q=r.uniform(.2,.34)*(base-top)
        out.append(P([(x,y),(x+5,y+q*.4),(x-3,y+q),(x-11,y+q*.9),(x-5,y+q*.4)],'snow'))
        x=cx+rw*.12*(i+.7); out.append(P([(x,y+12),(x+6,y+q*.6),(x+13,y+q),(x+3,y+q*.95)],'snowd'))
    return out
b=['<path class="cloud" transform="translate(0 38)" d="M470 150q90-26 210 0q-105 14-210 0ZM700 196q60-18 150 0q-80 10-150 0ZM330 212q50-16 130 0q-70 9-130 0Z"/>']
r=random.Random(3);far=[(0,340)];x=0
while x<W: x+=r.uniform(22,46);far.append((x,(300 if len(far)%2 else 336)+r.uniform(-16,14)))
b.append(P(far+[(W,H),(0,H)],'far'))
base=372
for a in [(395,292,46,44,base,1),(448,268,30,34,base,2),(478,276,22,24,base,3),(512,226,34,40,base,4),(690,262,38,40,base,6),(742,282,46,60,base,7),(806,300,60,90,base,12),(330,312,60,60,base,8)]: b+=peak(*a)
b+=peak(596,172,92,104,base,5,.14,True)
gl=[(280,H),(280,362)];r=random.Random(9);x=280
while x<960: x+=r.uniform(20,40);gl.append((x,350+r.uniform(-14,12)+abs(x-600)*.03))
b.append(P(gl+[(960,H)],'snow'));b.append(P([(430,366),(520,378),(610,364),(700,380),(800,372),(900,392),(900,430),(330,430)],'snowd'))
b+=[hills(392,12,130,'m1',4),canopy(414,5,15,'m2',5),'<path class="water" d="M0 428H1200V486H0Z"/><path class="glint" d="M430 440h120v2h-120zM470 450h200v2h-200zM420 462h90v2h-90zM600 438h90v2h-90z"/>']
b.append(hills(480,9,170,'g1',8));b.append(hills(512,6,220,'g2',2))
r=random.Random(5)
for i in range(46):
    x,y=r.uniform(0,W),r.uniform(486,552);h=r.uniform(8,17)*(y/500)**2
    b.append(f'<path class="{"tuft" if i%3 else "m1"}" d="M{x-5:.0f} {y:.0f}q-3-{h*.6:.0f}-7-{h*.8:.0f}q7 {h*.1:.0f} 9 {h*.5:.0f}q0-{h*.7:.0f}-1-{h:.0f}q5 {h*.3:.0f} 5 {h*.6:.0f}q3-{h*.4:.0f} 8-{h*.6:.0f}q-6 {h*.4:.0f}-6 {h*.8:.0f}Z"/>')
wrap('patagonia',b)
# ---------------- Iguazu
def falls(x0,x1,topf,bot,seed,gap=.35,wmin=10,wmax=34):
    r=random.Random(seed);x=x0;o=[]
    while x<x1:
        w=r.uniform(wmin,wmax);t=topf(x+w/2)+2;bb=bot+r.uniform(-4,8);f=w*.12
        o.append(f'<path class="snow" d="M{x:.0f} {t:.0f}q{w/2:.0f}-5 {w:.0f} 0L{x+w+f:.0f} {bb:.0f}H{x-f:.0f}Z"/>')
        for k in range(int(w//9)+1):
            sx=x+w*(k+.6)/(w//9+1.4);o.append(f'<path class="snowd" d="M{sx:.0f} {t+8+r.uniform(0,14):.0f}l1.6 {(bb-t)*r.uniform(.4,.75):.0f}h1.6l-1-{(bb-t)*.4:.0f}Z"/>')
        x+=w+ (r.uniform(8,30) if r.random()<gap else r.uniform(1,3))
    return o
b=['<path class="cloud" transform="translate(0 38)" d="M440 176q80-22 190 0q-95 12-190 0ZM660 150q60-16 140 0q-75 9-140 0Z"/>',hills(238,8,150,'far',1)]
rim=lambda x: 262+ (x-560)**2*.00016
b.append(canopy(262,6,24,'m1',2,f=rim))
low=lambda x: rim(x)+8
b.append(P([(x,low(x)+random.Random(x).uniform(-2,3)) for x in range(0,W+1,24)]+[(W,410),(0,410)],'rockd'))
b.append(P([(x,low(x)+34+random.Random(x+7).uniform(-9,9)) for x in range(0,W+1,30)]+[(W,410),(0,410)],'rockl'))
b+=falls(404,560,low,352,4,.25,14,30)+falls(596,690,low,350,6,.5)+falls(722,800,low,352,8,.6)+falls(200,380,low,356,9,.7)+falls(840,1100,low,356,10,.7)
b.append(canopy(352,4,20,'m2',11,556,604,372));b.append(canopy(352,4,18,'m2',12,686,730,372));b.append(canopy(356,5,24,'m2',13,0,396,376));b.append(canopy(356,5,24,'m2',14,806,W,376))
led=lambda x:362+random.Random(int(x)).uniform(-2,2)
b.append(P([(x,led(x)) for x in range(0,W+1,26)]+[(W,430),(0,430)],'rockd'))
b+=falls(396,800,led,424,21,.45,10,40)+falls(120,360,led,424,22,.7)+falls(830,1150,led,424,23,.7)
r=random.Random(2)
b.append('<g class="mist">'+''.join(f'<ellipse cx="{r.uniform(330,870):.0f}" cy="{r.uniform(414,436):.0f}" rx="{r.uniform(40,90):.0f}" ry="{r.uniform(9,19):.0f}"/>' for _ in range(18))+'</g>')
b.append('<path class="water" d="M0 430H1200V500H0Z"/><path class="glint" d="M420 446h140v2h-140zM500 458h190v2h-190zM410 472h110v2h-110zM640 442h110v2h-110z"/>')
b.append(hills(492,8,140,'g1',5));b.append(hills(520,6,200,'g2',6))
def frond(x,y,l,a,c):
    dx,dy=math.cos(a)*l,math.sin(a)*l;o=[];
    for t in [i/9 for i in range(1,10)]:
        px,py=x+dx*t,y+dy*t+18*t*t;s=l*.26*(1-t*.75)
        for k in (-1,1): o.append(f'M{px:.0f} {py:.0f}q{math.cos(a+k*.9)*s*.6:.0f} {math.sin(a+k*.9)*s*.5:.0f} {math.cos(a+k*.7)*s:.0f} {math.sin(a+k*.7)*s+5:.0f}q{-math.cos(a+k*.4)*s*.5:.0f} {-math.sin(a+k*.4)*s*.5-6:.0f} {-math.cos(a+k*.7)*s:.0f} {-math.sin(a+k*.7)*s-5:.0f}Z')
    return f'<path class="{c}" d="{"".join(o)}"/>'
r=random.Random(5)
for i in range(30):
    x,y=r.uniform(0,W),r.uniform(500,550);h=r.uniform(14,24)
    b.append(f'<path class="{"tuft" if i%3 else "m1"}" d="M{x-7:.0f} {y:.0f}q-9-{h*.5:.0f}-12-{h*.6:.0f}q10 {h*.05:.0f} 13 {h*.4:.0f}q-1-{h*.7:.0f} 3-{h:.0f}q5 {h*.4:.0f} 3 {h*.7:.0f}q5-{h*.5:.0f} 14-{h*.5:.0f}q-8 {h*.3:.0f}-9 {h*.9:.0f}Z"/>')
wrap('iguazu',b)
# ---------------- Buenos Aires
def tower(x,w,y,c,win=None,base=440,seed=0):
    r=random.Random(seed);o=[f'<path class="{c}" d="M{x} {base}V{y}H{x+w}V{base}Z"/>']
    if win:
        for yy in range(int(y)+10,base-16,13):
            for xx in range(int(x)+6,int(x+w)-7,10):
                if r.random()<.8:o.append(f'<path class="{win}" d="M{xx} {yy}h4v6h-4z"/>')
    return ''.join(o)
b=['<path class="cloud" transform="translate(0 38)" d="M430 190q80-22 190 0q-95 12-190 0ZM680 160q60-16 150 0q-75 9-150 0Z"/>']
r=random.Random(12);x=0
while x<W:
    w=r.uniform(24,46);y=r.uniform(262,336);b.append(tower(round(x),round(w),round(y),'far'))
    if r.random()<.35:b.append(f'<path class="far" d="M{x+w/2-1:.0f} {y-22:.0f}h2v24h-2z"/>')
    x+=w+r.uniform(-3,9)
def dome(cx,y,w,h,c1,c2,win,seed):
    o=[tower(cx-w/2,w,y,c1,win,seed=seed),f'<path class="{c2}" d="M{cx-w/2-3} {y}h{w+6}v5h{-w-6}z"/>',f'<path class="{c2}" d="M{cx-w*.32} {y}V{y-8}q0-{h} {w*.32}-{h}t{w*.32} {h}V{y}Z"/>',f'<path class="{c1}" d="M{cx-w*.08} {y-h-6}h{w*.16}v-13h{-w*.16}z"/>',f'<path class="{c2}" d="M{cx-w*.12} {y-h-18}h{w*.24}L{cx} {y-h-46}Z"/>']
    return ''.join(o)
r=random.Random(31);x=-10;i=0
special={3:1}
xs=[]
while x<W:
    w=r.choice([46,54,62,70]);y=r.randint(326,368);xs.append((x,w,y));x+=w+r.choice([0,0,3])
for k,(x,w,y) in enumerate(xs):
    b.append(tower(x,w,y,'rockl' if k%2 else 'rockd','snowd' if k%2 else 'snow',seed=k))
    b.append(f'<path class="{"rockd" if k%2 else "rockl"}" d="M{x-2} {y-4}h{w+4}v5h{-w-4}z"/>')
b.append(dome(462,318,58,40,'rockl','m1','snowd',90));b.append(dome(652,300,50,34,'rockl','rockd','snowd',91));b.append(dome(742,330,62,42,'rockl','m1','snowd',92));b.append(dome(300,320,60,40,'rockl','m1','snowd',93));b.append(dome(930,316,60,40,'rockl','m1','snowd',94))
b.append(canopy(430,5,34,'m1',7,bottom=470));b.append(canopy(446,4,28,'m2',8,bottom=470))
r=random.Random(4)
for x in range(20,W,58): b.append(f'<path class="trunk" d="M{x} 444h3v26h-3z"/>')
b.append('<path class="g1" d="M0 462H1200V560H0Z"/><path class="g2" d="M0 486H1200V560H0Z"/>')
b.append('<path class="joint" d="'+''.join(f'M{600+(i*70)} 486L{600+(i*150)} 560h2L{601+(i*70)} 486Z' for i in range(-8,9))+'M0 500H1200v1H0ZM0 522H1200v1.4H0Z"/>')
for x in (430,560,770,250,950): b.append(f'<path class="post" d="M{x} 486v-66h3v66zM{x-4} 420h11l-2-13h-7z"/><circle class="snow" cx="{x+1.5}" cy="412" r="4"/>')
wrap('buenos-aires',b)
