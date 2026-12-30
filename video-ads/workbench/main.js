// 畫面全部由 seek(t) 決定：同一個 t 永遠得到同一格，可逐格渲染，也可直接用瀏覽器預覽（?play=1）。
const Q=new URLSearchParams(location.search),V=CONFIG[Q.get('v')||'sv01'],F=Q.get('f')||'9x16',D=CONFIG.dur,B=V.layout==='B';
const $=s=>document.querySelector(s),el=(h,p)=>{const t=document.createElement('template');t.innerHTML=h.trim();return p.appendChild(t.content.firstChild)};
const H=F==='4x5'?1350:1920;$('#frame').style.height=H+'px';
// 版面：settle/push = [ui 頂邊 y, 縮放]
const L=({A:{'9x16':{title:270,note:418,set:[545,.8],push:[412,1.045],cta:1476},'4x5':{title:34,note:178,set:[290,.76],push:[176,.97],cta:1214}},
 B:{'9x16':{icons:188,title:272,set:[478,.8],push:[456,.915],big:1146,cmd:1422},'4x5':{icons:36,title:112,set:[300,.72],push:[290,.8],big:886,cmd:1168}}})[V.layout][F];

/* ---------- UI 內容 ---------- */
$('#pj').textContent=V.project;$('#prompt').textContent=V.prompt;$('#rtext').textContent=V.reply;$('#lt').textContent=V.listTitle;$('#rd').textContent=V.ready;$('#rn').textContent=V.readyNote;$('#tool2').textContent='▸ Edit(timeline.json · 9 cuts)';
[V.project,'新品開箱','門市日常','課程預告','客戶見證','直播精華','週報短片'].forEach(x=>el(`<div>${x}</div>`,$('#projs')));
$('.spark').innerHTML=[0,30,60,90,120,150].map(a=>`<path d="M-9 0H9" transform="rotate(${a})"/>`).join('');
const src=n=>`assets/clip/${n}.jpg`,S=V.segs.map((g,i)=>({t:g[0],s:g[1],n:g[2],c:g[3],e:(V.segs[i+1]||[D])[0]}));
S.slice(1,5).forEach(s=>el(`<img src="${src(Math.round(s.s*30)+8)}">`,$('#thumbs')));
const rows=V.tasks.map(x=>el(`<div class="row"><div class="ck"><svg viewBox="0 0 42 42"><circle class="ring" cx="21" cy="21" r="17"/><circle class="arc" cx="21" cy="21" r="17" stroke-dasharray="30 200"/><g class="g"><circle class="on" cx="21" cy="21" r="20"/><path class="v" d="M12 21.5l6.5 6.5L30.5 15" stroke-dasharray="40"/></g></svg></div><span>${x}</span></div>`,$('#rows')));
/* ---------- 時間軸 ---------- */
const PPS=68,X0=36,sfxN=['whoosh','pop','click','glass','riser','tap','paper','swell'];
for(let i=0;i<=11;i++)el(`<span style="left:${i*PPS}px">${i%2?'':'0:0'+(i>9?'':'')+i}</span>`,$('#ruler'));
let ty=0;const trk=(n,h)=>{const e=el(`<div class="trk" style="top:${ty}px;height:${h}px"><label>${n}</label></div>`,$('#tracks'));ty+=h;return e};
const T1=trk('T1',25),G1=trk('G1',22),V1=trk('V1',42),A1=trk('A1',26),A2=trk('A2',19),A3=trk('A3',19),M1=trk('M1',19);
const box=(p,c,t,d,h='')=>el(`<div class="c ${c}" style="left:${X0+t*PPS}px;width:${d*PPS-2}px">${h}</div>`,p);
const wave=(w,h,k,col)=>{let d='';for(let x=2;x<w;x+=3){const a=(.25+.7*Math.abs(Math.sin(x*.21*k)*Math.sin(x*.057+k)))*h/2;d+=`M${x} ${h/2-a}V${h/2+a}`}return `<svg width="${w}" height="${h}"><path d="${d}" stroke="${col}" stroke-width="1.7"/></svg>`};
const vc=S.map(s=>box(V1,'V',s.t,s.e-s.t,`<img src="${src(Math.round(s.s*30)+10)}"><span>${s.n}</span>`));
const ac=S.map((s,i)=>box(A1,'A',s.t,s.e-s.t,wave((s.e-s.t)*PPS,22,1+i*.37,'#b79bf0')));
const gaps=S.slice(1).map(s=>[V1,A1].map(p=>el(`<div class="gap" style="left:${X0+s.t*PPS}px;width:13px"></div>`,p)));
const tc=S.map(s=>box(T1,'T',s.t+.06,s.e-s.t-.1,s.c));
const gc=S.map((s,i)=>i%3===1?null:box(G1,'G',s.t+.16,(s.e-s.t)*.62,i%2?'字卡':'動效')).filter(Boolean);
const sc=[];S.forEach((s,i)=>{sc.push(box(A2,'S',s.t,.62,sfxN[i%8]));sc.push(box(A3,'S',s.t+.3,.52,sfxN[(i+3)%8]))});
const mc=box(M1,'M',0,D,wave(D*PPS,15,.6,'#79bfe6'));
/* ---------- 前景文案 ---------- */
const ov=$('#ov');let title,note,arr,cta,big,cmd,icons;
if(!B){
  title=el(`<div class="title" style="top:${L.title}px;font-size:${V.titleSize}px;line-height:1.3">${V.title}</div>`,ov);
  note=el(`<div class="note" style="top:${L.note}px;right:150px">${V.note}</div>`,ov);
  const ay=L.note+44,ey=L.set[0]+118;
  arr=el(`<svg class="arr" width="1080" height="${H}" style="left:0;top:0"><path pathLength="1" d="M946 ${ay} C1010 ${ay+50} 985 ${ey-34} 822 ${ey}"/><path pathLength="1" d="M852 ${ey-36} L820 ${ey} L866 ${ey+14}"/></svg>`,ov);
  cta=el(`<div class="cta" style="top:${L.cta}px"><span>${V.cta}</span><b>${V.price}</b><svg class="dn" viewBox="0 0 46 60"><path d="M23 6V52M5 35L23 53L41 35"/></svg></div>`,ov);
  $('#shade').style.background=`linear-gradient(180deg,rgba(8,9,12,.62) 0,rgba(8,9,12,.25) ${L.set[0]-60}px,transparent ${L.set[0]}px,transparent ${L.cta-70}px,rgba(8,9,12,.5) ${L.cta+20}px,rgba(8,9,12,.35) 100%)`;
}else{
  icons=el(`<div class="icons" style="top:${L.icons}px"></div>`,ov);
  (window.ICONS||[]).forEach(s=>el(`<div>${s}</div>`,icons));
  title=el(`<div class="title B" style="top:${L.title}px"><span>${V.titleParts[0]}</span><b>${V.titleParts[1]}</b><span>${V.titleParts[2]}</span></div>`,ov);
  big=el(`<div class="big" style="top:${L.big}px"><p>${V.priceLabel}</p><b>${V.price}</b></div>`,ov);
  cmd=el(`<div class="cmd" style="top:${L.cmd}px"><small>${V.cmdTag}</small><p><span id="ct"></span><i id="caret"></i></p><em><svg viewBox="0 0 40 40"><path d="M20 34V7M8 19L20 7L32 19"/></svg></em></div>`,ov);
  $('#shade').style.background=`linear-gradient(180deg,rgba(8,9,12,.6) 0,rgba(8,9,12,.2) ${L.set[0]-40}px,transparent ${L.set[0]}px)`;
  el(`<div id="bs" style="left:0;width:100%;top:${L.big-90}px;height:${L.cmd-L.big+130}px;background:linear-gradient(180deg,transparent,rgba(8,9,12,.86) 36%,rgba(8,9,12,.8) 80%,transparent)"></div>`,ov);ov.insertBefore($('#bs'),big);
}
/* ---------- GSAP 主時間軸 ---------- */
const tl=gsap.timeline({paused:true});
const cam={cx:760,top:L.set[0]+70,s:L.set[1]*.93,rx:3,ry:V.tilt,rz:V.tilt>0?1.2:-1.2,z:0};
const setCx=B?790:790,pCx=B?880:905;
tl.to(cam,{cx:setCx,top:L.set[0],s:L.set[1],rx:1.2,ry:V.tilt>0?2.2:-2.2,rz:0,duration:1.5,ease:'power3.out'},0)
  .to(cam,{cx:setCx+14,s:L.set[1]*1.015,duration:V.push-1.5,ease:'none'},1.5)
  .to(cam,{cx:pCx,top:L.push[0],s:L.push[1],rx:.4,ry:V.tilt>0?-1.6:1.6,duration:.85,ease:'power4.inOut'},V.push-.1)
  .to(cam,{s:L.push[1]*1.018,ry:V.tilt>0?1.4:-1.4,duration:D-V.push-.75,ease:'sine.inOut'},V.push+.75);
// 任務清單
rows.forEach((r,i)=>{const t=V.ticks[i],q=s=>r.querySelector(s);
  gsap.set(q('.g'),{scale:0,transformOrigin:'50% 50%'});gsap.set(q('.v'),{strokeDashoffset:40});gsap.set(q('.arc'),{opacity:0});gsap.set(r.lastChild,{opacity:.42,transformOrigin:'0 50%'});
  tl.set(q('.arc'),{opacity:1},Math.max(0.01,i?V.ticks[i-1]+.08:t-.6)).set(q('.arc'),{opacity:0},t)
    .to(q('.g'),{scale:1,duration:.38,ease:'back.out(3)'},t).to(q('.v'),{strokeDashoffset:0,duration:.22,ease:'power2.out'},t+.07)
    .to(r.lastChild,{opacity:1,duration:.12},t).fromTo(r.lastChild,{x:0},{x:9,duration:.1,yoyo:true,repeat:1,immediateRender:false},t)});
gsap.set('#ready',{opacity:0,y:18,scale:.95});tl.to('#ready',{opacity:1,y:0,scale:1,duration:.4,ease:'back.out(2)'},V.readyAt);
if(B){gsap.set(['#bubble','#reply','#tasks'],{opacity:0,y:40});tl.to('#bubble',{opacity:1,y:0,duration:.3,ease:'power3.out'},V.send+.08).to('#reply',{opacity:1,y:0,duration:.3,ease:'power3.out'},V.send+.24).to('#tasks',{opacity:1,y:0,duration:.35,ease:'back.out(1.5)'},V.send+.36)}
// 時間軸生長：去空白 → 字幕 → 字卡 → 音效 → 配樂
const [k1,k2,k3,k4]=V.ticks,cut=k1-.45;
vc.forEach((c,i)=>{const o=i*13;gsap.set([c,ac[i]],{x:o});gsap.set(c,{filter:'saturate(.25) brightness(.8)'});if(i)gsap.set(gaps[i-1],{x:o-13,opacity:0});
  tl.to([c,ac[i]],{x:0,duration:.34,ease:'power4.inOut'},cut+.28+i*.012).to(c,{filter:'saturate(1) brightness(1)',duration:.2},cut+.3+i*.03);
  if(i)tl.to(gaps[i-1],{opacity:1,duration:.05},.12+i*.03*(cut>.8?2:1)).to(gaps[i-1],{scaleX:0,x:0,transformOrigin:'0 50%',duration:.24,ease:'power3.in'},cut+.28+i*.012)});
const popIn=(a,t,st)=>a.forEach((c,i)=>{gsap.set(c,{opacity:0,y:-20,scaleX:.3,transformOrigin:'0 50%'});tl.to(c,{opacity:1,duration:.05},t+i*st).to(c,{y:0,scaleX:1,duration:.3,ease:'back.out(1.9)'},t+i*st)});
popIn(tc,k2-.42,.065);popIn(gc,k3-.38,.075);popIn(sc,k3+.12,.045);
gsap.set(mc,{clipPath:'inset(0 100% 0 0)'});tl.to(mc,{clipPath:'inset(0 0% 0 0)',duration:.6,ease:'power2.inOut'},k4-.25);
// Agent 游標：每一步都對應時間軸上的真實變化
const cur=(name,col)=>el(`<div class="cur"><i style="border-color:${col}"></i><svg viewBox="0 0 30 34"><path d="M3 2L27 19L15.5 20.5L9.5 31Z" fill="${col}" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg><span style="background:${col}">${name}</span></div>`,$('#cursors'));
const c1=cur('剪輯 AI','#5cc8ff'),c2=cur('字幕 AI','#F5C542'),c3=cur('音效 AI','#34D399');c3.classList.add('up');
const at=(t,row)=>({x:740+X0+t*PPS,y:846+row});
const mv=(c,t,p,d=.32)=>tl.to(c,{...p,duration:d,ease:'power3.inOut'},t),show=(c,t)=>tl.to(c,{opacity:1,duration:.12},t),hide=(c,t)=>tl.to(c,{opacity:0,duration:.2},t);
const click=(c,t)=>{tl.fromTo(c.querySelector('i'),{scale:.2,opacity:.9},{scale:1.5,opacity:0,duration:.4,ease:'power2.out',immediateRender:false},t).to(c.querySelector('svg'),{scale:.78,duration:.07,yoyo:true,repeat:1,transformOrigin:'0 0'},t-.05)};
gsap.set(c1,at(6.5,70));show(c1,.05);mv(c1,.08,at(1.1,66),cut+.12);click(c1,cut+.24);mv(c1,cut+.36,at(6.2,72),.5);mv(c1,k3-.1,at(8.4,60),.5);
gsap.set(c2,at(9,-150));show(c2,k1-.05);mv(c2,k1,at(.4,14),k2-.42-k1);click(c2,k2-.42);tl.to(c2,{...at(7.2,14),duration:.62,ease:'none'},k2-.34);
gsap.set(c3,{x:1430,y:560});show(c3,k2+.1);mv(c3,k2+.15,at(.5,136),k3-k2-.1);click(c3,k3+.1);tl.to(c3,{...at(8,140),duration:.8,ease:'none'},k3+.14);mv(c3,k4+.3,at(5,165),.4);hide(c3,V.push+.1);
// 推近後：字幕 AI 點選成片大字並放大；剪輯 AI 微調裁切點
const P=V.drop,sel=$('#sel');gsap.set(sel,{left:22,top:62,width:340,height:176});
mv(c2,P-.35,{x:1135,y:365},.5);click(c2,P+.22);tl.fromTo(sel,{opacity:0,scale:1.12},{opacity:1,scale:1,duration:.24,ease:'back.out(2)'},P+.22).to(sel,{opacity:0,duration:.15},P+1.02);mv(c2,P+1.15,{x:1290,y:640},.5);click(c2,P+1.62);mv(c2,P+2,{x:1345,y:596},.6);hide(c2,P+3.2);
const b6=S[6].e;mv(c1,P+.7,at(b6,64),.6);click(c1,P+1.35);tl.to(c1,{x:'+=16',duration:.25,yoyo:true,repeat:1,ease:'power2.inOut'},P+1.5).to(vc[6],{boxShadow:'inset -5px 0 0 #fff',duration:.1},P+1.35).to(vc[6],{boxShadow:'inset 0px 0 0 #fff',duration:.1},P+2.1);hide(c1,P+2.4);
// 前景文案
if(!B){
  tl.fromTo(title,{opacity:1,scale:.9},{opacity:1,scale:1,duration:.5,ease:'power3.out'},0);
  gsap.set(note,{rotation:-5,transformOrigin:'60% 50%'});tl.fromTo(note,{opacity:0,scale:.6,y:24},{opacity:1,scale:1,y:0,duration:.45,ease:'back.out(2.4)'},V.noteAt);
  const p=arr.querySelectorAll('path');gsap.set(p,{strokeDasharray:'1 2',strokeDashoffset:1.02});tl.to(p[0],{strokeDashoffset:0,duration:.35,ease:'power2.inOut'},V.noteAt+.3).to(p[1],{strokeDashoffset:0,duration:.18},V.noteAt+.62).to([note,arr],{opacity:0,duration:.25},V.push-.1);
  gsap.set(arr,{opacity:0});tl.set(arr,{opacity:1},V.noteAt+.28);
  tl.set(cta,{opacity:.92},0);
  tl.to(cta,{opacity:1,duration:.1},V.ctaAt).fromTo(cta,{scale:1},{scale:1.07,duration:.22,ease:'power2.out',immediateRender:false},V.ctaAt).to(cta,{scale:1,duration:.5,ease:'elastic.out(1,.5)'},V.ctaAt+.22);
  tl.fromTo(cta.querySelector('b'),{textShadow:'0 0 0px rgba(245,197,66,0),0 3px 18px #000'},{textShadow:'0 0 34px rgba(245,197,66,.85),0 3px 18px #000',duration:.35,immediateRender:false},V.ctaAt).to(cta.querySelector('b'),{textShadow:'0 0 16px rgba(245,197,66,.45),0 3px 18px #000',duration:.6},V.ctaAt+.6);
  tl.to(cta.querySelector('.dn'),{y:15,duration:.25,yoyo:true,repeat:3,ease:'sine.inOut'},V.ctaAt+.45);
}else{
  tl.fromTo(title.querySelector('b'),{scale:.9},{scale:1,duration:.5,ease:'back.out(3)'},0);
  tl.fromTo(icons.children,{y:-14},{y:0,duration:.35,stagger:.07,ease:'back.out(2)'},0);
  const e=cmd.querySelector('em');tl.to(e,{scale:.78,duration:.08},V.send-.08).to(e,{scale:1,duration:.4,ease:'back.out(3)'},V.send).fromTo(e,{boxShadow:'0 0 0 0px rgba(255,176,32,.95)'},{boxShadow:'0 0 0 46px rgba(255,176,32,0)',duration:.5,immediateRender:false},V.send);
  gsap.set(['#bs',big],{opacity:0});tl.to('#bs',{opacity:1,duration:.25},V.ctaAt-.1).set(big,{opacity:1},V.ctaAt).fromTo(big,{scale:.35,y:50},{scale:1,y:0,duration:.75,ease:'elastic.out(1,.55)'},V.ctaAt);
  gsap.set(big.querySelector('b'),{backgroundPosition:'100% 0'});tl.to(big.querySelector('b'),{backgroundPosition:'0% 0',duration:.9,ease:'power1.inOut'},V.ctaAt+.8).set(big.querySelector('b'),{backgroundPosition:'100% 0'},V.ctaAt+2).to(big.querySelector('b'),{backgroundPosition:'0% 0',duration:.9,ease:'power1.inOut'},V.ctaAt+2.6);
}
tl.set({},{},D);
/* ---------- 逐格狀態 ---------- */
const CV='M0 90 C60 90 70 4 130 14 S190 34 330 24';$('#cv').setAttribute('d',CV);
const fmt=t=>`00:0${Math.floor(t)}.${String(Math.floor(t%1*100)).padStart(2,'0')}`,clip=$('#clip');let last='';
window.seek=async t=>{
  tl.seek(Math.min(t,D-.001),false);
  const wob=k=>Math.sin(t*k*1.7+k)*.6+Math.sin(t*k*.9)*.4; // 手持微晃
  const wt=`translate3d(${540+wob(.8)*3}px,${cam.top+wob(1.1)*3}px,0) rotateX(${cam.rx+wob(.6)*.12}deg) rotateY(${cam.ry+wob(.5)*.18}deg) rotateZ(${cam.rz}deg) scale3d(${cam.s},${cam.s},${cam.s}) translate3d(${-cam.cx}px,0,0)`;document.querySelectorAll('.world').forEach(w=>w.style.transform=wt);
  const i=S.findLastIndex(s=>t>=s.t-1e-6),s=S[i],u=t-s.t,f=Math.round(s.s*30)+Math.round(u*30);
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
  $('#grain').style.transform=`translate(${(t*30*97)%256}px,${(t*30*61)%256}px)`;
  await document.fonts.ready;
};
window.ready=(async()=>{await document.fonts.load('62px Iansui',V.note||'字');await seek(0);await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
  if(Q.get('play')){const s=performance.now();const lp=async()=>{await seek(((performance.now()-s)/1000)%D);requestAnimationFrame(lp)};lp()}})();
