"""SV-04～06：筆電近景。 python laptop.py base|glow [解析度%] [取樣]   glow＝只留螢幕光，供畫面換色時把鍵盤一起染色"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
import random
mode=sys.argv[1]; pct=int(sys.argv[2]); spp=int(sys.argv[3]); s=reset(spp); R=math.radians; glow=mode=='glow'
UW,UH=1400,875; SW=.300; SH=SW*UH/UW; TILT=R(17)   # 上蓋後仰
hdri('lobby',0 if glow else .10,R(40),(0,0,0) if glow else (.010,.0025,.002))
alu=mat('alu',(.055,.055,.06),.34,1); blk=mat('deck',(.010,.010,.011),.42,.3); gl=mat('glass',(.003,.003,.0035),.6); bsdf(gl).inputs['Specular IOR Level'].default_value=.05
box((1.8,1.0,.03),(0,-.05,-.0215),wood((.028,.008,.005),(.12,.040,.020),.30),.004)
D=.215; box((SW+.018,D,.0125),(0,-D/2,.0),alu,.004,5); box((SW-.012,.118,.0006),(0,-.074,.0064),blk,.0002,1)
# 鍵盤（字是真的幾何，會隨光亮起）
key=mat('key',(.013,.013,.015),.40,0,.15); leg=mat('leg',(.55,.55,.57),.6,0,0,(1,.80,.62),0 if glow else .28)
rows=[[('esc',1.3)]+[(f'F{i}',1) for i in range(1,13)]+[('',1)],[(c,1) for c in '`1234567890-=']+[('delete',1.45)],[('tab',1.45)]+[(c,1) for c in 'QWERTYUIOP[]\\'],[('caps',1.75)]+[(c,1) for c in "ASDFGHJKL;'"]+[('return',1.75)],[('shift',2.25)]+[(c,1) for c in 'ZXCVBNM,./']+[('shift',2.25)],[('fn',1),('ctrl',1),('opt',1),('cmd',1.3),('',5.2),('cmd',1.3),('opt',1),('<',1),('^',1),('>',1)]]
y=-.0215
for j,r in enumerate(rows):
    h=.0105 if j==0 else .0185; tot=sum(w for _,w in r); u=(SW-.018)/tot; x=-(SW-.018)/2; y-=h/2
    for c,w in r:
        W_=w*u; box((W_-.0026,h-.0026,.0022),(x+W_/2,y,.0076),key,.0009,3)
        if c:
            bpy.ops.object.text_add(location=(x+W_/2,y,.00878)); t=bpy.context.object; t.data.body=c; t.data.size=.0068 if len(c)==1 else .0036; t.data.align_x='CENTER'; t.data.align_y='CENTER'; t.data.materials.append(leg)
        x+=W_
    y-=h/2
box((.105,.066,.0004),(0,-.176,.0064),mat('pad',(.022,.022,.024),.26,.6),.0002,2)
# 上蓋＋螢幕
piv=(0,.004,.010); U=Vector((0,math.sin(TILT),math.cos(TILT))); Nn=Vector((0,-math.cos(TILT),math.sin(TILT))); B0=Vector(piv)+U*.014
lid=Vector(piv)+U*((SH+.030)/2); box((SW+.018,.0045,SH+.030),tuple(lid-Nn*.0032),alu,.0021,4,(-TILT,0,0)); box((SW+.014,.0010,SH+.026),tuple(lid),gl,.0004,2,(-TILT,0,0))
cyl(.0052,SW-.05,(0,.004,.0085),blk,(0,R(90),0))
P=[tuple(B0+U*SH+Nn*.0010+Vector((-SW/2,0,0))),tuple(B0+U*SH+Nn*.0010+Vector((SW/2,0,0))),tuple(B0+Nn*.0010+Vector((SW/2,0,0))),tuple(B0+Nn*.0010+Vector((-SW/2,0,0)))]
image_plane([P[3],P[2],P[1],P[0]],(1,1,1) if glow else (.30,.26,.27),2.2 if glow else 1.0)
if not glow:
    # 後景：紅金散景燈海＋暗紅牆
    bpy.ops.mesh.primitive_plane_add(size=6,location=(0,2.2,.6),rotation=(R(90),0,0)); bpy.context.object.data.materials.append(mat('w',(.075,.010,.010),.9))
    random.seed(11); it=[]
    for i in range(54):
        c=random.choice([(1,.52,.12),(1,.62,.20),(1,.74,.34),(1,.44,.10),(1,.10,.05),(1,.07,.06)]); it.append((random.uniform(-.75,.75),random.uniform(1.1,1.9),random.uniform(.05,1.0),random.uniform(.010,.021),c,random.uniform(2.5,7)))
    bokeh(it)
    for a in (area((-.45,.5,.6),(0,0,.1),.25,3.2,(1,.55,.20)),area((.5,.25,.5),(.05,-.05,0),.2,2.4,(1,.20,.14)),area((.05,-.7,.7),(0,-.1,0),.5,1.6,(1,.80,.62))): a.visible_glossy=a.visible_camera=False
OV=1.25; W0,H0=1080,1920; W,H=int(W0*OV),int(H0*OV); s.render.resolution_x=W; s.render.resolution_y=H
C=(.115,-.47,.262); T=(0,0,.125); cam=camera(C,T,44,2.2,.47); aim(cam,C,T,R(0))
d=cam.data
for _ in range(8):   # 螢幕寬 1046、中心 (538, 842)，整台入鏡
    q=corners(cam,P); w=max(a[0] for a in q)-min(a[0] for a in q); d.lens*=1046/w; q=corners(cam,P)
    mx=(max(a[0] for a in q)+min(a[0] for a in q))/2; my=(max(a[1] for a in q)+min(a[1] for a in q))/2; d.shift_x+=(mx-(538+(W-W0)/2))/W; d.shift_y-=(my-(842+(H-H0)/2))/W
q=corners(cam,P); print('lens',d.lens,[(round(a-135),round(b-240)) for a,b in q]); json.dump({'W':W,'H':H,'ox':(W-W0)/2,'oy':(H-H0)/2,'still':q},open(f'{A}/laptop.json','w'))
shoot(f'{A}/laptop_{mode}.png',W,H,pct)
