// Build one portable HTML file from the illustrated frames and the existing author storyboard.
import {fileURLToPath} from 'node:url';
import {resolve,dirname,join} from 'node:path';
import {writeFile,readFile} from 'node:fs/promises';
const dir=dirname(fileURLToPath(import.meta.url));
const work=resolve(dir,'../../../tmp/butterfly-render');
const script=(await readFile(resolve(dir,'../../02-tia-and-the-butterfly-gate.md'),'utf8')).replaceAll('\r','');
const beats=[
 ['A picnic and a puzzle','A note from Keeper Fern sends you and Tia in search of the missing garden gate.','Tia opens a casebook by a wooden signpost. An envelope with a butterfly seal hangs from it.'],
 ['Three paths','Match the crescent on Fern’s map to one of three arches.','A map marked with a crescent moon. Three arches show a sun, a crescent and a star.'],
 ['A useful bit of magic','Still water reflects the daisy. The star is an illusion, so it has no reflection.','An open magic guide shows a real daisy and a magic star above still water. Only the daisy appears in the water.'],
 ['A fluttering wall','The stone posts are still there. What are the butterflies doing between them?','Blue butterflies fill the crescent arch from top to bottom. Both stone posts are visible.'],
 ['The same little dance','Rise, circle, dip. Three butterflies repeat the very same dance.','Two rows of pictures show the same three butterflies rising, circling and dipping in that order.'],
 ['A test for pretend magic','A pattern is a clue. Which test could tell you if the butterflies are real?','Tia peeks over a table with a detective notebook, a magnifying glass and a shallow water tray.'],
 ['Wobbly water','You set down the tray. Even the stone posts wobble in the ripples.','Ripples break up the reflection in the water tray. Tia is trying not to wiggle.'],
 ['Something is missing','The water settles. Now you see the gate and both posts. Where are the blue wings?','Blue butterflies fill the arch above the water tray. The water reflects both stone posts and a wooden gate between them. No butterflies appear in the water.'],
 ['Make your case','The dance repeats. The wings have no reflection. What explains both clues?','The open casebook shows the dance on the left and the wooden gate seen in the water on the right. Tia listens.'],
 ['The festival lantern','Fern left a magic lantern on after the party. Find the control that stops the picture.','Keeper Fern shows you a brass lantern. Its controls are labeled Color, Speed and Shutter. Blue butterflies still hide the gate.'],
 ['Moonstones at last','The gate opens onto flowers, moonstones and a picnic. Tia grins. “Case closed. Picnic open!”','Tia raises her paws beside three shining moonstones. Beyond the open gates a golden butterfly lands on a flower by a picnic basket.']
];
const stories=script.split(/^## Screen /m).slice(1).map((section,i)=>{
 const lines=section.split('\n');
 const choices=lines.filter(x=>/^\| [ABC]\./.test(x)).map(line=>{
  const [label,key,feedback]=line.split('|').slice(1,4).map(s=>s.trim());
  return {label:label.slice(3),right:key.startsWith('Correct'),feedback:feedback.slice(1,-1)};
 });
 const hints=lines.filter(x=>x.startsWith('**Hint ')).map(x=>x.split('** ')[1].slice(1,-1));
 const passage=lines.find(x=>x.startsWith('> ')).slice(2);
 const question=lines.find(x=>x.startsWith('**Task:** '))?.slice(10);
 if(choices.length && (choices.length!==3 || choices.filter(x=>x.right).length!==1 || !question || hints.length!==2))throw Error('Check decision '+(i+1));
 return {id:i+1,title:beats[i][0],caption:beats[i][1],alt:beats[i][2],passage,question,choices,hints};
});
if(stories.length!==11||stories.filter(s=>s.choices.length).length!==8)throw Error('Expected 11 scenes and 8 decisions');
const images={};for(let i=1;i<=13;i++)images[i]='data:image/jpeg;base64,'+(await readFile(join(work,i+'.jpg'))).toString('base64');
const template=await readFile(join(dir,'storyboard.template.html'),'utf8');
const html=template.replace('/*STORIES*/[]',()=>JSON.stringify(stories)).replace('/*ART*/{}',()=>JSON.stringify(images));
await writeFile(resolve(dir,'../Tia and the Butterfly Gate.html'),html);
console.log('Assembled '+stories.length+' frames and '+Object.keys(images).length+' paintings.');
