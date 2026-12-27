"""Образец алгоритма: фото -> супрематическая композиция из 5..15 элементов.
Черновик на Python для сверки результата. В игру не входит, переносить по смыслу, а не построчно.

  pip install numpy scikit-image scikit-learn opencv-python-headless
  python reference.py photo1.jpg photo2.jpg     ->  sheet.png (фото, 5, 9, 15)

Шаги: tree() иерархия областей; build() главный предмет, детали, линии, порядок, ось, пигменты, расстановка; draw().
Порядок элементов постоянный: N элементов это первые N из списка.
"""
import sys
import numpy as np, cv2
from skimage import color, segmentation
from sklearn.cluster import KMeans

PIG={'black':(18,17,16),'navy':(22,32,72),'blue':(38,86,190),'red':(178,30,28),'maroon':(112,34,32),'ochre':(222,160,20),'lemon':(246,206,72),'pink':(236,190,204),'green':(28,104,62),'sage':(112,146,118),'grey':(168,174,176),'brown':(134,84,34)}
PN=list(PIG); PL=color.rgb2lab(np.array([PIG[k] for k in PN])[None]/255.)[0]
PL=color.rgb2lab(np.array([PIG[k] for k in PN])[None]/255.)[0]

def crop(im,s=260):
    h,w=im.shape[:2]; m=min(h,w); im=im[(h-m)//2:(h+m)//2,(w-m)//2:(w+m)//2]
    return cv2.resize(im,(s,s),interpolation=cv2.INTER_AREA)

def tree(im):
    f=im
    for _ in range(4): f=cv2.bilateralFilter(f,9,28,9)
    lab=color.rgb2lab(f/255.); S=im.shape[0]
    sp=segmentation.slic(f,n_segments=320,compactness=7,start_label=0); n=sp.max()+1
    yy,xx=np.mgrid[:S,:S]
    A=np.bincount(sp.ravel()).astype(float); C=np.stack([np.bincount(sp.ravel(),lab[...,k].ravel())/A for k in range(3)],1)
    nb=[set() for _ in range(n)]
    for a,b in ((sp[:,1:],sp[:,:-1]),(sp[1:],sp[:-1])):
        for i,j in set(zip(a[a!=b],b[a!=b])): nb[i].add(j); nb[j].add(i)
    alive=set(range(n)); lab_of=np.arange(n); cuts={}
    W=np.array([.6,1.35,1.35])
    while len(alive)>5:
        best=(1e18,)
        for i in alive:
            for j in nb[i]:
                if j>i:
                    d=(A[i]*A[j]/(A[i]+A[j]))**.62*np.sum(((C[i]-C[j])*W)**2)
                    if d<best[0]: best=(d,i,j)
        if len(best)<3: break
        _,i,j=best; C[i]=(C[i]*A[i]+C[j]*A[j])/(A[i]+A[j]); A[i]+=A[j]
        nb[i]|=nb[j]; nb[i]-={i,j}
        for k in nb[j]: nb[k].discard(j); 
        for k in nb[i]: nb[k].add(i)
        alive.discard(j); lab_of[lab_of==j]=i
        if len(alive)<=40: cuts[len(alive)]=(lab_of[sp].copy(),{k:C[k].copy() for k in alive})
    return cuts,f

def geom(m):
    cs,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(cs,key=cv2.contourArea); c=cv2.convexHull(c) if cv2.contourArea(c)>.72*cv2.contourArea(cv2.convexHull(c)) else c
    a=max(cv2.contourArea(c),16.);(cx,cy),(w,h),an=cv2.minAreaRect(c)
    if w<h:w,h,an=h,w,an+90
    w=max(w,4);h=max(h,3);_,r=cv2.minEnclosingCircle(c);circ=a/(np.pi*r*r);fill=a/(w*h)
    e=cv2.fitEllipse(c)[1] if len(c)>5 else (h,w); el=a/max(np.pi*e[0]*e[1]/4,1)
    tf=a/max(cv2.minEnclosingTriangle(c)[0],1)
    k='circle' if circ>.7 and w/h<1.3 and fill<.87 else 'half' if .74<fill<.84 and 1.45<w/h<2.4 and .9<el<1.1 else 'tri' if tf>.72 and fill<.68 else 'rect'
    s=np.sqrt(min(1,fill/.95)); return dict(k=k,x=cx,y=cy,w=w*s,h=h*s,a=(an+90)%180-90)
def pig(lab,used):
    L,a,b=lab; ch=np.hypot(a,b); g=1.55 if ch>9 else 1.; q=np.array([L,a*g,b*g]); d=np.linalg.norm((PL-q)*[.5,1.25,1.25],axis=1)
    d[PN.index('brown')]+=10; d[PN.index('grey')]+=4
    for c,n in used.items(): d[c]+=(5 if c==0 else 11)*n
    c=int(d.argmin()); used[c]=used.get(c,0)+1; return c
def build(im,M=15):
    c=crop(im); S=c.shape[0]; cuts,f=tree(c); lab=color.rgb2lab(f/255.)
    B=np.concatenate([lab[:7].reshape(-1,3),lab[:,:7].reshape(-1,3),lab[:,-7:].reshape(-1,3)]); K=KMeans(4,n_init=2,random_state=0).fit(B); w=np.bincount(K.labels_)/len(B)
    dist=np.min([np.linalg.norm((lab-K.cluster_centers_[i])*[.8,1.2,1.2],axis=2)+(0 if w[i]>.12 else 25) for i in range(4)],0)
    yy,xx=np.mgrid[:S,:S]/S-.5; sal=dist*np.exp(-(xx**2+(yy*.85)**2)*4.2); sal=cv2.GaussianBlur(sal.astype(np.float32),(0,0),3); sal/=np.percentile(sal,99)
    t=max(.3,cv2.threshold((np.clip(sal,0,1)*255).astype(np.uint8),0,255,cv2.THRESH_OTSU)[0]/255); n,l,st,_=cv2.connectedComponentsWithStats((sal>t).astype(np.uint8))
    out=[]; used={}
    for i in sorted(range(1,n),key=lambda i:-st[i,4])[:2]:            # главный предмет целиком
        if st[i,4]>.012*S*S:
            m=cv2.morphologyEx((l==i).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9)))
            g=geom(m); g['lab']=np.median(lab[l==i],0); g['s']=9-len(out); g['mass']=1; g['m']=m>0; out.append(g)
    cand=[]
    for lev in (12,24,38):
        L,C=cuts[lev]
        for i in C:
            m=L==i; ar=m.mean()
            if not .0009<ar<.22: continue
            mean=sal[m].mean(); g=geom(m); near=min([np.linalg.norm(C[i]-o['lab']) for o in out],default=30)
            g.update(lab=C[i],m=m,s=mean*ar**.28*(12+near)/40); cand.append(g)
    cand.sort(key=lambda g:-g['s'])
    for g in cand:
        if len(out)>=M-3: break
        if all((g['m']&o['m']).sum()/ (g['m']|o['m']).sum()<.45 for o in out): out.append(g)
    e=cv2.Canny(cv2.cvtColor(f,cv2.COLOR_RGB2GRAY),40,110); ln=cv2.HoughLinesP(e,1,np.pi/180,26,minLineLength=S*.17,maxLineGap=7); got=[]
    for x1,y1,x2,y2 in sorted((ln.reshape(-1,4) if ln is not None else []),key=lambda p:-np.hypot(p[0]-p[2],p[1]-p[3])*sal[(p[1]+p[3])//2,(p[0]+p[2])//2]):
        x,y,L=(x1+x2)/2,(y1+y2)/2,np.hypot(x1-x2,y1-y2); an=(np.rad2deg(np.arctan2(y2-y1,x2-x1))+90)%180-90
        if len(got)<3 and all(np.hypot(x-p[0],y-p[1])>S*.12 for p in got): got.append((x,y)); out.append(dict(k='rect',x=x,y=y,w=min(L*1.15,S*.5),h=S*.011,a=an,lab=lab[int(y),int(x)],s=0,line=1))
    out=out[:M]
    # порядок: масса, потом чередуем крупное, линию, мелкое
    lines=[o for o in out if 'line' in o]; rest=[o for o in out if 'line' not in o]; order=[]
    for i,o in enumerate(rest):
        order.append(o)
        if i in (3,7,10) and lines: order.append(lines.pop(0))
    order+=lines
    z=sum(o['w']*(min(o['w']/o['h'],8)-1)*(3 if o.get('mass') else 1)*np.exp(2j*np.deg2rad(o['a'])) for o in order); th=np.rad2deg(np.angle(z))/2
    up=abs((th+45)%90-45)<16; turn=np.deg2rad(18 if up else 0)
    for i,o in enumerate(order):
        o['x']=o['x']/S-.5;o['y']=o['y']/S-.5;o['w']/=S;o['h']/=S
        d=(o['a']-th+45)%90-45;o['a']+=-d*.88+np.rad2deg(turn)
        x,y=o['x'],o['y'];o['x']=x*np.cos(turn)-y*np.sin(turn);o['y']=x*np.sin(turn)+y*np.cos(turn)
        ar=o['w']*o['h']; cap=[.085,.05,.034,.026][min(i,3)] if i<4 else .017*.93**(i-4)
        if 'line' not in o:
            k=min(1,np.sqrt(cap/ar))*(1 if i<2 else .9);o['w']*=k;o['h']*=k
            k=np.sqrt(max(1,.0011/(o['w']*o['h'])));o['w']*=k;o['h']*=k
            if o['w']/o['h']>2.6:o['h']*=.62
        o['c']=[PN.index('black'),PN.index('maroon'),PN.index('black')][i%3] if 'line' in o else pig(o['lab'],used)
    H=[(o['x'],o['y']) for o in order]
    for _ in range(80):
        for i,p in enumerate(order):
            for q in order[:i]:
                if 'line' in p or 'line' in q: continue
                dx,dy=p['x']-q['x'],p['y']-q['y'];d=np.hypot(dx,dy)+1e-4;g=(np.sqrt(p['w']*p['h'])+np.sqrt(q['w']*q['h']))*.5-d
                if g>0:
                    ap,aq=p['w']*p['h'],q['w']*q['h'];k=aq/(ap+aq)
                    p['x']+=dx/d*g*.3*k;p['y']+=dy/d*g*.3*k;q['x']-=dx/d*g*.3*(1-k);q['y']-=dy/d*g*.3*(1-k)
            p['x']+=(H[i][0]-p['x'])*.06;p['y']+=(H[i][1]-p['y'])*.06
    W=np.array([o['w']*o['h'] for o in order]); cx=np.average([o['x'] for o in order],weights=W);cy=np.average([o['y'] for o in order],weights=W)
    ext=max(max(abs(o['x']-cx),abs(o['y']-cy))+o['w']*.42 for o in order);k=np.clip(.46/ext,.7,1.25)
    for o in order:o['x']=(o['x']-cx)*k;o['y']=(o['y']-cy)*k;o['w']*=k;o['h']*=k
    return order
def draw(sh,S=520):
    Q=3;im=np.full((S*Q,S*Q,3),(238,238,232),np.uint8)
    for o in sorted(sh,key=lambda s:(0 if 'line' in s else 1,-s['w']*s['h'])):
        c=PIG[PN[o['c']]];a=np.deg2rad(o['a']);R=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]]);w,h=o['w'],o['h'];r=np.sqrt(w*h/np.pi)
        if o['k']=='circle':P=[(r*np.cos(t),r*np.sin(t)) for t in np.linspace(0,2*np.pi,90)]
        elif o['k']=='half':P=[(r*1.41*np.cos(t),-r*1.41*np.sin(t)+r*.55) for t in np.linspace(0,np.pi,60)]
        elif o['k']=='tri':P=[(-w*.6,h*.5),(w*.6,h*.42),(w*.08,-h*.8)]
        else:P=[(-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2)]
        P=(np.array(P)@R.T+[o['x']+.5,o['y']+.5])*S*Q;cv2.fillPoly(im,[P.astype(np.int32)],c,cv2.LINE_AA)
    return cv2.resize(im,(S,S),interpolation=cv2.INTER_AREA)

if __name__=='__main__':
    rows=[]
    for p in sys.argv[1:]:
        im=cv2.imread(p)[...,::-1]; sh=build(im)
        rows.append(np.hstack([np.pad(x,((8,8),(8,8),(0,0)),constant_values=255) for x in [crop(im,520)]+[draw(sh[:N]) for N in (5,9,15)]]))
    cv2.imwrite('sheet.png',np.vstack(rows)[...,::-1])
