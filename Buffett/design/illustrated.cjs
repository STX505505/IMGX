const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas'), fs=require('fs')
for(const [f,n] of [['ibmplexsansthai.0','PlexTH'],['sarabun.1','SarabunM'],['sarabun.2','SarabunB'],['dmSans.3','DM']])GlobalFonts.registerFromPath(f+'.ttf',n)
const pages=[
['#DAF2E5',['How Buffett','picks stocks'],['บัฟเฟตต์','เลือกหุ้นยังไง'],'1977, 1983, 1995, 2007',[
['GEICO','1951','350','shares bought','Know the business','GEICO sold car insurance directly to drivers. Buffett saw how skipping agent commissions kept costs low.',
'350','หุ้นที่บัฟเฟตต์ซื้อ','ธุรกิจทำเงินอย่างไร','บัฟเฟตต์เห็นว่า GEICO ขายประกันรถยนต์|ให้คนขับโดยตรง จึงประหยัดค่านายหน้า|และตั้งเบี้ยประกันได้ถูกลง'],
['See’s Candies','1972','$25M','purchase price','Will customers return?','See’s could raise prices because loyal customers wanted that familiar box of chocolates for special occasions.',
'25','ล้านดอลลาร์ที่จ่าย','ขึ้นราคาแล้วลูกค้ายังซื้อไหม','ลูกค้าคุ้นเคยกับการให้ช็อกโกแลต See’s|เป็นของขวัญในวันพิเศษ ถึงราคาจะสูงขึ้น|ก็ยังเลือกซื้อแบรนด์เดิม'],
['Nebraska Furniture Mart','1983','90%','stake bought','Who runs the business?','Buffett trusted Rose Blumkin’s honesty and skill at sourcing bargains. He kept her family in charge after the deal.',
'90%','สัดส่วนหุ้นที่ซื้อ','ผู้บริหารเก่งและซื่อสัตย์ไหม','บัฟเฟตต์เชื่อใจโรส บลัมคิน และชื่นชม|ฝีมือในการต่อรองราคาสินค้า หลังซื้อกิจการ|เขาจึงให้ครอบครัวเธอบริหารร้านต่อ'],
['PetroChina','2002–03','63%','below estimate','Compare price and value','The market valued PetroChina at $37B. Buffett and Munger thought it was worth $100B, so Berkshire bought in.',
'63%','ต่ำกว่ามูลค่าที่ประเมิน','ราคาต่ำกว่ามูลค่าไหม','ตลาดให้มูลค่าบริษัท 3.7 หมื่นล้านดอลลาร์|แต่บัฟเฟตต์กับมังเกอร์ประเมินไว้ถึง|1 แสนล้านดอลลาร์ จึงตัดสินใจซื้อหุ้น']]],
['#FFF2D4',['The numbers','Buffett checks'],['บัฟเฟตต์','ดูตัวเลขอะไร'],'1986, 1990, 1994, 2007',[
['Scott Fetzer','1986–94','9','profitable years','Consistent earnings','Buffett tracked profits year by year. Annual earnings rose from $40.3M to $79.3M with almost no debt by 1994.',
'9 ปี','มีกำไรทุกปี','กำไรสม่ำเสมอไหม','กำไรต่อปีเพิ่มจาก 40.3 ล้านดอลลาร์|เป็น 79.3 ล้านดอลลาร์ในเวลา 8 ปี|โดยปี 1994 บริษัทแทบไม่มีหนี้'],
['See’s Candies','1972','60%','pre-tax return','Return on capital','See’s needed just $8M to operate. For every $1 tied up in the business, it earned about 60¢ a year before tax.',
'60%','ผลตอบแทนก่อนภาษี','เงินลงทุนทำกำไรแค่ไหน','ร้านใช้เงินทุนเพียง 8 ล้านดอลลาร์|ทุก 1 ดอลลาร์ที่ใช้ในกิจการ สร้างกำไร|ก่อนภาษีได้ราว 60 เซนต์ต่อปี'],
['Scott Fetzer','1986','$11.6M','extra charges','Owner earnings','Buffett looked past accounting charges to ask how much cash owners could keep after replacing worn equipment.',
'11.6','ล้านดอลลาร์','เงินสดเหลือให้เจ้าของเท่าไร','ค่าใช้จ่ายทางบัญชีเพิ่ม 11.6 ล้านดอลลาร์|บัฟเฟตต์ดูว่าเมื่อกันเงินไว้เปลี่ยนเครื่องจักร|และเติมทุนหมุนเวียนแล้ว ยังเหลือเงินเท่าไร'],
['Wells Fargo','1990','<5×','earnings','Price to earnings (P/E)','Berkshire paid under $5 per $1 of annual profit. Buffett also checked how much the bank could lose on bad loans.',
'<5 เท่า','ของกำไรต่อปี','ราคาต่อกำไร (P/E)','เบิร์กเชียร์จ่ายไม่ถึง 5 ดอลลาร์ต่อกำไร|ปีละ 1 ดอลลาร์ ก่อนซื้อ บัฟเฟตต์ยังดูว่า|ธนาคารรับมือหนี้เสียได้มากแค่ไหน']]],
['#FFE2D1',['When to buy,','hold or sell'],['ซื้อ ถือ ขาย','เมื่อไหร่'],'1990, 2007, 2022',[
['Wells Fargo','1990','≈50%','price drop','Buy below value','Fears about California real estate nearly halved the stock price. Buffett weighed the loan risks and bought more.',
'≈50%','ราคาหุ้นลดลง','ซื้อเมื่อราคาต่ำกว่ามูลค่า','คนกังวลเรื่องอสังหาฯ ในแคลิฟอร์เนีย|จนราคาหุ้นตกเกือบครึ่ง บัฟเฟตต์ประเมิน|ความเสี่ยงของสินเชื่อแล้วจึงซื้อเพิ่ม'],
['Coca-Cola','1994–2022','9.4×','dividends vs. 1994','Hold as income grows','Berkshire held on to its Coke shares. Its annual dividend income grew from $75M in 1994 to $704M in 2022.',
'9.4 เท่า','ปันผลเทียบปี 1994','ถือเมื่อปันผลยังเติบโต','เบิร์กเชียร์ถือหุ้นโค้กต่อเนื่อง เงินปันผลที่ได้|เพิ่มจาก 75 ล้านดอลลาร์ในปี 1994|เป็น 704 ล้านดอลลาร์ในปี 2022'],
['U.S. airlines','2020','4','stakes sold','Sell if the outlook shifts','The pandemic changed Buffett’s view of future travel demand. Berkshire sold its stakes in four major U.S. airlines.',
'4','สายการบิน','ขายเมื่อเหตุผลที่ซื้อเปลี่ยน','ช่วงโควิด บัฟเฟตต์ไม่มั่นใจว่าคนจะกลับมา|บินมากเท่าเดิม เบิร์กเชียร์จึงขายหุ้นที่ถือไว้|ในสายการบินใหญ่ของสหรัฐฯ ทั้ง 4 แห่ง'],
['PetroChina','2007','$4B','sale proceeds','Sell at fair value','Berkshire sold when the market valued PetroChina at $275B, close to Buffett and Munger’s updated estimate.',
'4,000','ล้านดอลลาร์ที่ขายได้','ขายเมื่อราคาถึงมูลค่า','เบิร์กเชียร์ขายหุ้นทั้งหมดเมื่อตลาดประเมิน|มูลค่าบริษัทที่ 2.75 แสนล้านดอลลาร์|ใกล้เคียงกับที่บัฟเฟตต์และมังเกอร์คำนวณไว้']]]
]
const out='../Buffett-Illustrated/'
fs.mkdirSync(out,{recursive:true})
const proof=createCanvas(1296,1536),p=proof.getContext('2d')
;(async()=>{
const people=await loadImage('people.png'),spots=await loadImage('spots.png')
for(let th of [0,1])for(let i=0;i<3;i++){
const [bg,en,thai,source,rows]=pages[i], c=createCanvas(1080,1920),g=c.getContext('2d')
const ink='#0A2926',green='#075D4E',rust='#A6391B',body='#162D2A'
const box=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)}
function font(s,f){g.font=f+' '+s+'px '+(typeof f=='string'?f:'DM');if(typeof f=='string')g.font=s+'px '+f}
const width=t=>g.measureText(t).width
function draw(t,x,y,s,f,col,max,align='left',tag=''){
font(s,f);while(width(t)>max)font(--s,f)
g.textAlign=align;g.fillStyle=col;g.fillText(t,x,y);if(tag&&s<51)console.log(tag,s,t);return s}
box(0,0,1080,1920,bg)
box(49,57,77,9,rust)
draw(th?'วอร์เรน บัฟเฟตต์':'WARREN BUFFETT',150,74,th?37:34,th?'PlexTH':800,green,510)
g.drawImage(people,i*724,0,724,673,685,12,395,367)
const title=th?thai:en
let sz=th?103:106;const f=th?'PlexTH':900;font(sz,f);while(Math.max(...title.map(width))>634)font(--sz,f)
title.forEach((t,j)=>draw(t,45,th?190+j*128:197+j*107,sz,f,ink,645))
box(0,377,1080,7,green)
rows.forEach(([name,year,v,cap,h,txt,tv,tc,tt,tx],n)=>{
let y=384+360*n, cx=155, x=305
if(n)box(50,y,980,2,'#124F424D')
let sw=362,sx=362*n,sy=362*i
if(i===2&&n===2){sx=714;sw=374}
if(i===2&&n===1)sw=348
let size=[239,206,212,207,198,207,205,192,212,217,237,202][i*4+n]
g.drawImage(spots,sx,sy,sw,362,cx-size/2,y+112-size/2,size,size)
draw(th?tv:v,cx,y+273,th?76:73,th&&/[ก-๙]/.test(tv)?'PlexTH':900,rust,248,'center')
draw(th?tc:cap,cx,y+323,th?33:30,th?'SarabunB':700,green,263,'center')
draw(th?tt:h,x,y+78,th?55:54,th?'PlexTH':850,ink,735,'left','h')
let label=th&&i==2&&n==2?'สายการบินสหรัฐฯ':name
let ff=label.includes('สหรัฐ')?'SarabunB':800
let ls=draw(label,x,y+137,38,ff,green,530)
font(ls,ff);let xx=x+width(label)
box(xx+21,y+110,3,29,'#28614E80')
draw(year,xx+45,y+137,35,650,green,1038-xx-45)
let s=th?43:42, lines=[]
do{
font(s,th?'SarabunM':510)
if(th)lines=tx.split('|')
else {lines=[''];for(const w of txt.split(' ')){let v=(lines.at(-1)+' '+w).trim();if(width(v)>730)lines.push(w);else lines[lines.length-1]=v}}
if(lines.length<=3&&Math.max(...lines.map(width))<=730)break
s--
}while(s>29)
if(s<40)console.log('body',s,lines.join('/'))
lines.forEach((t,j)=>draw(t,x,y+201+j*56,s,th?'SarabunM':510,body,732))
})
box(50,1824,980,4,green)
draw((th?'จดหมายผู้ถือหุ้น Berkshire ปี ':'Berkshire letters  ')+source+(i==2?(th?'  •  ประชุมปี 2020':'  •  2020 meeting'):''),50,1884,th?29:30,th?'SarabunM':600,green,850)
draw('0'+(i+1)+' / 03',1030,1884,31,800,green,121,'right')
fs.writeFileSync(out+(th?'TH':'EN')+'-0'+(i+1)+'-'+['Selection','Metrics','Decisions'][i]+'.png',c.toBuffer('image/png'))
p.imageSmoothingQuality='high';p.drawImage(c,i*432,th*768,432,768)
}
fs.writeFileSync('bilingual.png',proof.toBuffer('image/png'))
})()

