function drawFilm(g,seconds,logo) {
  // Keep the original city, finance and globe beats on their own time base.
  let t=seconds
  if(seconds>=94)t=seconds-23
  else if(seconds>=32)t=seconds-16
  const ink='#202038', paper='#fff5d9', lemon='#ffcc36', red='#eb493b', green='#087764', sky='#9ee3db'
  const tau=2*Math.PI, sin=Math.sin, cos=Math.cos
  const clamp=x=>Math.min(1,Math.max(0,x))
  function ease(x){x=clamp(x);return x*x*(3-2*x)}
  const step=(s,d=.6)=>ease((t-s)/d)
  const lerp=(a,b,u)=>a+(b-a)*u
  function group(x,y,scale,angle,paint){
    g.save()
    g.translate(x,y)
    g.rotate(angle)
    g.scale(scale,scale)
    paint()
    g.restore()
  }
  function rect(x,y,w,h,fill,r=0){
    g.fillStyle=fill
    if(!r){g.fillRect(x,y,w,h);return}
    g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
  }
  function oval(x,y,w,h,fill){
    g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fillStyle=fill;g.fill()
  }
  function dot(x,y,r,fill){oval(x,y,r,r,fill)}
  function path(points,c,width=0){
    g.beginPath()
    g.moveTo(points[0],points[1])
    for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
    if(width){
      g.lineWidth=width;g.lineJoin='round';g.lineCap='round';g.strokeStyle=c;g.stroke()
    }else{g.closePath();g.fillStyle=c;g.fill()}
  }
  function text(s,y,size,c=ink,x=540,max=845,f='P'){
    g.font=size+'px '+f;g.textAlign='center';g.fillStyle=c
    g.fillText(s,x,y,max)
  }
  function base(color){rect(-12,-12,1110,1950,color)}
  function subtitle(a,b=''){
    const lines=b?[a,b]:[a]
    lines.forEach((s,i)=>{
      const y=1370+i*86
      g.font='58px P'
      const w=Math.min(900,g.measureText(s).width+66)
      rect(540-w/2,y-68,w,89,ink,18)
      text(s,y,58,i?lemon:paper,540,w-44)
    })
  }
  function header(a,b,accent=red){
    text(a,300,94)
    text(b,430,115,accent)
  }
  function wheel(x,y,r,angle){
    group(x,y,r/80,angle,()=>{
      dot(0,0,80,ink);dot(0,0,52,paper);dot(0,0,39,'#a0b6bc')
      for(let k=0;k<6;k++)dot(26*cos(k*tau/6),26*sin(k*tau/6),7,ink)
      dot(0,0,13,ink)
    })
  }
  function face(x,y,scale,hat=false){
    group(x,y,scale,0,()=>{
      rect(-17,15,34,48,'#ce6b3f',8)
      oval(-5,-8,53,59,ink)
      rect(-31,-37,76,87,'#ffa56f',33)
      dot(42,5,10,'#ffa56f');dot(25,-5,5,ink)
      path([17,19,26,22,33,17],ink,4)
      dot(-26,-26,23,ink);oval(3,-44,43,19,ink)
      dot(-29,4,12,'#ff9b68')
      if(hat){
        rect(-61,-76,112,70,red,[46,48,9,8]);rect(-42,-28,116,12,ink,6)
        rect(-13,-72,13,44,paper,5)
      }
    })
  }
  function car(x,y,k,color=lemon,passenger=true,speed=t*6){
    group(x,y,k,0,()=>{
      oval(0,85,377,31,'#12142955')
      group(0,2*sin(3*speed),1,0,()=>{
        path([-320,-65,-232,-91,-166,-220,-127,-240,79,-240,123,-220,223,-112,324,-93,362,-55,362,21,-347,21,-347,-44],ink)
        path([-322,-54,-219,-81,-155,-210,-124,-228,78,-228,115,-208,216,-100,321,-81,350,-47,350,13,-335,13,-335,-39],color)
        path([-194,-95,-135,-199,-53,-199,-53,-95],ink)
        path([-185,-105,-128,-189,-62,-189,-62,-105],'#a9ebe9')
        path([-30,-199,75,-199,99,-189,184,-95,-30,-95],ink)
        path([-20,-189,72,-189,92,-180,162,-105,-20,-105],'#b7efeb')
        if(passenger)face(-114,-143,.59)
        face(49,-143,.62)
        path([82,-109,108,-136,127,-115],ink,9)
        rect(-343,-94,544,78,color,24)
        rect(-348,-13,716,50,ink,16);rect(-339,-8,694,28,color,10)
        rect(-343,-69,33,36,red,8);rect(291,-69,56,32,paper,12)
        rect(-172,-70,55,10,ink,5);rect(-8,-70,54,10,ink,5)
        rect(-46,-94,6,97,ink);rect(178,-112,56,22,ink,11)
        rect(-165,-223,186,8,paper,4)
        rect(-351,11,56,25,'#bdc6cd',9);rect(296,11,77,25,'#bdc6cd',9)
      })
      wheel(-227,14,78,speed);wheel(228,14,78,speed)
    })
  }
  function bike(x,y,k){
    group(x,y,k,0,()=>{
      oval(0,81,255,20,'#12142955')
      wheel(-149,16,67,t*9);wheel(149,16,67,t*9)
      path([-186,-32,-140,-89,20,-68,88,-40,106,-141,129,-141,165,0,-33,20,-192,-8],ink,20)
      path([-208,-29,-151,-100,-45,-83,16,-14,81,-18,97,-143,127,-143,149,-23,80,6,-61,6],red)
      rect(-149,-111,147,29,ink,14)
      rect(-248,-236,146,127,ink,12);rect(-239,-226,128,106,'#65c198',9)
      path([-205,-174,-181,-156,-138,-199],paper,11)
      path([-33,-135,44,-101,25,-29,57,-28],ink,32)
      path([-76,-126,-64,-215,-29,-245,13,-212,1,-115],green)
      path([-34,-201,19,-153,89,-164],'#ffab79',22)
      path([-43,-215,3,-168],green,32)
      face(-10,-272,.84,true)
      rect(113,-169,37,30,lemon,10)
    })
  }
  function truck(x,y,k){
    group(x,y,k,0,()=>{
      oval(0,81,428,23,'#12142955')
      rect(-409,-348,538,333,ink,13);rect(-399,-338,518,312,paper,8)
      for(let i=0;i<13;i++)rect(-385+i*39,-329,5,290,'#ecdcbd')
      path([-302,-207,-137,-207,-137,-260,4,-181,-137,-99,-137,-148,-302,-148],green)
      path([142,-254,313,-254,384,-129,421,-110,421,17,142,17],ink)
      path([152,-244,305,-244,374,-111,410,-99,410,5,152,5],red)
      path([197,-220,290,-220,340,-120,197,-120],sky)
      face(247,-164,.64)
      rect(-420,-26,852,59,ink,9);rect(352,-75,52,27,lemon,5)
      for(const x of [-308,-164,282])wheel(x,12,74,t*6)
    })
  }
  function tree(x,y,k){
    group(x,y,k,0,()=>{
      rect(-11,-203,22,209,ink,7)
      oval(-21,-238,89,122,green);oval(44,-215,63,88,green)
      path([0,-62,0,-232,-32,-261,0,-231,35,-252],ink,11)
      oval(-46,-312,16,28,'#5dbb8d')
    })
  }
  function city(distance,night=false){
    base(night?'#493971':sky)
    dot(847,301,151,night?paper:'#ffe692')
    for(let i=0;i<5;i++){
      const x=((i*424+distance*.08)%2100)-385
      const y=163+i%3*202
      rect(x,y,250,39,'#fff7e6b3',24);oval(x+124,y,66,39,'#fff7e6b3')
    }
    for(let i=0;i<12;i++){
      const x=i*140-(distance*.21%140)-130
      const y=570+(i+Math.floor(distance*.21/140))%4*58
      rect(x,y,128,610,night?'#343054':'#66b6b1')
      for(let j=0;j<4;j++)rect(x+14+j*30,y+28,11,214,night?'#5d5275':'#87d3c8')
    }
    const walls=['#ffb284','#f8db85','#ffa394','#f8edd7','#98c5e9']
    for(let i=0;i<6;i++){
      const n=i+Math.floor(distance*.55/345)
      const x=i*345-distance*.55%345-345
      const y=738+(n%3)*48
      rect(x,y,348,1090-y,walls[n%5])
      rect(x-4,y-9,353,19,ink,3)
      for(let j=0;j<3;j++){
        const left=x+30+106*j
        rect(left,y+23,68,78,ink,4);rect(left+6,y+29,56,64,night?lemon:'#96c8d1')
        rect(left+30,y+24,6,74,ink)
      }
      rect(x+14,941,308,155,ink)
      for(let j=0;j<3;j++)rect(x+24+j*101,957,85,132,night?'#ffbd73':'#47888d')
      for(let j=0;j<10;j++)rect(x+33*j,933,34,49,j%2?paper:red,[0,0,15,15])
    }
    rect(0,1090,1080,96,'#ddcbbb')
    for(let i=0;i<4;i++)tree(i*591-distance%591-390,1144,.86)
    rect(0,1161,1080,759,ink)
    for(let j=0;j<10;j++)rect(j*174-distance%174-100,1162,150,17,paper)
    for(let j=0;j<6;j++)rect(j*300-distance*1.2%300-180,1291,147,16,'#f9e9b9',6)
    rect(0,1528,1080,392,'#e2b78b')
    for(let j=0;j<7;j++)rect(j*248-distance*1.6%248-100,1527,230,23,paper)
    for(let j=0;j<4;j++)tree(j*860-distance*1.9%860-290,2000,1.19)
  }
  function coin(x,y,r,angle=0){
    group(x,y,r/100,angle,()=>{
      dot(0,7,100,ink);dot(0,0,96,'#b36425');dot(0,-6,94,lemon)
      dot(0,-6,76,'#e39218');dot(0,-5,66,'#ffdc58')
      text('$',28,106,'#99511d',0,118,'N')
    })
  }
  function pin(x,y,k){
    group(x,y,k,0,()=>{
      path([-50,-74,0,0,50,-74],red);dot(0,-91,56,red);dot(0,-91,22,paper)
    })
  }
  function street(){
    const travel=t<3?180*t:t<6?540:540+430*(t-6)
    city(travel)
    const pickup=step(3.3,1.3)
    if(t<4.6)group(742-374*pickup,1079,1-pickup*.98,0,()=>{
      path([-26,0,-34,-112,21,-109,25,0],ink,24)
      rect(-60,-258,119,170,red,39);face(2,-292,1.14)
      path([36,-220,91,-249,107,-329+sin(t*9)*23],ink,19)
      pin(6,-392,1)
    })
    const x=lerp(-59,535,step(-.6,3.8))+1020*step(8.1,1.3)
    if(t<9.4)car(x,1135,1.16,lemon,t>4.3,travel/95)
    if(t>=8&&t<14.9)bike(-370+920*step(8.2,1.3)+1000*step(13.4,1.4),1130,1.55)
    if(t>=13.5)truck(-610+1140*step(13.5,1.6),1139,1.13)
    if(t<3.2){
      header('กดเรียกรถหนึ่งครั้ง','ใครได้เงิน?',ink)
      subtitle('อูเบอร์ทำเงินยังไง?')
    }else if(t<6){
      header('มีคนอยากไป','มีรถอยู่ใกล้ ๆ',green)
      subtitle('อูเบอร์จับคู่เรากับคนขับ','ที่พร้อมมารับ')
    }else if(t<8.7){
      header('เราเรียกรถ','คนขับรับงาน',green)
      subtitle('คนขับได้ค่าโดยสารส่วนหนึ่ง','อูเบอร์ได้ค่าบริการ')
    }else if(t<14.1){
      text('Uber Eats',315,130,ink,540,830,'N')
      text('ส่งอาหารและของใช้',438,86,green)
      if(t<11.3)subtitle('ลูกค้าสั่งจากร้านในแอป','คนส่งไปรับแล้วมาส่งให้')
      else subtitle('ร้านจ่ายค่าคอมมิชชัน','ลูกค้าอาจจ่ายค่าส่งด้วย')
    }else{
      text('Uber Freight',315,115,ink,540,830,'N')
      text('หารถบรรทุกให้ธุรกิจ',444,85,green)
      subtitle('บริษัทจ่ายค่าขนส่งให้อูเบอร์','อูเบอร์จ่ายค่าจ้างให้ผู้ขนส่ง')
    }
    if(t>17.85){
      const u=step(17.85,.65)
      dot(849,1153,1530*u,ink)
    }
  }
  function membership(){
    base(ink)
    const angle=t*1.05
    const enter=step(18.5,.65)
    text('Uber One',307,135,lemon,540,836,'N')
    text('รายได้จากค่าสมาชิก',431,82,paper)
    const ring=step(18.5,1.25)
    g.strokeStyle='#ffdb78'
    g.lineWidth=10
    g.beginPath()
    g.arc(540,864,325,-Math.PI/2,tau*ring-Math.PI/2)
    g.stroke()
    for(let i=0;i<12;i++){
      const a=i*tau/12
      if(i<ring*12)dot(540+325*cos(a),864+325*sin(a),14,lemon)
    }
    group(540,864,enter,0,()=>{
      rect(-183,-149,366,310,paper,34)
      rect(-183,-149,366,79,red,[34,34,0,0])
      for(const x of [-104,104])rect(x-11,-173,22,55,'#b5dbd8',10)
      const flip=1-step(21.45,.45)
      text('รายปี',68,69,ink,0,307)
      if(flip>0){
        g.save()
        g.translate(0,-67)
        g.scale(1,flip)
        rect(-183,0,366,222,'#ffdf81',[0,0,33,33])
        text('รายเดือน',137,65,ink,0,306)
        g.restore()
      }
    })
    for(let i=0;i<2;i++){
      const a=angle+Math.PI*i
      const x=540+325*cos(a),y=864+325*sin(a)
      dot(x,y,102,ink)
      if(i===0)car(x,y+20,.3,lemon,true,t*7)
      else bike(x,y+34,.34)
    }
    if(t<21.9)subtitle('สมาชิกจ่ายรายเดือนหรือรายปี','ใช้สิทธิ์ได้ทั้งเรียกรถและสั่งอาหาร')
    else subtitle('เช่น เครดิตค่าเดินทาง','หรือยกเว้นค่าส่งเมื่อเข้าเงื่อนไข')
    if(t>24.95)dot(540,864,1250*step(24.95,.55),paper)
  }
  function advertising(){
    base(paper)
    text('ร้านอยากให้คนเห็น',292,90)
    text('ก็ซื้อโฆษณา',426,116,green)
    const rise=step(27,1.12)
    group(540,858,.97,-.045+.045*rise,()=>{
      rect(-309,-403,618,817,ink,76)
      rect(-289,-384,578,777,'#e1f2e3',58)
      rect(-82,-365,164,24,ink,15)
      text('ร้านใกล้คุณ',-257,51,ink,0)
      for(const i of [0,1,2]){
        const promoted=i===2
        const y=-133+i*191+(promoted?-382:191)*rise
        const x=promoted?-128*sin(Math.PI*rise):0
        group(x,y,promoted?1+.14*sin(Math.PI*rise):1,0,()=>{
          const selected=promoted&&t>26.8
          rect(-258,-86,516,172,selected?lemon:'#ffffff',25)
          const shade=[red,green,'#be4f25'][i]
          rect(-229,-60,130,121,shade,20)
          if(i===2){
            rect(-217,-42,106,38,'#ffe9b0',[41,41,6,6])
            rect(-218,0,108,15,green,9)
            rect(-219,14,110,18,ink,8)
            rect(-217,33,106,17,'#ffe9b0',8)
          }else{
            oval(-164,3,51,51,paper)
            for(let j=0;j<6;j++)dot(-164+27*cos(j),3+27*sin(j),13,i?red:green)
            dot(-164,3,15,lemon)
          }
          text(['ข้าวผัด','สลัด','เบอร์เกอร์'][i],selected?-6:17,53,ink,63,280)
          if(selected)text('โฆษณา',51,39,ink,63)
        })
      }
    })
    if(t<28.65)subtitle('ร้านจ่ายเงินให้อูเบอร์','เพื่อให้ลูกค้าเห็นร้านเด่นขึ้น')
    else subtitle('แบรนด์ก็ซื้อพื้นที่โฆษณา','ในแอปอูเบอร์ได้เช่นกัน')
    if(t>29){
      const u=step(29,1.5)
      coin(785+100*sin(Math.PI*u),870-353*u,60*u,tau*u)
    }
    if(t>31.25){
      const u=step(31.25,.75)
      coin(lerp(785,540,u),lerp(517,875,u),60+1092*u,u*tau)
    }
  }
  function money(){
    base(paper)
    const start=step(16,.7), arrange=step(16.54,.92)
    let caption
    if(t<21){
      text('ปี 2025  •  ทั้งบริษัท',242,55,green)
      text('ทุกยอดจอง',360,94)
      text('100 ดอลลาร์',491,114,red)
      caption=['สมมติว่ายอดจองของทั้งบริษัท','รวมกันได้ 100 ดอลลาร์']
    }else if(t<25.3){
      text('รายได้ที่อูเบอร์บันทึก',292,78)
      text('≈ 27 ดอลลาร์',456,122,green)
      caption=['บางประเทศนับเฉพาะค่าบริการ','บางประเทศบันทึกค่าโดยสารเต็มจำนวน']
    }else{
      text('กำไรจากการดำเนินงาน',295,73)
      text('≈ 3 ดอลลาร์',456,127,red)
      caption=['หักค่าประกัน ค่าการตลาด','และค่าใช้จ่ายอื่น ๆ แล้ว']
    }
    g.save()
    g.beginPath()
    g.rect(0,0,1080,t<20?1920:1300)
    g.clip()
    for(let i=99;i>=0;i--){
      const col=i%10,row=Math.floor(i/10)
      const x=198+col*76,y=559+row*76
      dot(x,y,28,'#efdfbd')
      const exit=i>=27?step(20.88+(9-row)*.19+col*.025,.85):i>=3?step(25.26+(3-row)*.18+col*.025,.76):0
      const move=step(25.85,.9)
      const keep=i<3?move:0
      if(exit<1 && (i===0||arrange>0)){
        const X=lerp(lerp(540,x,arrange),540+(i-1)*244,keep)
        const Y=lerp(lerp(873,y,arrange),850,keep)
        const turn=step(17.59+row*.21+col*.054,.45)
        coin(X+(col-4.5)*exit*43,Y+1530*exit**2-120*sin(exit*Math.PI),i===0?lerp(1152,33,start)+keep*81:33*arrange+keep*81,exit*(2+col)+(start+turn)*tau)
        if(i<3 && keep===1){
          const pulse=sin(Math.PI*clamp((t-27.05-i*.37)/.8))
          for(let j=0;j<6;j++){
            const a=j*tau/6
            const r=125+30*pulse
            if(pulse>.01)path([X+r*cos(a),Y+r*sin(a),X+(r+26*pulse)*cos(a),Y+(r+26*pulse)*sin(a)],red,8)
          }
        }
      }
    }
    g.restore()
    if(start===1)subtitle(...caption)
    if(arrange===1){
      const total=t<21?'ยอดจอง 193,454 ล้านดอลลาร์':t<25.3?'รายได้ 52,017 ล้านดอลลาร์':'กำไรจากการดำเนินงาน 5,565 ล้านดอลลาร์'
      text(total,1593,44,ink)
      text('ที่มา  รายงานประจำปี 2025 ของอูเบอร์',1655,37,ink)
    }
    if(t>29.28){
      const u=step(29.28,.72)
      dot(540,850,1200*u,'#18243f')
    }
  }
  function globe(x,y,r,longitude){
    group(x,y,r,0,()=>{
      dot(0,0,1.013,paper);dot(0,0,1,'#3169ba')
      for(const [lon,lat] of continents){
        const a=(lon-longitude)*Math.PI/180,b=lat*Math.PI/180
        const z=cos(a)*cos(b)
        if(z<=0)continue
        const dx=sin(a)*cos(b),dy=-sin(b)
        oval(dx,dy,.014*(.25+.75*z),.014,'#91e8a8')
      }
      for(const [lon,lat] of [[-74,40],[-46,-23],[-.12,51],[77,28],[139,35],[151,-34],[18,-34]]){
        const a=(lon-longitude)*Math.PI/180,b=lat*Math.PI/180
        if(cos(a)>.14)pin(sin(a)*cos(b),-sin(b),.00155)
      }
    })
  }
  function world(){
    base('#18243f')
    for(let i=0;i<64;i++)dot((i*359+235)%1080,(i*783+53)%1920,i%4+1,'#f9edcd66')
    const zoom=step(36.8,1.3)
    const r=lerp(330,802,zoom)
    const y=lerp(909,1600,zoom)
    globe(540,y,r,-85+(t-30)*34)
    car(540,y-r-39,.41,lemon,true,t*10)
    if(t<33.6){
      text('เรียกรถได้ในกว่า',290,81,paper)
      text('15,000 เมือง',438,120,lemon)
      subtitle('อูเบอร์นับรวมเขตเมืองใหญ่ด้วย')
    }else if(t<37.3){
      text('จากสหรัฐฯ ถึงบราซิล',287,75,paper)
      text('อินเดีย และญี่ปุ่น',397,86,lemon)
      subtitle('แต่ละเมืองมีบริการต่างกัน')
    }else if(t<41.3){
      text('คนใช้เฉลี่ยต่อเดือน',273,77,paper)
      text('215 ล้านคน',436,134,lemon)
      subtitle('นับคนที่เรียกรถหรือสั่งของ','ในไตรมาส 3 ปี 2026')
    }else{
      text('เฉลี่ยคนละ',242,75,paper)
      text('6.3 ครั้งต่อเดือน',389,112,lemon)
      text('จำนวนเที่ยวและออร์เดอร์รวม',539,53,paper)
      text('โต 16% จากปีก่อน',639,74,'#96f2ca')
      subtitle('ส่วนใหญ่โตเพราะมีคนใช้เพิ่ม')
    }
    const source=t<37.3?'ที่มา  รายชื่อเมืองของอูเบอร์':'ที่มา  ผลประกอบการไตรมาส 3 ปี 2026'
    rect(173,1554,734,79,'#18243f',38)
    text(source,1608,38,paper)
    if(t>44.25)rect(0,1920*(1-step(44.25,.75)),1080,1920,lemon)
  }
  function crowd(){
    base(lemon)
    if(t<51.6){
      text('ตลาดเดินทางใหญ่แค่ไหน?',282,70)
      text('5.7 ล้านล้าน',462,140,ink)
      text('ดอลลาร์ต่อปี',557,72)
      for(let row=0;row<3;row++){
        const y=733+row*199
        const dx=((t-45)*(row+1)*148)%1400
        rect(0,y-92,1080,178,ink)
        for(let j=0;j<9;j++)rect(j*168-dx%168,y+55,85,7,paper)
        for(let x=dx-600;x<1560;x+=1400){
          if(row!==1)car(x,y,.43,row?sky:paper)
          else group(x,y,.8,0,()=>{
            rect(-344,-100,688,160,red,40)
            for(let n=0;n<8;n++)rect(-311+n*80,-80,62,78,paper,13)
            wheel(-215,56,37,t*10);wheel(217,56,37,t*10)
          })
        }
      }
      subtitle('ตัวเลขนี้รวมทั้งรถส่วนตัว','และขนส่งสาธารณะด้วย')
      text('ประมาณการของอูเบอร์ตอนเข้าตลาดหุ้นปี 2019',1612,37)
    }else{
      const p=step(51.6,.6)
      rect(0,0,1080,1920*p,paper)
      if(t<55.1){
        text('แล้วคนใช้จริงล่ะ?',342,90)
        subtitle('ใน 10 ตลาดหลักของอูเบอร์')
      }else{
        text('ประมาณ 1 ใน 10 คน',341,94,green)
        subtitle('ใช้บริการอย่างน้อยเดือนละครั้ง','ยังมีคนอีกมากที่อูเบอร์ต้องชนะใจ')
      }
      for(let i=0;i<10;i++){
        const u=step(51.75+i*.16,.5)
        const focus=i===2?step(54.6,.43):0
        const x=201+(i%5)*167,y=778+Math.floor(i/5)*308
        group(x,y+(1-u)*890,.82+.18*focus,0,()=>{
          oval(0,16,86,14,'#dbceb7')
          path([-28,0,-20,-62,19,-62,26,0],ink,22)
          rect(-57,-154,114,105,focus?red:['#7892a0','#90b5af','#75999b'][i%3],28)
          face(0,-202,.86+.06*(i%3),i===1||i===7)
          if(i===5||i===3||i===9)dot(-38,-235,29,ink)
          if(i===0||i===8){
            dot(21,-206,13,ink);dot(21,-206,8,sky)
            path([9,-206,-29,-210],ink,4)
          }
          if(focus){
            pin(0,-282,.86*focus)
            const wave=sin(t*7)
            path([45,-130,74,-146,84+16*wave,-196],ink,16)
            dot(84+16*wave,-196,14,'#ffa56f')
          }
        })
      }
      text('ที่มา  ผู้บริหารอูเบอร์ ไตรมาส 3 ปี 2026',1612,38)
    }
    if(t>59.3)dot(535,519,1620*step(59.3,.7),green)
  }
  function overhead(x,y,angle,color){
    group(x,y,1,angle,()=>{
      rect(-71,-39,153,92,'#11132355',30)
      rect(-80,-45,160,90,ink,31);rect(-74,-40,148,80,color,27)
      rect(-49,-35,93,70,ink,17);rect(-29,-32,52,64,color,10)
      rect(58,-27,12,18,paper,6);rect(58,9,12,18,paper,6)
    })
  }
  function network(){
    base(green)
    const come=step(63.2,1.1),drop=step(65.1,1.8)
    const dx=step(60,1.4)*42
    group(dx-42,0,1,0,()=>{
      for(let i=-1;i<5;i++)for(let j=-2;j<7;j++){
        const x=130+332*i,y=36+312*j
        rect(x,y,209,193,'#064f4c',29);rect(x,y-10,209,193,'#b8dfad',29)
        rect(x+27,y+31,125,104,'#427875',7);rect(x+20,y+18,125,102,paper,7)
        rect(x+33,y+31,74,50,'#f5b780',6)
        dot(x+164,y+138,27,green);dot(x+160,y+129,21,'#6dbb73')
      }
      const target=724
      const route=[64,1214,64,902,target,902]
      if(t<71.1||t>=74.7)path(route,paper,17)
      if(come>0&&t<71.1)path([395,1214,395,902,target,902],lemon,20*come)
      for(let j=0;j<6;j++)overhead((t*145+j*251)%1506-201,595+j%2*936,0,[sky,red,paper][j%3])
      if(t<71.1||t>=74.7)overhead(64,1153-(t-60)*18,-Math.PI/2,paper)
      if(t>63.2&&t<67.6){
        overhead(395+270*ease((drop-.5)*2),1320-185*come-233*ease(drop*2),-Math.PI/2+Math.PI/2*ease((drop-.32)*3),lemon)
      }
      if(t<71.1||t>=74.7)pin(target,903,1.25)
    })
    rect(0,0,1080,487,green)
    if(t<63.5){
      text('คูเมืองของอูเบอร์',288,86,lemon,416,608)
      text('(Moat)',285,69,lemon,850,244,'N')
      text('คือเครือข่ายในแต่ละย่าน',398,73,paper)
      subtitle('ถ้ามีรถคันเดียวแถมอยู่ไกล','ผู้โดยสารก็ต้องรอ')
    }else if(t<67.6){
      text('รถใกล้ขึ้น',290,109,lemon)
      text('รอไม่นาน คนก็อยากใช้',408,79,paper)
      subtitle('เมื่อมีคนขับมากขึ้นในย่านเดียวกัน','โอกาสเจอรถใกล้ตัวก็สูงขึ้น')
    }else if(t<71.1){
      text('มีคนเรียกต่อเนื่อง',284,98,lemon)
      text('คนขับก็อยากอยู่ต่อ',404,82,paper)
      const drive=step(68.12,2.25)
      pin(397,1214,1.03*step(67.6,.45))
      overhead(662-268*ease(drive*2),902+283*ease((drive-.5)*2),Math.PI-.5*Math.PI*ease((drive-.36)*3),lemon)
      subtitle('ส่งคนแรกเสร็จ ก็รับคนต่อไป','ช่วยลดเวลาวิ่งรถเปล่า')
    }else if(t<74.7){
      text('ทำไมเลียนแบบยาก?',292,91,lemon)
      text('ต้องมีทั้งสองฝั่งพร้อมกัน',409,71,paper)
      for(const [i,x] of [165,546,912].entries()){
        const u=step(71.1+i*.45,.8)
        pin(x,900,1.02*u)
        overhead(x-182+u*149,904,0,lemon)
      }
      subtitle('คู่แข่งต้องดึงทั้งคนขับและผู้โดยสาร','มาอยู่ในย่านเดียวกัน เวลาเดียวกัน')
    }else{
      text('คูเมืองนี้ยังแคบ',291,98,lemon)
      text('ถ้าอีกแอปถูกกว่าล่ะ?',412,82,paper)
      subtitle('ลูกค้าเปลี่ยนแอปได้ง่าย','คนขับก็เลือกงานที่คุ้มกว่าได้')
      overhead(665,902,0,lemon)
      overhead(1178-331*step(74.7,1.52),902,Math.PI,red)
    }
    if(t>77.4)rect(-1120+1120*step(77.4,.6),0,1120,1920,'#ffc49f')
  }
  function conveyor(){
    base('#ffc49f')
    const move=(t-71)*258
    for(let i=0;i<23;i++){
      const x=(i*101+move%101)-160
      rect(x,1093,94,98,ink,22)
      dot(x+47,1144,27,'#716686')
      path([x+47+19*cos(t*5),1144+19*sin(t*5),x+47-19*cos(t*5),1144-19*sin(t*5)],ink,8)
    }
    rect(0,1089,1080,19,ink);rect(0,1184,1080,34,ink)
    for(let i=-2;i<8;i++){
      const x=move%205+i*205
      coin(x,1004,81,x/81)
    }
    if(t<77.2){
      text('ดารา โคสโรว์ชาฮี',281,86)
      text('ซีอีโอตั้งแต่ปี 2017',363,54)
      const change=step(73.6,.67)
      const loss=change<.5
      const color=loss?'#a0282a':green
      group(540,710,Math.max(.001,Math.abs(cos(change*Math.PI))),0,()=>{
        text(loss?'ปี 2022 ขาดทุน':'ปี 2025 ทำกำไร',-128,72,color,0)
        text(loss?'1,832':'5,565',89,204,color,0,855,'N')
      })
      text('ล้านดอลลาร์',899,62)
      subtitle('เขาพาอูเบอร์พลิกมาทำกำไร','จากการดำเนินงาน')
      text('ที่มา  งบการเงินปี 2022 และ 2025',1612,38)
    }else{
      const buy=t<81.1
      text(buy?'เอาเงินไปทำอะไร?':'อีกทางคือซื้อกิจการ',305,88)
      text(buy?'ซื้อหุ้นตัวเองคืน':'เสนอซื้อเดลิเวอรี ฮีโร่',447,78,green)
      const u=step(buy?77.2:81.1,.47)
      group(540,698-250*(1-u),u,-.07,()=>{
        rect(-408,-183,814,367,ink,8);rect(-421,-200,814,367,paper,7)
        for(let i=0;i<14;i++)dot(-391+i*57,166,12,'#ffc49f')
        text(buy?'4.3':'14.8',16,182,ink,0,683,'N')
        text('พันล้านดอลลาร์',110,61,green,0)
      })
      if(buy)subtitle('มูลค่าที่ซื้อหุ้นคืน','ใน 9 เดือนแรกของปี 2026')
      else subtitle('มูลค่าหุ้นทั้งบริษัทตามราคาเสนอ','ดีลยังรอการอนุมัติ')
      text(buy?'ที่มา  งบไตรมาส 3 ปี 2026':'ที่มา  ประกาศเดือนกรกฎาคมและพฤศจิกายน 2026',1612,37)
    }
  }
  function ending(){
    city(1200+390*(t-85),true)
    rect(0,0,1080,530,'#493971')
    text('ถ้าเราเป็นเจ้าของ',269,93,paper)
    text('จะดูอะไร?',425,122,lemon)
    car(-439+978*step(84.7,1.25),1135,1.16)
    subtitle('เมื่อคนใช้มากขึ้น','เงินสดที่เหลือต่อหุ้นเพิ่มไหม?')
    for(let i=0;i<3;i++){
      const u=step(86.4+.45*i,.52)
      if(u>0)coin(342+i*198,657+203*(1-u),69*u,tau*u)
    }
  }
  if(seconds<18.5)street()
  else if(seconds<25.5)membership()
  else if(seconds<32)advertising()
  else if(seconds<46)money()
  else if(seconds<61)world()
  else if(seconds<76)crowd()
  else if(seconds<94)network()
  else if(seconds<108)conveyor()
  else ending()
  rect(63,65,209,102,'#ffffff',20)
  g.drawImage(logo,85,87,165,57.3)
}
