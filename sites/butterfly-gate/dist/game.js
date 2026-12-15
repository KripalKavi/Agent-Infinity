'use strict';
const $=id=>document.getElementById(id);
const icon=name=>'<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const art=id=>window.inlineArt?.[id]||'art/'+id+'.webp';
const sprig='<svg viewBox="0 0 110 60" aria-hidden="true"><g fill="none" stroke="#f1c175" stroke-linecap="round" stroke-width="2.5"><path d="M3 44Q24 56 55 34T105 24M13 34Q31 44 60 28"/></g><path d="M32 43Q-1 35 9 17Q26 21 32 43M59 30Q29 32 36 8Q54 11 59 30M62 31Q74 5 91 12Q87 27 62 31M31 46Q45 61 61 41Q49 38 31 46M68 31Q91 50 101 35Q84 29 68 31" fill="#83d6b9"/><path d="M17 1L20 8 27 11 20 14 17 22 14 14 7 11 14 8ZM73 44l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#ffe4a6"/></svg>';
document.querySelectorAll('.sprig').forEach(x=>x.innerHTML=sprig);
function make(tag,cls,body=''){const el=document.createElement(tag);if(cls)el.className=cls;if(body)el.textContent=body;return el}
function action(cls,label,fn,symbol){
 const b=make('button',cls);b.type='button';if(symbol)b.innerHTML=icon(symbol);b.append(document.createTextNode(label));b.onclick=fn;return b;
}
const cases=[
 {id:'gate',title:'Tia and the Butterfly Gate',key:'butterfly:case:1',scenes:gateStory,notes:gateNotes,cover:14,back:16,music:'garden',clues:[5,8,10],charm:'Moonstone',mystery:'What is hiding the entrance to the Moonstone Garden?',summary:'You watched the dance, tested the reflection and followed the light to find the missing gate.'},
 {id:'palace',title:'The Princess in Three Places at Once',key:'palace:case:1',scenes:palaceStory,notes:palaceNotes,cover:'p13',back:'p1',music:'palace',clues:[2,6,7],charm:'Twin pearls',mystery:'How could Princess Mira be in three places at once?',summary:'You compared the clocks, tried the ribbon test and followed the twin pearls to the real princess.'},
 {id:'gym',title:'The Case of the Vanishing Gymnastics Star',key:'gym:case:1',scenes:gymStory,notes:gymNotes,cover:'g13',back:'g1',music:'gym',clues:[4,6,8],charm:'Gold star',mystery:'Where did the team’s soft gold star go?',summary:'You compared two photos, matched a golden thread and discovered how the hooks caught the missing patch.'}
];
let chosen=cases[0],scenes=chosen.scenes,evidence=chosen.notes,key=chosen.key;
let state={i:0},inGame=false,popup='',raf=0,reduced=matchMedia('(prefers-reduced-motion: reduce)');
const isStill=()=>sound.prefs.still||reduced.matches;
const memory=new Map(),earned=new Set();
function readCase(book){
 let save=memory.get(book.key);
 if(!save)try{save=JSON.parse(localStorage.getItem(book.key))}catch{}
 try{if(localStorage.getItem(book.key+':medal')==='yes')earned.add(book.key)}catch{}
 if(!save||!Number.isInteger(save.i)||save.i<0||save.i>=book.scenes.length)return null;
 if(save.i===book.scenes.length-1)earned.add(book.key);
 return save
}
function storeCase(){
 memory.set(key,{...state});
 if(state.i===scenes.length-1)earned.add(key);
 try{localStorage.setItem(key,JSON.stringify(state));if(earned.has(key))localStorage.setItem(key+':medal','yes')}catch{}
}
const current=()=>scenes[state.i];
const seen=()=>state.i+(state.solved?1:0);
function selectBook(book){
 chosen=book;scenes=book.scenes;evidence=book.notes;key=book.key;
 $('play').dataset.book=book.id;$('play').setAttribute('aria-label',book.title);
 $('play').style.setProperty('--backdrop','url("'+art(book.back)+'")');
}
function launch(book){
 selectBook(book);const save=readCase(book);
 sound.setup();sound.select(book.music);
 if(save&&save.i!==scenes.length-1){sound.play('page');state={...save};openScene(state.i,true)}
 else fresh()
}
function paintMenu(){
 flight.stop();const menu=$('mysteries');menu.replaceChildren();
 for(const book of cases){
  const save=readCase(book),finished=save?.i===book.scenes.length-1;
  const label=finished?'Play again':save?'Continue':'Start mystery';
  const card=make('article','story-card');card.dataset.book=book.id;
  const btn=action('case-start','',()=>launch(book));
  btn.id='start-'+book.id;btn.setAttribute('aria-label',label+': '+book.title);
  const artbox=make('span','case-art'),img=make('img');img.src=art(book.cover);img.alt='';
  if(book.id==='gate'){img.id='titleImage';artbox.classList.add('cover-window')}
  artbox.append(img);const words=make('span','case-info');
  words.append(make('span','case-name',book.title));
  const call=make('span','gold');call.innerHTML=icon('play');call.append(make('span','',label));words.append(call);
  btn.append(artbox,words);card.append(btn);menu.append(card);
  if(earned.has(book.key)){
   const jewel=action('trophy','',()=>showAward(book));jewel.setAttribute('aria-label','View charm: '+book.charm);jewel.append(award(book));card.append(jewel)
  }
 }
 if(!isStill())flight.start(14)
}
function home(){
 closePopup();stopMotion();inGame=false;sound.select('garden');
 $('play').hidden=true;$('menu').hidden=false;paintMenu();$('title').focus({preventScroll:true});window.scrollTo(0,0);
}
function fresh(){closePopup();sound.setup();sound.play('begin');openScene(0)}
$('how').onclick=()=>{
 sound.setup();sound.play('page');const body=dialog('How to play','guide');
 for(const [name,str] of [['lens','Look at the picture, then read the story. Choose the action that fits the clues.'],['help','Stuck? Ask Tia for a hint. It’s always okay to try another idea.'],['book','Your casebook keeps the map and the clues you find. Open it whenever you like.']]){
  const r=make('div','explainer');r.innerHTML=icon(name);r.append(make('p','',str));body.append(r)
 }
 body.append(action('gold','Got it',closePopup));
};
function fireflies(){
 const spots=[[4,46,3],[13,14,3],[29,10,2],[47,31,3],[51,21,2],[55,8,4],[62,28,3],[86,15,3],[93,39,4],[89,79,3],[19,83,4],[40,72,3],[46,83,5],[7,72,4],[97,65,3]];
 for(let j=0;j<spots.length;j++){const [x,y,r]=spots[j],f=make('i');f.style.cssText='--x:'+x+'%;--y:'+y+'%;--s:'+r+'px;--time:'+(3+j%6*.63)+'s;--delay:-'+j*1.82+'s';$('glints').append(f)}
}
function dialog(title,name){
 const d=$('popup');popup=name;d.className=name;
 $('dialogTitle').textContent=title;$('dialogBody').replaceChildren();
 if(!d.open)d.showModal();d.scrollTop=0;
 const paused=name==='pause'||name==='restart';
 document.body.classList.toggle('paused',paused);
 if(paused)cancelAnimationFrame(raf);
 sound.pause(paused);
 return $('dialogBody')
}
function closePopup(){if($('popup').open)$('popup').close();popup='';sound.pause(false);if(document.body.classList.contains('paused')){document.body.classList.remove('paused');if(inGame)animateScene()}}
$('closeDialog').onclick=closePopup;
$('popup').addEventListener('cancel',e=>{e.preventDefault();closePopup()});
$('popup').addEventListener('click',e=>{if(e.target===$('popup'))closePopup()});
function confirmRestart(){
 const panel=dialog('Start a new case?','restart');
 panel.append(make('p','','Starting again will take you back to Fern’s note and clear the clues in this case.'),action('gold','Keep my place',closePopup),action('quiet','Start over',fresh))
}
$('pause').onclick=()=>{
 const body=dialog('Taking a break?','pause');
 body.append(make('p','','Tia will keep your place.'),action('gold','Keep playing',closePopup,'play'),action('secondary','Main menu',home,'home'),action('quiet','Start over',confirmRestart));
};
function soundSettings(){
 const panel=dialog('Sound & motion','audio');sound.setup();
 for(let [name,title]of [['music','Music'],['effects','Sound effects']]){
  const row=make('div','tune'),label=make('label','',title),output=make('output'),control=make('input');
  control.type='range';control.min=0;control.max=100;control.step=1;control.value=sound.prefs[name];control.id=name;label.htmlFor=name;output.htmlFor=name;
  const labelValue=()=>{output.value=control.value==='0'?'Off':control.value+'%'};labelValue();
  control.oninput=()=>{sound.set(name,Number(control.value));labelValue()};
  if(name==='effects')control.onchange=()=>sound.play('hint');
  row.append(label,output,control);panel.append(row);
 }
 const check=make('input');check.type='checkbox';check.checked=isStill();check.disabled=reduced.matches;
 check.onchange=()=>{sound.set('still',check.checked);if(inGame)animateScene();else paintMenu()};
 const label=make('label','switch');label.append(check,document.createTextNode('Reduce motion'));panel.append(label,action('gold','Done',closePopup));
}
document.querySelectorAll('.sound').forEach(b=>b.onclick=soundSettings);
function award(book=chosen){
 if(book.id!=='gate'){
  const charm=make('div'),mark=book.id==='palace'?'<circle cx="42" cy="65" r="17" fill="url(#pearl-shine)"/><circle cx="78" cy="65" r="17" fill="url(#pearl-shine)"/><circle cx="36" cy="59" r="4" fill="white"/><circle cx="72" cy="59" r="4" fill="white"/>':'<path d="m60 28 11 23 26 4-19 19 5 25-23-12-23 12 5-25-19-19 26-4Z" fill="#ffcb57" stroke="#fff1a8" stroke-width="3"/>';
  charm.innerHTML='<svg class="medal" viewBox="0 0 120 126" aria-hidden="true"><defs><radialGradient id="pearl-shine" cx=".33" cy=".28" r=".75"><stop stop-color="#fff"/><stop offset=".5" stop-color="#ffefd5"/><stop offset="1" stop-color="#a2afd9"/></radialGradient></defs><path d="M29 1h22l10 25L72 1h22L75 44H43Z" fill="#d7694f"/><circle cx="60" cy="65" r="45" fill="#633959" stroke="#ac703a" stroke-width="8"/><circle cx="60" cy="65" r="44" fill="none" stroke="#ffdd89" stroke-width="5"/>'+mark+'</svg>';return charm.firstElementChild
 }
 const m=make('div');m.innerHTML='<svg class="medal" viewBox="0 0 120 126" aria-hidden="true"><defs><linearGradient id="jewel" x2=".5" y2="1"><stop stop-color="#f6ffdd"/><stop offset=".5" stop-color="#84e8e9"/><stop offset="1" stop-color="#707cca"/></linearGradient></defs><path d="M29 1h22l10 25L72 1h22L75 44H43Z" fill="#d7694f"/><circle cx="60" cy="65" r="45" fill="#235464" stroke="#a8652c" stroke-width="8"/><circle cx="60" cy="65" r="44" fill="none" stroke="#ffdf83" stroke-width="5"/><path d="M60 30 90 59 60 99 30 59Z" fill="url(#jewel)" stroke="#fff1b9" stroke-width="2"/><path d="M60 30 48 59 60 99 72 59ZM30 59H90" fill="none" stroke="#fff" stroke-width="2"/><path d="M83 20L86 33 99 36 86 39 83 52 80 39 67 36 80 33Z" fill="#fff6c5"/></svg>';return m.firstElementChild;
}
function showAward(book){
 const panel=dialog(book.charm+' charm','award-popup');panel.append(award(book),make('p','',book.summary),action('gold','Back to the menu',closePopup));
}
function notes(){
 sound.play('page');const panel=dialog('Your casebook','journalPage');
 if(state.i===11)panel.append(award());
 panel.append(make('p','',chosen.mystery));
 const collected=evidence.filter(c=>c.scene<=seen());
 if(!collected.length)panel.append(make('p','','Tia is ready to write down your first clue.'));
 for(const item of collected){
  const row=make('div','note'),im=make('img'),words=make('span');im.src=art(item.pic);im.alt='';
  const route=chosen.id==='gate'&&item.scene===1&&seen()>=2;
  words.append(make('b','',route?'Fern’s map':item.title),document.createTextNode(route?'The silver smile was a crescent moon. It marked the garden path.':item.body));row.append(im,words);panel.append(row)
 }
 panel.append(action('gold',state.i===11?'Back to the celebration':'Back to the case',closePopup))
}
$('journal').onclick=notes;
$('zoom').onclick=()=>{
 const panel=dialog('Look closer','zoom'),im=make('img','inspectImg'),port=make('div','zoom-window');
 im.src=art(chosen.id==='gate'&&state.i===4?5:imageId());im.alt=$('illustration').alt;im.draggable=false;port.tabIndex=0;
 const frame=make('div','magnified');frame.append(im);port.append(frame);flight.magnify(frame);
 let drag=null;
 const toggle=action('zoom-toggle','Zoom in',()=>{
  const big=port.classList.toggle('enlarged');toggle.textContent=big?'Fit picture':'Zoom in';
  if(big){port.scrollLeft=(port.scrollWidth-port.clientWidth)/2;port.scrollTop=(port.scrollHeight-port.clientHeight)/2}
 });
 port.onpointerdown=e=>{if(e.pointerType!=='mouse'||!port.classList.contains('enlarged'))return;drag=[e.clientX,e.clientY,port.scrollLeft,port.scrollTop];port.setPointerCapture(e.pointerId);port.classList.add('dragging')};
 port.onpointermove=e=>{if(drag){port.scrollLeft=drag[2]+drag[0]-e.clientX;port.scrollTop=drag[3]+drag[1]-e.clientY}};
 port.onlostpointercapture=()=>{drag=null;port.classList.remove('dragging')};
 port.onclick=()=>{if(!port.classList.contains('enlarged'))toggle.click()};
 panel.append(port,toggle);
 if(innerWidth<650)toggle.click();
};
document.addEventListener('keydown',e=>{if(!inGame||$('popup').open||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;if(e.key==='Escape')$('pause').click();else if(!state.solved&&/^[123abc]$/i.test(e.key)){const n='abc'.indexOf(e.key.toLowerCase());document.querySelectorAll('.choice')[n<0?Number(e.key)-1:n]?.click()}});
function imageId(){
 if(state.solved&&current().after)return current().after;
 if(chosen.id!=='gate')return current().art;
 return state.i===10?(state.solved?13:state.purple?12:10):state.i===6&&state.solved?8:current().art
}
function setImage(){
 const img=$('illustration');img.src=art(imageId());img.alt=current().alt;
 if(state.solved&&current().after)img.alt=({'p10':'One dressing-room mirror is linked to three party mirrors.','p15':'The velvet curtain covers the sending mirror.','g14':'The hooks catch the fuzzy felt loops.','g11':'The gold patch is stuck underneath the lifted flap.'})[imageId()];
 if(imageId()===13)img.alt='The lantern is dark. The wooden gate stands where the butterflies were.';
 else if(imageId()===12)img.alt=img.alt.replace('The butterflies','The purple butterflies');
 if(imageId()===8)img.alt=scenes[7].alt;
 img.classList.remove('in');void img.offsetWidth;img.classList.add('in')
}
function updateProgress(){
 const clueCount=chosen.clues.filter(n=>n<=seen()).length;
 $('count').hidden=!clueCount;$('count').textContent=clueCount;
 $('progress').textContent='Scene '+(state.i+1)+' of '+scenes.length;
 $('stones').replaceChildren(...scenes.map((s,j)=>make('i',j<state.i?'past':j===state.i?'now':'')));
}
function openScene(index,resume=false){
 if(!resume)state={i:index,solved:false,hint:0};
 inGame=true;storeCase();$('menu').hidden=true;$('play').hidden=false;
 const s=current();$('sceneTitle').textContent=s.title;$('passage').textContent=s.text;
 $('sceneTitle').focus({preventScroll:true});window.scrollTo(0,0);
 updateProgress();setImage();animateScene();renderChoices();
 if(index===11&&!resume)sound.play('win');
 if(index+1<scenes.length){const next=new Image();next.src=art(scenes[index+1].art)}
}
function clearReply(){const r=$('reply');r.replaceChildren();r.hidden=true}
function message(prefix,text){
 const r=$('reply');r.hidden=false;r.replaceChildren(make('b','',prefix+' '),document.createTextNode(text));
 if(r.getBoundingClientRect().bottom>innerHeight)r.scrollIntoView({block:'nearest',behavior:isStill()?'instant':'smooth'})
}
function advance(){
 if(state.i===11){notes();return}
 if(!current().choices)sound.play(current().sound);
 openScene(state.i+1)
}
function renderChoices(){
 const s=current(),panel=$('choices'),spots=$('targets');panel.replaceChildren();spots.replaceChildren();clearReply();
 if(!s.choices||state.solved){
   const box=make('div','prize');
   const title=s.heading||(s.clue?'Clue '+s.clue+' found!':chosen.id==='gate'&&state.i===10?'There’s the gate!':s.after==='g11'?'You found it!':s.after==='p10'||(chosen.id==='gate'&&state.i===8)?'You cracked it!':'Good thinking!');
   if(state.i===11)box.append(award());
   else{const x=make('div','symbol');x.innerHTML=icon(!s.choices?(state.i===0?'lens':'book'):s.clue?'gem':'done');box.append(x)}
   box.append(make('h3','',title),make('p','',s.message||s.replies[s.right]),action('gold',s.go||'Continue',advance));
   if(state.i===11)box.append(action('soft-button','Main menu',home,'home'));
   panel.append(box);return
 }
 panel.append(make('h3','question',s.ask));
 const opts=make('div','options');
 s.choices.forEach((label,j)=>{
  const b=action('choice','',()=>choose(j));b.append(make('span','letter','ABC'[j]),make('span','',label));opts.append(b);
  if(s.spots){
   const [x,y,w,h]=s.spots[j],spot=action('spot','',()=>choose(j));spot.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;';spot.setAttribute('aria-label',label);spot.tabIndex=-1;spot.title=label;
   spots.append(spot)
  }
 });
 panel.append(opts);
 const hint=action('hint-action',state.hint===1?'Another hint':'Ask Tia for a hint',()=>{
  sound.play('hint');state.hint=state.hint===1?2:1;storeCase();
  hint.lastChild.textContent=state.hint===1?'Another hint':'First hint again';
  message('Tia says:',s.hints[state.hint-1]);
  if(s.spots){[...spots.children].forEach((x,j)=>x.classList.toggle('mark',state.hint===2&&j===s.right))}
 },'help');panel.append(hint)
}
function choose(j){
 const s=current();if(!s.choices||state.solved||!inGame)return;
 if(j===s.right){
   sound.play(s.sound);state.solved=true;storeCase();updateProgress();
   if(s.after||(chosen.id==='gate'&&[6,10].includes(state.i)))setImage();
   animateScene();renderChoices();const box=$('choices').firstChild;box.querySelector('.gold').focus({preventScroll:true});
   if(box.getBoundingClientRect().bottom>innerHeight||box.getBoundingClientRect().top<0)box.scrollIntoView({block:'nearest'});return
 }
 if(chosen.id==='gate'&&state.i===10){
  sound.play('dial');if(j===1){state.purple=true;setImage()}else state.slow=true;
  storeCase();animateScene();
 }
 [...document.querySelectorAll('.choice')].forEach((b,k)=>b.classList.toggle('picked',j===k));
 message('Tia says:',s.replies[j])
}

// Ambient motion is deliberately sparse. The dance is also available as a six-panel still.
function stopMotion(){cancelAnimationFrame(raf);raf=0;flight.stop();$('magic').replaceChildren()}
function halo(x,y,w,time=4.8){
 const f=make('span','pulse');f.style.cssText='--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--beat:'+time+'s';$('magic').append(f)
}
function sparkle(x,y,delay=0){
 const f=make('span','spark');f.style.cssText='--x:'+x+'%;--y:'+y+'%;--delay:'+delay+'s';f.innerHTML=icon('star');$('magic').append(f)
}
function flutter(x,y,width,shade,angle){
 const obj=make('span','trio');
 obj.style.cssText='left:'+x+'%;top:'+y+'%;width:'+width+'%;--tilt:'+angle+'deg';
 const a=shade?'#ad76ff':'#439bfa',b=shade?'#fbd7ff':'#8cf9ff';
 obj.innerHTML='<svg viewBox="-40 -32 80 64"><g stroke="#203476" stroke-width="1.6">'+[1,-1].map(s=>'<path transform="scale('+s+' 1)" fill="'+a+'" d="M1 1Q27 -3 23 17Q14 30 1 4Q3 -20 30 -27Q44 -28 33 -8Q35 4 1 4Z"/><path transform="scale('+s+' 1)" fill="'+b+'" stroke="none" d="M4 0Q12 -18 31 -24Q25 -12 4 0M6 4Q22 6 20 17Q13 12 6 4"/><circle cx="'+25*s+'" cy="-6" r="2.5" fill="white" stroke="none"/>').join('')+'<path d="M-7 -14Q0 -12 0 -3Q1 -14 8 -15" fill="none"/><ellipse cx="0" cy="3" rx="3" ry="11" fill="#131e58"/></g></svg>';
 $('magic').append(obj);return obj
}
function dance(){
 const d=make('div','effect');d.innerHTML='<svg class="danceview" viewBox="0 0 1000 600"><path d="M325 410 Q366 286 482 248 C504 95 754 131 720 255 C688 359 464 365 482 248 Q681 282 818 406" stroke="#f6e5aa" opacity=".66" fill="none" stroke-width="4" stroke-dasharray="6 13" stroke-linecap="round"/><g font-family="Young,Georgia" font-size="38" fill="#ffe5a3" text-anchor="middle"><text x="323" y="242">Rise</text><text x="598" y="87">Circle</text><text x="836" y="257">Dip</text></g></svg>';$('magic').append(d);
 const path=d.querySelector('path'),length=path.getTotalLength();
 const sprites=[flutter(0,0,7.8,false,-23),flutter(0,0,9.2,false,7),flutter(0,0,7.8,false,21)];
 const t0=performance.now();function draw(t){const elapsed=(t-t0)%8200,progress=Math.max(0,Math.min(1,(elapsed-400)/6600));
 const point=path.getPointAtLength(progress*length);
 sprites.forEach((el,j)=>{el.style.left=(point.x/10+(j-1)*8)+'%';el.style.top=(point.y/6+(j===1?-2.8:3))+'%';el.style.opacity=Math.min(1,elapsed/380,(8200-elapsed)/630)});
 raf=requestAnimationFrame(draw)}
 draw(t0+60)
}
function animateScene(){
 stopMotion();
 if(chosen.id!=='gate'){
  if(isStill())return;
  const id=imageId();
  if(id==='p4'){
   const sneeze=make('img','sneeze');sneeze.src=art('p14');sneeze.alt='';
   const achoo=make('span','achoo','Achoo!');
   $('magic').append(sneeze,achoo);
   if(!state.solved)sneeze.addEventListener('animationstart',()=>{if(!document.hidden&&!$('popup').open)sound.play('sneeze')},{once:true});
  }
  if(id==='p15'||id==='g11'||id==='g14')$('illustration').classList.add('reveal');
  else $('illustration').classList.remove('reveal');
  const points={p1:[[54,29]],p3:[[72,38]],p7:[[15,25],[47,25],[79,25]],p9:[[57,23]],p12:[[54,19],[69,33]],g2:[[49,30]],g6:[[61,48]],g11:[[55,18]],g12:[[49,44]]};
  (points[id]||[]).forEach(([x,y],j)=>sparkle(x,y,-j*.71));
  if(['p12','g12'].includes(id)){
    for(let j=0;j<15;j++){const petal=make('span','petal');petal.style.cssText='left:'+(3+j*6.45)+'%;--d:'+(j*73%160)/100+'s;--t:'+(3+(j*13%16)/10)+'s;background:'+['#ffd873','#fb849a','#83e3db'][j%3];$('magic').append(petal)}
  }
  return
 }
 if(state.i===4){$('illustration').src=art(isStill()?5:16);if(!isStill())dance();return}
 if(isStill())return;
 flight.start(imageId(),state.i===10&&state.slow);
 switch(state.i){
  case 0:sparkle(58,57,-1);break;
  case 2:sparkle(71,32,-.9);break;
  case 3:halo(82,71,12);halo(56,40,24);sparkle(50,57);sparkle(61,35,-1.6);break;
  case 6:if(!state.solved){for(let delay of [0,-1.8]){const w=make('i','wave');w.style.animationDelay=delay+'s';$('magic').append(w)}}break;
  case 9:halo(83.2,60,13);halo(51.8,47,16);halo(43,33,16);sparkle(75,54,-.85);break;
  case 10:if(!state.solved)halo(64,45,16,state.slow?11:4.8);break;
  case 11:sparkle(44,64,-1);sparkle(56,73,-2);sparkle(33,65);break
 }
}
reduced.addEventListener?.('change',()=>{if(inGame)animateScene();else paintMenu()});
$('menu').style.setProperty('--grove','url("'+art(16)+'")');
fireflies();paintMenu();
