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
  // ---- 彩色筆電版（SV-04～06）：rows＝兩行標題 [白色小字, 大字, 顏色]；icons＝三個 AI logo 放第幾行
  sv04: {
    page:'color', file:'261231-AI剪輯v2-SV04-版式B-每天不到9塊錢養AI團隊-拆價低門檻-有價',
    rows:[['每天不到','9 塊錢','red'],['養一支','AI 剪輯團隊','gold']], size:[[60,158],[56,136]], icons:0,
    priceLabel:'7×24 待命・一次買斷', price:'NT$3,250 起', cmdTag:'AI 剪輯團隊', cmd:'毛片丟進去，10 分鐘自動上字幕＋轉場字卡',
    project:'口播短片', lines:['hook','raw','pop','mag','pace','ask'],
    end:{...END,head:['每天不到 9 塊錢，','養一支 AI 剪輯團隊']},
  },
  sv05: {
    page:'color', file:'261231-AI剪輯v2-SV05-版式A-拍完別再熬夜剪4小時-省時創作者-有價',
    rows:[['拍完丟給','AI 自動剪','red'],['','10 分鐘出片','gold']], size:[[54,124],[54,122]], icons:0,
    note:'不用再\n熬夜剪 4 小時', noteX:738, noteY:-24, noteSize:42, tasks:['自動去口癖停頓','精準卡點節奏','動態字卡自動生成','零剪輯基礎可上手'],
    priceLabel:'10 分鐘出片產線', price:'NT$3,250 起', cmdTag:'AI 剪輯團隊', cmd:'把今天的口播剪好，我先去睡了',
    project:'今日口播', lines:['never','raw','ask','pop','pace','mag'],
    end:{...END,head:['拍完丟給 AI 自動剪，','10 分鐘出片去睡覺']},
  },
  sv06: {
    page:'color', file:'261231-AI剪輯v2-SV06-版式B-接1支5千剪輯案10分鐘交件-接案回本-有價',
    rows:[['接','5 千的案子','red'],['','AI 做完自動交件','gold']], size:[[70,146],[56,128]], icons:0,
    priceLabel:'接一單直接回本', price:'NT$3,250 起', cmdTag:'接案神隊友', cmd:'套用客戶網感風格，輸出直式＋橫式成片',
    project:'客戶案_01', lines:['raw','pace','hook','pop','mag','ask'],
    end:{...END,head:['接 5 千的案子，','AI 做完自動交件']},
  },
};
// SV-01、SV-03 兩行大標的投放版本（取代舊標題，其餘內容相同）
const two=(id,name,w,r,size,b='sv01',aim='省錢主力')=>({...CONFIG[b],file:`261231-AI剪輯v2-${b.toUpperCase()}${id}-版式A-${name}-${aim}-有價`,title2:[w,r,...size],end:{...CONFIG[b].end,head:[w+'，',r]}});
CONFIG.sv01b=two('B','每月省下數萬外包費','短影音交給 AI 剪','每月省下數萬外包費',[82,112]);
CONFIG.sv01c=two('C','外包1支5千AI3250剪到飽','外包 1 支要 5 千','AI 3,250 剪到飽',[82,124]);
CONFIG.sv03b=two('B','不請人不繳月費AI10分鐘剪好一支','不請人、不繳月費','AI 10 分鐘剪好一支',[82,108],'sv03','去月費買斷');
CONFIG.sv03c=two('C','省下剪輯師月薪AI團隊全天幫你剪','省下剪輯師月薪','AI 團隊全天幫你剪',[82,112],'sv03','去月費買斷');
// 由選句推出整條時間：segs / drop / end / dur，全部對齊影格
for(const k of ['sv01','sv01b','sv01c','sv02','sv03','sv03b','sv03c','sv04','sv05','sv06']){const V=CONFIG[k],C=V.page==='color';
  // 彩色版：0–1 秒打指令、1–7 秒每秒剪好一段（對拍）、第 7 秒出片並開始播放成片
  if(C){V.send=1;V.shot=1;V.build=V.lines.length;V.dropSeg=0}
  const f0=C?(V.send+V.build*V.shot)*FPS:0;let f=f0;
  V.segs=V.lines.map(n=>{const [a,b,name,cap,box]=LINE[n],s=Math.round(a*FPS),d=Math.round(b*FPS)-s,g={t:f/FPS,e:(f+d)/FPS,s:s/FPS,n:name,c:cap,box,clean:(CLEAN[n]||[0,1e4]).map(x=>Math.round(x*FPS))};f+=d;return g});
  V.drop=V.segs[V.dropSeg].t;V.push=V.drop-.3;V.E=f/FPS;V.dur=V.E+CTA_LEN;V.priceAt=V.priceSeg?V.segs[V.priceSeg].t:0}
if (typeof module !== 'undefined') module.exports = CONFIG;
