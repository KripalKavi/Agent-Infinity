// Butterfly stage. One canvas per scene; the painted objects in front of an arch
// are kept opaque by its visibility matte. Still illustrations remain the fallback.
const flight=(()=>{
 const gate={4:[564,472,1.04],6:[645,366,.77],7:[496,337,.76],8:[496,337,.76],
  9:[739,361,.74],10:[259,418,.855],12:[259,418,.855],14:[766,402,.837],15:[452,406,.91]};
 const imageCache=new Map(),PI=Math.PI,TAU=2*PI,{sin,cos}=Math;
 let active=null,serial=0;
 function load(name){
  if(!imageCache.has(name)){
   const image=new Image();image.src=window.inlineArt?.[name]||'art/'+name;
   imageCache.set(name,image.decode().then(()=>image));
  }
  return imageCache.get(name);
 }
 function surface(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 function palette(colors){
  const [ink,tip,mid,edge,shine]=colors;
  const wing=surface(174,232),ctx=wing.getContext('2d');
  ctx.translate(12,124);ctx.scale(4,4);ctx.lineJoin='round';ctx.lineCap='round';
  const grad=ctx.createLinearGradient(7,-26,14,22);
  [tip,mid,edge,mid,edge].forEach((col,i)=>grad.addColorStop(i/4,col));
  for(const p of ['M1 1 C10 -6 30 -4 23 13 Q25 21 16 20 Q11 27 7 20 Q0 17 1 1Z','M1 2 Q1 -18 29 -26 Q39 -25 32 -10 Q33 -4 24 1 Q10 8 1 2Z']){
   const path=new Path2D(p);ctx.fillStyle=grad;ctx.strokeStyle=ink;ctx.lineWidth=1.5;ctx.fill(path);ctx.stroke(path)
  }
  ctx.lineWidth=.82;ctx.globalAlpha=.75;
  ctx.stroke(new Path2D('M2 1 Q14 -9 31 -23 M2 1 Q17 -5 30 -9 M2 2 Q15 4 20 16 M2 1 L10 19'));
  ctx.fillStyle=tip;ctx.fill(new Path2D('M2 1Q15 -7 28 -20Q14 -5 2 1'));
  ctx.globalAlpha=.97;
  for(const [x,y,r]of [[29,-20,1.8],[28,-14,1.6],[25,-8,1.4],[18,12,1.4],[13,16,1.5]]){ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
  const body=surface(72,112),thorax=body.getContext('2d');
  thorax.translate(36,56);thorax.scale(4,4);thorax.fillStyle=ink;
  thorax.beginPath();thorax.ellipse(0,0,2.7,11,0,0,TAU);thorax.fill();
  thorax.lineWidth=1.2;thorax.strokeStyle=ink;thorax.stroke(new Path2D('M-6 -12Q0 -11 0 -4Q1 -11 6 -12'));
  thorax.fillStyle='#fff4b9';thorax.fillRect(-.5,-5,1.4,10);
  const light=surface(96,96),gl=light.getContext('2d'),halo=gl.createRadialGradient(48,48,0,48,48,48);
  halo.addColorStop(0,tip);halo.addColorStop(.5,shine+'77');halo.addColorStop(1,shine+'00');gl.fillStyle=halo;gl.fillRect(0,0,96,96);
  return {wing,body,light}
 }
 const blue=palette(['#12307a','#efffff','#68e3ff','#395bdf','#56cfff']);
 const purple=palette(['#481975','#fff4ff','#f28dff','#8436d6','#e890ff']);
 const honey=palette(['#702d42','#ffffc6','#ffcf4b','#ee6840','#ffcc5e']);
 function insect(c,x,y,size,tilt,beat,colors,open=.33){
  // Wings fold around the thorax, independently of the body's path and banking.
  const span=open+(1-open)*(.5+.5*cos(beat)),bank=.12*sin(tilt*1.5);
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(size,size);
  c.save();c.globalAlpha*=.54;c.drawImage(colors.light,-50,-50,100,100);c.restore();
  for(const side of [-1,1]){
    c.save();c.transform(side*span*(1+side*bank),-.25*(1-span),0,.93+.07*span,0,0);
    c.drawImage(colors.wing,-3,-31,43.5,58);c.restore()
  }
  c.drawImage(colors.body,-9,-14,18,28);c.restore();
 }
 const swarm=[];
 for(let row=0;row<9;row++)for(let col=0;col<6;col++){
   const i=row*6+col,x=-140+col*53+row%2*24,y=-319+row*39;
   if(y<-208&&Math.hypot(x,y+208)>148)continue;
   swarm.push({x,y,phase:i*2.39996,scale:.57+.21*(.5+.5*sin(i*78.6)),pace:1+(i%3)*.25});
 }
 function curtain(c,id,time,mask){
  const [x,y,k]=gate[id],colors=id===12?purple:blue;
  c.save();c.translate(x,y);c.scale(k,k);
  const beat=TAU*time/8;
  for(const f of swarm){
   const phase=f.phase,drift=beat+phase;
   insect(c,f.x+13*sin(drift)+5*sin(beat*2+phase),f.y+14*cos(drift*2)+4*cos(drift*3),
      f.scale,.47*sin(drift+1.1),phase+beat*8*f.pace,colors,.44)
  }
  // Three bright dancers repeat the exact rise-circle-dip motif over the crowd.
  const u=time%8/8;
  let fx,fy;
  if(u<.27){let t=u/.27;fx=-66+60*t;fy=-88-142*Math.sin(t*PI/2)}
  else if(u<.75){let a=(u-.27)/.48*TAU;fx=-6+59*sin(a);fy=-230+55*(1-cos(a))}
  else{let t=(u-.75)/.25;fx=-6-60*t;fy=-230+142*(1-cos(t*PI))*.5}
  for(let j=-1;j<=1;j++)insect(c,fx+j*45,fy+(j?14:-14),j?.87:1.08,.43*sin(beat*2+j*1.8),beat*9+j*1.7,colors,.29);
  c.restore();c.save();c.globalCompositeOperation='destination-in';
  c.drawImage(mask,0,0,1000,id===14?625:600);c.restore();
 }
 function foreground(c,id,t){
  if(id===14){
   // Behind the lens, above the path, and to the right of the gate.
   insect(c,546+12*sin(t*1.54),374+12*cos(t*1.23),.99,.25*sin(t*1.25),t*6.3,blue);
   insect(c,527+34*sin(.77*t),197+40*sin(t*.94)+9*cos(t*2.2),.72,-.26+.32*cos(t*.87),t*8.8+.5,blue);
   insect(c,923+34*cos(.84*t),239+50*sin(t*.79)+10*sin(t*1.58),.76,.32+.26*sin(t*1.4),t*7.4,blue)
  }else if(id===1){
   insect(c,322+60*cos(t*.82),147+39*sin(1.5*t)+9*sin(2.3*t),.84,-.4*cos(t*.9),t*9.6,blue);
  }else if(id===15){
   c.save();c.translate(522,287);c.rotate(.14);c.scale(.96,.96);
   for(const [x,y,k,a] of [[-14,-37,.66,-.28],[21,5,.77,.32],[-15,39,.65,-.38]]){
    insect(c,x+3*cos(t*1.6+a),y+4*sin(t*2+a),k,a+.08*sin(t*2.5),t*7.1+a*5,blue)
   }c.restore();
  }else if(id===11){
   const u=Math.min(1,(t%12)/7.2),lift=Math.sin(u*PI);
   insect(c,827+lift*(57*cos(2*PI*u)-54),362-lift*(119+32*sin(4*PI*u)),1.2,-.4+.54*lift*cos(TAU*u),t*7.9,honey,.23);
  }
 }
 function stop(){
  serial++;
  if(!active)return;
  cancelAnimationFrame(active.raf);active.view.remove();active=null
 }
 async function start(id,slow=false){
  stop();
  const sequence=serial,cover=id===14;
  if(!gate[id]&&id!==1&&id!==11)return;
  try{
   const [bg,mask]=await Promise.all([load(id+'-live.webp'),gate[id]?load(id+'-mask.png'):null]);
   if(sequence!==serial)return;
   const view=surface(cover?1920:1500,cover?1200:900);
   view.className='live-wings';view.setAttribute('aria-hidden','true');
   const c=view.getContext('2d');const height=cover?625:600;
   const parent=document.getElementById(cover?'titleImage':'illustration');
   parent.after(view);
   c.scale(view.width/1000,view.height/height);
   const run=active={view,raf:0,mirror:null};let time=0,last=0;
   function draw(stamp){
    if(active!==run)return;
    run.raf=requestAnimationFrame(draw);
    if(document.hidden||document.body.classList.contains('paused')){last=stamp;return}
    if(stamp-last<1000/32&&last)return;
    if(last)time+=Math.min(90,stamp-last)/1000*(slow?.34:1);
    last=stamp;
    c.clearRect(0,0,1000,height);
    if(mask)curtain(c,id,time,mask);
    foreground(c,id,time);
    c.save();c.globalCompositeOperation='destination-over';c.drawImage(bg,0,0,1000,height);c.restore();
    if(run.mirror?.isConnected)run.mirror.getContext('2d').drawImage(view,0,0);
   }
   draw(performance.now())
  }catch(err){console.warn('Using the still illustration for this scene.',err.message)}
 }
 function magnify(port){
   if(!active)return;
   const view=active.view,copy=surface(view.width,view.height);
   copy.className='live-wings';copy.setAttribute('aria-hidden','true');
   copy.getContext('2d').drawImage(view,0,0);port.append(copy);active.mirror=copy
 }
 return {start,stop,magnify}
})();
