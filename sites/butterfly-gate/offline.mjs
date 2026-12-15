// Pack the static game and its open-licensed fonts into one offline document.
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=dirname(fileURLToPath(import.meta.url)),dist=join(dir,'dist');
const out=resolve(process.argv[2]||join(dir,'../offline'));
await mkdir(out,{recursive:true});
const file=name=>readFile(join(dist,name),'utf8');
const data=async(name,mime)=>'data:'+mime+';base64,'+(await readFile(join(dist,name))).toString('base64');
let html=await file('index.html'),style=await file('style.css');
for(const m of style.matchAll(/url\('(fonts\/[^']+\.ttf)'\)/g))style=style.replace(m[1],await data(m[1],'font/ttf'));
const licenses=await Promise.all(['Outfit','Lora','YoungSerif'].map(name=>file('fonts/'+name+'-OFL.txt')));
html=html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+style+'</style><script type="text/plain" id="fontLicenses">'+licenses.join('\n\n')+'</script>');
const illustrations={};
for(const name of (await readdir(join(dist,'art'))).sort()){
 if(!/^[pg]?\d+(?:-live\.webp|-mask\.png|\.webp)$/.test(name))continue;
 const key=name.includes('-')?name:name.replace('.webp','');
 illustrations[key]=await data('art/'+name,name.endsWith('.png')?'image/png':'image/webp');
}
const music={};for(const key of ['garden','palace','gym'])music[key]=await data(key+'.mp3','audio/mpeg');
html=html.replace('src="garden.mp3"','data-score="garden"');
const inline='window.inlineArt='+JSON.stringify(illustrations)+';window.inlineMusic='+JSON.stringify(music)+';document.getElementById("score").src=window.inlineMusic.garden;';
for(const name of ['story','palace','gym','audio','flight','game']){
 const script=(name==='story'?inline+'\n':'')+await file(name+'.js');
 html=html.replace('<script src="'+name+'.js"></script>',()=>'<script>\n'+script+'\n</script>');
}
const dest=join(out,'Moonstone Mysteries.html');
await writeFile(dest,html);
console.log('Standalone game:',dest,'bytes:',Buffer.byteLength(html));
