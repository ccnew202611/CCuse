"""程式生成暗調桌面、牆面與顆粒貼圖（全部原創，不取自對標影片）。"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
r=np.random.default_rng(7)
def blur(a,s): return np.asarray(Image.fromarray(a.astype('uint8')).filter(ImageFilter.GaussianBlur(s))).astype(float)
W,H=2400,1500
# 桌面俯視：y=0 靠螢幕，y=H 靠鏡頭
g=np.zeros((H,W)); 
for k,a in((3,14),(11,8),(37,5)):
    n=np.interp(np.linspace(0,k*9,H),np.arange(k*9+1),r.normal(size=k*9+1)); g+=a*n[:,None]
wob=np.interp(np.linspace(0,8,W),np.arange(9),r.normal(size=9))*18
yy=(np.arange(H)[:,None]+wob[None,:]).astype(int).clip(0,H-1); g=g[yy,0]
base=np.stack([44+g*.9,31+g*.62,23+g*.45],-1)
im=Image.fromarray(base.clip(0,255).astype('uint8')); d=ImageDraw.Draw(im)
d.rounded_rectangle((640,330,1480,620),26,fill=(30,33,38))           # 鍵盤
for j in range(5):
    for i in range(15): d.rounded_rectangle((662+i*54,350+j*52,662+i*54+44,350+j*52+42),7,fill=(66,71,79))
d.rounded_rectangle((1580,400,1700,600),56,fill=(96,100,106))        # 滑鼠
nb=Image.new('RGBA',(620,470),(0,0,0,0)); nd=ImageDraw.Draw(nb)       # 筆記本＋筆
nd.rounded_rectangle((20,20,440,440),12,fill=(178,170,142,255)); nd.rounded_rectangle((36,20,440,424),10,fill=(206,198,168,255))
nd.line((500,40,560,430),fill=(16,16,18,255),width=20)
nb=nb.rotate(14,expand=True,resample=3); im.paste(nb,(60,560),nb)
d.ellipse((1830,300,2090,560),fill=(24,26,30)); d.ellipse((1856,326,2064,534),fill=(58,34,20))  # 咖啡
a=np.asarray(im).astype(float)
near=blur(a,20); far=blur(a,7); m=np.linspace(0,1,H)[:,None,None]; a=far*(1-m)+near*m
Y,X=np.mgrid[0:H,0:W]
warm=np.exp(-(((X-2150)/720)**2+((Y-480)/620)**2)); cool=np.exp(-(((X-1080)/760)**2+((Y-40)/420)**2))
a=a*(0.75+1.9*warm+1.5*cool)[...,None]+warm[...,None]*np.array([72,38,12])+cool[...,None]*np.array([16,24,28])
Image.fromarray(a.clip(0,255).astype('uint8')).save('assets/desk.png')
# 牆面：暗色窗簾褶＋右側檯燈暖光＋散景
W,H=1600,1200; Y,X=np.mgrid[0:H,0:W]
f=np.interp(np.arange(W),np.linspace(0,W,60),r.uniform(.5,1.2,60))
a=np.stack([19*f,16*f,15*f],-1)[None].repeat(H,0)
lamp=np.exp(-(((X-1330)/330)**2+((Y-700)/420)**2)); top=np.exp(-(((X-500)/600)**2+((Y-60)/330)**2))
a+=lamp[...,None]*np.array([88,46,17])+top[...,None]*np.array([20,11,5])
im=Image.fromarray(a.clip(0,255).astype('uint8')); o=Image.new('RGB',im.size); d=ImageDraw.Draw(o)
for x,y,s,c in((150,560,34,(70,40,16)),(250,640,24,(24,44,58)),(1450,430,60,(150,88,36)),(1230,520,30,(110,60,24)),(80,720,42,(30,40,52))): d.ellipse((x-s,y-s,x+s,y+s),fill=c)
a=np.asarray(im).astype(float)+blur(np.asarray(o),9)
Image.fromarray(blur(a,8).clip(0,255).astype('uint8')).save('assets/wall.png')
n=r.normal(128,46,(512,512)).clip(0,255).astype('uint8'); Image.fromarray(n).save('assets/grain.png')
