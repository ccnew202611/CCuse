// 三支廣告的全部可調內容：文案、成片選段、節奏點。改這裡就能出新版本。
const FPS=30, CTA_LEN=6.5;
// 成片裡的完整句子（來源秒數都切在語句停頓處）；box＝大字在預覽窗的位置 [x,y,w,h]（比例）
const LINE={
  hook:[0,3.233,'開場鉤子','就是 Claude 剪的',[.03,.08,.94,.17]], raw:[14.167,16.633,'毛片匯入','原始素材丟進去',[.05,.03,.9,.2]],
  one:[5.767,7.4,'一句話','整條影片剪好',[.07,.06,.86,.12]], ask:[7.4,9.7,'下指令','更有美感',[.07,.06,.86,.12]],
  warm:[9.7,11.067,'暖色調','畫面暖起來',null], pop:[11.067,12.267,'特效彈入','特效直接彈入',[.08,.03,.86,.25]],
  mag:[12.267,14.167,'雜誌封面','CLAUDE',[.03,.17,.94,.16]], mood:[19.0,20.533,'氛圍感','增加氛圍感',[.07,.06,.86,.12]],
  dark:[20.533,21.667,'壓暗畫面','顏色變暗',null], big:[21.667,22.7,'巨幅字幕','字幕變巨大',[.17,.1,.68,.24]],
  never:[37.233,40.7,'金句','永遠不用',[.08,.05,.84,.25]], pace:[41.833,43.567,'節奏緊湊','節奏緊湊',[.05,.06,.9,.28]],
  pro:[43.567,46.5,'專業剪輯','非常吸引人',[.05,.05,.9,.24]],
};
// 句子邊界若帶到前後鏡頭的轉場殘影，畫面停在乾淨格（聲音不動）
const CLEAN={hook:[0,3.07],raw:[14.23,16.43],pop:[11.07,12.13],mag:[12.27,13.87],big:[21.67,22.47],never:[37.47,40.43],pro:[43.57,46.37]};
const COMMON_POINTS=[['毛片丟進去','10 分鐘自動剪完'],['省下每月數萬外包費','出 YT/IG 爆款'],['一次付款永久用','加碼送 38 套模板'],['1,200+ 學員','社群完善支持']];
const END={tag:'年終限時優惠',was:'NT$7,980',perk:'絕無月費',tools:'三大 AI 工具都能用',points:COMMON_POINTS,button:'立即解鎖，10 分鐘輕鬆出片',safe:'7 天退款保證・零風險安心入手',brand:'AI 全自動剪輯實戰課 by FreedumX'};
const CONFIG = {
  fps: FPS,
  sv01: {
    file:'261231-AI剪輯v2-SV01-版式A-2027別再請外包剪片-省錢主力-有價', layout:'A', tilt:24,
    title:['2027 別再請','外包剪片',''], titleSize:92, cta:'一次買斷 AI 團隊', price:'NT$3,250 起',
    notes:{left:'AI 正在剪',right:'這支片就是 AI 10 分鐘剪的',bottom:'剪輯線自己長出來'}, noteAt:[1.0,2.1,3.3],
    project:'口播短片-自動剪輯', prompt:'把口播毛片剪成一支短影音', reply:'開始剪輯，套用快節奏風格。',
    listTitle:'任務', tasks:['自動去空白','爆款跳動字幕','自動補畫面字卡','5 平台一次出片'], ready:'成片完成', readyNote:'約 10 分鐘',
    ticks:[1.7,3.0,4.3,5.6], readyAt:6.2, dropSeg:3, lines:['hook','raw','one','mood','dark','big','pop','mag','never'],
    end:{...END,head:['花外包一支片的錢，','帶走 10 分鐘出片的 AI 團隊']},
  },
  sv02: {
    file:'261231-AI剪輯v2-SV02-版式B-一年省下40萬外包費-老闆算帳-有價', layout:'B', tilt:-24,
    title:['一年省下','40 萬','外包費'], titleSize:84, priceLabel:'一次買斷（原價 NT$7,980）', price:'NT$3,250 起',
    notes:{left:'AI 收到指令就開工',right:'成片同步播給你看',bottom:'剪輯線自己長出來'}, noteAt:[1.7,2.8,3.9],
    cmdTag:'老闆省錢產線', cmd:'照外包 5 千水準剪完，自動輸出 5 平台尺寸',
    project:'品牌短片-自動剪輯', prompt:'照外包 5 千水準剪完，自動輸出 5 平台尺寸', reply:'收到，開始剪輯。',
    listTitle:'任務', tasks:['剪去空白停頓','套用動態字幕','補上畫面字卡','輸出 5 平台尺寸'], ready:'成片完成', readyNote:'5 個尺寸',
    send:1.0, ticks:[2.2,3.4,4.6,5.8], readyAt:6.3, dropSeg:3, priceSeg:7, lines:['one','hook','raw','ask','warm','pop','mag','pace','pro'],
    end:{...END,head:['一年省下 40 萬外包費，','只花外包一支片的錢']},
  },
  sv03: {
    file:'261231-AI剪輯v2-SV03-版式A-不用請剪輯不用繳月費-去月費買斷-有價', layout:'A', tilt:24,
    title:['不用請剪輯、','不用繳月費',''], titleSize:82, cta:'一次買斷永久剪', price:'NT$3,250 起',
    notes:{left:'買一次，永久裝自己電腦',right:'成片同步出來',bottom:'剪輯線自己長出來'}, noteAt:[1.0,2.1,3.2],
    project:'我的 AI 剪輯團隊', prompt:'用買斷的範本剪完這支口播', reply:'範本已載入，開始剪輯。',
    listTitle:'一次買斷，全部包含', tasks:['絕無月費綁約','零基礎照著做','內含 38 套實戰範本','永久更新使用'], ready:'成片完成', readyNote:'月費 NT$0',
    ticks:[1.5,2.7,3.9,5.1], readyAt:5.7, dropSeg:2, lines:['never','hook','raw','one','warm','pop','mag','pace','pro'],
    end:{...END,head:['買一次，永久剪，','不用再繳任何月費']},
  },
};
// 由選句推出整條時間：segs / drop / end / dur，全部對齊影格
for(const k of ['sv01','sv02','sv03']){const V=CONFIG[k];let f=0;
  V.segs=V.lines.map(n=>{const [a,b,name,cap,box]=LINE[n],s=Math.round(a*FPS),d=Math.round(b*FPS)-s,g={t:f/FPS,e:(f+d)/FPS,s:s/FPS,n:name,c:cap,box,clean:(CLEAN[n]||[0,1e4]).map(x=>Math.round(x*FPS))};f+=d;return g});
  V.drop=V.segs[V.dropSeg].t;V.push=V.drop-.3;V.E=f/FPS;V.dur=V.E+CTA_LEN;V.priceAt=V.priceSeg?V.segs[V.priceSeg].t:0}
if (typeof module !== 'undefined') module.exports = CONFIG;
