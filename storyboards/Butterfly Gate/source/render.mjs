import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,join} from 'node:path';
import {writeFile,mkdir,readFile} from 'node:fs/promises';
import {scene} from './illustrations.mjs';
const require=createRequire(import.meta.url),sharp=require(process.env.SHARP_MODULE || 'sharp');
const dir=dirname(fileURLToPath(import.meta.url)),work=resolve(dir,'../../../tmp/butterfly-render');
await mkdir(work,{recursive:true});
const nums=process.argv.slice(2).map(Number);
for(const id of nums.length?nums:[1,2,3,4,5,6,7,8,9,10,11,12,13]){
 const svg=scene(id);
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
 const jpg=await sharp(dest,{raw:{width:w,height:h,channels:3}}).jpeg({quality:89,chromaSubsampling:'4:4:4'}).toBuffer();
 await writeFile(join(work,id+'.jpg'),jpg);console.log(id,jpg.length);
}
