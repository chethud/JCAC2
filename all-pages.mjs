import {chromium} from '@playwright/test'
import sharp from 'sharp'
import fs from 'node:fs'
const routes=[...fs.readFileSync('public/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
routes.splice(17,0,'/search')
const b=await chromium.launch({channel:'chrome'})
let n=0
const shots=[]
fs.mkdirSync('qa/pages',{recursive:true})
try{await Promise.all(Array.from({length:3},async()=>{
const p=await b.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'})
while(n<routes.length){
let i=n++,r=routes[i],file='qa/pages/'+i+'.jpg'
if(!fs.existsSync(file)){
await p.goto('http://localhost:5173'+r,{waitUntil:'domcontentloaded'})
await p.waitForSelector(r.startsWith('/gallery/')?'dialog[open] img':'main h1')
await p.evaluate(async()=>{await document.fonts.ready;await Promise.allSettled([...document.images].map(im=>{im.loading='eager';return im.decode()}))})
if(await p.locator('main').innerText().then(t=>t.includes('404 ·')))throw Error(r)
await p.screenshot({path:file,type:'jpeg',quality:92,fullPage:!r.startsWith('/gallery/')})
}
shots[i]=file
console.log(i,r)
}
}))}finally{await b.close()}
const w=820,cols=8,g=38,W=cols*(w+g)+g,heights=Array(cols).fill(202),layers=[]
const label=(str,x,y,size,width,height)=>layers.push({input:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><text x="0" y="'+size+'" font-family="Arial" font-size="'+size+'" fill="#103c32">'+str+'</text></svg>'),left:x,top:y})
label('JCAC   /   THE ART OF HERITAGE',g,33,70,3200,100)
label('MYSURU      /      PUBLIC WEBSITE      /      '+routes.length+' VIEWS',g,132,27,2800,50)
for(let i=0;i<shots.length;i++){
let {data,info}=await sharp(shots[i]).resize(w).jpeg({quality:94}).toBuffer({resolveWithObject:true})
let y=Math.min(...heights),c=heights.indexOf(y),x=g+c*(w+g)
let title=routes[i].slice(1).replace('academy/courses/','course/').replaceAll('/','   /   ').replaceAll('-',' ')||'Home'
label(String(i+1).padStart(2,'0')+'    '+title.toUpperCase(),x,y,23,w,40)
layers.push({input:data,left:x,top:y+48});heights[c]+=info.height+99
}
const H=Math.max(...heights)
console.log(W,H)
await sharp({create:{width:W,height:H,channels:3,background:'#dfe8e3'}}).composite(layers).jpeg({quality:94,chromaSubsampling:'4:4:4'}).toFile('JCAC-All-Pages.jpg')
await sharp('JCAC-All-Pages.jpg').resize(600).toFile('verify.tmp.jpg')
