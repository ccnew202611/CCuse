"""依 config.js 的節奏點合成配樂與音效（全程式合成，無版權素材）。python3 audio.py → build/<v>.wav"""
import json,subprocess,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000; C=json.loads(subprocess.check_output(['node','-p','JSON.stringify(require("./config.js"))'])); D=C['dur']; rng=np.random.default_rng(3)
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
def music(drop):
    b=np.zeros((int(D*SR),2)); duck=np.ones(int(D*SR)); beat=.5
    kick=lambda:(lambda t:np.sin(2*np.pi*(48*t+110*(1-np.exp(-t*32))/32))*env(.32,.001,11))(T(.32))
    ch=[[57,64,67,72,76],[53,60,64,69,72],[60,64,67,71,76],[55,62,65,71,74]]  # Am7 Fmaj7 Cmaj7 G7
    hz=lambda m:440*2**((m-69)/12)
    pads=np.zeros((int(D*SR),2)); bass=np.zeros_like(pads)
    for bar in range(5):
        c=ch[bar%4]; t0=bar*2.0
        for j,m in enumerate(c):
            d=2.05;t=T(d);x=sum(np.sin(2*np.pi*hz(m)*(1+dt)*t+k)*a for k,(dt,a) in enumerate(((0,1),(.003,.6),(-.003,.6))))+.3*np.sin(4*np.pi*hz(m)*t)
            add(pads,x*np.minimum(1,t/.03)*np.exp(-t*.6)*np.minimum(1,(d-t)/.05),t0,.1,(j-2)*.25)
        for k in range(8):   # 科技感琶音
            m=c[(k*2+bar)%5]+12;t=T(.24);tt=t0+k*.25
            add(pads,(np.sin(2*np.pi*hz(m)*t)+.35*np.sign(np.sin(2*np.pi*hz(m)*t)))*np.exp(-t*17),tt,.11 if tt>=drop else .055,.45*(-1)**k)
        for k in (0,.75,1.25): 
            t=T(.45);tt=t0+k
            if tt>=drop-.01 or k==0: f=hz(c[0]-24 if c[0]>55 else c[0]-12); add(bass,np.tanh(1.8*np.sin(2*np.pi*f*t))*env(.45,.004,5),tt,.3)
    for i in range(int(D/beat)):
        t=i*beat; full=t>=drop-.01
        if full or i%2==0: add(b,kick(),t,.46 if full else .28); n=int(t*SR);L=int(.24*SR);duck[n:n+L]=np.minimum(duck[n:n+L],np.linspace(.4,1,L)[:len(duck[n:n+L])])
        if i%2==1 and t>=1: add(b,filt(noise(.16),[1100,6500],'band')*env(.16,.001,26),t,.32 if full else .16)
        for h in ((0,.25) if not full else (0,.125,.25,.375)): add(b,filt(noise(.04),7500,'high')*env(.04,.0005,95),t+h,.14 if h==.25 else .07,.2)
    b+=(pads+bass)*duck[:,None]
    f=int(.35*SR); b[-f:]*=np.linspace(1,.0,f)[:,None]**.7
    return b
def sfx(V):
    b=np.zeros((int(D*SR),2)); k=V['ticks']; P=V['drop']; cut=k[0]-.45
    add(b,whoosh(.7,3800),0,.32); 
    if 'send' in V:
        n=len(V['cmd'])
        for i in range(n): add(b,key(),(i+1)/n*V['send']-.12*(1-(i+1)/n)-.0,.42,rng.uniform(-.3,.3))
        add(b,enter(),V['send'],.8); add(b,pop(420),V['send']+.1,.3)
    else: add(b,whoosh(.3),V['noteAt']-.08,.22,.4); add(b,slide(),V['noteAt']+.32,.35,.4)
    add(b,click(),cut+.24,.7,-.2)
    for i in range(8): add(b,slide(),cut+.24+i*.03,.16,-.4+i*.12)
    for i,t in enumerate(k): add(b,ding([1046.5,1174.7,1318.5,1568][i]),t,.2,-.35); add(b,click(),t,.3,-.35)
    add(b,click(),k[1]-.42,.55,.2)
    for i in range(9): add(b,pop(420+i*38),k[1]-.42+i*.065,.15,-.3+i*.09)
    for i in range(6): add(b,pop(700+i*30),k[2]-.38+i*.075,.13,-.2+i*.1)
    add(b,click(),k[2]+.1,.55,.2)
    for i in range(18): add(b,click(),k[2]+.12+i*.045,.24,-.4+i*.05)
    add(b,ding(1568),V['readyAt'],.17,-.2); add(b,ding(2093),V['readyAt']+.09,.15,-.2)
    add(b,riser(1.1),P-1.1,.2); add(b,whoosh(.55),P-.42,.55); add(b,boom(),P,.4)
    for i,s in enumerate(V['segs'][1:]): 
        if abs(s[0]-P)>.2: add(b,whoosh(.22),s[0]-.11,.24,(-1)**i*.35)
    add(b,click(),P+.22,.55,.2); add(b,click(),P+1.35,.5,.3); add(b,slide(),P+1.5,.3,.3); add(b,click(),P+1.62,.5,.4)
    a=V['ctaAt']
    if V['layout']=='A':
        add(b,pop(480),a,.45); add(b,ding(1568),a+.02,.24); add(b,ding(2349),a+.12,.16)
        for i in range(2): add(b,pop(620),a+.7+i*.5,.22)
    else: add(b,pop(360),a,.4); add(b,ding(1568),a+.05,.24); add(b,ding(2349),a+.15,.17); add(b,riser(.8)[::-1].copy(),a+.8,.07); add(b,ding(3136),a+1.3,.07)
    return b
for v in (sys.argv[1:] or ['sv01','sv02','sv03']):
    V=C[v]; m=music(V['drop']); s=sfx(V); x=m*.8+s
    x=np.tanh(x*1.15); x*=.89/np.abs(x).max(); wavfile.write(f'build/{v}.wav',SR,(x*32767).astype('int16')); print(v,'ok')
