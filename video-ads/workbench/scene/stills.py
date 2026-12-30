"""由 <名稱>_c（乾淨格）、_f（上字後）、_m（去背 PNG）產生 SV-04～06 剪輯過程用的分層圖。 python stills.py <來源資料夾>"""
import sys,os,glob,numpy as np
from PIL import Image,ImageFilter
s=sys.argv[1]; o=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','still'); os.makedirs(o,exist_ok=True)
for p in glob.glob(f'{s}/*_m.png'):
    n=os.path.basename(p)[:-6]; m=Image.open(p).convert('RGBA'); w,h=m.size; c=Image.open(f'{s}/{n}_c.png').convert('RGB')
    if n in('hook','never'):   # 清掉乾淨格裡已燒上的大字：人像以外上半部用左右邊緣的底色補
        x=np.asarray(c,float); k=max(8,w//60); L=np.asarray(Image.fromarray(np.uint8(np.repeat(x[:,:k].mean(1,keepdims=True),8,1))).filter(ImageFilter.GaussianBlur(3)),float)[:,:1]; Rr=np.asarray(Image.fromarray(np.uint8(np.repeat(x[:,-k:].mean(1,keepdims=True),8,1))).filter(ImageFilter.GaussianBlur(3)),float)[:,:1]; t=np.linspace(0,1,w)[None,:,None]; bg=L*(1-t)+Rr*t
        al=np.asarray(m.split()[3].filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5)),float)[...,None]/255; al[int(h*.45):]=1; c=Image.fromarray(np.uint8(np.clip(x*al+bg*(1-al),0,255)))
    c.save(f'{o}/{n}_c.jpg',quality=92); Image.open(f'{s}/{n}_f.png').convert('RGB').save(f'{o}/{n}_f.jpg',quality=92); m.save(f'{o}/{n}_m.png')
    a=m.split()[3].filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(3)).point(lambda v:255 if v>127 else 0)
    e=np.asarray(a.filter(ImageFilter.MaxFilter(9)),float)-np.asarray(a.filter(ImageFilter.MinFilter(3)),float)
    l=Image.fromarray(np.uint8(np.clip(e,0,255))).filter(ImageFilter.GaussianBlur(1.1)); im=Image.new('RGBA',(w,h),(255,255,255,0)); im.putalpha(l); im.save(f'{o}/{n}_o.png')
    g=np.asarray(c.convert('L'),float); d=np.hypot(*np.gradient(np.asarray(c.convert('L').filter(ImageFilter.GaussianBlur(1.2)),float)))   # 線稿：灰階＋邊緣
    b=np.clip(g*.55+d*16,0,255).astype('uint8'); Image.fromarray(b).save(f'{o}/{n}_b.jpg',quality=90)
    ys,xs=np.where(np.asarray(a)>0); print(n,[round(x,3) for x in (xs.min()/w,ys.min()/h,xs.max()/w,ys.max()/h)])
