import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,join} from 'node:path';
import {writeFile,mkdir,readFile} from 'node:fs/promises';
import {scene,chapter} from './illustrations.mjs';
const require=createRequire(import.meta.url),sharp=require(process.env.SHARP_MODULE || 'sharp');
const dir=dirname(fileURLToPath(import.meta.url)),work=resolve(dir,'../dist/art');
await mkdir(work,{recursive:true});
const onlyLive=process.argv.includes('--live');
const nums=process.argv.slice(2).filter(x=>x!=='--live').map(x=>/^[pg]\d+$/.test(x)?x:Number(x));
const moving=[14,4,15,10,12,7,8,1,6,9,11];
const ids=nums.length?nums:[...Array.from({length:16},(_,i)=>i+1),...['p','g'].flatMap(prefix=>Array.from({length:prefix==='p'?16:14},(_,i)=>prefix+(i+1)))];
async function matte(svg,id){
 // Paint through the arch twice. Their difference is the exact visible opening,
 // excluding the stonework, Tia, the wooden patch, and her raised notebook.
 const marker='<!--flight-window-->', k=svg.lastIndexOf(marker);
 if(k<0)return;
 const prefix=svg.slice(0,k).replace(/width="\d+" height="\d+"/,'width="800" height="'+(id===14?500:480)+'"');
 const suffix=svg.slice(k+marker.length);
 const plate=async color=>sharp(Buffer.from((prefix+'<rect x="-140" y="-344" width="280" height="348" fill="'+color+'"/>'+suffix).replace(/ filter="url\(#[^"]+\)"/g,''))).greyscale().raw().toBuffer({resolveWithObject:true});
 const [white,black]=await Promise.all([plate('#fff'),plate('#000')]);
 const {width,height}=white.info;
 const alpha=Buffer.alloc(width*height*4,255);
 for(let i=0;i<width*height;i++)alpha[4*i+3]=Math.min(255,Math.max(0,(white.data[i]-black.data[i])*1.17));
 await sharp(alpha,{raw:{width,height,channels:4}}).png({palette:true,colours:64}).toFile(join(work,id+'-mask.png'));
}
async function paint(id,live){
 let svg;
 if(typeof id==='number')svg=scene(id,live);
 else{
   const name=id[0]==='g'?'gym':'palace';
   const mod=await import('./'+name+'.mjs');
   svg=chapter(mod[name],Number(id.slice(1)));
 }
 if(live)await matte(svg,id);
 const {data,info}=await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer({resolveWithObject:true});
 const {width:w,height:h}=info;
 // Pigment grain, a translucent vignette and very slight irregularity to the edges of the painted shapes.
 let random=92724;
 const rnd=()=>((random=Math.imul(random,1664525)+1013904223>>>0)/4294967296);
 const fields=[3,13,32,76].map(k=>{const cols=Math.ceil(w/k)+1,rows=Math.ceil(h/k)+1,vals=Float32Array.from({length:cols*rows},()=>rnd()-.5);return(x,y)=>{const i=Math.floor(x/k),j=Math.floor(y/k),dx=x/k-i,dy=y/k-j,off=i+j*cols;return (1-dy)*(vals[off]*(1-dx)+vals[off+1]*dx)+dy*(vals[off+cols]*(1-dx)+vals[off+cols+1]*dx)}});
 const dest=Buffer.alloc(data.length);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const a=fields[0](x,y),b=fields[1](x,y),d=fields[2](x,y),fog=fields[3](x,y),u=2*x/w-1,v=2*y/h-1;
  const stain=(rnd()+rnd()-1)*12+a*7+b*6+d*6+fog*6;
  const factor=1-.15*(u*u*v*v)-.026*(u*u+v*v);
  const X=Math.max(0,Math.min(w-1,Math.round(x+a*1.4+b*.97))),Y=Math.max(0,Math.min(h-1,Math.round(y+b*.8+d*1.1)));
  for(let c=0;c<3;c++)dest[(y*w+x)*3+c]=Math.max(0,Math.min(255,Math.round(data[(Y*w+X)*3+c]*factor+stain)));
 }
 const jpg=await sharp(dest,{raw:{width:w,height:h,channels:3}}).webp({quality:live?85:89,effort:4}).toBuffer();
 await writeFile(join(work,id+(live?'-live':'')+'.webp'),jpg);console.log(id,live?'animated background':'still',jpg.length);
}
if(!onlyLive)for(const id of ids)await paint(id,false);
for(const id of moving)if(ids.includes(id))await paint(id,true);
