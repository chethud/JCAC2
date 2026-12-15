import sharp from 'sharp'
import fs from 'node:fs'
const dir='qa/museum/'
const routes=[...fs.readFileSync('public/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
routes.splice(17,0,'/search')
const width=720,g=28,cols=8,ys=Array(cols).fill(170),layers=[]
function label(t,left,top,size,w){layers.push({input:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+(size+12)+'"><text y="'+size+'" font-family="Arial" font-size="'+size+'" fill="#103c32">'+t+'</text></svg>'),top,left})}
label('JCAC   /   THE ART OF HERITAGE',g,24,66,2200)
label('MYSURU     /     PUBLIC WEBSITE     /     '+routes.length+' VIEWS',g,110,24,1800)
for(const [i,r] of routes.entries()){
const f=r.slice(1).replaceAll('/','-')||'home'
const {data,info}=await sharp(dir+f+'-1440.jpg').resize(width).jpeg({quality:92}).toBuffer({resolveWithObject:true})
let top=Math.min(...ys),n=ys.indexOf(top),left=g+n*(width+g)
label(String(i+1).padStart(2,'0')+'   '+(r.slice(1)||'Home').replaceAll('-',' ').replaceAll('/',' / ').toUpperCase(),left,top,20,width)
layers.push({input:data,top:top+40,left});ys[n]+=info.height+80
}
await sharp({create:{width:g+(width+g)*cols,height:Math.max(...ys),channels:3,background:'#e5e9e2'}}).composite(layers).jpeg({quality:94,chromaSubsampling:'4:4:4'}).toFile('JCAC-All-Pages.jpg')
const r=JSON.parse(fs.readFileSync('museum.tmp.json'))
fs.writeFileSync('qa/lighthouse.json',JSON.stringify({url:r.finalDisplayedUrl,fetchTime:r.fetchTime,version:r.lighthouseVersion,formFactor:r.configSettings.formFactor,scores:Object.fromEntries(Object.entries(r.categories).map(([k,v])=>[k,v.score])),metrics:r.audits.metrics.details.items[0]},null,2))

