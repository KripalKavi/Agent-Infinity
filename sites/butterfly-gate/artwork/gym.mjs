// The Case of the Vanishing Gymnastics Star • 1,000 × 600 source units
// Hotspots [x%,y%,w%,h%] in the pictures, listed in left-to-right order:
//  2 cup, gold patch, striped ribbon: [[20,51,25,49],[50,51,27,49],[80,51,26,49]]
//  5 heart tag, flower tag, rainbow tag: [[20,53,28,47],[50,53,28,47],[80,53,28,47]]
//  8 fuzzy teal felt, satin ribbon, smooth card: [[20,55,27,43],[50,55,27,43],[80,55,27,43]]
// 10 handle, flap, bottle pocket: [[55,23,30,19],[53,47,45,28],[81,64,15,36]]
//  6 gold thread at [58,55]; 7 hook sample magnified at [66,46].
// 11 star under flap at [54,26]; 12 star on middle gymnast's warm-up top.
// 13 menu cover, 14 felt test success. All the bags are deep teal with lilac flaps.
export function gym(id,api){
 const {add,g,end,op,stroke,p,line,e,box,txt,grad,glow,star,leaf,shrub,flower,woodGrain,tia,seed,R,pick,pt,n}=api;
 const {PI,sin,cos}=Math;
 seed(4609+id);
 const ink='#392e55',plum='#553b6d',navy='#20435a',ivory='#fff3d3';
 // A skylit neighborhood gymnastics hall and the big show.
 add('<defs>');
 for (const [name,colors] of Object.entries({
   hall:['#50477f','#a583aa','#f7bdab','#ffe0b1'],
   skyGym:['#78bbd6','#95dae5','#fdf1b9','#ffd088'],
   maple:['#dc8557','#f1b977','#ffe2a5','#c67c6a'],
   beams:['#b9685b','#874854','#693b54'],mat:['#9685c6','#68558f','#554876'],
   caseTeal:['#52bcb4','#208996','#196674','#1b4561'], handle:['#467b98','#254669'],
   hatch:['#e0c2f1','#ae93da','#856bbc'],pocket:['#46aab2','#267882','#1f5277'],
   ribbon:['#ffb493','#ff705f','#d43f55'],sock:['#ffecce','#ed9653','#bb5858'],
   toweling:['#fffdee','#ffecc7','#e3c599'],sportGold:['#fffdd0','#ffe577','#f5b632','#e78829'],
   lightSkin:['#ffe1b2','#f5b188','#d97558'],brownSkin:['#d88458','#ae5f4e','#76394a'],
   midSkin:['#ffd89c','#e79962','#c06349'],hairG:['#64425b','#412d46','#292541'],
   felt:['#8de0d6','#38bab1','#188f93'],feltShadow:['#3b686c','#1c485f'],
   mallow:['#ffd4cd','#ffb5ac','#e57991'],nightGym:['#232755','#5a4c93','#ed9d94']
 }))grad(name,colors);
 grad('cupMetal',['#bf7219','#ffdf5d','#fffbc7','#ffce4a','#e78e20','#fff39c','#b66628'],'0','0','1','0');
 grad('gymBeam',['#fff8d8/.73','#fffbc1/.36','#fff4c4/0'],'0','0','.3','1');
 grad('gymGlow',['#fff8d6/.95','#ffe5ab/.54','#ffdb9d/0'],'.5','.5','.5','0',true);
 grad('gymEdge',['#523957/.32','#604678/0','#755080/0','#563153/.22'],'0','0','1','0');
 add('</defs>');
 const stitch=(d,c,w=2,v=1)=>p(d,'none',stroke(c,w)+' stroke-dasharray="5 6" '+op(v));
 const curve=(d,c,w,edge=ink,thick=5)=>{line(d,edge,w+thick);line(d,c,w)};
 const rim=(x,y,w,h,r,c,bd=ink,t=4)=>box(x,y,w,h,r,c,stroke(bd,t));
 const ring=(x,y,r,c,t=4)=>e(x,y,r,r,'none',1,0,stroke(c,t));
 const ellipse=(x,y,w,h,c,t=4)=>e(x,y,w,h,'none',1,0,stroke(c,t));
 const strip=(x,y,a,scale=1)=>{
  g(x,y,scale,a);
  line('M-110 0 Q-2 28 113 -6','#522c4b',3);
  for(let i=0;i<8;i++){
   let X=-100+i*28,Y=12-12*(X/100)**2-.02*X;
   g(X,Y,1,-X*.14);
   p('M-12 -1 H12 L1 28Z', ['#5fabb0','#ffbc63','#fff0b1','#ff786b','#ae88dd'][i%5],stroke('#9b6266',1));
   line('M-8 2 H8','#fff1cc',1.6,.7);end();
  }end()
 };
 function hall(show=false){
  seed(show?851:741);
  box(0,0,1000,600,0,show?'@nightGym':'@hall');
  for(let i=-1;i<5;i++){
   g(i*254+112,0);
   const windowD='M-95 340 V152 A95 95 0 0 1 95 152 V340Z';
   p(windowD,'@skyGym',stroke('#6b4266',24));line(windowD,'#ffe4b5',12);
   g(0,0,1,0,op(.74));
   e(-16,179,42,10,'#fff8dc');e(16,173,22,15,'#fff8dc');e(32,176,35,9,'#fff8dc');
   for(let j=0;j<16;j++){
    let X=R(-78,78),Y=R(245,290);
    line('M'+pt(X,335)+' v-58','#639482',4);
    e(X,Y,Math.min(95-Math.abs(X),R(17,33)),R(23,54),pick(['#4f9892','#498786','#89b488','#77b19a','#acbe73']),.9);
   }end();
   for(let X of [-47,0,47])line('M'+pt(X,65+X*X*.006)+' V340','#fff2c9',6);
   for(let Y of [154,253,331])line('M-95 '+Y+'h190','#ffe6ad',7);
   rim(-111,335,222,14,4,'@gold','#815364',2);
   e(0,147,15,15,'#f2b070');star(0,147,13,'#fff0c1');
   g(-133,0);box(-16,0,42,372,1,'@beams');line('M16 0 V347','#fca671',6,.72);line('M-10 0 V344','#744765',9);
   box(-22,205,56,169,12,show?'@ribbon':'@hatch',stroke('#583756',3));
   line('M-11 224V353','#fff0d6',4,.35);end();end();
  }
  box(0,352,1000,34,0,'@beams');box(0,353,1000,7,0,'#ffbe71');
  box(0,380,1000,230,0,'@maple');
  for(let i=-8;i<=8;i++)line('M'+pt(500+i*77,378)+' L'+pt(500+i*188,604),'#904555',1.8,.30);
  for(let Y of [398,431,483,560])line('M0 '+Y+'h1000','#9e5352',1,.33);
  for(let i=0;i<65;i++)e(R(0,1000),R(385,600),R(6,81),R(1,4),'#fff7b1',R(.03,.3));
  for(let j of [-1,1]){g(j===1?0:1000,0,j,0,'',1);
   p('M-10 -10H510V3L0 108Z','#543352');line('M0 97L510 1','#c97961',7);line('M0 112L490 11','#ffe19b',2);
   line('M0 273L131 66','#6d455e',11);line('M-5 255L119 69','#edaa75',3);end()}
  for(let j=0;j<2;j++)strip(245+j*510,40,j?0:1,2.33);
  if(show)box(0,0,1000,405,0,'#54336d',op(.47));
  glow(593,176,390,'gymGlow',show?.32:.84,.92);
  for(let x of [115,363,640,891]){
   p('M'+pt(x-39,90)+' h96l-112 398h-179Z','@gymBeam',op(show?.58:.43));
  }
  for(let i=0;i<63;i++){let x=R(20,980),y=R(54,396);e(x,y,R(1,2.9),R(.9,2.4),'#fffcd2',R(.24,.93))}
  line('M-10 381H1010','#623955',4,.5);box(0,0,1000,600,0,'@gymEdge');
 }
 function mat(x,y,k,c='@mat'){
  g(x,y,k);glow(0,28,288,'shade',.6,.11);rim(-246,-21,492,47,9,c,'#483c64',3.5);
  p('M-242 -21L-198 -42H204L243 -20Z','#d3b7e9',stroke('#5d4980',3));
  line('M-238 -17H238','#ffeaf3',3,.83);line('M-218 7H218','#4e3864',2,.44);
  for(let xx of [-185,185]){rim(xx-19,-1,38,10,4,'#343756',plum,1);line('M'+pt(xx-14,2)+'h27','#a0b7d6',2)}
  end()
 }
 function equipment(){
  mat(830,385,.94);mat(852,348,.75,'@caseTeal');mat(845,316,.68,'@ribbon');
  for(let x of [67,300]){curve('M'+pt(x,288)+'l-30 105','#347584',15,navy,4);curve('M'+pt(x,288)+'l32 105','#306577',13,navy,3);rim(x-46,385,100,14,6,'#604a78',plum,2)}
  rim(-23,265,406,34,12,'@sock','#78424d',3);line('M0 272H366','#fff2b4',4);
  for(let x of [150,187]){line('M'+pt(x,0)+'v127',ink,3.5);ring(x,137,13,'#7e485b',7);ring(x,137,13,'#ffd384',4)}
  for(let j of [-1,1]){g(j===1?0:1000,0,j,0,'',1);shrub(15,418,90,'#1f6a74','#4eaa84');rim(-21,408,88,58,13,'@ribbon',plum,3);end()}
 }
 function platform(y=430){
  glow(490,y+80,585,'shade',.31,.22);
  p('M-15 '+y+'l102 -81h818l126 81Z','#f2b478',stroke('#6d4051',5));
  box(-10,y,1020,89,8,'@woodL',stroke('#65354e',5));
  box(-10,y+1,1020,11,2,'#ffdc8b');woodGrain(5,y+20,980,58);
  for(let x of [69,935]){rim(x-34,y+87,67,112,5,'@beams','#5d3857',4);for(let z of [-8,8])e(x+z,y+40,6,6,'#714458');}
 }
 function podium(x,y,k=1){
  g(x,y,k);glow(0,41,164,'shade',.64,.19);
  rim(-129,-4,258,50,20,'@mat','#513c68',4);e(0,0,128,25,'#f8d2a7',1,0,stroke('#653d67',4));ellipse(0,0,112,18,'#fff5ce',3);
  line('M-123 20Q0 61 122 20','#fecf7c',4);end()
 }
 function patch(x,y,k=1,a=0){
  g(x,y,k,a);const path=[[0,-100],[30,-35],[102,-30],[49,20],[64,89],[0,54],[-65,89],[-50,20],[-102,-30],[-30,-35]];
  const outline='M'+path.map(([x,y])=>pt(x,y)).join('L')+'Z';
  g(0,7);p(outline,'#c97124',stroke('#743747',15));end();p(outline,'@sportGold',stroke('#e1991f',11));
  for(let i=0;i<10;i++){const [x1,y1]=path[i],[x2,y2]=path[(i+1)%10];for(let j=0;j<10;j++){const s=j/10;let q=(1-s)*x1+s*x2,r=(1-s)*y1+s*y2;
   e(q,r,5,5,pick(['#f6b740','#ffe385','#f8c340','#ffd25d']),1,0,stroke('#b36b27',1.3));e(q-1,r-2,2,2,'#fff2a7',.9)
  }}
  g(0,0,.82);stitch(outline,'#ae6428',3.4);end();
  for(let xx of [-1,1])for(let i=0;i<26;i++){
   let X=R(0,1)*xx,Y=R(-1,1);
   if(Math.abs(X)+Math.abs(Y)>.92)continue;line('M'+pt(X*50,Y*43)+'q-8 -9 -7 0t7 -1','#ba7423',1.5,.45)
  }
  line('M-7 -67Q4 -79 8 -62M-77 -24L-54 -26','#fff7c1',4,.82);
  end()
 }
 function loops(x,y,k,col='#ffcf48'){
  g(x,y,k);
  const d='M-63 -11 C-44 35 -5 20 -21 -5 C-37 -32 -56 11 -11 10 C44 7 14 -34 4 -14 C-5 9 35 43 55 -1 Q63 -24 88 -17';
  line(d,'#8b4b28',11);line(d,col,7);line(d,'#fff4a3',1.8);end()
 }
 function rainbow(x,y,k,symbol='rainbow'){
  g(x,y,k);
  if(symbol==='rainbow'){
   for(let [r,c] of [[45,ink],[41,'#ff735e'],[32,'#ffd564'],[23,'#65cec2'],[14,'#6c66ae']])line('M-'+r+' 12a'+r+' '+r+' 0 0 1 '+(r*2)+' 0',c,r===45?13:9);
   for(let t of [-1,1]){g(t*36,11);p('M-15 10 Q-25 -5 -11 -9 Q-7 -23 5 -13 Q19 -16 19 -4 Q30 -2 16 10Z','#fffbe1',stroke(ink,3));end()}
  }else if(symbol==='heart'){
   p('M0 30 C-87 -10 -31 -63 0 -30 C26 -68 86 -11 0 30Z','@ribbon',stroke(ink,4));e(-20,-25,10,4,'#ffeac1',.92,-40);
  }else{flower(0,-6,37,'#b479d0');e(0,-6,13,13,'#ffc653')}
  end()
 }
 function bag(x,y,k=1,kind='rainbow',mode='closed'){
  g(x,y,k);glow(0,104,220,'shade',.85,.19);
  const isOpen=mode==='uncovered';
  if(mode==='bench'){
   p('M-117 -48Q-176 -120 -81 -135 L66 -129 Q169 -113 117 -39Z','@hatch',stroke(ink,5));
   box(-83,-111,166,29,6,'#3e3857');stitch('M-76 -102H76','#e2ba83',2);
  }
  curve('M-94 -50C-92 -161 58 -196 62 -56','#24465b',21,ink,7);
  line('M-94 -60C-92 -162 58 -191 62 -60','#7fcac0',3.3,.76);
  rim(-152,-70,313,174,47,'@caseTeal',ink,6);
  p('M-119 -61 Q-27 -87 122 -64 L133 -52 Q36 -39 -120 -40Z','#192844',stroke(ink,3));
  for(let j=0;j<2;j++){let xx=-128+j*252;line('M'+pt(xx,-51)+' Q'+pt(xx-13,46)+' '+pt(xx+1,94),'#172f48',12,.76);line('M'+pt(xx-3,-51)+' Q'+pt(xx-16,46)+' '+pt(xx-2,94),'#66b2ae',2,.82)}
  line('M-126 72Q-79 96 112 78','#8ecebf',4,.6);
  rim(-80,20,166,49,16,'@pocket','#173e59',3);
  line('M-69 35H76','#093454',4);line('M-70 31H76','#7bdad2',2);
  e(61,38,4,5,'#ffcf7b');rim(58,38,7,16,3,'@gold','#68374a',1);
  // Open bottle pocket. It is a different color from the lavender flap.
  rim(106,-8,70,94,20,'@pocket',ink,4);e(141,-4,34,10,'#142940',1,0,stroke('#6ac5bb',4));
  for(let j=0;j<5;j++){line('M'+pt(112+j*11,18)+' V65','#85bfaf',1.5,.51)}
  line('M109 20H172 M109 33H172 M109 46H172 M110 59H171','#30637a',1.6,.68);
  if(!isOpen&&mode!=='bench'){
   p('M-142 -50 Q-137 -87 -105 -85 L75 -85 Q104 -85 108 -57 L105 -7 Q100 20 59 17 H-92 Q-139 15 -142 -11Z','@hatch',stroke(ink,5.5));
   stitch('M-131 -52V-15Q-130 4 -103 6H74Q94 5 96 -12L97 -55','#fff3d8',2.4);
   line('M-123 -71 Q-97 -85 68 -76','#f6d1ff',3.2);
   line('M-104 -5 H69','#8d5da8',2,.5);
   for(let j of [-1,1]){let dx=-18+j*68;rim(dx-9,-77,18,79,4,'@cover',navy,2.5);rim(dx-12,-40,24,23,4,'none','#824c51',7);rim(dx-12,-40,24,23,4,'none','#ffcf75',4)}
   line('M-8 15H9','#5d3d69',4);line('M-8 13H9','#ece1fc',1.4);
  }else{
   if(isOpen){
    p('M-134 -57L-131 -175 Q-128 -202 -97 -200 H74 Q106 -201 105 -166 L102 -59Z','@hatch',stroke(ink,5));
    stitch('M-122 -68 V-168 Q-124 -187 -96 -187 H70 Q94 -191 94 -161 V-69','#fff1be',2.4);
    rim(-108,-159,189,47,7,'#342f51',ink,3);stitch('M-100 -150H71V-121H-100Z','#ad9aca',2);
    for(let i=-92;i<79;i+=13)line('M'+pt(i,-130)+' v-11 q-8 -7 -7 2','#9d93c4',2.8);
    patch(-10,-133,.6,7)
   }else{
    p('M9 -51Q101 -86 140 -39L210 48 L195 79Q147 18 118 -2Q108 -29 9 -51Z','@hatch',stroke(ink,4));
    line('M87 -52Q168 -21 202 54','#f4c3ec',3);
    p('M149 13 L180 36 L208 70 L198 84 L165 46Z','#2c324b');
   }
  }
  line('M-111 -48Q-145 -29 -119 22','#753748',7);line('M-111 -48Q-145 -29 -119 22','#ffc254',4);
  ring(-105,20,15,'#ffd879',4);e(-92,45,51,43,'#fff0ca',1,-12,stroke(ink,3.2));
  ellipse(-92,45,45,37,'#db9064',2.2);
  rainbow(-92,50,.81,kind);
  if(mode==='thread'||mode==='closed-thread'){
   g(13,23,.55,29);
   line('M-76 -17 C-36 48 -7 6 -24 -9 C-49 -24 -54 28 16 13 C56 -1 12 -18 11 9 Q5 47 65 13','#593042',10);
   line('M-76 -17 C-36 48 -7 6 -24 -9 C-49 -24 -54 28 16 13 C56 -1 12 -18 11 9 Q5 47 65 13','#ffd73e',6.4);
   line('M-76 -17 C-36 48 -7 6 -24 -9 C-49 -24 -54 28 16 13 C56 -1 12 -18 11 9 Q5 47 65 13','#fff593',1.8);
   end()
  }
  end()
 }
 function bottle(x,y,k){g(x,y,k);glow(0,1,65,'shade',.62,.24);
  p('M-14 -116 H14 Q40 -108 37 -76 V-7 Q31 5 -3 4 Q-38 3 -37 -9 V-70 Q-44 -107 -14 -116Z','@water',stroke(navy,5));
  rim(-26,-125,52,16,5,'@cover',navy,4);rim(-11,-139,22,14,3,'@gold',navy,3);
  line('M-22 -86V-18','#e6fff2',5,.7);line('M-30 -43Q0 -35 31 -43','#ffce65',9);end()
 }
 function bench(before){
  seed(802);box(-450,-215,900,430,0,'#dec8db');
  for(let i=0;i<12;i++){let X=-451+i*79;box(X,-216,76,259,4,'@hatch',op(.46));line('M'+pt(X,-215)+'v270','#855c79',2,.3)}
  box(-450,3,900,212,0,'@maple');box(-450,-5,900,18,0,'@woodL');
  for(let x of[-334,330])rim(x-23,125,46,90,6,'@beams','#703c56',4);
  p('M-400 55H400L447 121H-447Z','@maple',stroke('#8c4d56',4));rim(-446,120,892,43,7,'@woodL','#73394c',4);woodGrain(-405,126,800,27);
  for(let X of[-372,-341,341,372]){e(X,140,6,6,'#81494a');e(X-1,138,3,3,'#fff0ab')}
  ring(320,-19,111,'#733c64',19);ring(320,-19,111,'#eb597d',13);ring(320,-20,111,'#ffbcaf',3);
  bottle(-342,81,1.27);
  p('M-67 54L184 53L225 118V179Q76 164 -92 181V120Z','@toweling',stroke('#a05458',3.8));line('M-87 112H218 M-85 126H219','#be6980',7);
  for(let i=0;i<11;i++)line('M'+pt(-74+i*28,179)+'v12','#ffefd5',5);
  if(before){bag(-114,2,.99,'rainbow','bench');patch(97,74,.69,-7)}
 }
 function photo(x,y,k,angle,before,caption){
  g(x,y,k,angle);glow(0,15,633,'shade',.68,.53);rim(-466,-232,932,501,8,'#fffae6','#794851',3);
  bench(before);box(-451,-217,902,433,0,'none',stroke('#c99770',2));
  txt(0,253,caption,34,plum,'Trebuchet MS');end()
 }
 function trophy(x,y,k=1){
  g(x,y,k);glow(0,16,136,'shade',.4,.2);
  for(let j of [-1,1]){g(0,0,j,0,'',1);curve('M65 -190Q130 -206 106 -152Q88 -111 42 -123','#f0ac2f',14,'#9f4e32',6);line('M65 -195Q123 -210 105 -163','#fff9bd',4);end()}
  rim(-70,-36,140,41,9,'@beams','#67313e',5);rim(-46,-26,92,21,4,'@cupMetal','#884439',3);
  p('M-17 -122H17V-73 Q15 -56 48 -53 V-37 H-48 V-53 Q-12 -56 -17 -70Z','@cupMetal',stroke('#874237',4));
  p('M-85 -222H85 Q86 -109 13 -101 H-12Q-86 -110 -85 -222Z','@cupMetal',stroke('#904f31',5));
  rim(-91,-231,182,20,8,'@cupMetal','#995339',4);
  ellipse(0,-229,89,13,'#ffeaa4',4);e(0,-230,85,9,'#ae5e2b');
  line('M-60 -191Q-52 -144 -29 -135','#fffbc9',8,.86);
  star(59,-205,24,'#fffcd5');star(86,-229,11);end()
 }
 function stripedRibbon(x,y,k,a=0){
  g(x,y,k,a);
  const d='M-73 90 C-185 -17 100 98 62 -65 C42 -153 -88 -69 -20 1 Q17 35 56 54 T78 105';
  line(d,'#78364f',51);line(d,'#eb566d',44);line(d,'#ffbe8d',26);line(d,'#e9486f',10);
  line('M-9 -48Q4 -81 26 -72','#ffefd6',3);end()
 }
 function felt(x,y,k,a=0){
  g(x,y,k,a);rim(-102,-76,204,152,16,'@felt','#165768',6);
  for(let i=0;i<40;i++){
   const X=R(-88,88),Y=R(-62,62);
   line('M'+pt(X,Y)+'c-8 -15 -17 1 -5 4q11 4 11 -5','#ddfff2',2.3,.64)
  }
  for(let j of [-1,1])for(let i=-87;i<89;i+=13){
   e(i,j*72,7,8,'#64c4bc',1,0,stroke('#137f81',2));e(i,j*74,4,4,'#a7ebd4');
   if(Math.abs(i)<62)e(100*j,i,7,7,'#62c7b6',1,0,stroke('#287881',1.8))
  }
  stitch('M-86 -58H84V59H-86Z','#e3ffb2',2.6);end()
 }
 function hooks(x,y,k,a=0,col='#675488'){
  g(x,y,k,a);rim(-115,0,234,49,7,col,ink,4);stitch('M-101 15 H105 M-100 34H105','#e9d7da',2.4);
  for(let i=0;i<7;i++){
   const X=-87+29*i;
   curve('M'+pt(X,-1)+' v-34 q0 -21 -15 -20 q-11 1 -9 16','#bcabdc',8,ink,4);
   line('M'+pt(X+1,-9)+' v-22','#eee2ff',1.7);
  }
  end()
 }
 function sample(x,y,k,a){
  g(x,y,k,a);
  p('M-113 17Q-16 21 22 5L134 -56V4L15 69L-112 89Z','@hatch',stroke(ink,5));
  p('M-110 30L-23 22Q24 17 83 -14 Q113 -27 139 -38 L138 -2 L4 64L-113 72Z','@hairG');stitch('M-105 79L8 67L132 9',ivory,2.6);
  p('M-112 49 Q-60 18 -46 -7 C-19 -92 48 -125 132 -111 L124 -43 Q30 -48 7 -5 Q-7 30 -112 49Z','@hatch',stroke(ink,5));
  line('M-69 32Q-32 6 -17 -29Q31 -109 115 -95','#fff3e3',3.5);
  for(let i=0;i<6;i++)line('M'+pt(9+i*18,47-i*8)+'v-19q-5 -13 -10 -6','#c7badf',3.1);
  end()
 }
 // A team in warm-up suits: each face, hairstyle and uniform is drawn here.
 function athlete(x,y,k,variant,pose=false,wear=false,a=0){
  g(x,y,k,a);
  const coach=variant===0;
  const skin=['#bd714e','#85434a','#e09a68','#d17957'][variant];
  const skinLight=['#f3b682','#cc7955','#ffcf92','#f6af83'][variant];
  const hair=['#75364a','#322638','#503449','#a6453e'][variant];
  const rimHair=['#aa5360','#73434c','#86505a','#e76f52'][variant];
  const top=['@caseTeal','@hatch','@ribbon','@pocket'][variant];
  const pants=['#2f4163','#514378','#49497a','#214965'][variant];
  const stripe=['#85dacf','#e4c7e7','#ffc7ba','#81dcd5'][variant];
  const h=coach?345:276;
  glow(0,h+5,146,'shade',.73,.16);
  // Soft shoes, long tracksuit legs and a contrasting side seam.
  for(const side of [-1,1]){
   g(0,0,side,0,'',1);
   const spread=pose?110:43;
   const leg='M27 169 Q'+pt(spread*.65,h-68)+' '+pt(spread,h-14);
   curve(leg,pants,39,ink,7);
   line('M42 170 Q'+pt(spread*.65+12,h-66)+' '+pt(spread+14,h-16),stripe,4,.96);
   g(spread,h-8);p('M-21 -15 Q-3 -5 12 -17 Q44 -18 48 4 Q52 15 28 15H-17 Q-24 9 -21 -15Z','@cream',stroke(ink,4));
   line('M-16 8H42','#d5706c',5);line('M8 -8L13 -2M17 -10L22 -4',plum,3);end();
   end()
  }
  // Raised or resting arms.
  for(const side of [-1,1]){
   g(0,0,side,0,'',1);
   let armD='M36 84 Q76 101 79 161',px=80,py=171,rot=173;
   if(pose){armD='M38 88 Q94 62 142 6';px=151;py=-4;rot=43}
   if(coach&&side===1){armD='M32 91 Q76 149 124 89';px=129;py=76;rot=20}
   curve(armD,top,34,ink,7);line(armD,stripe,5,.93);
   g(px,py,1,rot);rim(-18,-2,36,14,5,'@gold',ink,2.5);
   p('M-15 -2Q-22 -12 -26 -22 Q-27 -33 -19 -29 L-13 -21L-14 -39Q-9 -48 -4 -38 L-1 -43Q3 -50 7 -42L9 -36 Q14 -42 17 -31 Q21 -21 13 -2Z',skinLight,stroke(ink,3.7));line('M-8 -20Q-2 -28 7 -21',skin,1.7);end();end()
  }
  rim(-22,34,44,56,17,skinLight,ink,4);
  p('M-54 90Q-51 66 -25 63 Q-3 75 23 62 Q49 63 57 88 L51 161 L58 183Q0 193 -58 183L-51 162Z',top,stroke(ink,5));
  p('M-53 94L0 118L54 93L55 111L0 135L-52 113Z',stripe);
  line('M-48 158Q-52 166 -56 177Q6 184 53 177L49 159','#21365a',2,.41);line('M0 82V181','#feecd9',3);
  p('M-34 65L-19 58L0 76L18 58L33 66L17 95L0 80L-19 96Z','#fff2cf',stroke(ink,3));
  if(wear)patch(3,124,.36,-5);
  if(coach){
   line('M-20 78L11 137L30 76','#ffd87c',5);
   rim(3,134,22,16,5,'@gold',ink,3);box(23,139,9,7,2,'#f7bb6d');
   g(-55,145,.8,-13);rim(-56,-50,114,126,9,'@woodL',ink,4);box(-46,-40,94,105,4,ivory);rim(-24,-53,48,19,5,'@gold',ink,3);
   for(let j=0;j<3;j++){line('M-24 '+(-13+27*j)+'h52','#96626b',4);line('M-36 '+(-16+27*j)+'l5 7 9 -12','#518a7b',4)}
   end();
  }
  g(0,0,coach?.9:1,pose?-5:3);
  if(variant===1){for(let j of [-1,1]){e(j*68,-48,43,44,hair,1,0,stroke(ink,4));for(let i=0;i<8;i++){let t=i*PI/4;e(j*65+cos(t)*34,-53+sin(t)*32,13,15,hair)}line('M'+pt(j*93,-41)+'q10 -31 -13 -34',rimHair,6,.9);ring(62*j,-45,24,'#e490ad',8)}}
  else{
   e(-22,-82,41,31,hair,1,-13,stroke(ink,4));line('M-50 -77Q-47 -102 -17 -104',rimHair,6,.72);
   e(-20,-65,37,10,stripe,1,-6,stroke(ink,3));
  }
  e(0,-11,79,79,hair,1,1,stroke(ink,4.5));
  for(let side of [-1,1]){e(68*side,8,15,19,skinLight,1,0,stroke(ink,3.5));e(70*side,9,7,11,skin,.48)}
  p('M-68 0 Q-66 -70 -1 -68Q66 -70 70 -2Q75 59 8 69Q-61 72 -68 0Z',skinLight,stroke(ink,4));
  p('M-69 7 Q-70 -13 -59 -26Q-47 48 13 64Q-55 69 -69 7Z',skin,op(.65));
  p('M-72 8 Q-84 -51 -39 -72Q34 -107 66 -48Q80 -35 70 0 Q45 -22 35 -51Q6 -17 -43 -16Q-30 -22 -22 -34Q-58 -27 -72 8Z',hair);
  line('M-63 -30 Q-40 -72 -4 -68',rimHair,5.4,.78);
  line('M-54 -41Q-33 -55 -21 -55',rimHair,2.5,.62);
  for(let j of [-1,1]){
   const X=j*30;
   glow(X+j*12,29,18,'cheek',.78,.6);
   e(X,11,10,14,'#fff7e0');e(X+(coach?2:-1),10,8.5,12,'@eye');e(X+2,5,3,3.6,'#fff');e(X-2,14,1.4,1.7,'#ffe4ad');
   line('M'+pt(X-9,-9)+'q8 -6 17 -2',hair,3.9);
   if(coach){ring(X,9,22,navy,4);line('M'+pt(X-15,1)+'l5 -6','#ffecc2',2.5)}
  }
  if(coach)line('M-8 7Q1 4 8 7',navy,4);
  line('M-1 14l-4 9 7 1',skin,2.5);
  if(pose){p('M-19 34Q1 43 22 32 Q11 58 -6 51 Q-14 48 -19 34Z','#632d47');p('M-11 44Q0 40 11 46Q0 58 -11 44Z','#f68186')}
  else line('M-10 36Q2 49 18 35','#6c313f',3.7);
  flower(54,-51,11,variant===2?'#fff0cd':'@bud',-16);
  end();end()
 }
 function confetti(count=44){
  for(let i=0;i<count;i++){
   const x=R(30,967),y=R(24,533);
   if(y>110&&y<354&&x>120&&x<880)continue;
   g(x,y,1,R(-30,30));if(i%4===0)star(0,0,R(5,12),'#fff5c1');else line('M0 0q8 2 4 14',pick(['#fff2af','#fe9e70','#db9ed1','#79c9b0']),5);end()
  }
 }
 function groupScene(show){
  hall(show);equipment();
  p('M-50 625 L103 396 H897L1069 625Z','@mat',stroke('#403c65',6));
  line('M-10 594L144 418 H859L1024 594','#e9c4ef',6);line('M22 594L166 431H839L980 594','#ffb777',2.6,.85);
  if(show){
   for(let x of [175,462,749]){p('M'+pt(x-83,6)+'h163l110 521 h-384Z','@gymBeam',op(.65));glow(x,443,227,'gymGlow',.55,.49)}
   athlete(181,236,.88,1,true,false,-2);athlete(468,213,1.12,2,true,true);athlete(747,237,.9,3,true,false,1);tia(898,452,.7,-8,'yay',-1);confetti(81)
  }else{
   athlete(495,226,.97,1,false);athlete(712,222,.98,2,false);athlete(250,177,1.05,0);
   tia(861,416,.895,9,'book',-1);
  }
 }
 function cover(){
  hall(true);equipment();
  for(let i of [145,466,740]){p('M'+pt(i-80,0)+'h152l93 564h-410Z','@gymBeam',op(.56));glow(i,316,218,'gymGlow',.58,.83)}
  p('M-6 452Q339 374 1006 427V609H-6Z','@mat');line('M0 487Q179 422 1003 451','#ffd58b',8,.8);
  athlete(754,221,1.11,2,true,false,6);glow(277,378,273,'gymGlow',.59);
  tia(266,296,1.55,-9,'yay');glow(486,170,180,'aura',.85);patch(492,171,.96,12);
  line('M426 60Q376 20 338 60','#fff4cc',4,.75);star(378,113,25,ivory);star(570,78,11,ivory);star(468,281,14,ivory);
  confetti(56);
 }
 function gathered(){
  hall();equipment();
  g(0,0,1,0,op(.16));box(-10,0,1020,600,0,'#453061');end();
 }
 function display(){
  platform(421);
  for(let x of [200,500,800])podium(x,389);
 }
 function paperPanel(x,y,k){
  g(x,y,k);glow(0,152,217,'shade',.86,.2);rim(-151,-185,302,356,30,'@paper','#854a4e',5);
  box(-140,-173,280,332,24,'none',stroke('#d79b5c',3));
  for(let d of [-1,1])star(109*d,-145,7,'#b37049');
  end()
 }
 function threeObjects(){
  gathered();display();trophy(200,391,1.1);patch(500,291,1.06,-7);stripedRibbon(808,293,.92,-8);
  for(const [j,title]of ['Cup','Patch','Ribbon'].entries())txt(200+j*300,489,title,29,ivory,'Trebuchet MS');
 }
 function bags(){
  gathered();platform(425);tia(492,140,.92,6,'hmm',-1);
  for(const [j,title]of ['heart','flower','rainbow'].entries()){let x=194+j*300;bag(x,327,.833,title)}
 }
 function thread(){
  hall();platform(496);bag(461,301,1.67,'rainbow','thread');
  // An enlarged view tracks the curly thread emerging from the seam.
  const x=590,y=336;
  curve('M675 399L859 529','@woodL',38,plum,9);
  e(x,y,126,126,'#103451',1,0,stroke('#674253',24));ring(x,y,125,'@gold',15);
  box(x-104,y-25,205,52,11,'#7b8da6',op(.45));
  line('M516 253Q580 191 672 258','#c5fff3',5,.7);
  loops(x-18,y+1,1.23);star(702,280,16,ivory);tia(150,460,.91,-12,'hmm')
 }
 function sampleView(){
  hall();equipment();platform(455);sample(301,307,1.42,-8);
  for(let i=0;i<3;i++)line('M'+pt(240+i*40,128-i*6)+'l'+pt(-21+i*10,-41),'#fffae0',8);
  dotted('M383 309Q490 337 542 279');
  e(682,272,153,153,'@cover',1,0,stroke('#5d3e58',21));ring(682,272,153,'@gold',14);
  hooks(679,285,1.07,-12);
  line('M563 220Q598 147 665 148','#d9ffff',5,.72);
  tia(877,490,.75,10,'hmm',-1)
 }
 function dotted(d){p(d,'none',stroke(plum,5)+' stroke-dasharray="6 10"')}
 function samples(){
  gathered();platform(474);
  for(let j=0;j<3;j++){let X=200+300*j;paperPanel(X,319,.96);txt(X,446,['Fuzzy felt','Satin ribbon','Smooth card'][j],26,plum,'Trebuchet MS')}
  felt(200,302,1,-9);stripedRibbon(501,302,.82,7);
  g(800,298,1,9);rim(-92,-69,184,143,13,'#aed5f4','#49609a',4);p('M-88 -64H-20L-86 1Z','#f5ffff',op(.82));p('M-89 29L10 -65H48L-80 68H-89Z','#fffef2',op(.63));line('M57 -59H77V-39','#fff',4);end();
  hooks(500,89,.77,0);
 }
 function experiment(){
  hall();equipment();platform(463);tia(164,373,1.05,-11,'look');
  g(601,286,1.95,-8);glow(0,28,184,'shade',.7,.75);felt(0,45,1);g(0,-56,1,0,'',-1);hooks(0,0,1);end();
  for(let i=0;i<6;i++){let x=-82+i*29;line('M'+pt(x,-20)+' q-8 -13 -14 -3 q-5 11 7 17 q13 1 13 -16','#257a77',6);line('M'+pt(x,-20)+' q-8 -13 -14 -3 q-5 11 7 17 q13 1 13 -16','#97f0d5',3)}
  end();star(808,191,23);star(834,213,11);
 }
 function deduction(){
  gathered();photo(311,256,.56,-6,true,'At practice');photo(738,280,.47,7,false,'Now');
  tia(176,471,.76,-12,'hmm');g(747,475,.77,6);rim(-159,-83,318,160,16,'@paper','#84495e',3);loops(-10,0,1.52);end();
  star(520,191,16,ivory);
 }
 function bagDetail(open){
  hall();equipment();platform(497);
  if(open){bag(560,366,1.56,'rainbow','uncovered');tia(173,405,1,-7,'yay');star(402,167,19);star(647,94,15);}
  else {bag(555,325,1.85,'rainbow','closed-thread');tia(134,426,.90,-5,'hmm')}
 }
 switch(id){
  case 1:groupScene(false);break;
  case 2:threeObjects();break;
  case 3:hall();equipment();photo(500,280,.918,-4,true,'At practice');break;
  case 4:gathered();photo(261,287,.496,-3,true,'At practice');photo(742,285,.496,3,false,'Now');tia(501,515,.64,-6,'hmm');break;
  case 5:bags();break;
  case 6:thread();break;
  case 7:sampleView();break;
  case 8:samples();break;
  case 9:deduction();break;
  case 10:bagDetail(false);break;
  case 11:bagDetail(true);break;
  case 12:groupScene(true);break;
  case 13:cover();break;
  case 14:experiment();break;
  default:throw Error('No gym picture for '+id);
 }

}
