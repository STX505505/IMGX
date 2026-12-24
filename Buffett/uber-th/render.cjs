const {GlobalFonts,createCanvas,loadImage}=require('../design/node_modules/@napi-rs/canvas')
const fs=require('node:fs')
const {spawn}=require('node:child_process')
const {once}=require('node:events')
const film=new Function(fs.readFileSync('land.js','utf8')+fs.readFileSync('film.js','utf8')+';return drawFilm')()
GlobalFonts.registerFromPath('assets/ibmplexsansthai.0.ttf','P')
GlobalFonts.registerFromPath('assets/number.ttf','N')
const canvas=createCanvas(1080,1920)
const ctx=canvas.getContext('2d')
function proof(logo){
  const times=[0,10,12.8,16,20,23,26.6,28.5,30.7,32,35,39.2,44,48,59,65,73,78,81,85.5,89,92,103,112]
  const sheet=createCanvas(6*245,4*436)
  const target=sheet.getContext('2d')
  times.forEach((time,i)=>{
    film(ctx,time,logo)
    target.drawImage(canvas,(i%6)*245,Math.floor(i/6)*436,245,436)
  })
  fs.writeFileSync('review.png',sheet.toBuffer('image/png'))
}
async function movie(logo){
  const ffmpeg=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-i','assets/score-113.wav','-c:v','libx264','-threads','6','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','../Uber-TH-v2.mp4'],{stdio:['pipe','inherit','inherit']})
  for(let i=0;i<113*30;i++){
    film(ctx,i/30,logo)
    if(!ffmpeg.stdin.write(Buffer.from(canvas.data())))await once(ffmpeg.stdin,'drain')
    if(i%450===0)console.log(i/30)
  }
  ffmpeg.stdin.end()
  const [code]=await once(ffmpeg,'exit')
  process.exitCode=code
}
loadImage('assets/uber.svg').then(process.argv.includes('--movie')?movie:proof)
