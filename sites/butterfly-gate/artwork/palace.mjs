// A midsummer palace in lilac, berry and apricot. The three guest locations
// reuse the exact same princess pose, clock face and twin-pearl signature.
export function palace(id,a){
 const {add,g,end,op,stroke,p,line,e,box,txt,grad,glow,star,leaf,shrub,flower,fireflies,tia,ribbonBook,seed,R,pick,n,pt}=a;
 const {sin,cos,PI}=Math,ink='#442947',berry='#87365a',gold='#ffdb86',paper='#fff2cb',teal='#165266';
 seed(1508+id);
 add('<defs>');
 grad('dawn',['#5263a5','#b391c5','#ffbfab','#ffe29d']);
 grad('wall',['#523263','#9c557b','#e48988']);
 grad('dress',['#ffc0b8','#e85180','#993679','#682c65']);
 grad('skin',['#ffce92','#eaa270','#c37359']);
 grad('curl',['#93454a','#572842','#281e3e']);
 grad('pearl',['#fffef1','#f8edda','#a3d7e5','#8074be'],'.34','.25','.78','0',true);
 grad('glass',['#814f9a','#879cd6','#97eae1','#436994']);
 grad('robe',['#91e6d4','#348aa1','#3c4a85']);
 grad('floor',['#fbcda6','#cf898d','#754978']);
 grad('velvet',['#87355d','#ca5172','#731947','#ac345e','#692244'],'0','0','1','0');
 grad('lichen',['#91c591','#3d927c','#23576d']);
 grad('far',['#ddc8e0','#f5d5c5','#ce91aa']);
 grad('pale',['#fcdea4','#ffefca','#d3948c'],'0','0','1','0');
 grad('rose',['#ffe0c0','#f97889','#d32f62']);
 add('</defs>');
 const points=[180,500,820];
 function pearl(x,y,r){e(x,y,r,r,'@pearl',1,0,stroke('#7b5775',1.6));e(x-r*.27,y-r*.31,r*.24,r*.2,'white');}
 function sign(x,y,k,what='pair'){
  g(x,y,k);e(0,0,53,35,'@gold',1,0,stroke('#774158',3));e(0,0,47,30,'#483569',1,0,stroke('#fff1b3',2.5));
  if(what==='pair'){pearl(-19,0,16.7);pearl(19,0,16.7)}
  if(what==='star')star(0,0,26,'#ffe08b',5,.5);
  if(what==='heart')p('M0 -12 C-21 -38 -47 -9 0 21 C47 -9 21 -38 0 -12Z','@rose',stroke('#fee6b9',2));
  end()
 }
 function crown(x,y,k,angle=0){
  g(x,y,k,angle);p('M-40 0 L-55 -48 L-25 -30 L0 -66 L25 -30 L55 -48 L40 0Z','@gold',stroke('#824545',4));
  for(let j of [-1,1]){pearl(j*54,-46,6);star(j*29,-21,7,paper)}
  pearl(0,-66,7);box(-43,-13,86,14,6,'@gold',stroke('#975646',3));
  p('M0 -43 L13 -24 L0 -9 L-13 -24Z','@gem',stroke('#8b4159',2));star(-3,-30,5);end()
 }
 function bow(x,y,k,angle=0){
  g(x,y,k,angle);for(let t of [-1,1]){g(0,0,t,0,'',1);p('M1 0 Q18 28 45 48 L22 43 L14 60 Q5 36 1 0Z','@scarf',stroke('#8f2c4b',2));p('M0 3 Q52 -51 54 -12 Q67 28 0 9Z','#e53f50',stroke('#8f2c4b',3));line('M5 3Q32 -13 45 -13','#ff9c79',3);end()}
  box(-10,-9,20,23,6,'@scarf',stroke('#a32d47',3));end()
 }
 function ribbon(x,y,k){g(x,y,k);glow(0,0,109,'shade',.61,.23);
  p('M-99 -8 C-43 19 -34 -37 13 -16 Q59 7 96 -10 L92 4 L101 14 Q58 26 8 7 Q-14 -3 -37 12 Q-68 28 -101 11 L-89 3Z','#df3346',stroke('#8a2946',3));line('M-89 -1 Q-66 11 -35 -6 T19 -8 T90 -3','#ffba8e',3);end()}
 function mira(x,y,k,pose='wave'){
  g(x,y,k);glow(0,186,118,'shade',.52,.18);
  for(let j of [-1,1]){
   e(j*43,2,56,93,'@curl',1,j*-20,stroke(ink,3));
   for(let i=0;i<4;i++){e((69+cos(i)*9)*j,-33+33*i,30,29,'@curl');line('M'+pt(j*86,-43+33*i)+'q'+pt(j*8,18)+' '+pt(-j*6,23),'#aa575a',3,.65)}
   e(j*25,177,22,11,berry)
  }
  p('M-25 54 L-45 99 Q-91 132 -119 164 Q-1 205 119 164 Q87 116 43 99 L25 54Z','@dress',stroke(ink,4));
  p('M-22 106 Q-72 154 -86 170 Q0 196 87 170 Q64 128 20 106Z','#f68298');
  p('M-2 109 Q-17 140 -20 181 L40 179Z','#ffb298',op(.55));
  line('M-107 160Q0 199 108 160','#ffd870',4);for(let i=-3;i<=3;i++)star(i*29,161-(i*i)*1.2,5,paper);
  for(let j of [-1,1]){let wave=pose==='wave'&&j===-1,hold=pose==='bow'||pose==='sneeze';
   let d=wave?'M-44 78 Q-92 91 -115 23':hold?'M'+pt(j*45,82)+' Q'+pt(j*74,107)+' '+pt(j*12,105):'M'+pt(j*47,79)+' Q'+pt(j*66,110)+' '+pt(j*88,111);
   line(d,ink,22);line(d,'#e79868',16);e(wave?-115:hold?j*13:j*88,wave?20:hold?105:110,13,16,'@skin',1,wave?-19:35,stroke(ink,2.5));
   e(j*44,75,24,24,'@dress',1,-j*12,stroke('#833359',3))
  }
  box(-43,94,86,10,4,'@gold');e(0,69,25,12,'#ffdfa0');pearl(0,83,8);
  if(pose==='bow')bow(0,112,.8,-9);
  g(0,0,1,pose==='sneeze'?9:-4);
  e(0,-18,85,82,'@curl',1,0,stroke(ink,4));
  for(let j of [-1,1]){e(69*j,14,15,18,'@skin',1,0,stroke(ink,2));pearl(73*j,29,7)}
  p('M-69 4 Q-62 -38 -30 -59 Q12 -75 61 -41 Q86 9 53 43 C33 67 -38 66 -58 37 Q-71 25 -69 4Z','@skin',stroke(ink,3));
  p('M-80 -9 Q-80 -93 -15 -87 Q60 -98 72 -32 L74 -4 Q36 -10 22 -48 Q-15 -5 -65 -12 L-71 9Z','@curl');
  line('M-64 -27 Q-27 -19 5 -59 M36 -61 Q42 -38 61 -28','#bd6557',5,.54);
  for(let j of [-1,1]){let u=33*j;glow(43*j,30,18,'cheek',.91,.55);
   if(pose==='sneeze')line('M'+pt(u+11*j,-1)+'l'+pt(-22*j,9)+'l'+pt(22*j,6),ink,4.6);
   else{e(u,7,11,14,'#fff1d4');e(u-1,7,9.5,12,'@eye');e(u-4,2,3.7,4,'white');e(u+2,11,1.6,1.6,'#ffe68e');line('M'+pt(u+11*j,0)+'l'+pt(5*j,-5),ink,2.5)}
   line('M'+pt(u-10,-10)+'q10 -6 19 -2',ink,3)
  }
  if(pose==='sneeze'){e(0,34,8,10,ink);for(let i=0;i<3;i++)line('M'+pt(-89,7+11*i)+' l'+pt(-23,-8+i*10),paper,4)}
  else line('M-10 33 q10 11 21 0',ink,3.5);
  crown(-5,-72,.82,-4);end();end()
 }
 function palaceSky(){
  box(0,0,1000,600,0,'@dawn');glow(520,196,428,'light',.78);
  for(let i=0;i<35;i++){let x=R(0,1000),y=R(45,346);e(x,y,R(32,104),R(5,18),'#fff4df',R(.04,.17))}
  for(let i=0;i<7;i++)p('M'+pt(R(355,975),0)+'l75 0 -372 492 -148 0Z','#fff5a4',op(.05));
  for(let j=0;j<5;j++){let x=76+j*214,y=160+R(-48,85);box(x-58,y,116,268,3,'@far');p('M'+pt(x-69,y)+'l69 -123 69 123Z','#6f589d');box(x-69,y,138,12,4,'@gold');for(let k=0;k<3;k++)box(x-39+k*31,y+34,15,60,8,'#927199');}
  for(let x=-60;x<1100;x+=32){e(x,390+22*sin(x/110),R(36,87),R(40,95),'@lichen');for(let k=0;k<3;k++)flower(x+R(-25,25),R(340,408),R(3,8),'@rose')}
  box(0,424,1000,190,0,'@floor');
  for(let j=0;j<10;j++)line('M'+pt(128*j,424)+'L'+pt(225*j-438,602),'#ffdeb4',3,.34);
  for(let y of [453,511,592])line('M0 '+y+'H1000','#ffe4a7',2,.36);
  for(let x of [47,953])pillar(x);
  line('M-30 0 Q220 195 500 27Q780 193 1030 0','#7e4262',4);
  for(let i=0;i<32;i++){let x=5+i*32,t=x<500?x:1000-x,y=21+3.65*t/10*(1-t/500)*1.8;e(x,y,5,7,'#fff6b7');glow(x,y,21,'aura',.65)}
  fireflies(46,400)
 }
 function pillar(x){g(x,0);box(-42,-70,84,484,15,'@pale',stroke('#935b69',3));for(let j of [-22,0,22])line('M'+j+' 67v300','#c58275',5,.4);for(let y of [0,32,373,397])box(-58,y,116,26,6,'@gold',stroke('#895166',3));end()}
 function flourish(){
  for(let side of [-1,1]){g(side===1?0:1000,600,side,0,'',1);
   p('M0 -148 Q69 -75 230 0H0Z','#17385a');for(let i=0;i<17;i++){let x=R(0,204);shrub(x,8-x*.18,R(36,102),'#215469','#357777');leaf(x,19,R(17,34),R(35,133),R(-23,55),'#193f54','#2b7f6b')}
   for(let i=0;i<17;i++){let x=R(1,165);flower(x,R(-128,-27)+x*.28,R(5,20),pick(['@rose','@rose','#ffe4a2']),R(0,82))}
   end()
  }
 }
 function mirror(x,y,k,mark='pair',content='wave',curtain=false){
  g(x,y,k);glow(0,215,204,'shade',.78,.19);
  const frame='M-144 205V-45 A144 144 0 0 1 144 -45V205Z';
  p(frame,'@glass',stroke('#6d374b',29));p(frame,'@glass',stroke('@gold',22));p(frame,'none',stroke('#fff3ad',3));
  glow(0,0,151,'bloom',.6,1.32);
  if(content)mira(0,0,.90,content);
  if(!curtain){p('M-126 33 L21 -178 Q60 -173 76 -150 L-132 135Z','#edfffd',op(.12));
   line('M-124 -12 Q-124 -121 -60 -143 M119 82v78','#fffbde',4,.7);for(let j=0;j<6;j++)star(j%2?-113:115,j*45-75,6+j%3*2,'#ffffdf')}
  if(curtain){p(frame,'@velvet');line('M-140 159 Q-95 142 -49 164T40 161T140 160','#ffd780',5)}
  for(let s of [-1,1]){g(154*s,95,1);box(-8,-100,16,298,5,'@gold');e(0,-93,16,16,'@gold');box(-32,185,64,18,7,'@gold');end()}
  box(-169,193,338,28,8,'@gold',stroke('#87455c',3));sign(0,-187,1,mark);end()
 }
 function clock(x,y,k){g(x,y,k);e(0,0,60,60,paper,1,0,stroke('#713b52',8));e(0,0,58,58,'none',1,0,stroke('#e7a34f',5));for(let i=0;i<12;i++)e(48*sin(i*PI/6),48*cos(i*PI/6),2,2,ink);line('M0 -40V0H28',teal,7);e(0,0,6,6,berry);end()}
 function guest(x,y,k,who){
  g(x,y,k);const color=['#307870','#755397','#6b9ab0'][who];
  p('M-84 149Q-84 45 0 45 Q81 40 86 149Z',color,stroke(ink,4));e(0,60,45,18,paper);
  e(0,-10,74,72,'@curl');e(0,2,61,60,['#c28059','#935849','#efae81'][who],1,0,stroke(ink,3));
  for(let s of [-1,1]){e(s*26,5,7,9,ink);e(s*26-2,2,2.5,2.5,'#fff');if(who===1){e(s*26,5,21,19,'none',1,0,stroke('#f2c577',3));line('M-5 5H5',gold,3)}}
  line('M-10 30Q0 39 12 30',ink,3);
  if(who===0){box(-55,-91,110,57,13,'@gold');e(0,-39,94,16,'@gold');flower(42,-52,18,'@rose')}
  if(who===1){e(-30,-73,47,36,'@curl');p('M-63 2 Q-56 -18 4 -32Q45 -25 61 -6 Q79 -77 0 -65 Q-70 -71 -63 2Z','@curl')}
  if(who===2){for(let j=-1;j<2;j++)e(j*39,-77,41,38,'@cream',1,0,stroke('#d6998c',2));box(-67,-67,134,38,6,'@cream')}
  end()
 }
 function books(x,y,k){g(x,y,k);for(let i=0;i<3;i++){box(-52+i*5,-18*i,103,17,5,[teal,berry,'#9572aa'][i]);box(-45+i*5,-18*i+3,94,10,3,paper)}end()}
 function cake(x,y,k){
  g(x,y,k);e(0,6,79,15,'@gold');box(-65,-42,130,49,9,'#e87a78');box(-65,-24,130,9,2,paper);e(0,-42,65,12,'#fff5dc');for(let i=-2;i<=2;i++)e(i*24,-42,10,10,'@rose');flower(0,-58,12,paper);end()
 }
 function token(x,y,k,i){
  if(i===0){g(x,y,k);shrub(0,5,60,'#186451','#4ca867');for(let n of [-1,0,1])flower(29*n,-32+14*Math.abs(n),23,'@rose');end()}
  if(i===1)books(x,y,k);if(i===2)cake(x,y,k);
 }
 function triptych(mode){
  for(let i=0;i<3;i++){const x=points[i];g(x,0);
   box(-150,17,300,530,120,['#346967','#543460','#b76671'][i],stroke(gold,3));
   for(let j=-1;j<2;j++){let u=j*96,v=130+Math.abs(j)*64;if(i===0)shrub(u,v,82,'#358270','#588f6d');if(i===1)for(let t=0;t<5;t++)books(u,v+t*66,.94);if(i===2)flower(u,v,40,'#f49b81')}
   if(mode==='witness'){
    guest(0,211,1.26,i);box(-138,343,276,168,22,'@pale',stroke('#855364',4));clock(0,352,1.04);
    txt(0,462,['Roses','Library','Cake table'][i],29,ink);
   }else{
    mirror(0,233,.79,'pair',mode);box(-142,395,284,108,16,'@pale',stroke('#8a4d63',4));box(-144,395,288,16,8,'@gold');
    if([5,6].includes(id))ribbon(0,431,.88);
    txt(0,478,['Roses','Library','Cake table'][i],27,ink)
   }
   token(0,563,i===2?.93:1.15,i);end()
  }
 }
 function rabbit(x,y,k){
  g(x,y,k);for(let j of [-1,1]){e(j*18,-41,15,43,'@cream',1,j*15,stroke('#773d44',3));e(j*19,-40,7,31,'#f3b3ae',1,j*15)}
  e(0,47,38,42,'@cream',1,0,stroke('#733953',3));e(0,0,49,42,'@cream',1,0,stroke('#733953',3));
  for(let j of [-1,1])e(j*19,-5,5,7,ink);e(0,8,6,5,'#ca6370');line('M-11 14Q-6 21 0 15 Q5 21 11 14',ink,2.4);
  end()
 }
 function carrot(x,y,k,angle=-30){g(x,y,k,angle);p('M0 48Q-37 -23 0 -18Q40 -21 0 48Z','#ff913a',stroke('#b25835',3));for(let j=-1;j<2;j++)leaf(0,-15,13,32,j*38,teal,'#89ae59');end()}
 function guide(){
  ribbonBook(485,294,1.15,-4);txt(-166,-100,'Real rabbit',27,ink);txt(166,-100,'Mirror picture',25,ink);
  for(let s of [-1,1]){g(168*s,15,.85);box(-81,-99,162,196,68,'@glass',stroke('#d79c51',7));sign(0,-95,.56,'star');rabbit(0,12,.88);carrot(43,s===-1?40:111,.88,s===-1?30:86);end()}
  end();tia(895,519,.71,15,'book',-1)
 }
 function curtains(x,y,k,closed=false){
  g(x,y,k);
  for(let side of [-1,1]){g(0,0,side,0,'',1);
   const d=closed?'M0 -232H174V202Q82 218 -3 203Z':'M-11 -233 H175 V217 L118 208 Q152 116 132 19 Q45 -23 -11 -233Z';
   p(d,'@velvet',stroke('#693046',4));if(!closed){line('M52 -214 Q75 -56 161 6 M87 -224 Q108 -96 159 -50','#ff9294',4,.7);line('M129 18 L179 11','#ffda8d',12);e(136,31,9,11,'@gold')}
   else line('M5 184Q67 212 158 184','#ffce84',5);end()
  }
  box(-191,-240,382,14,7,'@gold');end()
 }
 function room(closed=false){
  box(0,0,1000,600,0,'@wall');for(let i=0;i<20;i++)line('M'+(i*55)+' 0v540','#ffb385',2,.18);
  box(0,505,1000,95,0,'@floor');glow(506,286,470,'aura',.44);
  for(let i=0;i<3;i++){let x=points[i];box(x-145,71,290,424,16,'#422a50',stroke(gold,6));
   if(i===0){box(x-130,77,260,404,8,'@dawn');e(x-26,286,55,55,'#ffe6a3');p('M53 400Q143 327 302 427V480H53Z','@lichen');line('M180 87V485 M52 313H305','#865055',9)}
   if(i===1)mirror(x,301,.82,'pair','wave',closed);
   if(i===2){box(x-103,142,206,268,12,'@pale',stroke('#edb85f',7));guest(x,250,1,0)}
   curtains(x,292,.88,i===1&&closed);
   if(i===1)sign(x,99,1.03);
   box(x-125,509,250,65,22,'#4d3057',stroke(gold,2));
   txt(x,551,['Window','Mirror','Portrait'][i],28,paper)
  }
 }
 function flourishCard(){
  g(572,299,1,-8);glow(0,30,310,'shade',.8,.81);box(-229,-148,458,296,21,'@paper',stroke('#ab6253',7));box(-213,-132,426,264,15,'none',stroke('#b47549',3));crown(0,-29,1.13);
  txt(0,32,'The first dance',42,ink);txt(0,84,'Three o’clock',29,berry);for(let j of [-1,1]){flower(170*j,-89,24,'@rose');flower(172*j,98,14,'@rose')}end()
 }
 function prepare(){palaceSky();switch(id){
  case 1:flourishCard();flourish();tia(225,395,1.10,-9,'look');break;
  case 2:triptych('witness');break;
  case 3:guide();break;
  case 4:case 14:triptych(id===14?'sneeze':'wave');break;
  case 5:case 6:triptych(id===5?'wave':'reach');if(id===6)for(const x of points){line('M'+pt(x-90,436)+'q88 47 180 0','#90455b',2.8);star(x-107,429,11,berry)}break;
  case 7:for(let i=0;i<3;i++){const x=points[i];mirror(x,371,.94,'pair',null);token(x,347,1.5,i);sign(x,195,1.62);star(x-56,150,12)}flourish();tia(501,514,.77,7,'hmm');break;
  case 8:
   g(500,299);box(-445,-201,890,388,31,'@paper',stroke('#754855',7));box(-431,-188,862,362,19,'none',stroke('#d6a257',3));
   for(let i=0;i<3;i++){g((i-1)*280,0);box(-113,-143,226,278,93,'#f6d7ac',stroke('#b77c4b',4));
    sign(0,-35,1.65,['star','pair','heart'][i]);txt(0,70,['Music room','Dressing room','Ballroom'][i],25,ink);end()}
   end();flourish();break;
  case 9:mirror(324,260,.99,'pair',null);mira(596,258,1.46,'bow');flourish();tia(223,417,.94,-9,'look');break;
  case 10:
   box(0,0,1000,600,0,'#382450',op(.76));for(let i=0;i<3;i++){const x=points[i];
    line('M500 172Q500 232 '+pt(x,310),'#ffd982',7);line('M500 172Q500 232 '+pt(x,310),paper,2.2)}
   mirror(500,123,.52,'pair','wave');for(let i=0;i<3;i++){mirror(points[i],398,.58,'pair','wave');token(points[i],553,.93,i);ribbon(points[i],466,.65)}
   for(let x of [247,753])star(x,113,25,gold);break;
  case 11:case 15:room(id===15);break;
  case 16:
   ribbonBook(485,288,1.14,-5);
   txt(-171,-93,'Three o’clock',29,ink);clock(-164,29,1.34);
   txt(168,-89,'The frames',28,ink);sign(173,-14,1.24);ribbon(178,83,1.12);
   end();tia(855,483,.85,8,'hmm',-1);break;
  case 12:
   for(let i=0;i<3;i++){let x=[125,758,896][i];guest(x,292,.9,i)}
   glow(480,303,360,'light',.8);mira(586,286,1.38,'wave');bow(585,400,.78,-9);tia(288,355,1.14,12,'yay');flourish();fireflies(47,535);break;
  case 13:
   mirror(511,278,1.06,'pair',null);mira(608,283,1.67,'wave');tia(271,397,1.22,-10,'look');bow(639,423,.84,-6);flourish();glow(799,147,149,'aura',.42);fireflies(26,529);break;
  default:throw Error('Unknown palace illustration '+id)
 }}
 prepare()
}
