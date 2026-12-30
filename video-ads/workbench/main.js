// 畫面全部由 seek(t) 決定：同一個 t 永遠得到同一格，可逐格渲染，也可直接用瀏覽器預覽（?play=1）。
const Q=new URLSearchParams(location.search),V=CONFIG[Q.get('v')||'sv01'],F=Q.get('f')||'9x16',D=V.dur,E=V.E,B=V.layout==='B';
const $=s=>document.querySelector(s),el=(h,p)=>{const t=document.createElement('template');t.innerHTML=h.trim();return p.appendChild(t.content.firstChild)};
const H=F==='4x5'?1350:1920;$('#frame').style.height=H+'px';
// 版面：set/push = [ui 頂邊 y, 縮放]；note=上排標註 y；nb=下方標註 y；end=[CTA 頂邊, 縮放]
const L=({A:{'9x16':{title:196,note:346,set:[474,.76],push:[368,1.05],nb:1282,cta:1458,end:[205,1]},'4x5':{title:26,note:152,set:[262,.7],push:[166,.92],nb:996,cta:1138,end:[44,.96]}},
 B:{'9x16':{icons:184,title:246,note:410,set:[520,.73],push:[404,.95],nb:1280,big:1132,cmd:1424,end:[205,1]},'4x5':{icons:22,title:76,note:226,set:[322,.645],push:[222,.89],nb:982,big:880,cmd:1172,end:[44,.96]}}})[V.layout][F];

/* ---------- UI 內容 ---------- */
$('#pj').textContent=V.project;$('#prompt').textContent=V.prompt;$('#rtext').textContent=V.reply;$('#lt').textContent=V.listTitle;$('#rd').textContent=V.ready;$('#rn').textContent=V.readyNote;$('#tool2').textContent='▸ Edit(timeline.json · 9 cuts)';
[V.project,'新品開箱','門市日常','課程預告','客戶見證','直播精華','週報短片'].forEach(x=>el(`<div>${x}</div>`,$('#projs')));
$('.spark').innerHTML=[0,30,60,90,120,150].map(a=>`<path d="M-9 0H9" transform="rotate(${a})"/>`).join('');
const src=n=>`assets/clip/${n}.jpg`,S=V.segs;$('#tot').textContent=`00:${E.toFixed(2).padStart(5,'0')}`;
S.slice(1,5).forEach(s=>el(`<img src="${src(Math.round(s.s*30)+20)}">`,$('#thumbs')));
const rows=V.tasks.map(x=>el(`<div class="row"><div class="ck"><svg viewBox="0 0 42 42"><circle class="ring" cx="21" cy="21" r="17"/><circle class="arc" cx="21" cy="21" r="17" stroke-dasharray="30 200"/><g class="g"><circle class="on" cx="21" cy="21" r="20"/><path class="v" d="M12 21.5l6.5 6.5L30.5 15" stroke-dasharray="40"/></g></svg></div><span>${x}</span></div>`,$('#rows')));
/* ---------- 時間軸 ---------- */
const PPS=732/E,X0=36,sfxN=['whoosh','pop','click','glass','riser','tap','paper','swell'];
for(let i=0;i<=E;i++)el(`<span style="left:${i*PPS}px">${i%2?'':'0:'+String(i).padStart(2,'0')}</span>`,$('#ruler'));
let ty=0;const trk=(n,h)=>{const e=el(`<div class="trk" style="top:${ty}px;height:${h}px"><label>${n}</label></div>`,$('#tracks'));ty+=h;return e};
const T1=trk('T1',25),G1=trk('G1',22),V1=trk('V1',42),A1=trk('A1',26),A2=trk('A2',19),A3=trk('A3',19),M1=trk('M1',19);
const box=(p,c,t,d,h='')=>el(`<div class="c ${c}" style="left:${X0+t*PPS}px;width:${d*PPS-2}px">${h}</div>`,p);
const wave=(w,h,k,col)=>{let d='';for(let x=2;x<w;x+=3){const a=(.25+.7*Math.abs(Math.sin(x*.21*k)*Math.sin(x*.057+k)))*h/2;d+=`M${x} ${h/2-a}V${h/2+a}`}return `<svg width="${w}" height="${h}"><path d="${d}" stroke="${col}" stroke-width="1.7"/></svg>`};
const vc=S.map(s=>box(V1,'V',s.t,s.e-s.t,`<img src="${src(Math.round(s.s*30)+20)}"><span>${s.n}</span>`));
const ac=S.map((s,i)=>box(A1,'A',s.t,s.e-s.t,wave((s.e-s.t)*PPS,22,1+i*.37,'#b79bf0')));
const gaps=S.slice(1).map(s=>[V1,A1].map(p=>el(`<div class="gap" style="left:${X0+s.t*PPS}px;width:13px"></div>`,p)));
const tc=S.map(s=>box(T1,'T',s.t+.06,s.e-s.t-.1,s.c));
const gc=S.map((s,i)=>i%3===1?null:box(G1,'G',s.t+.16,(s.e-s.t)*.62,i%2?'字卡':'動效')).filter(Boolean);
const sc=[];S.forEach((s,i)=>{sc.push(box(A2,'S',s.t,Math.min(1.15,s.e-s.t-.1),sfxN[i%8]));sc.push(box(A3,'S',s.t+.5,Math.min(1.05,s.e-s.t-.2),sfxN[(i+3)%8]))});
const mc=box(M1,'M',0,E,wave(E*PPS,15,.6,'#79bfe6'));
/* ---------- 前景文案 ---------- */
const ov=$('#ov'),LOGOS=(window.ICONS||[]).map(s=>`<div>${s}</div>`).join('');let cta,big,cmd,icons,tag;
const T3=V.title,title=el(`<div class="title" style="top:${L.title}px;font-size:${V.titleSize}px"><span class="wht">${T3[0]}</span><span class="red" style="font-size:${B?1.6:1.16}em">${T3[1]}</span>${T3[2]?`<span class="wht">${T3[2]}</span>`:''}</div>`,ov);
// 三個手寫標註：左＝AI 工作區，右＝成片，下＝剪輯線
const [sy,ss]=L.set,X=u=>540+(u-790)*ss,Y=u=>sy+u*ss,ny=L.note;
const mk=(txt,css,p1,p2)=>{const n=el(`<div class="note" style="${css}">${txt}</div>`,ov),a=el(`<svg class="arr" width="1080" height="${H}" style="left:0;top:0"><path pathLength="1" d="${p1}"/><path pathLength="1" d="${p2}"/></svg>`,ov);return [n,a]};
const lx=X(205),ly=Y(232),rx=X(1118),ry=Y(150),bx=X(960),by=Y(985);
const notes=[
 mk(V.notes.left,`left:84px;top:${ny+14}px`,`M58 ${ny+62} C4 ${ny+130} 12 ${ly-60} ${lx-24} ${ly}`,`M${lx-58} ${ly-10} L${lx-22} ${ly+2} L${lx-28} ${ly-38}`),
 mk(V.notes.right,`right:60px;top:${ny+(B?8:0)}px`,`M908 ${ny+76} C930 ${ny+130} 905 ${ry-34} ${rx} ${ry}`,`M${rx+32} ${ry-34} L${rx-2} ${ry} L${rx+42} ${ry+12}`),
 mk(V.notes.bottom,`left:150px;top:${L.nb}px`,`M598 ${L.nb+54} C690 ${L.nb+62} 706 ${by+44} ${bx} ${by}`,`M${bx-10} ${by+40} L${bx} ${by-2} L${bx+38} ${by+20}`)];
if(!B){
  cta=el(`<div class="cta" style="top:${L.cta}px"><span class="wht">${V.cta}</span><b class="red">${V.price}</b><svg class="dn" viewBox="0 0 46 60"><path d="M23 6V52M5 35L23 53L41 35"/></svg></div>`,ov);
  $('#shade').style.background=`linear-gradient(180deg,rgba(8,9,12,.55) 0,rgba(8,9,12,.2) ${sy-40}px,transparent ${sy}px,transparent ${L.cta-90}px,rgba(8,9,12,.55) ${L.cta+20}px,rgba(8,9,12,.35) 100%)`;
}else{
  icons=el(`<div class="icons" style="top:${L.icons}px">${LOGOS}</div>`,ov);
  el(`<div id="bs" style="left:0;width:100%;top:${L.big-110}px;height:${L.cmd-L.big+150}px;background:linear-gradient(180deg,transparent,rgba(8,9,12,.88) 36%,rgba(8,9,12,.82) 80%,transparent)"></div>`,ov);
  big=el(`<div class="big" style="top:${L.big}px"><p>${V.priceLabel}</p><b class="red">${V.price}</b></div>`,ov);
  cmd=el(`<div class="cmd" style="top:${L.cmd}px"><small>${V.cmdTag}</small><p><span id="ct"></span><i id="caret"></i></p><em><svg viewBox="0 0 40 40"><path d="M20 34V7M8 19L20 7L32 19"/></svg></em></div>`,ov);
  tag=el(`<div class="tag" style="right:40px;top:${L.cmd-42}px;font-size:36px">買斷 ${V.price}</div>`,ov);
  $('#shade').style.background=`linear-gradient(180deg,rgba(8,9,12,.55) 0,rgba(8,9,12,.18) ${sy-40}px,transparent ${sy}px)`;
}
/* ---------- 結尾 CTA ---------- */
const Z=V.end,end=$('#end');end.style.top=L.end[0]+'px';end.style.transform=`scale(${L.end[1]})`;
end.innerHTML=`<div class="tag e1">${Z.tag}</div>
<h1 class="e2 wht">${Z.head[0]}</h1><h1 class="e3 red">${Z.head[1]}</h1><hr class="e4">
<div class="pr e5"><div><small>一次買斷</small><b class="red">${V.price}</b></div><div class="was">原價 <s>${Z.was}<i></i></s><em>${Z.perk}</em></div></div>
<div class="tools e6"><div class="icons">${LOGOS}</div><span>${Z.tools}</span></div>
<div class="pts">${Z.points.map(p=>`<div class="pt"><svg viewBox="0 0 40 40"><path pathLength="1" d="M6 21L16 31L35 9"/></svg><p>${p[0]}<br>${p[1]}</p></div>`).join('')}</div>
<div class="btn"><u></u><span>${Z.button}</span><svg viewBox="0 0 46 40"><path d="M4 20H40M26 6L40 20L26 34"/></svg></div>
<div class="safe e8"><svg viewBox="0 0 30 34"><path d="M15 2L28 7V16C28 24 22 30 15 32C8 30 2 24 2 16V7Z"/><path d="M9 17L13.5 21.5L21.5 12.5"/></svg>${Z.safe}</div><div class="brand e9">${Z.brand}</div>
<div class="cur big3"><i style="border-color:#fff"></i><svg viewBox="0 0 30 34"><path d="M3 2L27 19L15.5 20.5L9.5 31Z" fill="#5cc8ff" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg><span style="background:#5cc8ff">換你出片</span></div>`;
/* ---------- GSAP 主時間軸 ---------- */
const tl=gsap.timeline({paused:true});
const cam={cx:760,top:sy+76,s:ss*.95,rx:3,ry:V.tilt,rz:V.tilt>0?1.2:-1.2,blur:0};
const dir=V.tilt>0?1:-1,pCx=B?890:900;
tl.to(cam,{cx:790,top:sy,s:ss,rx:1,ry:1.6*dir,rz:0,duration:1.5,ease:'power3.out'},0)
  .to(cam,{s:ss*1.012,ry:.4*dir,duration:V.push-1.5,ease:'none'},1.5)
  .to(cam,{cx:pCx,top:L.push[0],s:L.push[1],rx:.4,ry:-1.6*dir,duration:.9,ease:'power4.inOut'},V.push-.15)
  .to(cam,{cx:B?935:955,s:L.push[1]*1.01,ry:1.6*dir,duration:E-.35-(V.push+.75),ease:'sine.inOut'},V.push+.75)
  .to(cam,{cx:780,top:sy+150,s:ss*.9,ry:-9*dir,rx:4,blur:13,duration:1.0,ease:'power3.inOut'},E-.3)
  .to(cam,{ry:-3*dir,s:ss*.95,duration:D-E-.7,ease:'none'},E+.7);
// 任務清單
rows.forEach((r,i)=>{const t=V.ticks[i],q=s=>r.querySelector(s);
  gsap.set(q('.g'),{scale:0,transformOrigin:'50% 50%'});gsap.set(q('.v'),{strokeDashoffset:40});gsap.set(q('.arc'),{opacity:0});gsap.set(r.lastChild,{opacity:.42,transformOrigin:'0 50%'});
  tl.set(q('.arc'),{opacity:1},Math.max(0.01,i?V.ticks[i-1]+.08:t-.6)).set(q('.arc'),{opacity:0},t)
    .to(q('.g'),{scale:1,duration:.38,ease:'back.out(3)'},t).to(q('.v'),{strokeDashoffset:0,duration:.22,ease:'power2.out'},t+.07)
    .to(r.lastChild,{opacity:1,duration:.12},t).fromTo(r.lastChild,{x:0},{x:9,duration:.1,yoyo:true,repeat:1,immediateRender:false},t)});
gsap.set('#ready',{opacity:0,y:18,scale:.95});tl.to('#ready',{opacity:1,y:0,scale:1,duration:.4,ease:'back.out(2)'},V.readyAt);
if(B){gsap.set(['#bubble','#reply','#tasks'],{opacity:0,y:40});tl.to('#bubble',{opacity:1,y:0,duration:.3,ease:'power3.out'},V.send+.08).to('#reply',{opacity:1,y:0,duration:.3,ease:'power3.out'},V.send+.24).to('#tasks',{opacity:1,y:0,duration:.35,ease:'back.out(1.5)'},V.send+.36)}
// 時間軸生長：去空白 → 字幕 → 字卡 → 音效 → 配樂
const [k1,k2,k3,k4]=V.ticks,cut=k1-.55;
vc.forEach((c,i)=>{const o=i*13;gsap.set([c,ac[i]],{x:o});gsap.set(c,{filter:'saturate(.25) brightness(.8)'});if(i)gsap.set(gaps[i-1],{x:o-13,opacity:0});
  tl.to([c,ac[i]],{x:0,duration:.34,ease:'power4.inOut'},cut+.28+i*.012).to(c,{filter:'saturate(1) brightness(1)',duration:.2},cut+.3+i*.03);
  if(i)tl.to(gaps[i-1],{opacity:1,duration:.05},.12+i*.03*(cut>.8?2:1)).to(gaps[i-1],{scaleX:0,x:0,transformOrigin:'0 50%',duration:.24,ease:'power3.in'},cut+.28+i*.012)});
const popIn=(a,t,st)=>a.forEach((c,i)=>{gsap.set(c,{opacity:0,y:-20,scaleX:.3,transformOrigin:'0 50%'});tl.to(c,{opacity:1,duration:.05},t+i*st).to(c,{y:0,scaleX:1,duration:.3,ease:'back.out(1.9)'},t+i*st)});
popIn(tc,k2-.9,.1);popIn(gc,k3-.6,.09);popIn(sc,k3+.15,.055);
gsap.set(mc,{clipPath:'inset(0 100% 0 0)'});tl.to(mc,{clipPath:'inset(0 0% 0 0)',duration:.6,ease:'power2.inOut'},k4-.25);
// Agent 游標：每一步都對應時間軸上的真實變化
const cur=(name,col)=>el(`<div class="cur"><i style="border-color:${col}"></i><svg viewBox="0 0 30 34"><path d="M3 2L27 19L15.5 20.5L9.5 31Z" fill="${col}" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg><span style="background:${col}">${name}</span></div>`,$('#cursors'));
const c1=cur('剪輯 AI','#5cc8ff'),c2=cur('字幕 AI','#F5C542'),c3=cur('音效 AI','#34D399');c3.classList.add('up');
const at=(t,row)=>({x:740+X0+t*PPS,y:846+row});
const mv=(c,t,p,d=.32)=>tl.to(c,{...p,duration:d,ease:'power3.inOut'},t),show=(c,t)=>tl.to(c,{opacity:1,duration:.12},t),hide=(c,t)=>tl.to(c,{opacity:0,duration:.2},t);
const click=(c,t)=>{tl.fromTo(c.querySelector('i'),{scale:.2,opacity:.9},{scale:1.5,opacity:0,duration:.4,ease:'power2.out',immediateRender:false},t).to(c.querySelector('svg'),{scale:.78,duration:.07,yoyo:true,repeat:1,transformOrigin:'0 0'},t-.05)};
gsap.set(c1,at(E*.7,70));show(c1,.05);mv(c1,.3,at(S[1].t,66),cut-.1);click(c1,cut+.24);mv(c1,cut+.36,at(S[5].t,72),.6);mv(c1,k3-.1,at(E*.9,60),.6);
gsap.set(c2,at(E*.95,-150));show(c2,k1-.05);mv(c2,k1,at(.6,14),k2-.9-k1);click(c2,k2-.9);tl.to(c2,{...at(E*.8,14),duration:1,ease:'none'},k2-.8);
gsap.set(c3,{x:1430,y:560});show(c3,k2+.2);mv(c3,k2+.3,at(1,136),k3-k2-.25);click(c3,k3+.12);tl.to(c3,{...at(E*.9,140),duration:1.05,ease:'none'},k3+.16);mv(c3,k4+.2,at(E*.55,165),.5);
// 推近後：每換一段，字幕 AI 選取該段大字、剪輯 AI 修該段切點、音效 AI 補該段音效
const sel=$('#sel');gsap.set(sel,{opacity:0});
S.slice(V.dropSeg).forEach((s,i)=>{const t=s.t,d=s.e-s.t,b=s.box,k=i+V.dropSeg;
  if(b&&d>1){const x=b[0]*396,y=b[1]*704,w=b[2]*396,h=b[3]*704;mv(c2,t-.12,{x:762+x+w-8,y:82+y+h-6},.42);click(c2,t+.36);
    tl.set(sel,{left:x,top:y,width:w,height:h},t+.35).fromTo(sel,{opacity:0,scale:1.1},{opacity:1,scale:1,duration:.22,ease:'back.out(2)',immediateRender:false},t+.36).to(sel,{opacity:0,duration:.12},t+Math.min(d-.2,1.15))}
  else mv(c2,t,{x:1290+i*6,y:618},.5);
  if(i%2===0&&k<S.length-1){mv(c1,t+.35,at(s.e,64),.5);click(c1,t+.9);tl.to(c1,{x:'+=9',duration:.16,yoyo:true,repeat:1},t+.95)}
  else{mv(c3,t+.3,at(s.t+.4,138),.5);click(c3,t+.85);tl.fromTo(sc[k*2],{filter:'brightness(2.2)'},{filter:'brightness(1)',duration:.4,immediateRender:false},t+.85)}});
[c1,c2,c3].forEach(c=>hide(c,E-.35));
// 前景文案
tl.fromTo(title,{scale:.92},{scale:1,duration:.55,ease:'back.out(2)'},0);
notes.forEach(([n,a],i)=>{const t=V.noteAt[i],p=a.querySelectorAll('path');gsap.set(n,{rotation:[-4,-4,-3][i],transformOrigin:'50% 50%'});
  tl.fromTo(n,{clipPath:'inset(-20% 100% -20% 0)',opacity:0},{clipPath:'inset(-20% -5% -20% 0)',opacity:1,duration:.5,ease:'power1.inOut'},t);
  gsap.set(p,{strokeDasharray:'1 2',strokeDashoffset:1.02});gsap.set(a,{opacity:0});tl.set(a,{opacity:1},t+.4).to(p[0],{strokeDashoffset:0,duration:.35,ease:'power2.inOut'},t+.42).to(p[1],{strokeDashoffset:0,duration:.16},t+.76).to([n,a],{opacity:0,duration:.25},V.push-.2)});
const sweep=(e,t)=>{tl.fromTo(e,{backgroundPosition:'130% 0,0 0'},{backgroundPosition:'-60% 0,0 0',duration:1,ease:'power1.inOut',immediateRender:false},t)};
document.querySelectorAll('.red').forEach(e=>gsap.set(e,{backgroundPosition:'130% 0,0 0'}));
const tr=title.querySelector('.red');sweep(tr,.55);sweep(tr,V.drop+.1);sweep(tr,(V.drop+E)/2+1.2);
if(!B){const pb=cta.querySelector('b');
  [V.drop,(V.drop+E)/2,E-2.4].forEach((t,i)=>{tl.fromTo(cta,{scale:1},{scale:1.06,duration:.2,ease:'power2.out',immediateRender:false},t).to(cta,{scale:1,duration:.5,ease:'elastic.out(1,.5)'},t+.2);sweep(pb,t+.1);tl.to(cta.querySelector('.dn'),{y:14,duration:.25,yoyo:true,repeat:3,ease:'sine.inOut'},t+.4)});
}else{
  tl.fromTo(icons.children,{y:-14},{y:0,duration:.35,stagger:.07,ease:'back.out(2)'},0);
  const e=cmd.querySelector('em');tl.to(e,{scale:.78,duration:.08},V.send-.08).to(e,{scale:1,duration:.4,ease:'back.out(3)'},V.send).fromTo(e,{boxShadow:'0 0 0 0px rgba(240,40,50,.9)'},{boxShadow:'0 0 0 46px rgba(240,40,50,0)',duration:.5,immediateRender:false},V.send);
  gsap.set(tag,{rotation:-3});tl.fromTo(tag,{scale:1},{scale:1.12,duration:.18,yoyo:true,repeat:1,immediateRender:false},V.drop).to(tag,{scale:0,duration:.25,ease:'back.in(2)'},V.priceAt-.15);
  gsap.set(['#bs',big],{opacity:0});tl.to('#bs',{opacity:1,duration:.25},V.priceAt-.1).set(big,{opacity:1},V.priceAt).fromTo(big,{scale:.35,y:50},{scale:1,y:0,duration:.75,ease:'elastic.out(1,.55)'},V.priceAt);
  sweep(big.querySelector('b'),V.priceAt+.8);sweep(big.querySelector('b'),V.priceAt+2.8);
}
// 結尾：鏡頭後退失焦，賣點逐一彈入，游標按下按鈕
tl.to('#ov',{opacity:0,duration:.28},E-.3).to('#shade',{opacity:0,duration:.3},E-.3).fromTo('#dim',{opacity:0},{opacity:1,duration:.7,ease:'power2.inOut'},E-.3).set('#end',{visibility:'visible'},E-.05);
const q=s=>end.querySelector(s),inn=(s,t,f={y:46},ease='back.out(1.7)')=>tl.fromTo(q(s),{opacity:0,...f},{opacity:1,x:0,y:0,scale:1,duration:.5,ease},t);
gsap.set(q('.e1'),{rotation:-5});tl.fromTo(q('.e1'),{opacity:0,scale:2.1},{opacity:1,scale:1,duration:.32,ease:'power4.in'},E-.02).fromTo('#end',{x:0},{x:5,duration:.05,yoyo:true,repeat:3,immediateRender:false},E+.3);
inn('.e2',E+.3);inn('.e3',E+.5);sweep(q('.e3'),E+1);tl.fromTo(q('.e4'),{scaleX:0},{scaleX:1,duration:.6,ease:'power3.out'},E+.8);
inn('.e5',E+1,{scale:.6},'elastic.out(1,.6)');sweep(q('.e5 b'),E+1.5);tl.fromTo(q('.was i'),{scaleX:0},{scaleX:1,duration:.3,ease:'power2.inOut'},E+1.45);
inn('.e6',E+1.7);tl.fromTo(end.querySelectorAll('.tools .icons>div'),{scale:0},{scale:1,duration:.4,stagger:.1,ease:'back.out(2.6)'},E+1.75);
end.querySelectorAll('.pt').forEach((p,i)=>{const t=E+2.2+i*.25;tl.fromTo(p,{opacity:0,y:40,scale:.9},{opacity:1,y:0,scale:1,duration:.42,ease:'back.out(1.9)'},t);const c=p.querySelector('path');gsap.set(c,{strokeDasharray:'1 2',strokeDashoffset:1.02});tl.to(c,{strokeDashoffset:0,duration:.25},t+.2)});
const bt=q('.btn');tl.fromTo(bt,{opacity:0,scale:.7},{opacity:1,scale:1,duration:.6,ease:'elastic.out(1,.6)'},E+3.35);inn('.e8',E+3.6,{y:20},'power3.out');inn('.e9',E+3.75,{y:20},'power3.out');
const hc=q('.big3');gsap.set(hc,{x:1120,y:1330});tl.to(hc,{opacity:1,duration:.1},E+3.9).to(hc,{x:868,y:1108,duration:.65,ease:'power3.inOut'},E+3.9);click(hc,E+4.62);
tl.to(bt,{scale:.95,duration:.08},E+4.57).to(bt,{scale:1,duration:.5,ease:'elastic.out(1,.45)'},E+4.66).fromTo(bt,{boxShadow:'0 14px 50px rgba(225,25,40,.5),0 0 0 0px rgba(255,70,70,.8)'},{boxShadow:'0 14px 50px rgba(225,25,40,.5),0 0 0 44px rgba(255,70,70,0)',duration:.6,immediateRender:false},E+4.64);
[4.2,5.3].forEach(k=>tl.fromTo(q('.btn u'),{x:-260},{x:1100,duration:.8,ease:'power1.inOut',immediateRender:false},E+k));
tl.to(q('.btn svg'),{x:12,duration:.22,yoyo:true,repeat:5,ease:'sine.inOut'},E+5.0).to(bt,{scale:1.025,duration:.3,yoyo:true,repeat:1,ease:'sine.inOut'},E+5.5);
tl.set({},{},D);
/* ---------- 逐格狀態 ---------- */
const CV='M0 90 C60 90 70 4 130 14 S190 34 330 24';$('#cv').setAttribute('d',CV);
const fmt=t=>`00:${String(Math.floor(t)).padStart(2,'0')}.${String(Math.floor(t%1*100)).padStart(2,'0')}`,clip=$('#clip');let last='';
window.seek=async t=>{
  tl.seek(Math.min(t,D-.001),false);
  const T=t;t=Math.min(t,E-1/30); // CTA 段：工作台停在最後一格當背景
  const wob=k=>Math.sin(T*k*1.7+k)*.6+Math.sin(T*k*.9)*.4; // 手持微晃
  const wt=`translate3d(${540+wob(.8)*3}px,${cam.top+wob(1.1)*3}px,0) rotateX(${cam.rx+wob(.6)*.12}deg) rotateY(${cam.ry+wob(.5)*.18}deg) rotateZ(${cam.rz}deg) scale3d(${cam.s},${cam.s},${cam.s}) translate3d(${-cam.cx}px,0,0)`;document.querySelectorAll('.world').forEach(w=>w.style.transform=wt);document.querySelectorAll('.scene').forEach(w=>w.style.filter=cam.blur>.2?`blur(${cam.blur}px)`:'none');
  const i=S.findLastIndex(s=>t>=s.t-1e-6),s=S[i],u=t-s.t,f=Math.min(s.clean[1],Math.max(s.clean[0],Math.round(s.s*30)+Math.round(u*30)));
  const n=src(f);if(n!==last){clip.src=n;last=n;await clip.decode()}
  const z=i&&u<.2?1-u/.2:0;clip.style.transform=`scale(${1+z*z*.16})`;clip.style.filter=z>.25?`blur(${(z*z*6).toFixed(1)}px)`:'none';$('#flash').style.opacity=i?Math.max(0,1-u/.1)*.35:0;
  $('#i1').textContent=`第 ${i+1} / ${S.length} 段`;$('#i2').textContent=s.n;$('#i3').textContent=`${s.t.toFixed(2)} → ${s.e.toFixed(2)} s`;$('#i4').textContent=s.c;$('#i5').textContent=`${(s.t+.06).toFixed(2)} → ${(s.e-.04).toFixed(2)} s`;
  $('#i6').innerHTML=[0,1,2,3].map(k=>`<code><span>${sfxN[(i+k*3)%8]}</span><span>${(s.t+k*.3).toFixed(2)}</span></code>`).join('');
  const cv=$('#cv'),pt=cv.getPointAtLength(cv.getTotalLength()*Math.min(1,u/(s.e-s.t)));$('#cd').setAttribute('cx',pt.x);$('#cd').setAttribute('cy',pt.y);
  $('#tc').textContent=fmt(t);$('#ph').style.transform=`translateX(${t*PPS}px)`;
  $('#count').textContent=`${V.ticks.filter(k=>t>=k).length} / 4`;
  document.querySelectorAll('.arc').forEach(a=>a.setAttribute('transform',`rotate(${t*520} 21 21)`));$('.spark').style.transform=`rotate(${t*70}deg)`;
  vc.forEach((c,k)=>c.style.outline=k===i?'2px solid #dbe7ff':'none');
  if(B){const n=V.cmd.length;const k=Math.max(0,Math.min(n,Math.floor((t+.12)/(V.send-.12+.12)*n)));$('#ct').textContent=V.cmd.slice(0,k);$('#caret').style.opacity=k<n||t%1<.5?1:0}
  $('#grain').style.transform=`translate(${(T*30*97)%256}px,${(T*30*61)%256}px)`;
  await document.fonts.ready;
};
window.ready=(async()=>{await document.fonts.load('62px Iansui',Object.values(V.notes).join(''));await seek(0);await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
  if(Q.get('play')){const s=performance.now();const lp=async()=>{await seek(((performance.now()-s)/1000)%D);requestAnimationFrame(lp)};lp()}})();
