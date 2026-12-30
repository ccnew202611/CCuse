// 從成片抽出預覽窗要用的影格： node prepare.js <成片.mov>
const {execFileSync}=require('child_process'),fs=require('fs'),C=require('./config.js');
const src=process.argv[2]; if(!src) throw 'usage: node prepare.js <clip.mov>';
fs.mkdirSync('assets/clip',{recursive:true});
const need=new Set();
for(const k of ['sv01','sv02','sv03']){const s=C[k].segs;s.forEach((g,i)=>{const end=(s[i+1]||[C.dur])[0];
  for(let f=0;f<=Math.ceil((end-g[0])*30)+1;f++)need.add(Math.round(g[1]*30)+f)})}
const a=[...need].sort((x,y)=>x-y),r=[];a.forEach(n=>{const l=r[r.length-1];l&&l[1]===n-1?l[1]=n:r.push([n,n])});
const sel=r.map(([x,y])=>`between(n,${x},${y})`).join('+');
execFileSync('ffmpeg',['-v','error','-y','-i',src,'-vf',`select='${sel}',scale=640:-2:flags=lanczos`,'-vsync','0','-frame_pts','1','-enc_time_base','1/30','-q:v','3','assets/clip/%d.jpg'],{stdio:'inherit'});
console.log(fs.readdirSync('assets/clip').length,'frames; need',a.length);
