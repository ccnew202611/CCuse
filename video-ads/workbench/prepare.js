// 從成片抽出預覽窗要用的影格： node prepare.js <成片.mov>
const {execFileSync}=require('child_process'),fs=require('fs'),C=require('./config.js');
const src=process.argv[2]; if(!src) throw 'usage: node prepare.js <clip.mov>';
fs.mkdirSync('assets/clip',{recursive:true});
const need=new Set();
for(const k of Object.keys(C).filter(k=>C[k].segs))for(const g of C[k].segs)for(let f=-1;f<=Math.round((g.e-g.t)*30)+1;f++)need.add(Math.max(0,Math.round(g.s*30)+f));
const a=[...need].sort((x,y)=>x-y),r=[];a.forEach(n=>{const l=r[r.length-1];l&&l[1]===n-1?l[1]=n:r.push([n,n])});
const sel=r.map(([x,y])=>`between(n,${x},${y})`).join('+');
execFileSync('ffmpeg',['-v','error','-y','-i',src,'-vf',`select='${sel}',scale=640:-2:flags=lanczos`,'-vsync','0','-frame_pts','1','-enc_time_base','1/30','-q:v','3','assets/clip/%d.jpg'],{stdio:'inherit'});
execFileSync('ffmpeg',['-v','error','-y','-i',src,'-vn','-ac','1','-ar','48000','assets/clip/voice.wav']);
console.log(fs.readdirSync('assets/clip').length,'frames; need',a.length);
