"""依 config.js 的節奏點合成配樂與音效（全程式合成，無版權素材）。python3 audio.py → build/<v>.wav"""
import json,subprocess,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000; C=json.loads(subprocess.check_output(['node','-p','JSON.stringify(require("./config.js"))'])); rng=np.random.default_rng(3)
def T(d): return np.arange(int(d*SR))/SR
def filt(x,f,k): return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def noise(d): return rng.normal(size=int(d*SR))
def env(d,a,k): t=T(d); return np.minimum(1,t/a)*np.exp(-t*k)
def click(): return filt(noise(.03),[1800,7000],'band')*env(.03,.0005,220)*1.3+np.sin(2*np.pi*1900*T(.03))*env(.03,.0005,260)*.25
def key(): f=rng.uniform(.8,1.25); return filt(noise(.05),[900*f,4200*f],'band')*env(.05,.0005,120)*.9+np.sin(2*np.pi*190*f*T(.05))*env(.05,.001,90)*.35
def enter(): x=np.zeros(int(.2*SR)); a=key(); x[:len(a)]+=a*1.4; b=np.sin(2*np.pi*120*T(.12))*env(.12,.001,35); x[:len(b)]+=b*.8; c=key(); x[3400:3400+len(c)]+=c*.6; return x
def pop(f=520): t=T(.11); return np.sin(2*np.pi*(f*t+f*.9*t*t*6))*env(.11,.002,38)
def ding(f=1318.5): t=T(.9); return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*f*2.0*t)*np.exp(-t*5)+.2*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*10))*env(.9,.002,6)
def whoosh(d=.4,hi=5200):
    n=noise(d);t=np.linspace(0,1,len(n));lo=filt(n,[250,900],'band');h=filt(n,[1200,hi],'band');e=np.sin(np.pi*t**.7)**2;return (lo*(1-t)+h*t)*e*1.5
def slide(): return filt(noise(.16),[600,2600],'band')*np.sin(np.pi*np.linspace(0,1,int(.16*SR)))**2
def boom(): t=T(1.3); return np.sin(2*np.pi*(44*t+34*(1-np.exp(-t*16))/16*2.2))*env(1.3,.002,3.6)*1.25+filt(noise(1.3),900,'low')*env(1.3,.001,14)*.7
def riser(d): t=np.linspace(0,1,int(d*SR)); return filt(noise(d),[700,8000],'band')*t**3+np.sin(2*np.pi*np.cumsum(180+520*t**2)/SR)*t**3*.25
def add(b,x,t,g,pan=0.):
    i=int(t*SR)
    if i<0: x=x[-i:]; i=0
    n=min(len(x),b.shape[0]-i)
    if n>0: b[i:i+n,0]+=x[:n]*g*np.sqrt((1-pan)/2)*1.41; b[i:i+n,1]+=x[:n]*g*np.sqrt((1+pan)/2)*1.41
def music(drop,E,D,C2=False):
    # 拍點以 drop 為基準往前後推，讓重拍一定落在推近的那一格
    b=np.zeros((int(D*SR),2)); duck=np.ones(int(D*SR)); beat=.5; off=drop%2.0-2.0
    kick=lambda:(lambda t:np.sin(2*np.pi*(48*t+110*(1-np.exp(-t*32))/32))*env(.32,.001,11))(T(.32))
    ch=[[57,64,67,72,76],[53,60,64,69,72],[60,64,67,71,76],[55,62,65,71,74]]  # Am7 Fmaj7 Cmaj7 G7
    if C2: ch=[[53,60,65,69,72],[55,62,67,71,74],[57,60,64,69,72],[60,64,67,72,76]]   # 彩色版：F G Am C，較明亮
    hz=lambda m:440*2**((m-69)/12)
    pads=np.zeros((int(D*SR),2)); bass=np.zeros_like(pads)
    for bar in range(int(D/2)+2):
        c=ch[bar%4]; t0=off+bar*2.0
        for j,m in enumerate(c):
            d=2.05;t=T(d);x=sum(np.sin(2*np.pi*hz(m)*(1+dt)*t+k)*a for k,(dt,a) in enumerate(((0,1),(.003,.6),(-.003,.6))))+.3*np.sin(4*np.pi*hz(m)*t)
            add(pads,x*np.minimum(1,t/.03)*np.exp(-t*.6)*np.minimum(1,(d-t)/.05),t0,.1,(j-2)*.25)
        for k in range(8):   # 科技感琶音
            m=c[(k*2+bar)%5]+12;t=T(.24);tt=t0+k*.25
            add(pads,(np.sin(2*np.pi*hz(m)*t)+.35*np.sign(np.sin(2*np.pi*hz(m)*t)))*np.exp(-t*17),tt,.11 if tt>=drop else .055,.45*(-1)**k)
        for k in (0,.75,1.25): 
            t=T(.45);tt=t0+k
            if tt>=drop-.01 or k==0: f=hz(c[0]-24 if c[0]>55 else c[0]-12); add(bass,np.tanh(1.8*np.sin(2*np.pi*f*t))*env(.45,.004,5),tt,.3)
    for i in range(int((D-off)/beat)+1):
        t=off+i*beat
        if t<0 or t>D-.05: continue
        full=t>=drop-.01
        if full or i%2==0: add(b,kick(),t,.46 if full else .28); n=int(t*SR);L=int(.24*SR);duck[n:n+L]=np.minimum(duck[n:n+L],np.linspace(.4,1,L)[:len(duck[n:n+L])])
        if i%2==1 and t>=1: add(b,filt(noise(.16),[1100,6500],'band')*env(.16,.001,26),t,.32 if full else .16)
        for h in ((0,.25) if not full else (0,.125,.25,.375)): add(b,filt(noise(.04),7500,'high')*env(.04,.0005,95),t+h,.14 if h==.25 else .07,.2)
    b+=(pads+bass)*duck[:,None]
    f=int(.35*SR); b[-f:]*=np.linspace(1,.0,f)[:,None]**.7
    return b
def sfx(V):
    D=V['dur'];E=V['E'];b=np.zeros((int(D*SR),2)); k=V['ticks']; P=V['drop']; cut=k[0]-.55
    add(b,whoosh(.7,3800),0,.3)
    if 'send' in V:
        n=len(V['cmd'])
        for i in range(n): add(b,key(),(i+1)/n*V['send']-.12*(1-(i+1)/n),.36,rng.uniform(-.3,.3))
        add(b,enter(),V['send'],.7); add(b,pop(420),V['send']+.1,.3)
    for i,t in enumerate(V['noteAt']): add(b,filt(noise(.42),[1500,5200],'band')*np.abs(np.sin(np.linspace(0,9*np.pi,int(.42*SR))))*.5,t,.24,(-.5,.5,0)[i]); add(b,slide(),t+.45,.3,(-.5,.5,0)[i])   # 筆觸
    add(b,click(),cut+.24,.6,-.2)
    for i in range(8): add(b,slide(),cut+.28+i*.03,.15,-.4+i*.12)
    for i,t in enumerate(k): add(b,ding([1046.5,1174.7,1318.5,1568][i]),t,.17,-.35); add(b,click(),t,.25,-.35)
    n=len(V['segs']); add(b,click(),k[1]-.9,.5,.2)
    for i in range(n): add(b,pop(420+i*38),k[1]-.9+i*.1,.13,-.3+i*.09)
    for i in range(n*2//3): add(b,pop(700+i*30),k[2]-.6+i*.09,.11,-.2+i*.1)
    add(b,click(),k[2]+.12,.5,.2)
    for i in range(n*2): add(b,click(),k[2]+.15+i*.055,.18,-.4+i*.05)
    add(b,ding(1568),V['readyAt'],.15,-.2); add(b,ding(2093),V['readyAt']+.09,.13,-.2)
    add(b,riser(1.1),P-1.1,.16); add(b,whoosh(.55),P-.42,.5); add(b,boom(),P,.36)
    for i,s in enumerate(V['segs'][1:]):
        if abs(s['t']-P)>.2: add(b,whoosh(.22),s['t']-.11,.2,(-1)**i*.35)
    for i,s in enumerate(V['segs'][V['dropSeg']:]):
        if s['box'] and s['e']-s['t']>1: add(b,click(),s['t']+.36,.45,.2)
        if i%2==0 and i+V['dropSeg']<n-1: add(b,click(),s['t']+.9,.4,.3); add(b,slide(),s['t']+.97,.22,.3)
        elif i%2: add(b,click(),s['t']+.85,.4,.3); add(b,pop(560),s['t']+.88,.15,.3)
    if V['priceAt']: a=V['priceAt']; add(b,pop(360),a,.35); add(b,ding(1568),a+.05,.18); add(b,ding(2349),a+.15,.13)
    return ending(b,E)
def ending(b,E):
    # 結尾 CTA
    add(b,riser(.9),E-.95,.2); add(b,whoosh(.6),E-.4,.5); add(b,boom(),E+.28,.42); add(b,enter(),E+.29,.6)
    for t in (.3,.5): add(b,whoosh(.25),E+t-.02,.2)
    add(b,pop(360),E+1,.4); add(b,ding(1568),E+1.05,.2); add(b,ding(2349),E+1.15,.14); add(b,slide(),E+1.47,.45)
    for i in range(3): add(b,pop(560+i*110),E+1.75+i*.1,.24,-.4+i*.2)
    for i in range(4): add(b,pop(440+i*60),E+2.2+i*.25,.28,(-.35,.35)[i%2]); add(b,ding([1046.5,1174.7,1318.5,1568][i]),E+2.4+i*.25,.12,(-.35,.35)[i%2])
    add(b,pop(330),E+3.35,.4); add(b,whoosh(.3),E+4.2,.12); add(b,enter(),E+4.62,.75); add(b,ding(1568),E+4.68,.24); add(b,ding(2349),E+4.8,.18)
    return b
def sfx_color(V):
    """彩色版：打字送出 → 每秒一段（掃線、毛片、劃過、三個方框、揭字）→ 出片"""
    D=V['dur'];E=V['E'];P=V['drop'];b=np.zeros((int(D*SR),2)); n=len(V['cmd']); B=V['send']
    add(b,whoosh(.6,3800),0,.3)
    for i in range(n): add(b,key(),(i+1)/n*(B-.12)-.1*(1-(i+1)/n),.34,rng.uniform(-.3,.3))
    for i in range(11): add(b,pop(500+i*45),.1+i*.05,.09,-.4+i*.05)
    add(b,enter(),B,.8); add(b,whoosh(.35),B-.02,.4)
    for j in range(V['build']):
        t=B+j*V['shot']; add(b,whoosh(.2),t-.08,.22,(-1)**j*.3); add(b,slide(),t+.04,.35,.3); add(b,click(),t+.17,.5,.3); add(b,whoosh(.28,7000),t+.32,.34,.3)
        for i in range(3): add(b,pop(420+i*130+j*25),t+.42+i*.05,.24,.1+i*.2)
        add(b,ding([1046.5,1174.7,1318.5,1396.9,1568,1760][j%6]),t+.7,.15,.25); add(b,click(),t+.7,.45,.25)
        for i in range(9): add(b,click(),t+.08+i*.1,.12,-.5+rng.uniform(0,.3))
    add(b,riser(1.2),P-1.2,.2); add(b,whoosh(.5),P-.38,.5); add(b,boom(),P,.45); add(b,ding(1568),P+.06,.2); add(b,ding(2093),P+.15,.16)
    for i,s in enumerate(V['segs'][1:]): add(b,whoosh(.22),s['t']-.11,.2,(-1)**i*.35)
    if 'note' in V: add(b,filt(noise(.5),[1500,5200],'band')*np.abs(np.sin(np.linspace(0,11*np.pi,int(.5*SR))))*.5,.72,.24)
    return ending(b,E)
r0,src=wavfile.read('assets/clip/voice.wav'); src=src/32768.
def voice(V):
    """成片原聲：逐句接上，句首句尾各 15ms 淡入淡出"""
    b=np.zeros(int(V['dur']*SR))
    for s in V['segs']:
        x=src[int(round(s['s']*SR)):int(round((s['s']+s['e']-s['t'])*SR))].copy();n=int(.015*SR);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);i=int(round(s['t']*SR));b[i:i+len(x)]+=x
    return b
for v in (sys.argv[1:] or [k for k in C if 'segs' in (C[k] if isinstance(C[k],dict) else {})]):
    V=C[v]; cl=V.get('page')=='color'; m=music(V['drop'],V['E'],V['dur'],cl); s=(sfx_color if cl else sfx)(V); vo=voice(V)
    e=np.convolve(np.abs(vo),np.ones(4800)/4800,'same'); g=1-.5*np.clip(e/.08,0,1); g=np.convolve(g,np.ones(7200)/7200,'same')
    cta=np.clip((np.arange(len(vo))/SR-V['E']+.3)/.4,0,1); m=m*(1+.75*cta)[:,None]; s=s*(1+.5*cta)[:,None]
    x=m*.95*g[:,None]+s*.9+vo[:,None]*.9; x[:,:]=np.tanh(x*1.05); x*=.89/np.abs(x).max()
    wavfile.write(f'build/{v}.wav',SR,(x*32767).astype('int16'))
    q=int(V['E']*SR);r=lambda y:round(10*np.log10((y[:q]**2).mean()+1e-9),1); print(v,'ok 人聲',r(vo*.9),'配樂',r(m*.95*g[:,None]),'音效',r(s*.9),'｜CTA 段',round(10*np.log10((x[q:]**2).mean()),1),'工作台段',r(x))
