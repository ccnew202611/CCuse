"""SV-01～03：螢幕放在書桌上。 python desk.py still|open [解析度%] [取樣] [起格 迄格]"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
mode=sys.argv[1]; pct=int(sys.argv[2]); spp=int(sys.argv[3]); s=reset(spp); R=math.radians
SW=.62; SH=SW*1020/1560; Z0=.105; ZC=Z0+SH/2
hdri('apartment',.10,R(200))
blk=mat('body',(.012,.012,.013),.38,.0,.1); alu=mat('alu',(.16,.165,.175),.30,1); 
# 桌面＋前緣
box((2.4,.95,.035),(0,-.20,-.0175),wood(),.004)
# 螢幕：機身、玻璃邊框、背殼、支架與底座
box((SW+.014,.012,SH+.022),(0,.0075,ZC-.003),alu,.004,4); box((SW+.011,.003,SH+.019),(0,.0006,ZC-.003),mat('glass',(.003,.003,.0035),.08,0,1),.0015)
image_plane([(-SW/2,-.0012,Z0),(SW/2,-.0012,Z0),(SW/2,-.0012,Z0+SH),(-SW/2,-.0012,Z0+SH)],f'{A}/ui.png',3.2)
box((.30,.04,.22),(0,.033,ZC),blk,.012,5); box((.062,.012,.26),(0,.075,.13),alu,.005,4,(R(-8),0,0)); box((.235,.185,.007),(0,.045,.0035),alu,.0034,5)
# 鍵盤
key=mat('key',(.030,.031,.034),.48); kb=box((.30,.112,.010),(-.03,-.30,.008),alu,.004,4,(R(3),0,R(2.5)))
for j in range(5):
    x=-.143
    for w in ([1]*14 if j<4 else [1.25,1.25,1.25,5.6,1.25,1.25,1.25,1]):
        u=.0205*w; box((u-.0028,.0172,.0065),(x+u/2-.0006,.041-j*.0205,.0082),key,.0022,3,parent=kb); x+=u
# 滑鼠
bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=(.190,-.305,.012),segments=48,ring_count=24); o=bpy.context.object; o.scale=(.031,.056,.024); o.rotation_euler=(0,0,R(-8)); o.data.materials.append(mat('mouse',(.42,.42,.42),.28,0,.4)); bpy.ops.object.shade_smooth()
# 筆記本＋筆
box((.150,.210,.013),(-.315,-.40,.0068),mat('cover',(.020,.045,.040),.6),.003,3,(0,0,R(14))); box((.144,.204,.0135),(-.313,-.40,.0078),mat('pg',(.62,.56,.45),.8),.001,2,(0,0,R(14)))
box((.075,.075,.012),(-.165,-.43,.0065),mat('memo',(.80,.62,.16),.75),.001,2,(0,0,R(-9)))
cyl(.0042,.142,(-.300,-.42,.0185),mat('pen',(.02,.02,.022),.2,.6),(R(90),0,R(38)))
# 馬克杯
mg=mat('mug',(.50,.47,.42),.32,0,.3); c=cyl(.040,.092,(.262,-.175,.046),mg,caps='TRIFAN',bev=.003); cyl(.0365,.001,(.262,-.175,.0885),mat('coffee',(.018,.007,.003),.08),bev=0)
bpy.ops.mesh.primitive_torus_add(major_radius=.026,minor_radius=.0055,location=(.306,-.185,.048),rotation=(R(90),0,R(-15))); bpy.context.object.data.materials.append(mg)
# 檯燈（畫面右後，暖光主來源）
brs=mat('brass',(.55,.33,.12),.28,1); cyl(.065,.014,(.415,.20,.007),brs); cyl(.006,.40,(.415,.20,.21),brs)
cyl(.115,.15,(.415,.20,.44),mat('shade',(.85,.62,.36),.9,0,0,(1,.56,.22),2.6),r2=.075,caps='NOTHING',bev=0)
bpy.ops.object.light_add(type='POINT',location=(.415,.20,.43)); L=bpy.context.object.data; L.energy=9; L.color=(1,.62,.30); L.shadow_soft_size=.03
# 書＋盆栽
x=-.70
for i,(w,h,col) in enumerate(((.030,.215,(.18,.03,.03)),(.022,.235,(.03,.06,.12)),(.036,.205,(.34,.27,.17)),(.026,.225,(.02,.08,.06)),(.030,.198,(.22,.12,.04)))): box((w,.155,h),(x+w/2,.17,h/2),mat('bk%d'%i,col,.7),.002); x+=w+.002
cyl(.055,.10,(-.385,.17,.05),mat('pot',(.35,.30,.25),.7),r2=.062)
import random; random.seed(4); lf=mat('leaf',(.025,.085,.030),.45)
for i in range(26):
    a=random.uniform(0,6.28); t=random.uniform(.15,1.0); l=random.uniform(.16,.30); bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=16,ring_count=8,location=(-.385+math.cos(a)*math.sin(t)*l*.6,.17+math.sin(a)*math.sin(t)*l*.6,.11+math.cos(t)*l*.7)); o=bpy.context.object; o.scale=(.017,.0015,l*.45); o.rotation_euler=Vector((math.cos(a)*math.sin(t),math.sin(a)*math.sin(t),math.cos(t))).to_track_quat('Z','Y').to_euler(); o.data.materials.append(lf); bpy.ops.object.shade_smooth()
# 後牆：暗窗簾＋夜景散光
n=360; vs=[];fs=[]
for i in range(n):
    X=-2.2+4.4*i/(n-1); Y=1.15+.035*math.sin(X*34)+.02*math.sin(X*61+1); vs+=[(X,Y,-.8),(X,Y,2.6)]
    if i: fs.append((2*i-2,2*i,2*i+1,2*i-1))
me=bpy.data.meshes.new('cur'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('cur',me); bpy.context.collection.objects.link(o); me.materials.append(mat('cur',(.055,.040,.032),.95)); [setattr(p,'use_smooth',True) for p in me.polygons]
L1=[area((-.9,-.9,1.1),(0,-.2,.0),.7,7,(.55,.70,1)), area((.75,.55,.95),(0,0,.2),.35,9,(1,.62,.32)), area((.1,-1.1,1.5),(0,-.35,0),.9,4.5,(1,.86,.72))]
for o in L1: o.visible_glossy=False
# 相機：正面定格要讓 UI 剛好落在 (x=(u-790)*.76+540, y=474+v*.76)，外擴 1.25 倍供推拉與 4:5 使用
OV=1.25; W0,H0=1080,1920; W,H=int(W0*OV),int(H0*OV); s.render.resolution_x=W; s.render.resolution_y=H
P=[(-SW/2,-.0012,Z0+SH),(SW/2,-.0012,Z0+SH),(SW/2,-.0012,Z0),(-SW/2,-.0012,Z0)]; dist=1.12; focus=(0,0,ZC)
def pose(ang,d,h): return (math.sin(ang)*d*-1,-math.cos(ang)*d,ZC+h)
cam=camera(pose(R(1.5),dist,.215),(0,0,ZC-.02),50,1.8,dist)
def fit(k=1.0,cx=533.3,cy=840,sw=1040):
    d=cam.data
    for _ in range(6):
        q=corners(cam,P); w=((q[1][0]-q[0][0])+(q[2][0]-q[3][0]))/2; d.lens*=sw*k/w
        q=corners(cam,P); mx=sum(a[0] for a in q)/4; my=sum(a[1] for a in q)/4; tx=cx+(W-W0)/2; ty=cy+(H-H0)/2; d.shift_x+=(mx-tx)/W; d.shift_y-=(my-ty)/W
fit(); lens,sx,sy=cam.data.lens,cam.data.shift_x,cam.data.shift_y; print('lens',lens,corners(cam,P))
info={'W':W,'H':H,'ox':(W-W0)/2,'oy':(H-H0)/2}
if mode=='still':
    info['still']=corners(cam,P); json.dump(info,open(f'{A}/desk.json','w')); shoot(f'{A}/desk_still.png',W,H,pct)
else:
    a,b=int(sys.argv[4]),int(sys.argv[5]); N=45; out=[]
    for i in range(N):
        e=1-(1-i/N)**3; ang=R(24+(1.5-24)*e); d=dist*(1.06-.06*e); cam.data.lens=lens; cam.data.shift_x=sx; cam.data.shift_y=sy+.035*(1-e); aim(cam,pose(ang,d,.215+.10*(1-e)),(.02*(1-e),0,ZC-.02),R(-1.2)*(1-e)); cam.data.dof.focus_distance=d*.98
        out.append(corners(cam,P))
        if a<=i<b: shoot(f'{A}/desk_open_{i:02d}.png',W,H,pct)
    json.dump(out,open(f'{A}/desk_open.json','w'))
