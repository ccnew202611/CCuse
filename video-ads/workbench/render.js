// node render.js sv01 9x16            → build/sv01_9x16.mp4（無聲）
// node render.js sv01 9x16 still 0,1  → build/still_*.png
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path'),C=require('./config.js');
const [v,f,mode,ts]=process.argv.slice(2),H=f==='4x5'?1350:1920,N=Math.round(C[v].dur*C.fps),W=+process.env.WORKERS||2;
const ic=n=>fs.readFileSync(`node_modules/simple-icons/icons/${n}.svg`,'utf8');
const ICONS=[ic('claude').replace('<svg','<svg fill="#D97757"'),ic('openai').replace('<svg','<svg fill="#111"'),ic('googlegemini').replace('<svg','<svg fill="#4b7cf3"')];
(async()=>{fs.mkdirSync('build',{recursive:true});const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:H}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.addInitScript(i=>window.ICONS=i,ICONS);await p.goto('file://'+path.resolve((C[v].page||'index')+'.html')+`?v=${v}&f=${f}`);await p.evaluate(()=>window.ready);return p};
 if(mode==='still'){const p=await open();for(const t of ts.split(',')){await p.evaluate(t=>seek(t),+t);await p.screenshot({path:`build/still_${v}_${f}_${t}.png`})}await b.close();return}
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',C.fps,'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','16','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`build/${v}_${f}.mp4`],{stdio:['pipe','inherit','inherit']});
 const pages=await Promise.all(Array.from({length:W},open)),buf={};let next=0,out=0;
 await Promise.all(pages.map(async p=>{while(next<N){const i=next++;await p.evaluate(t=>seek(t),i/C.fps);buf[i]=await p.screenshot({type:'jpeg',quality:96});while(buf[out]){ff.stdin.write(buf[out]);delete buf[out++]}}}));
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log(v,f,'done')})();
