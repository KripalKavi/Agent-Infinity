// The Moonstone Waltz and a small family of original effects tuned to D major.
const sound=(()=>{
 const track=document.getElementById('score');
 const key='butterfly:sound:1';
 let prefs={music:45,effects:64,still:matchMedia('(prefers-reduced-motion: reduce)').matches};
 try{const v=JSON.parse(localStorage.getItem(key));if(v&&Number.isFinite(v.music)&&Number.isFinite(v.effects))prefs={music:Math.max(0,Math.min(100,v.music)),effects:Math.max(0,Math.min(100,v.effects)),still:!!v.still}}catch{}
 let ctx,bus,trackBus,paused=false,noise,clickBuffer,blocked=false;
 const cue=document.getElementById('startMusic');
 const canScore=()=>!paused&&!document.hidden&&prefs.music>0;
 function autoplayNotice(value){
   blocked=value;cue.hidden=!value||!canScore();
 }
 // Native media can start before a gesture on browsers that allow it. Do not
 // route playback through a suspended Web Audio context on the title screen.
 function startTrack(){
   if(!track.paused||!canScore())return;
   track.play().then(()=>autoplayNotice(false)).catch(e=>{
     if(e.name==='NotAllowedError'&&track.paused)autoplayNotice(true);
   });
 }
 track.addEventListener('playing',()=>autoplayNotice(false));
 function makeClick(){
  // A wooden button: quick bright contact, low hollow knock and a softer catch.
  const rate=ctx.sampleRate,b=ctx.createBuffer(1,Math.ceil(rate*.145),rate),data=b.getChannelData(0);
  let seed=2468,previous=0;
  for(let i=0;i<data.length;i++){
   const t=i/rate,u=Math.max(0,t-.032);
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const grain=seed/2147483648-1;
   previous=.47*previous+.53*grain;
   const knock=(x,f)=>Math.sin(2*Math.PI*(f*x+0.57*(1-Math.exp(-230*x))));
   const attack=Math.min(1,t/.0017);
   const body=.31*knock(t,182)*Math.exp(-41*t)+.21*knock(t,426)*Math.exp(-76*t);
   const edge=(.18*previous+.085*knock(t,1120))*Math.exp(-200*t);
   const catchSound=(.14*knock(u,267)+.085*knock(u,705)+.10*previous)*Math.exp(-88*u)*Math.min(1,u/.001);
   data[i]=(attack*(body+edge)+catchSound)*Math.min(1,(data.length-i)/(rate*.005));
  }
  return b
 }
 function click(){
   if(!ctx||!clickBuffer||!prefs.effects||document.hidden)return;
   const hit=ctx.createBufferSource();
   hit.buffer=clickBuffer;hit.playbackRate.value=.97+Math.random()*.06;
   hit.connect(bus);hit.start()
 }
 function setup(){
  try{
   if(!ctx||ctx.state==='closed'){
    ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
    bus=ctx.createGain();bus.gain.value=prefs.effects/100;bus.connect(ctx.destination);
    clickBuffer=makeClick();
    noise=ctx.createBuffer(1,ctx.sampleRate*1.5,ctx.sampleRate);
    const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    if(track.volume!==prefs.music/100 && track.volume===1){
     trackBus=ctx.createGain();trackBus.gain.value=prefs.music/100;
     ctx.createMediaElementSource(track).connect(trackBus);trackBus.connect(ctx.destination);
    }
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch{trackBus=null}
  mix();
 }
 function mix(){
   const vol=prefs.music/100, enable=canScore();
   if(ctx&&bus)bus.gain.setTargetAtTime(prefs.effects/100,ctx.currentTime,.015);
   if(trackBus)trackBus.gain.setTargetAtTime(enable?vol:0,ctx.currentTime,.16);
   else try{track.volume=vol}catch{}
   if(enable)startTrack();
   if(!enable&&!track.paused)track.pause();
   cue.hidden=!blocked||!enable;
   document.body.classList.toggle('still',prefs.still);
   document.querySelectorAll('.sound use').forEach(u=>u.setAttribute('href',prefs.music||prefs.effects?'#i-volume':'#i-muted'));
 }
 function set(name,value){prefs[name]=value;try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}mix()}
 function note(midi,when=0,length=.55,level=.075,slide=0,kind='sine'){
  if(!ctx||!prefs.effects)return;
  const freq=440*2**((midi-69)/12),at=ctx.currentTime+.015+when;
  for(const [ratio,amp]of [[1,level],[2,level*.18],[3.01,level*.028]]){
   const wave=ctx.createOscillator(),gain=ctx.createGain();
   wave.type=kind;wave.frequency.setValueAtTime(freq*ratio,at);
   if(slide)wave.frequency.exponentialRampToValueAtTime(freq*ratio*2**(slide/12),at+length*.65);
   gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(amp,at+.018);gain.gain.exponentialRampToValueAtTime(.0001,at+length);
   wave.connect(gain).connect(bus);wave.start(at);wave.stop(at+length+.02);
  }
 }
 function rustle(when,len,hz,amp,peak=1){
  if(!noise||!ctx||!prefs.effects)return;
  const t=ctx.currentTime+.01+when,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
  source.buffer=noise;filter.type='bandpass';filter.Q.value=peak;filter.frequency.setValueAtTime(hz,t);filter.frequency.exponentialRampToValueAtTime(hz*.53,t+len);
  gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(amp,t+len*.31);gain.gain.exponentialRampToValueAtTime(.0001,t+len);
  source.connect(filter).connect(gain).connect(bus);source.start(t,Math.random()*.2,len)
 }
 function play(event){
  if(!ctx||!prefs.effects||document.hidden)return;
  const tune=(notes,gap,len=.7,amp=.087)=>notes.forEach((m,i)=>note(m,i*gap,len,amp));
  switch(event){
   case 'begin':tune([62,69,74],.13,.94);break;
   case 'page':rustle(0,.33,2350,.093,.7);rustle(.11,.33,1340,.09,.8);break;
   case 'steps':for(let i=0;i<3;i++)rustle(i*.2,.19,600+i*110,.17,.7);break;
   case 'wings':for(let i=0;i<3;i++)rustle(i*.11,.21,2300,.073,1.1);break;
   case 'water':note(66,0,.3,.076,8);note(71,.18,.27,.052,7);rustle(0,.71,800,.076);break;
   case 'clue':tune([74,78,81],.128,1,.081);note(62,0,1.1,.05);break;
   case 'rule':tune([69,74,78],.16,.94,.069);break;
   case 'shutter':rustle(0,.22,840,.16);note(52,.1,.14,.098,-3,'triangle');note(62,.13,.11,.072,-2,'triangle');tune([74,69,66],.14,.73,.047);break;
   case 'dial':note(64,0,.12,.058,-3,'triangle');note(69,.095,.13,.05,-2,'triangle');break;
   case 'win':tune([62,66,69,74,76,78,81,86],.172,1.45,.075);[50,57,62,66].forEach(m=>note(m,1.15,2,.039));break;
   case 'hint':note(69,0,.45,.055);note(71,.15,.6,.043);break;
   case 'chime':tune([78,81,86],.17,1.1,.065);break;
   case 'silk':rustle(0,.65,2100,.105,.55);note(74,.29,.72,.057);break;
   case 'rip':for(let i=0;i<15;i++)rustle(i*.028,.042,1250+i*82,.17,.67);break;
   case 'sneeze':rustle(0,.24,1000,.07);rustle(.19,.28,2300,.12);break;
  }
 }
 document.addEventListener('visibilitychange',()=>{mix();if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else ctx.resume().catch(()=>{})});
 // One press sound per physical tap, including hotspots. Keyboard-generated
 // activations and assistive clicks have no pointer-down, so catch those too.
 const unlock=()=>{if(!ctx||ctx.state!=='running'||(track.paused&&canScore()))setup()};
 document.addEventListener('pointerdown',event=>{
   if(!event.isPrimary||event.button!==0)return;
   unlock();click()
 },true);
 document.addEventListener('keydown',unlock,true);
 document.addEventListener('click',event=>{
   unlock();
   if(event.detail===0 && (event.isTrusted||event.target.matches('.choice,#pause')))click()
 },true);
 cue.onclick=setup;
 mix();
 let song='garden';
 function select(next){
   if(next===song)return;
   song=next;
   track.pause();track.src=window.inlineMusic?.[next]||next+'.mp3';
   mix();
 }
 return {setup,play,set,prefs,select,pause:v=>{paused=v;mix()}};
})();
