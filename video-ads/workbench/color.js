// SV-04～06：彩色筆電版。0–1 秒下指令 → 1–7 秒一群 AI 逐段剪好（線稿→毛片→調色→上字）→ 播放成片 → CTA。畫面全由 seek(t) 決定。
const Q=new URLSearchParams(location.search),V=CONFIG[Q.get('v')||'sv04'],F=Q.get('f')||'9x16',D=V.dur,E=V.E,B0=V.send,P=V.drop,LEN=V.shot,S=V.segs,N=S.length,ST=E-P;
const H=F==='4x5'?1350:1920;$('#frame').style.height=H+'px';
const L={'9x16':{title:[178,322],scr:[0,0,1],price:1204,cmd:1444,icons:62,end:[205,1]},'4x5':{title:[18,150],scr:[0,-184,.96],price:950,cmd:1184,icons:56,end:[44,.96]}}[F];
const css=n=>getComputedStyle(document.body).getPropertyValue(n).trim(),C=[1,2,3,4,5,6,7,8].map(i=>css('--c'+i)),GLOW=['#f02c42','#f2a93a','#2fc48c','#4d86f5','#f0603a','#9a62e6'];
const still=(s,k)=>`assets/still/${s.id}_${k}`,src=n=>`assets/clip/${n}.jpg`;S.forEach((s,i)=>s.id=V.lines[i]);
const cl01=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-(1-cl01(x))**4,eio=x=>{x=cl01(x);return x*x*(3-2*x)},rnd=n=>{const x=Math.sin(n*127.1+3.7)*43758.5;return x-Math.floor(x)};
/* ---------- 左側面板 ---------- */
$('#pj').textContent=V.project;
const AG=[['寫腳本','腳',4],['調色','色',1],['音效','音',3],['標題','標',1],['字幕','字',8],['遮罩','遮',3],['剪切','剪',6],['大字卡','卡',6],['對齊','齊',7],['縮放','縮',5],['去背','背',8]];
AG.forEach(a=>{a.c=C[a[2]-1];a.av=el(`<i style="border-color:${a.c};background:${a.c}44">${a[1]}</i>`,$('#avs'))});
const code=S.flatMap((s,i)=>{const t=(s.t-P).toFixed(2),x=s.box||[.1,.1,.8,.2];return [`<span class="f">cut</span>(<span class="s">'${s.n}'</span>, <span class="d">${s.s.toFixed(2)}</span>, <span class="d">${(s.s+s.e-s.t).toFixed(2)}</span>);`,`<span class="f">title</span>(<span class="s">'${s.c}'</span>, { x: <span class="d">${x[0]}</span>, y: <span class="d">${x[1]}</span> });`,`<span class="f">sfx</span>(<span class="d">${t}</span>, <span class="s">'${['whoosh','pop','riser','snap','glass','tap'][i%6]}'</span>, { gain: <span class="d">-${(1.5+i*.4).toFixed(1)}</span> });`,`<span class="f">grade</span>(<span class="s">'${s.n}'</span>, { temp: <span class="d">+0.${12+i*7}</span> });`]});
const cls=code.map((h,i)=>el(`<div><span class="n">${String(i+1).padStart(3)}</span>${h}</div>`,$('#cl')));
$('#mt').src=still(S[0],'c.jpg');const ms=S.map(s=>el(`<img src="${still(s,'f.jpg')}">`,$('#ms')));
const SL=['色溫','對比','黑位','高光','陰影','飽和','銳利','暗角'].map(n=>{const e=el(`<div class="sl"><span>${n}</span><u><b></b><i></i></u><code></code></div>`,$('#sl'));return {i:e.querySelector('u i'),b:e.querySelector('u b'),c:e.querySelector('code')}});
const slv=(j,k)=>j<0||j>=N?0:Math.round((rnd(j*9+k+1)*1.3-.6)*100)/100;
let SN=[],TK=[];
if(V.tasks){$('#p2t').textContent='任務';TK=V.tasks.map(x=>el(`<div class="tk"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12.5" fill="none" stroke="#6b6a72" stroke-width="2.5"/><g><circle cx="15" cy="15" r="14" fill="${C[2]}"/><path d="M8.5 15.5l4.5 4.5L22 10.5"/></g></svg><span>${x}</span></div>`,$('#p2l')))}
else{$('#p2t').textContent='音效';SN=S.flatMap((s,i)=>['轉場 whoosh','彈字 pop','重音 snap'].map((n,k)=>({t:B0+i*LEN+.12+k*.27,e:el(`<div class="sn"><s>${(s.t-P+k*.35).toFixed(2)}</s>${n}-${i+1}</div>`,$('#p2l'))})))}
// 時間軸：0..548px 對應整支成片
const X=t=>(t-P)/ST*548,lanes=$('#lanes'),ln=(n,y,h,c)=>{const e=el(`<div class="ln" style="top:${y}px;height:${h}px"><label style="color:${c}">${n}</label><div></div></div>`,lanes);return e.lastChild};
const wv=(w,h,q,c)=>{let d='';for(let x=3;x<w;x+=4){const a=(.18+.8*Math.abs(Math.sin(x*.19*q)*Math.sin(x*.047+q*3)))*h*.42;d+=`M${x} ${(h/2-a).toFixed(1)}V${(h/2+a).toFixed(1)}`}return `<svg width="${w}" height="${h}" style="display:block"><path d="${d}" stroke="${c}" stroke-width="2.2"/></svg>`};
const rt=el('<div id="rt"></div>',lanes);for(let i=0;i<=ST;i+=5)el(`<span style="left:${66+i/ST*548}px;top:42px">0:${String(i).padStart(2,'0')}</span>`,rt);
const LN=[ln('標題',70,62,C[0]),ln('字幕',132,54,'#fff'),ln('遮罩',186,44,C[2]),ln('片段',230,112,C[5]),ln('調色',342,46,C[1]),ln('人聲',388,74,C[3]),ln('配樂',462,74,C[4])];
S.forEach((s,i)=>{const x=X(s.t),w=X(s.e)-x-3,k=(l,a,b,st,h='')=>el(`<div class="k" style="left:${x+a}px;width:${b}px;${st}">${h}</div>`,LN[l]);
  k(0,0,w*.55,`background:${[C[0],C[1],C[4],C[5],C[3],'#fff'][i%6]}`);k(0,w*.6,w*.4,`background:${[C[1],'#fff',C[0],C[1],C[2],C[0]][i%6]}`);
  for(let q=0,xx=0;xx<w-4;q++){const b=2+rnd(i*31+q)*6;k(1,xx,Math.min(b,w-xx),'background:#d9d7d2;border-radius:2px');xx+=b+2.5}
  k(2,0,w,`background:${C[2]}`);k(3,0,w,`border:2px solid ${C[0]}`,Array.from({length:Math.ceil(w/68)},(_,q)=>`<img src="${still(s,q%2?'f.jpg':'c.jpg')}" style="left:${q*68}px">`).join('')+`<b>s${i+1}</b>`);k(4,0,w,`background:${C[1]}cc`);[[5,C[3],1.9],[6,C[4],.7]].forEach(([l,c,q])=>k(l,0,w,`background:${c}2e;border:1.5px solid ${c}88`,wv(w,66,q+i*.23,c)))});
$('#tot').textContent=`/ 00:${ST.toFixed(2).padStart(5,'0')}`;
/* ---------- 預覽：分層與方框 ---------- */
const PW=453,PH=806,sh=Object.fromEntries(['sf','sc','sm','sb','so','wipe'].map(i=>[i,$('#'+i)]));
const bx=[C[5],C[4],C[6]].map(c=>{const e=el(`<div class="bx"><i style="border-color:${c}"></i>${[[0,0],[.5,0],[1,0],[0,.5],[1,.5],[0,1],[.5,1],[1,1]].map(p=>`<u style="left:calc(${p[0]*100}% - 6px);top:calc(${p[1]*100}% - 6px);border-color:${c}"></u>`).join('')}<code></code></div>`,$('#boxes'));e.c=c;return e});
const rects=s=>{const b=s.box;return [[b[0]*PW,b[1]*PH,b[2]*PW,b[3]*PH],[(b[0]+b[2]*.12)*PW,(b[1]+b[3]*.42)*PH,b[2]*.5*PW,b[3]*.5*PH],[.29*PW,.722*PH,.42*PW,.048*PH]]};
/* ---------- 游標群 ---------- */
AG.forEach(a=>{a.e=el(`<div class="cur"><svg viewBox="0 0 30 34"><path d="M3 2L27 19L15.5 20.5L9.5 31Z" fill="${a.c}" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg><span style="background:${a.c}">${a[0]}</span></div>`,$('#cursors'));a.l=document.createElementNS('http://www.w3.org/2000/svg','line');a.l.setAttribute('stroke',a.c);$('#th').appendChild(a.l)});
// 每位 AI 在第 j 段要去的位置（介面座標）；hx＝時間軸播放頭
const goal=(a,j,p,hx)=>{const s=S[j],r=rects(s),o=[933,54],w=(k,m)=>Math.sin((p*LEN+j)*k+m)*5;switch(a){
  case 0:return [250+rnd(j)*170+p*90,150+w(3,1)];case 1:return [14+78+slx(j,p),386+(Math.floor(p*7.99))*60];case 2:return V.tasks?[572,108+Math.min(3,Math.floor((j+p)*4/N))*50]:[800+w(4,2),104+Math.min(3,j)*36+w(5,0)];
  case 3:return [hx+4,406];case 4:return [hx+4,470];case 5:return [hx+4,522];case 6:return [hx+4,602];
  case 7:return [o[0]+Math.min(PW-128,r[0][0]+r[0][2]-14),o[1]+r[0][1]+8];case 8:return [o[0]+r[2][0]+r[2][2]-6,o[1]+r[2][1]+r[2][3]-6];case 9:return [o[0]+r[1][0]+6,o[1]+r[1][1]+r[1][3]-2];
  case 10:{const q=p*2.4+j;return [o[0]+PW*(.5+.3*Math.cos(q)),o[1]+PH*(.60+.24*Math.sin(q))]}}};
const slx=(j,p)=>{const k=Math.floor(p*7.99),v=mix(slv(j-1,k),slv(j,k),eo((p*8-k)*1.5));return (v+1)/2*106};
const avx=i=>{const a=AG[i].av;return [$('#avs').offsetLeft+a.offsetLeft+14,38]};
/* ---------- 前景字 ---------- */
const ov=$('#ov');
V.rows.forEach((r,i)=>el(`<div class="ttl" style="top:${L.title[i]}px;height:146px">${r[0]?`<span class="sm" style="font-size:${V.size[i][0]}px">${r[0]}</span>`:''}<span class="bg ${r[2]}" style="font-size:${V.size[i][1]}px">${r[1]}</span></div>`,ov));
const icons=el(`<div class="icons" style="right:40px;gap:12px;top:${L.title[V.icons]+(V.icons?62:4)}px">${LOGOS}</div>`,ov);icons.querySelectorAll('div').forEach(d=>{d.style.width=d.style.height=L.icons+'px'});
const m=V.price.match(/^(NT\$)([\d,]+)(.*)$/);
el(`<div style="left:0;top:${L.price-10}px;width:760px;height:${L.cmd-L.price+30}px;background:radial-gradient(ellipse 60% 62% at 34% 56%,rgba(12,4,6,.92),rgba(12,4,6,.55) 62%,transparent)"></div>`,ov);
const pb=el(`<div class="pbig" style="top:${L.price}px"><p>${V.priceLabel}</p><b class="gold"><s>${m[1]}</s><em>${m[2]}</em><u>${m[3].trim()}</u></b></div>`,ov);
const cmd=el(`<div class="cmd" style="top:${L.cmd}px"><small>${V.cmdTag}</small><p><span id="ct"></span><i id="caret"></i></p><em><svg viewBox="0 0 40 40"><path d="M20 34V7M8 19L20 7L32 19"/></svg></em><div class="bar"></div></div>`,ov);
let note;if(V.note){const y=L.title[1]+34,n=el(`<div class="note" style="left:${V.noteX||500}px;top:${y+(V.noteY||0)}px;font-size:${V.noteSize||47}px;white-space:pre;line-height:1.2">${V.note}</div>`,ov),a=el(`<svg class="arr" width="1080" height="${H}" style="left:0;top:0"><path pathLength="1" d="${V.noteX?`M985 ${y+84} C1002 ${y+130} 930 ${y+122} 868 ${y+196}`:`M800 ${y+74} C822 ${y+120} 880 ${y+110} 868 ${y+196}`}"/><path pathLength="1" d="${V.noteX?`M872 ${y+152} L866 ${y+198} L912 ${y+190}`:`M838 ${y+168} L867 ${y+200} L896 ${y+164}`}"/></svg>`,ov);note=[n,a]}
$('#shade').style.background=`linear-gradient(180deg,rgba(30,2,6,.55),rgba(30,2,6,.12) ${L.title[1]+170}px,transparent)`;
mountEnd();end_h();function end_h(){const h=$('#end .e3');h.classList.replace('red','gold');$('#end .pr b').classList.replace('red','gold')}
/* ---------- GSAP ---------- */
const tl=gsap.timeline({paused:true}),cam={x:0,y:0,s:1,blur:0,sheen:-130,gather:0};
tl.fromTo(cam,{s:1.035},{s:1,duration:1.1,ease:'power3.out'},0).to(cam,{s:1.03,duration:P-1.3,ease:'none'},1.2).to(cam,{s:1.075,y:-6,duration:.3,ease:'power4.out'},P).to(cam,{s:1.045,y:0,duration:1,ease:'power2.inOut'},P+.35).to(cam,{s:1.085,duration:E-P-1.7,ease:'none'},P+1.4).to(cam,{s:1.16,blur:15,duration:1,ease:'power3.inOut'},E-.3).to(cam,{s:1.22,duration:D-E-.7,ease:'none'},E+.7);
tl.to(cam,{gather:1,duration:.55,ease:'power3.inOut'},P-.38).fromTo(cam,{sheen:-130},{sheen:130,duration:.8,ease:'power2.inOut',immediateRender:false},P-.1);
initSweep();document.querySelectorAll('.gold').forEach(e=>gsap.set(e,{backgroundPosition:'130% 0,0 0'}));
const R=ov.querySelectorAll('.ttl');R.forEach((r,i)=>{tl.fromTo(r.querySelector('.bg'),{scale:.9,transformOrigin:'0 100%'},{scale:1,duration:.5,ease:'back.out(2.4)'},i*.08);[.5,P,P+5,P+9.5].forEach(t=>sweep(r.querySelector('.bg'),t+i*.3))});
tl.fromTo(icons.children,{y:-14,scale:.8},{y:0,scale:1,duration:.4,stagger:.08,ease:'back.out(2.4)'},0);[P+.1,P+6].forEach(t=>tl.fromTo(icons.children,{y:0},{y:-14,duration:.16,stagger:.07,yoyo:true,repeat:1,ease:'sine.out',immediateRender:false},t));
[.1,P,P+4.5,P+9].forEach(t=>{tl.fromTo(pb,{scale:1},{scale:1.075,duration:.16,ease:'power2.out',immediateRender:false},t).to(pb,{scale:1,duration:.6,ease:'elastic.out(1,.5)'},t+.16);sweep(pb.querySelector('b'),t+.2)});
const eb=cmd.querySelector('em');tl.to(eb,{scale:.76,duration:.08},B0-.08).to(eb,{scale:1,duration:.4,ease:'back.out(3)'},B0).fromTo(eb,{boxShadow:'0 0 0 0px rgba(255,170,40,.9)'},{boxShadow:'0 0 0 60px rgba(255,170,40,0)',duration:.5,immediateRender:false},B0);
if(note){const [n,a]=note,p=a.querySelectorAll('path');gsap.set(n,{rotation:-3});tl.fromTo(n,{clipPath:'inset(-20% 100% -20% 0)',opacity:0},{clipPath:'inset(-20% -5% -20% 0)',opacity:1,duration:.6,ease:'power1.inOut'},.7);gsap.set(p,{strokeDasharray:'1 2',strokeDashoffset:1.02});gsap.set(a,{opacity:0});tl.set(a,{opacity:1},1.25).to(p[0],{strokeDashoffset:0,duration:.35},1.27).to(p[1],{strokeDashoffset:0,duration:.16},1.6)}
playEnd();tl.set({},{},D);
/* ---------- 逐格 ---------- */
const G=PLATE.laptop,UQ=quad(1400,875,G.still),photo=$('#photo'),clip=$('#clip'),cc=t=>`00:${String(Math.floor(t)).padStart(2,'0')}:${String(Math.floor(t%1*30)).padStart(2,'0')}`;$('#ui').style.transform=UQ;
const setSrc=async(e,u)=>{if(e.dataset.u!==u){e.dataset.u=u;e.src=u;await e.decode()}},op=(e,v)=>e.style.opacity=v;
window.seek=async t=>{
  tl.seek(Math.min(t,D-.001),false);const T=t;t=Math.min(t,E-1/30);
  const wob=k=>Math.sin(T*k*1.7+k)*.6+Math.sin(T*k*.9)*.4,[ox,oy,os]=L.scr,k=cam.s*os,cy=842;
  photo.style.transform=`translate(${540+wob(.8)*2.2+ox+cam.x+(-G.ox-540)*k}px,${cy+oy+wob(1.1)*2.2+cam.y+(-G.oy-cy)*k}px) rotate(${wob(.5)*.07}deg) scale(${k})`;photo.style.filter=cam.blur>.2?`blur(${cam.blur}px)`:'none';
  const bt=t-B0,done=t>=P-1e-6,on=bt>=0&&!done,j=done?S.findLastIndex(s=>t>=s.t-1e-6):Math.max(0,Math.min(N-1,Math.floor(bt/LEN+1e-6))),s=S[j],p=done?1:cl01((bt-j*LEN)/LEN);
  const head=done?t:on?mix(s.t,s.e,eio(p)):P,hx=292+66+X(head);
  // 預覽
  op($('#empty'),bt<0?1:0);$('#shot').style.display=on?'block':'none';op(clip,done?1:0);let stage=['出片',C[2]];
  if(on){const [f1,f2,f3]=[.17,.34,.70];
    await Promise.all([setSrc(sh.sf,still(s,'f.jpg')),setSrc(sh.sc,still(s,'c.jpg')),setSrc(sh.sm,still(s,'m.png')),setSrc(sh.sb.firstChild,still(s,'b.jpg')),setSrc(sh.so,still(s,'o.png'))]);
    sh.sb.lastChild.style.background=GLOW[j%6];op(sh.sb,p<f1?1:cl01(1-(p-f1)/.05));op(sh.so,p<.05?p*20:cl01(1-(p-.56)/.1));
    const w=eio((p-f2)/.2),dx=mix(-62,62,w);   // 斜線劃過：毛片 → 調色後
    sh.sc.style.filter=w<1?'saturate(.12) brightness(1.18) contrast(.78)':'none';op(sh.sm,p>f1&&w<1?1:0);sh.sm.style.filter='saturate(.55)';
    const rv=p>=f3;op(sh.sf,1);op(sh.sc,rv?0:1);
    sh.wipe.style.display=w>0&&w<1?'block':'none';sh.wipe.style.transform=`translateX(${dx/3*1.0}%)`;
    if(w>0&&w<1){sh.sc.style.filter='saturate(.12) brightness(1.18) contrast(.78)';clip.style.opacity=0}
    $('#wc')||(()=>{const c=sh.sc.cloneNode();c.id='wc';c.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';sh.sm.after(c)})();const wc=$('#wc');await setSrc(wc,still(s,'c.jpg'));
    // 118deg 斜線在預覽框裡的位置；左側露出調色後
    const xm=PW*(.5+dx/100),sl=PH/2/Math.tan(62*Math.PI/180);wc.style.clipPath=w>=1?'none':`polygon(-900px -10px,${xm+sl}px -10px,${xm-sl}px ${PH+10}px,-900px ${PH+10}px)`;op(wc,w>0&&!rv?1:0);wc.style.filter='none';
    stage=p<f1?['線稿',C[4]]:p<f2+.08?['毛片','#d9d7d2']:p<f3-.12?['調色',C[1]]:['上字',C[0]]}
  if(done){const u=t-s.t,f=Math.min(s.clean[1],Math.max(s.clean[0],Math.round(s.s*30)+Math.round(u*30)));await setSrc(clip,src(f));const z=u<.2?1-u/.2:0;clip.style.transform=`scale(${1+z*z*.16})`;clip.style.filter=z>.25?`blur(${(z*z*7).toFixed(1)}px)`:'none'}
  op($('#flash'),done?Math.max(0,1-(t-s.t)/.12)*(j?.3:.85):on?Math.max(0,1-p*LEN/.1)*.35:0);
  $('#st').style.display=$('#fc').style.display=on?'flex':'none';$('#st b').textContent='s'+(j+1);$('#st span').textContent=stage[0];$('#st span').style.background=stage[1];$('#fc').textContent=`${String(Math.round((head-P)*30)).padStart(4,'0')}/${Math.round(ST*30)}`;
  // 色塊方框：先蓋住、放大到位，再揭開成字
  const rr=rects(s);bx.forEach((e,i)=>{const a=(p-.40-i*.05)/.16,r=rr[i],g=eo(a),v=on&&a>0?1:0;op(e,v*cl01((1-p)/.05));if(!v)return;const w=r[2]*mix(.15,1,g),h=r[3]*mix(.5,1,g);e.style.transform=`translate(${r[0]+(1-g)*60}px,${r[1]-(1-g)*40}px)`;e.style.width=w+'px';e.style.height=h+'px';
    const fill=.86*cl01(1-(p-.70-i*.02)/.1);e.firstChild.style.background=e.c+Math.round(fill*255).toString(16).padStart(2,'0');e.lastChild.textContent=`${Math.round(r[0]*2.38)}, ${Math.round(r[1]*2.38)}  ${Math.round(w*2.38)}×${Math.round(h*2.38)}`});
  const mb=$('#mbox');op(mb,on&&p>.04&&p<.36?.9:0);const g0=eo((p-.04)/.12);Object.assign(mb.style,{left:'10px',width:'433px',top:mix(400,187,g0)+'px',height:mix(160,609,g0)+'px'});
  $('#gd').innerHTML=on&&p>.42&&p<.95?`<path d="M${rr[0][0]} 0V${PH}M${rr[0][0]+rr[0][2]} 0V${PH}M0 ${rr[0][1]}H${PW}M0 ${rr[0][1]+rr[0][3]}H${PW}M${PW/2} 0V${PH}"/>`:'';
  // 面板
  const cn=done?N:on?j+(p>.9?1:0):0;$('#cuts').textContent=`${cn} 刀`;const rd=$('#rend');rd.textContent=done?'✓ 已出片':'算圖';rd.style.background=done?C[2]:'#26262d';rd.style.color=done?'#06281f':'#8c8a86';
  ms.forEach((e,i)=>{const a=done?1:eo((bt-i*LEN-.62*LEN)/.2);op(e,a);e.style.transform=`scale(${.5+.5*a})`;e.style.borderColor=done&&i===j?C[1]:'transparent'});
  const cur=bt<0?0:done?(j+cl01((t-s.t)/(s.e-s.t)))*4:(j+p)*4,top=Math.max(0,cur-3.1);cls.forEach((e,i)=>{const y=(i-top)*31;e.style.display=y>-40&&y<130&&(done||i<cur)?'block':'none';e.style.top=y+4+'px';const f=done?1:cl01(cur-i);e.style.clipPath=f<1?`inset(0 ${(1-f)*100}% 0 0)`:'none';e.style.color=i===Math.floor(cur)?'#fff':'';e.style.background=i===Math.floor(cur)?'rgba(255,200,61,.10)':'none'});
  $('#gs').textContent=bt<0?'':'s'+(j+1);SL.forEach((o,k)=>{const v=done?mix(slv(j-1,k),slv(j,k),eo((t-s.t)/.4)):on?mix(slv(j-1,k),slv(j,k),eo((p*8-k)*1.5)):0,x=(v+1)/2*100;o.i.style.left=x+'%';o.b.style.left=Math.min(50,x)+'%';o.b.style.width=Math.abs(x-50)+'%';o.c.textContent=(v<0?'-':'+')+Math.abs(v).toFixed(2)});
  if(TK.length){const n=done?4:Math.floor((j+p)*4/N+.02)*(on?1:0);$('#p2n').textContent=`${n} / 4`;TK.forEach((e,i)=>{const at=B0+(i+1)*N*LEN/4,a=t>=at-.02?eo((t-at+.05)/.3):0;const g=e.querySelector('g');g.style.transformOrigin='15px 15px';g.style.transform=`scale(${a*(1+.35*Math.sin(Math.PI*a))})`;op(e.lastChild,.5+.5*a)})}
  else{const n=SN.filter(x=>t>=x.t).length;$('#p2n').textContent=n;SN.forEach((x,i)=>{const y=(i-Math.max(0,n-4))*37,v=i<n&&y>=0;x.e.style.display=v?'block':'none';x.e.style.top=y+'px';const h=!done&&i===n-1||done&&i===Math.max(0,n-4)+j%4;x.e.style.borderColor=h?C[1]:'transparent';x.e.style.background=h?'rgba(255,200,61,.13)':'none'})}
  $('#tc').textContent=cc(head-P);LN.forEach((e,i)=>e.style.clipPath=done?'none':`inset(-4px ${548-X(head)*(bt<0?0:1)}px -4px 0)`);$('#ph').style.transform=`translateX(${X(head)}px)`;
  // 游標：從頭像飛出 → 每段移到新目標 → 出片時收回
  AG.forEach((a,i)=>{const av=avx(i),born=cl01((t-B0+.12-i*.025)/.35);let q=av;
    if(bt>=-.12&&!(done&&cam.gather>=1)){const g=goal(i,j,p,hx),fast=i>=3&&i<=6;q=j&&!fast?(()=>{const b=goal(i,j-1,1,hx),z=eo(p/.42);return [mix(b[0],g[0],z),mix(b[1],g[1],z)]})():g;const z=eo(born);q=[mix(av[0],q[0],z),mix(av[1],q[1],z)];const c=cam.gather;q=[mix(q[0],av[0],c),mix(q[1],av[1],c)]}
    const v=bt>=-.12&&t<P+.17?cl01(born*4)*(1-cl01((cam.gather-.8)/.2)):0;op(a.e,v);a.e.style.transform=`translate(${q[0]}px,${q[1]}px)`;const l=a.l;l.setAttribute('x1',av[0]);l.setAttribute('y1',av[1]);l.setAttribute('x2',q[0]+4);l.setAttribute('y2',q[1]+4);l.style.opacity=v*.6;const pp=bt<0?eo((t-.1-i*.05)/.25):1;a.av.style.transform=`scale(${pp})`});
  // 指令列＋鍵盤反光
  const n=V.cmd.length,c=Math.min(n,Math.floor((t+.1)/(B0-.12)*n));$('#ct').textContent=V.cmd.slice(0,c);op($('#caret'),c<n||t%1<.5?1:0);cmd.querySelector('.bar').style.transform=`scaleX(${bt<0?0:done?1:(j+p)/N})`;
  const gl=bt<0?'#ff2438':done?gsap.utils.interpolate(['#f03a40','#f0b85a','#f03a40'],(t-P)/4%1):gsap.utils.interpolate(GLOW[(j+5)%6],GLOW[j%6],eo(p/.2));$('#glow i').style.background=gl;op($('#glow'),on?.95-.25*p:.8);
  $('#sheen').style.transform=`translateX(${cam.sheen}%)`;$('#grain').style.transform=`translate(${(T*30*97)%256}px,${(T*30*61)%256}px)`;
  await document.fonts.ready;
};
window.ready=(async()=>{await Promise.all([document.fonts.load('62px Iansui',V.note||'一'),document.fonts.load('800 60px Poppins','NT$3,250'),document.fonts.load('900 60px "Noto Serif TC"',V.rows.map(r=>r[0]).join('')+V.priceLabel)]);await seek(0);await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode().catch(()=>{})));
  if(Q.get('play')){const s=performance.now();const lp=async()=>{await seek(((performance.now()-s)/1000)%D);requestAnimationFrame(lp)};lp()}})();
