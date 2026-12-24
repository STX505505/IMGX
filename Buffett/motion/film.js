function frame(g,img,t){
const green='#095745',ink='#102F2D',red='#B0381B',gold='#FFB940',cream='#FFF3D9',mint='#D7F3E4',peach='#FFE2D0',pi=Math.PI
let clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},E=(a,d=.6)=>ease((t-a)/d),mix=(a,b,r)=>a+(b-a)*r
function box(x,y,w,h,c,r=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
function tx(a,y,s,c=ink,x=540,m=865,f='P'){g.fillStyle=c;g.textAlign='center';g.font=s+'px '+f;g.fillText(a,x,y,m)}
function group(x,y,s,rot,fn){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);fn();g.restore()}
function spot(n,x,y,w,r=0){group(x,y,1,r,()=>g.drawImage(img,n%4*362,Math.floor(n/4)*362,n===9?348:362,362,-w/2,-w/2,w,w))}
function coin(x,y,r,ang=0){group(x,y,r/100,ang,()=>{circle(0,9,99,'#B35B21');circle(0,0,99,gold);circle(0,0,85,'#FFDE83');circle(0,0,78,'#FCB544');tx('$',40,118,'#934118',0)})}
function burst(x,y,r,n=14){for(let i=0;i<n;i++){let a=2*pi*i/n+t*.13;group(x+r*Math.cos(a),y+r*Math.sin(a),1,a,()=>box(0,-6,35+16*Math.cos(i+t*4),12,i%2?red:'#D99627',6))}}
function words(start,a,b){let d=E(start,.46);g.save();g.globalAlpha=d;tx(a,400+60*(1-d),98);tx(b,521+96*(1-d),105,red);g.restore()}
function foot(a,b,start){let d=E(start,.55);g.save();g.globalAlpha=d;box(455,1372+60*(1-d),170,9,red,4);tx(a,1490+60*(1-d),61,ink,540,875,'S');tx(b,1580+60*(1-d),61,ink,540,875,'S');g.restore()}
function num(str,y,s=156){tx(str,y,s,red)}
function scene(t0){
let bg=t0<12?mint:t0<24?cream:t0<42?peach:green
box(0,0,1080,1920,bg)
let dark=t0>=42,accent=dark?cream:green
for(let i=0;i<3;i++){box(110+294*i,108,274,10,dark?'#ffffff40':'#0A5C4528',5);let u=clamp((t-[0,12,24][i])/[12,12,24][i]);if(u)box(110+294*i,108,u*274,10,dark?gold:green,5)}
tx(t0<4.8?'วิธีคิดของวอร์เรน บัฟเฟตต์':t0<12?'๑   เลือกธุรกิจ':t0<24?'๒   ดูตัวเลข':t0<42?'๓   ซื้อ ถือ หรือขาย':'สรุปวิธีคิดของบัฟเฟตต์',229,47,accent)
if(t0<4.8){
words(-.35,'ทำไมบัฟเฟตต์','ยอมจ่ายถึง')
let k=E(-.22,.85);circle(540,900,290*k,'#FFF6DB');burst(540,900,320+10*Math.sin(5*t));spot(1,540,896+17*Math.sin(3*t),640*k,-.12+.07*Math.sin(2*t))
num(Math.round(25*E(-.3,1.25))+' ล้านดอลลาร์',1450,128)
tx('เพื่อซื้อร้านช็อกโกแลต?',1575,70)
}else if(t0<12){
words(4.75,'ขึ้นราคาแล้ว','ลูกค้ายังซื้อไหม?')
circle(540,938,318,'#FFFAE8')
let z=(t-4.8)/2.4;for(let j=-2;j<=5;j++){let a=j-Math.floor(z)-ease(z%1);if(Math.abs(a)>1.8)continue;spot(1,540+a*610,900+Math.abs(a)*92,509-160*Math.abs(a),a*.32)}
box(-10,1166,1100,65,green,30);for(let n=-1;n<12;n++)circle(n*100-100*(z%1),1198,18,mint)
group(760,718,1,-.14,()=>{box(-143,-57,286,114,red,18);tx('ราคาขึ้น',20,53,'white',0);for(let i=0;i<3;i++)tx('↑',-78-(t*110+i*32)%90,48,red,-60+i*60)})
foot('ลูกค้ายังเลือกซีส์ แคนดีส์','เป็นของขวัญ แม้ราคาสูงขึ้น',5.55)
}else if(t0<18){
words(11.96,'ซื้อมา 25 ล้าน','ใช้ทุนเท่าไร?')
for(let i=0;i<8;i++){let d=E(12.4+i*.24,.58);if(d)coin(255+i%4*190, mix(690,830+Math.floor(i/4)*198,d)-Math.sin(d*pi)*55,84*d,6*(1-d))}
num(Math.round(8*E(12.5,1.9))+' ล้านดอลลาร์',1300,115)
foot('นี่คือทุนที่ใช้ดำเนินกิจการ','ตอนซื้อร้านในปี 1972',13)
}else if(t0<24){
words(17.95,'เงินทุน 1 ดอลลาร์','ทำกำไรได้แค่ไหน?')
coin(315,915,165,.12*Math.sin(t*2));tx('→',958,125,green)
for(let i=0;i<10;i++){let d=E(18.5+i*.18,.49);box(663,1110-i*49,206,38,'#EADABC',17);if(i<6&&d)box(663,1110-i*49,206*d,38,'#DA8420',17)}
num(Math.round(60*E(18.5,1.35))+'%',1320,163)
foot('ทุก 1 ดอลลาร์ที่ใช้ในร้าน','ได้กำไรก่อนภาษีราว 60 เซนต์ต่อปี',19.15)
}else if(t0<36){
let sale=t0>=30,u=E(30,1.65)
words(sale?29.99:23.96,sale?'ปี 2007':'ปิโตรไชน่า',sale?'ทำไมขาย?':'ทำไมซื้อ?')
spot(3,540,738,350,.025*Math.sin(3*t))
let p=E(24.5,1.4),v=E(25,1.4)
for(let i=0;i<2;i++){let value=mix(i?100*v:37*p,275,u),w=mix(i?780*v:289*p,810,u)
tx(i?'มูลค่าที่ประเมิน':'ราคาตลาด',982+194*i,47,ink,315,390)
tx(Math.round(value)+' พันล้าน',982+194*i,53,i?green:red,767,400)
box(125,1014+194*i,830,51,'#F1C6AD',25);if(w)box(125,1014+194*i,w,51,i?green:red,25)}
tx('หน่วยเป็นดอลลาร์สหรัฐ',1340,39,ink)
if(sale)foot('ราคาขึ้นมาใกล้มูลค่าที่ประเมินใหม่','เบิร์กเชียร์จึงขายหุ้นทั้งหมด',30.9)
else foot('ปี 2002–03 ราคาต่ำกว่ามูลค่าที่คิดไว้','ประมาณ 63% จึงเข้าซื้อ',25.35)
}else if(t0<42){
words(35.95,'แล้วทำไม','ถึงถือหุ้นโค้กต่อ?')
spot(9,326,972,490,-.05);let a=E(36.45,3.35)
for(let i=0;i<15;i++){let d=E(36.45+.19*i,.52);if(d)coin(738,1100-26*i-135*(1-d),94*d,2*(1-d))}
num((75+Math.round(629*a))+' ล้านดอลลาร์',1330,110)
foot('เงินปันผลปี 2022 ที่เบิร์กเชียร์ได้รับ','เทียบกับ 75 ล้านดอลลาร์ในปี 1994',37)
}else{
tx('ก่อนตัดสินใจ',431,110,cream);tx('ลองถาม 3 ข้อ',565,110,gold)
;['ลูกค้าจะกลับมาไหม?','เงินทุนทำกำไรแค่ไหน?','ราคาคุ้มกับมูลค่าไหม?'].forEach((str,i)=>{let d=E(42.2+i*.72,.55);g.save();g.globalAlpha=d;spot([1,5,7][i],205,788+i*260,200*d,.08*Math.sin(t*3+i));tx(str,813+i*260+80*(1-d),65,cream,645,630);g.restore()})
tx('คิดแบบเจ้าของกิจการ',1610,70,gold)
}
tx(t0<24?'ที่มา  จดหมายผู้ถือหุ้นเบิร์กเชียร์ ปี 2007':t0<36?'ที่มา  จดหมายผู้ถือหุ้นเบิร์กเชียร์ ปี 2007':t0<42?'ที่มา  จดหมายผู้ถือหุ้นเบิร์กเชียร์ ปี 2022':'กรณีศึกษาเพื่อการเรียนรู้',1775,35,accent)
}
let edge=[4.8,12,18,24,30,36,42].find(a=>Math.abs(t-a)<.32)
if(edge&&edge!==30){let k=E(edge-.32,.64);scene(edge-.35);g.save();g.beginPath();g.arc(540,960,1130*k,0,pi*2);g.clip();scene(edge+.35);g.restore();g.lineWidth=26;g.strokeStyle=gold;g.beginPath();g.arc(540,960,1130*k,0,pi*2);g.stroke()}else scene(t)
}
if(typeof module!='undefined')module.exports=frame

