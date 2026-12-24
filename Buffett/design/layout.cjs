const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const pages=[
['#D6F1E3',['How Buffett','picks stocks'],'1977, 1993, 1995 and 2007 letters',[
['Know the business','Who pays, and what keeps costs down?','GEICO  /  1951','Buffett bought shares after learning why GEICO could charge less. Selling directly to drivers saved on agent commissions.'],
['Look for lasting demand','Why would customers keep coming back?','See’s Candies  /  1972','Buffett and Munger paid $25 million for See’s. Loyal gift buyers kept choosing its chocolates even as prices rose.'],
['Find managers you trust','Do they tell the truth and run the business well?','Nebraska Furniture Mart  /  1983','Buffett trusted Rose Blumkin’s word and her skill at keeping prices low. He bought a majority stake and left her family in charge.'],
['Compare price with value','What are the business’s future earnings worth today?','PetroChina  /  2002–03','The stock price valued the whole company at $37 billion. Buffett and Munger estimated it was worth about $100 billion. Berkshire bought 1.3%.']]],
['#FFF1CF',['The numbers','Buffett checks'],'1986, 1990, 1994 and 2007 letters',[
['Earnings over time','Can profits hold up across several years?','Scott Fetzer  /  1986–94','Buffett tracked nine profitable years. Annual earnings rose from $40.3 million to $79.3 million without piling on debt.'],
['Return on capital','How much profit does each dollar in the business earn?','See’s Candies  /  1972','See’s needed only $8 million to run. It earned about 60% on that capital before tax. Buffett also checks whether debt boosts returns on equity.'],
['Owner earnings','What cash is left after paying to stay competitive?','Scott Fetzer  /  1986','Buffett looked past $11.6 million in accounting charges. He added back noncash costs, then allowed for equipment upkeep and any extra working capital.'],
['Price to earnings (P/E)','How much does a dollar of annual profit cost?','Wells Fargo  /  1990','Berkshire paid under $5 per $1 of annual after-tax earnings. Buffett also tested how much the bank could lose on bad loans.']]],
['#FFE0CC',['When Buffett','buys or sells'],'1990, 2007 and 2022 letters • 2020 meeting',[
['Buy below estimated value','Has the price fallen further than the value?','Wells Fargo  /  1990','California real estate fears nearly halved the share price. After weighing the loan risks, Buffett bought more shares.'],
['Hold as dividends grow','Can owners earn more just by staying invested?','Coca-Cola  /  1994–2022','Berkshire kept its shares for decades. Coke paid it $75 million in dividends in 1994 and $704 million in 2022.'],
['Sell when the outlook changes','Does the original reason for buying still hold?','U.S. airlines  /  2020','The pandemic changed Buffett’s expectations for travel demand. Berkshire sold its stakes in all four major U.S. airlines.'],
['Sell when price catches up','Has the market caught up with his estimate of value?','PetroChina  /  2007','At a market value of $275 billion, PetroChina looked fairly priced to Buffett and Munger. Berkshire sold its stake for $4 billion.']]]]
;(async()=>{
const img=await loadImage('people.png'),proof=createCanvas(1080,640),dir='../Buffett-9x16/'
fs.mkdirSync(dir,{recursive:true})
pages.forEach(([bg,title,source,rows],i)=>{
let c=createCanvas(1080,1920),g=c.getContext('2d'),ink='#122E28',green='#115845',rust='#A44021'
function line(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
function font(s,b){g.font=(b?'bold ':'')+s+'px Arial'}
function print(t,x,y,s,b,color,max=1026-x){font(s,b);while(g.measureText(t).width>max)font(--s,b);g.fillStyle=color;g.fillText(t,x,y);return s}
function body(t,y){let s=40,lines
do{font(s--,false);lines=[''];for(let w of t.split(' ')){let v=(lines.at(-1)+' '+w).trim();if(g.measureText(v).width>970)lines.push(w);else lines[lines.length-1]=v}}while(lines.length>3)
console.log(i,s+1,lines.length);lines.forEach((v,j)=>print(v,54,y+j*46,s+1,false,ink))}
line(54,58,86,9,rust);print('WARREN BUFFETT',160,76,31,true,green)
g.drawImage(img,i*724,0,724,674,676,18,404,377)
let size=104; font(size,true);while(title.some(t=>g.measureText(t).width>615))font(--size,true)
title.forEach((v,j)=>print(v,48,211+j*104,size,true,ink,635))
line(0,393,1080,7,green)
rows.forEach(([h,q,l,t],n)=>{let y=400+354*n
if(n)line(54,y,972,2,'#265A4B70')
print('0'+(n+1),54,y+71,51,true,rust);print(h,143,y+71,54,true,ink)
print(q,54,y+126,40,false,ink)
print(l.toUpperCase(),54,y+192,33,true,green)
body(t,y+240)})
line(54,1819,972,5,green)
print('Berkshire Hathaway  •  '+source,54,1879,27,true,green,867)
print((i+1)+' / 3',944,1879,31,true,green)
const name=dir+['01-Selection','02-Metrics','03-Decisions'][i]
fs.writeFileSync(name+'-transparent.png',c.toBuffer('image/png'))
g.globalCompositeOperation='destination-over';line(0,0,1080,1920,bg)
fs.writeFileSync(name+'-pastel.png',c.toBuffer('image/png'));proof.getContext('2d').drawImage(c,i*360,0,360,640)
});fs.writeFileSync('proof.png',proof.toBuffer('image/png'))})()

