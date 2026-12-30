// 六支共用：小工具、掃光、游標點擊、結尾 CTA（用到各頁的 V/E/L/tl）
const $=s=>document.querySelector(s),el=(h,p)=>{const t=document.createElement('template');t.innerHTML=h.trim();return p.appendChild(t.content.firstChild)};
const LOGOS=(window.ICONS||[]).map(s=>`<div>${s}</div>`).join('');
function sweep(e,t){tl.fromTo(e,{backgroundPosition:'130% 0,0 0'},{backgroundPosition:'-60% 0,0 0',duration:1,ease:'power1.inOut',immediateRender:false},t)}
function initSweep(){document.querySelectorAll('.red').forEach(e=>gsap.set(e,{backgroundPosition:'130% 0,0 0'}));}
function click(c,t){tl.fromTo(c.querySelector('i'),{scale:.2,opacity:.9},{scale:1.5,opacity:0,duration:.4,ease:'power2.out',immediateRender:false},t).to(c.querySelector('svg'),{scale:.78,duration:.07,yoyo:true,repeat:1,transformOrigin:'0 0'},t-.05)}
function mountEnd(){
const Z=V.end,end=$('#end');end.style.top=L.end[0]+'px';end.style.transform=`scale(${L.end[1]})`;
end.innerHTML=`<div class="tag e1">${Z.tag}</div>
<h1 class="e2 wht">${Z.head[0]}</h1><h1 class="e3 red">${Z.head[1]}</h1><hr class="e4">
<div class="pr e5"><div><small>一次買斷</small><b class="red">${V.price}</b></div><div class="was">原價 <s>${Z.was}<i></i></s><em>${Z.perk}</em></div></div>
<div class="tools e6"><div class="icons">${LOGOS}</div><span>${Z.tools}</span></div>
<div class="pts">${Z.points.map(p=>`<div class="pt"><svg viewBox="0 0 40 40"><path pathLength="1" d="M6 21L16 31L35 9"/></svg><p>${p[0]}<br>${p[1]}</p></div>`).join('')}</div>
<div class="btn"><u></u><span>${Z.button}</span><svg viewBox="0 0 46 40"><path d="M4 20H40M26 6L40 20L26 34"/></svg></div>
<div class="safe e8"><svg viewBox="0 0 30 34"><path d="M15 2L28 7V16C28 24 22 30 15 32C8 30 2 24 2 16V7Z"/><path d="M9 17L13.5 21.5L21.5 12.5"/></svg>${Z.safe}</div><div class="brand e9">${Z.brand}</div>
<div class="cur big3"><i style="border-color:#fff"></i><svg viewBox="0 0 30 34"><path d="M3 2L27 19L15.5 20.5L9.5 31Z" fill="#5cc8ff" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg><span style="background:#5cc8ff">換你出片</span></div>`;
}
function playEnd(){const end=$('#end');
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
}
function quad(w,h,q){const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,z=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/z,i=(dx1*sy-sx*dy1)/z;
  return `matrix3d(${[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+i*x3)/h,(y3-y0+i*y3)/h,0,i/h,0,0,1,0,x0,y0,0,1].join()})`}
