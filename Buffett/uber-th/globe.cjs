// Natural Earth 1:110m land, world-atlas 2.0.2. Sample the shore mask at one degree intervals.
const {createCanvas}=require('../design/node_modules/@napi-rs/canvas')
const land=require('./assets/land.json')
const fs=require('node:fs')
const g=createCanvas(360,180).getContext('2d')
const {scale,translate}=land.transform
const arcs=land.arcs.map(arc=>{
  let x=0, y=0
  return arc.map(([dx,dy])=>[180+translate[0]+(x+=dx)*scale[0],90-translate[1]-(y+=dy)*scale[1]])
})
for(const polygon of land.objects.land.geometries[0].arcs){
  g.beginPath()
  for(const ring of polygon){
    const points=ring.flatMap(id=>id<0?arcs[~id].slice().reverse():arcs[id])
    g.moveTo(...points[0])
    for(const point of points) g.lineTo(...point)
    g.closePath()
  }
  g.fill('evenodd')
}
const pixels=g.getImageData(0,0,360,180).data
const dots=[]
for(let y=1;y<180;y+=2) for(let x=1;x<360;x+=2){
  if(pixels[4*(y*360+x)+3]>95) dots.push([x-180,90-y])
}
fs.writeFileSync('land.js','const continents = '+JSON.stringify(dots)+';\n')
