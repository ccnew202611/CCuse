// 把底圖的螢幕四角座標包成瀏覽器可直接讀的檔
const fs=require('fs'),d=__dirname+'/../assets/plate/',r=n=>JSON.parse(fs.readFileSync(d+n+'.json'));
fs.writeFileSync(d+'plates.js','const PLATE='+JSON.stringify({desk:r('desk'),desk_open:r('desk_open'),laptop:r('laptop')})+';');
