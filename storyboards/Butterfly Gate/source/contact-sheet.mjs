import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,join} from 'node:path';
const require=createRequire(import.meta.url),sharp=require(process.env.SHARP_MODULE || 'sharp');
const dir=dirname(fileURLToPath(import.meta.url)),work=resolve(dir,'../../../tmp/butterfly-render');
const imgs=process.argv.slice(2);
const arr=await Promise.all(imgs.map(async(id,i)=>({input:await sharp(join(work,id+'.jpg')).resize(500,300).png().toBuffer(),left:i%3*504,top:Math.floor(i/3)*304})));
await sharp({create:{width:1508,height:304*Math.ceil(imgs.length/3)-4,channels:3,background:'#fff8e4'}}).composite(arr).png().toFile(join(work,'proof.png'));
