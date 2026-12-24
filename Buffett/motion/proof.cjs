const {GlobalFonts,createCanvas,loadImage}=require('../design/node_modules/@napi-rs/canvas'),fs=require('fs'),frame=new Function(fs.readFileSync('film.js','utf8')+';return frame')()
GlobalFonts.registerFromPath('assets/ibmplexsansthai.0.ttf','P');GlobalFonts.registerFromPath('assets/sarabun.2.ttf','S')
loadImage('assets/spots.png').then(img=>{let c=createCanvas(1080,1920),g=c.getContext('2d'),p=createCanvas(1080,960);[3,8,16,22,28,34,41,46].forEach((t,i)=>{frame(g,img,t);p.getContext('2d').drawImage(c,i%4*270,Math.floor(i/4)*480,270,480)});fs.writeFileSync('review.png',p.toBuffer('image/png'))})

