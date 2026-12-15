// Tia and the Butterfly Gate • original, deterministic vector illustrations
// All art is constructed from paths, gradients, and seeded brush marks.
const {sin,cos,PI,round,floor,sqrt}=Math;
let S='', seed=1, prefix=0, live=false;
const add=s=>{S+=s}, rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296), R=(a,b)=>a+(b-a)*rnd(), pick=a=>a[floor(rnd()*a.length)];
const n=x=>Math.round(x*10)/10, pt=(x,y)=>n(x)+' '+n(y), color=c=>c?.[0]==='@'?'url(#'+c.slice(1)+')':c;
function g(x=0,y=0,s=1,a=0,attr='',sy=s){add('<g transform="translate('+pt(x,y)+') rotate('+n(a)+') scale('+s+' '+sy+')" '+attr+'>')}
function end(){add('</g>')}
const op=a=>'opacity="'+a+'"', stroke=(c,w)=>'stroke="'+color(c)+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"';
function p(d,c,at=''){add('<path d="'+d+'" fill="'+color(c)+'" '+at+'/>')}
function line(d,c,w=2,a=1){p(d,'none',stroke(c,w)+' '+op(a))}
function e(x,y,rx,ry,c,o=1,a=0,at=''){add('<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(rx)+'" ry="'+n(ry)+'" fill="'+color(c)+'" opacity="'+o+'" '+(a?'transform="rotate('+n(a)+' '+pt(x,y)+')"':'')+' '+at+'/>')}
function box(x,y,w,h,rr,c,at=''){add('<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" rx="'+rr+'" fill="'+color(c)+'" '+at+'/>')}
function txt(x,y,text,size,c,font='Georgia',weight=700,at=''){add('<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="'+font+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="middle" '+at+'>'+text+'</text>')}
function grad(id,cs,x='0',y='0',z='0',w='1',rad=false){const key=rad?'radialGradient':'linearGradient';add('<'+key+' id="'+id+'" '+(rad?'cx="'+x+'" cy="'+y+'" r="'+z+'"':'x1="'+x+'" y1="'+y+'" x2="'+z+'" y2="'+w+'"')+'>'+cs.map((c,i)=>'<stop offset="'+i/(cs.length-1)+'" stop-color="'+c.split('/')[0]+'" stop-opacity="'+(c.split('/')[1]||1)+'"/>').join('')+'</'+key+'>')}
function glow(x,y,r,c='aura',k=1,ratio=1){e(x,y,r,r*ratio,'@'+c,k)}
function star(x,y,r,c='#fff4b0',points=4,inner=.28,a=0){let d='';for(let i=0;i<2*points;i++){let t=PI*i/points-PI/2+a,rr=i%2?r*inner:r;d+=(i?'L':'M')+pt(x+rr*cos(t),y+rr*sin(t))}p(d+'Z',c)}
function moon(x,y,r,c='#ffe8a0',a=-22){g(x,y,r/30,a);p('M7 -29 A30 30 0 1 0 28 12 A27 27 0 0 1 7 -29Z',c);end()}
function defs(sunset){add('<defs>');
const gs={sky:sunset?['#3d858c','#92c4a4','#ffe8a4','#fff1b5']:['#215679','#54acb0','#b4dcb9','#fff1b0'],land:sunset?['#acc384','#648f68','#285b54']:['#6eac87','#337a6f','#15394b'],road:['#fbda8d','#ccb587','#977b77','#48576b'],trunk:['#193d51','#183446','#132e42','#10253a'],nearleaf:['#317879','#1b535d','#132c46'],stone:['#efd99f','#b1bbb0','#7a9495','#4e6376'],gold:['#fff4b7','#f7ca6e','#c78742','#895132'],copper:['#fabc65','#b26936','#733c31'],wood:['#c88851','#a35b38','#643634'],woodL:['#eba654','#bf783e','#814232'],water:['#5ec6c9','#7dc5c6','#447d9b','#234465'],night:['#173964','#103058','#142342'],paper:['#fff4cd','#f8e6bd','#edd19b'],paperL:['#fff8dd','#ffefc7','#dbaf79'],cover:['#348489','#245366','#162e4b'],fur:['#b7ccd2','#91adbf','#7b8fa8','#586986'],cream:['#fff7df','#f5e3cb','#dec4b5'],scarf:['#ffa078','#f3694a','#bb3b45'],wing:['#f3ffff','#80f5ff','#2ba2fc','#4958d9','#40278f'],lilac:['#fff4ff','#f2b3ff','#c565ed','#863ed3','#4525a6'],amberWing:['#fff5c1','#ffde5d','#ff9845','#cf5041','#712d43'],bud:['#ffe2ad','#f28172','#b43d60'],gem:['#fffbe0','#baf5fb','#8adacf','#9b93de','#515587']};
for(let [id,cs] of Object.entries(gs))grad(id,cs,'0','0',id==='paperL'||id==='trunk'?'1':'0',id==='paperL'||id==='trunk'?'0':'1');
for(let [id,cs] of Object.entries({aura:['#fffad6','#ffe695/.62','#ffe583/.16','#ffdb72/0'],ice:['#edffff','#44edff/.72','#46a7ff/.28','#3682fc/0'],light:['#fff6c4','#ffefa7/.32','#fff8b2/0'],bloom:['#f2fbf7','#89e5ff/.32','#62e6ff/0'],berry:['#ffddf9','#db7aff/.7','#ab62fa/.25','#ad45ef/0'],shade:['#151c32/.68','#14233a/.34','#031727/0'],hole:['#2367b1','#143773','#162652'],eye:['#654452','#2e2338','#15172c'],cheek:['#ff9c8c/.78','#f49987/.54','#eb8091/0']}))grad(id,cs,'.5','.5','.5','0',true);
add('<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><filter id="haze" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="11"/></filter>');
add('<clipPath id="door"><path d="M-132 0 V-208 A132 132 0 0 1 132 -208 V0Z"/></clipPath>');
add('</defs>')}
function leaf(x,y,w,h,angle,c,b=null){g(n(x),n(y),1,angle);p('M0 0 Q'+pt(-w*.92,-h*.54)+' 0 '+n(-h)+' Q'+pt(w*1.05,-h*.47)+' 0 0',c);if(b)p('M0 0 Q'+pt(-w*.92,-h*.54)+' 0 '+n(-h)+' Q'+pt(-w*.21,-h*.5)+' 0 0',b,op(.74));end()}
function spray(x,y,l,angle,c,hl,amount=9){g(x,y,l/100,angle);line('M0 0 Q-7 -61 14 -101',c,2.8);for(let i=0;i<amount;i++){let t=i/amount,yy=-10-83*t,xx=-4+17*t*t;for(let j of [-1,1])leaf(xx,yy,5+5*(1-t),13+22*(1-t),j*R(48,74)+10,c,hl)}leaf(12,-93,5,17,24,hl||c);end()}
function shrub(x,y,r,c,d){for(let i=0;i<7;i++)leaf(x+R(-.10,.10)*r,y,r*R(.18,.43),r*R(.5,1.25),R(-75,75),c,d)}
function flower(x,y,r,c='@bud',a=0){g(x,y,r/10,a);for(let i=0;i<5;i++){let t=i*2*PI/5;e(6*sin(t),-6*cos(t),4.4,6,c,1,i*72)}e(0,0,3.4,3.4,'#ffc766');e(-.8,-1,1.7,1.4,'#fff3b2');end()}
function fireflies(count,yMax=480){for(let i=0;i<count;i++){let x=R(25,975),y=R(20,yMax),r=R(.6,2.9);glow(x,y,r*6,'aura',.43);e(x,y,r,r,'#fffac1',R(.44,1));if(i%13===0)star(x,y,r*3.7,'#fffdd6')}}
function woodGrain(x,y,w,h,c='#693533'){for(let i=0;i<10;i++){let x1=R(x+3,x+w*.64), yy=R(y+2,y+h-2), len=R(.1,.35)*w;line('M'+pt(x1,yy)+' q'+pt(len*.33,R(-4,4))+' '+pt(len,0),c,R(1,2),.27)}}
function forest(sunset=false,variant=0){
 seed=9821+variant*81;
 box(0,0,1000,600,0,'@sky');glow(575,221,420,'light',.86,1);
 for(let layer=0;layer<3;layer++){g(0,0,1,0,op([.22,.32,.56][layer])+(layer===0?' filter="url(#soft)"':''));
 for(let i=0;i<12-layer*2;i++){let x=R(-60,1060),w=R(11,21)*(layer+1),a=R(-110,90);if(layer===2&&x>310&&x<728)continue;g(x,0,1);let c=['#427897','#356883','#18445e'][layer];p('M'+pt(-w+a,-20)+' Q'+pt(-w-a,176)+' '+pt(-w,388)+' L'+pt(-2*w,450)+' H'+n(w*2)+' Q'+pt(w-a*.4,355)+' '+pt(w+a,-20)+'Z',c);
 line('M0 294 Q'+pt(-w,170)+' '+pt(R(-200,180),R(-20,110)),c,w*.59);
 for(let j=0;j<6;j++)e(R(-105,105),R(-30,110),R(43,170),R(29,85),c,.9,R(-40,40));end()}end()}
 for(let k=0;k<2;k++){let c=k?'#337977':'#63a595';g(0,0,1,0,op(k?.83:.73));for(let x=-40;x<1070;x+=15){let y=383+k*41+sin(x/114)*16-Math.abs(x-530)*.05; e(x,y,R(20,56),R(20,56),c);if(x%5==0)shrub(x,y,R(26,58),c,c)}end()}
 glow(560,283,490,'light',sunset?.98:.66,.65);
 for(let i=0;i<9;i++){let x=R(565,965),w=R(8,115);p('M'+pt(x,-60)+' L'+pt(x+w,-60)+' L'+pt(x-279+w*1.6,530)+' L'+pt(x-343,530)+'Z','#fff5b8','filter="url(#haze)" '+op(R(.045,.14)))}
 glow(772,46,273,'aura',.62);glow(758,57,110,'light',.68);
 p('M-10 332 Q263 448 521 398 T1010 352 V620 H-10Z','@land');
 p('M475 389 C775 437 344 475 748 610 H158 Q193 538 402 501 T475 389Z','@road');
 for(let i=0;i<95;i++){let x=R(0,1000),y=R(394,600); e(x,y,R(3,54),R(1.2,6.5),pick(['#daf4ad','#a0d68e','#faca84','#323956','#1e435f']),R(.04,.32),R(-7,7))}
 for(let j of [0,1]){g(j?1000:0,0,j?-1:1,0,'',1);
 p('M-25 -35 H148 C155 35 155 101 234 121 Q325 141 447 17 Q423 95 266 153 Q157 183 180 318 Q189 407 352 413 Q232 463 124 412 Q88 456 13 485 L-28 510Z','@trunk');
 p('M133 -20 C106 166 228 161 295 133 C184 187 163 178 163 291 Q165 387 266 411 C99 370 150 208 130 173 Q85 113 92 -17Z','#345966',op(.61));
 p('M114 -20 Q87 77 146 150 Q64 98 60 -30Z','#2a4d5e');
 p('M-20 364 Q95 297 103 205 Q125 334 36 394 Q156 336 296 418 Q134 379 10 482Z','#0e2b3f');
 for(let i=0;i<12;i++){let x=R(-10,105);line('M'+pt(x,-5)+' C'+pt(x-52,123)+' '+pt(x+134,194)+' '+pt(x+6,374),'#52818a',R(.75,3),.25)}
 for(let i=0;i<33;i++){let x=R(95,335),y=118+sin((x-121)/86)*25; if(x>236)y-=.47*(x-236);e(x,y-6,R(13,32),R(4,13),pick(['#196062','#3d8b75','#578f65','#224f5b']),.96,R(-30,10))}
 for(let i=0;i<11;i++){let x=R(172,386),y=129-(x-242)*.5,len=R(36,159);let d='M'+pt(x,y-9)+' q'+pt(-20,len*.37)+' '+pt(-9,len);line(d,'#215559',R(1,3));for(let k=0;k<len-21;k+=15)leaf(x-8-Math.sin(k/len*PI)*7,y+k,9,R(12,24),pick([-130,150]),pick(['#318474','#246165','#53896a']),'#6aa675')}
 for(let i=0;i<80;i++){let x=R(-45,550),y=95-151*(x/550)+R(-48,24);e(x,y,R(18,90),R(14,57),pick(['#12344c','#194259','#225465','#286260']),.88,R(-26,26))}
 for(let i=0;i<15;i++){let x=R(55,430),y=65-113*(x/550)+R(-18,25);shrub(x,y,R(30,86),'#19445a','#246460')}
 for(let i=0;i<15;i++){let x=R(0,342), y=403+sin(x/95)*35+R(-16,42);e(x,y,R(25,84),R(11,36),'#174758');shrub(x,y,R(22,74),'#287665','#529067')}
 end()}
 fireflies(61);
}
function foreground(sz=1){seed=691;
 for(let j of [0,1]){g(j?1000:0,600,j?-sz:sz,0,'',sz);
 p('M-30 -187 Q86 -118 155 -91 T399 28 H-30Z','#102d42');
 for(let i=0;i<15;i++){let x=R(-20,297),y=-79+x*.3+R(-14,28);shrub(x,y,R(45,126),'#114555','#216961')}
 for(let i=0;i<11;i++){let x=R(-5,231),y=-60+x*.3; spray(x,y,R(70,172),R(-23,68),'#2f7d72','#61af86',8)}
 for(let i=0;i<14;i++){let x=R(-25,273),y=-73+x*.32;leaf(x,y,R(16,36),R(49,98),R(-64,75),'#103849','#296161')}
 for(let i=0;i<14;i++){let x=R(14,290),y=-124+x*.28+R(-37,51);line('M'+pt(x-18,y+66)+' Q'+pt(x+8,y+35)+' '+pt(x,y),'#41957c',1.9);flower(x,y,R(4,11),pick(['@bud','@bud','#ffc56e','#ede3b9']),R(-35,35))}
 for(let i=0;i<15;i++){let x=R(-15,267);leaf(x,13,R(16,46),R(50,148),R(-46,61),'#102539','#153e49')}
 end()}}
function butterfly(x,y,scale=1,angle=0,kind='blue',shine=true){
 if(live && shine)return; // Only the illustrations printed on paper stay on the plate.
 const v=kind==='blue'?'wing':kind==='purple'?'lilac':'amberWing',light=kind==='purple'?'berry':kind==='blue'?'ice':'aura',ink=kind==='gold'?'#642a38':kind==='purple'?'#4e2181':'#142d7b';
 g(x,y,scale,angle);if(shine)glow(0,0,48,light,.65);
 for(let side of [-1,1]){g(0,0,side,0,'',1);
 p('M1 1 C10 -6 30 -4 23 13 Q25 21 16 20 Q11 27 7 20 Q0 17 1 1Z','@'+v,stroke(ink,1.5));
 p('M1 2 Q1 -18 29 -26 Q39 -25 32 -10 Q33 -4 24 1 Q10 8 1 2Z','@'+v,stroke(ink,1.8));
 for(const d of ['M2 1 Q14 -9 31 -23','M2 1 Q17 -5 30 -9','M2 2 Q15 4 20 16','M2 1 L10 19'])line(d,ink,.85,.78);
 p('M1 1 Q14 -3 27 -19 Q15 -6 1 1','#eeffff',op(.69));for(let [a,b,r] of [[29,-20,1.8],[28,-14,1.6],[25,-8,1.4],[18,12,1.4],[13,16,1.5]])e(a,b,r,r,'#ffffec',.88);
 line('M1 -5 Q2 -11 6 -12',ink,1.05);end()}
 e(0,1,2.8,11,ink);e(0,-6,2.7,3.3,'#16356a');line('M-.5 -4 V6','#fff7b3',1.4);end()
}
function seaOfWings(kind){
 box(-134,-342,268,348,0,'@hole');glow(0,-150,175,kind==='blue'?'ice':'berry',.66,1.4);
 if(live)add('<!--flight-window-->');
 let save=seed;seed=5176;
 for(let row=0;row<9;row++)for(let i=0;i<6;i++){let x=-145+55*i+(row%2)*22+R(-8,8),y=-326+row*40+R(-9,9);if(y< -206 && Math.hypot(x,y+208)>157)continue;butterfly(x,y,R(.49,.85),R(-39,41),kind,true)}
 for(let [x,y,r,a] of [[-65,-236,1.08,-21],[33,-274,.95,29],[75,-173,1.01,26],[-48,-126,1,-18],[23,-61,1.15,-36]])butterfly(x,y,r,a,kind);
 for(let i=0;i<33;i++)star(R(-130,130),R(-303,-6),R(1,4.5),'#c5fbff');seed=save;
}
function door(){box(-134,-342,268,349,0,'#4d2d34');for(let k=0;k<10;k++){let x=-131+26.3*k;box(x,-341,24.8,345,3,k%2?'@wood':'@woodL');line('M'+pt(x+5,-333)+' v333','#f4b466',1.6,.44);line('M'+pt(x+16,-300)+' q-6 56 -1 107 t-2 120 v68','#562b35',1.2,.55)}
 for(let y of [-220,-54]){box(-132,y-8,264,16,3,'#452d35');box(-132,y-7,264,4,2,'#88523b');for(let x of [-114,-88,89,114])e(x,y,4,4,'#f0bc64')}
 line('M-113 -55 L99 -214','#4b3032',24);line('M-113 -55 L99 -214','#b97741',16);e(89,-134,14,19,'#442e39');e(89,-130,9,11,'none',1,0,stroke('#ffc65b',4));e(89,-144,5,5,'#ffe391')}
function arch(x,y,scale,mode='blue',symbol='moon'){
 g(x,y,scale);let save=seed;seed=460;glow(0,-2,290,'shade',.93,.16);
 if(mode!=='open'){g(0,0,1,0,'clip-path="url(#door)"');if(mode==='wood')door();else seaOfWings(mode);end()}
 p('M-190 0 V-208 A190 190 0 0 1 190 -208 V0 H131 V-208 A131 131 0 0 0 -131 -208 V0Z','#344d60');
 for(let i=0;i<13;i++){let a=PI+i*PI/13+.008,b=a+PI/13-.014,r=i===6?196:187+R(-3,4),rr=135,point=(rad,t)=>pt(rad*cos(t),-208+rad*sin(t));p('M'+point(r,a)+' A'+r+' '+r+' 0 0 1 '+point(r,b)+' L'+point(rr,b)+' A135 135 0 0 0 '+point(rr,a)+'Z','@stone');line('M'+point(r-3,a)+' L'+point(r-3,b),'#ffefbd',2.8,.8);p('M'+point(rr,a)+' L'+point(rr,b)+' L'+point(rr+8,b)+' L'+point(rr+2,a)+'Z','#4e7080',op(.8))}
 for(let side of [-1,1]){g(0,0,side,0,'',1);
 for(let i=0;i<5;i++){let y=-205+i*41;box(134,y,54,39,3,'@stone');box(178,y,9,39,2,'#304659',op(.44));line('M138 '+(y+3)+' V'+(y+33),'#fff0bd',2.7,.75);for(let j=0;j<5;j++)e(R(143,183),R(y+4,y+36),R(1,3),R(1,2),'#446375',.4)}
 for(let y of [-227,-215,-24,-11]){box(124,y,75,12,3,'@stone',stroke('#354c58',1.6));line('M127 '+(y+1.5)+' H194','#ffe3a4',2)}
 line('M131 -14 V-210 Q133 -312 27 -338','#9bd1cf',3,.94);
 for(let i=0;i<16;i++){let a=R(.16,1.28),dx=184*cos(a),dy=-209-184*sin(a);e(dx,dy,R(10,25),R(6,13),pick(['#346554','#508558','#7f9e56','#86ae5c']),.98,R(-16,18))}
 for(let i=0;i<5;i++){let x=R(158,194),y=-302+R(-16,16),l=R(22,118);line('M'+pt(x,y)+' q10 25 -4 '+n(l),'#316554',2);for(let j=0;j<l;j+=13)leaf(x-5*j/l,y+j,8,17,pick([130,201]),'#478765','#9dbc6e')}
 shrub(184,-3,40,'#225b54','#70ad61');flower(174,-36,7,'#ffe798');end()}
 e(0,-370,42,42,'#274958',1,0,stroke('#94613c',6));e(0,-370,39,39,'#21485a',1,0,stroke('#f7d191',4));e(0,-370,34,34,'none',1,0,stroke('#ce9555',1.5));glow(0,-369,39,'aura',.29);
 if(symbol==='moon'){moon(0,-369,24);star(13,-379,5)}else if(symbol==='star')star(0,-370,27,'#ffe18b',5,.46);else{e(0,-370,14,14,'#ffdc75');for(let i=0;i<10;i++){let a=i*Math.PI/5;line('M'+pt(18*cos(a),-370+18*sin(a))+' L'+pt(26*cos(a),-370+26*sin(a)),'#ffe287',3.8)}}
 seed=save;end()
}
function lamp(x,y,scale=1,on=true){g(x,y,scale);
 glow(0,-5,108,'shade',.86,.22);if(on)glow(0,-76,183,'aura',.92);
 e(0,-163,32,36,'none',1,0,stroke('#663139',9));e(0,-165,32,36,'none',1,0,stroke('#f5be70',3));
 box(-54,-123,108,113,17,'#774133',stroke('#482f36',6));box(-44,-119,88,102,10,on?'#ffd574':'#396376',stroke('#e99b47',5));if(on){glow(0,-73,67,'light',1);p('M4 -104 Q-41 -57 0 -38 Q32 -56 4 -104Z','#ffffca')}
 for(let i of [-1,1]){g(0,0,i,0,'',1);p('M8 -119 Q36 -98 38 -70 Q36 -90 17 -93 Q41 -61 30 -15 H49 V-119Z','@copper');line('M45 -109 V-23','#ffe289',3);end()}
 p('M-68 -112 Q-48 -142 -18 -148 L-12 -162 H12 L19 -148 Q58 -136 68 -112Z','@gold',stroke('#583844',4));box(-65,-120,130,12,6,'@gold',stroke('#713e39',3));box(-63,-19,126,17,6,'@gold',stroke('#643737',4));
 p('M0 -135 Q-23 -151 -16 -134 L-8 -131 Q-16 -120 -3 -125 L0 -129 L4 -125 Q16 -120 8 -131 Q24 -136 16 -143 L0 -135Z','#653541');end()}
function tia(x,y,k=1,tilt=0,mood='look',facing=1){
 g(x,y,k*facing,0,'',k);glow(0,167,155,'shade',.84,.22);
 // Little explorer with an apricot neckerchief, leaf pin and navy casebook.
 for(let j of [-1,1]){e(45*j,157,35,26,'#45536f',1,0,stroke('#23344e',4));e(45*j,152,32,24,'@fur');e(47*j,163,17,10,'#667692')}
 p('M-71 107 Q-72 46 3 41 Q81 46 73 127 Q66 155 0 161 Q-69 150 -71 107Z','@fur',stroke('#304661',4));
 e(1,120,44,36,'@cream');line('M55 63 L-47 142','#4d3543',16);line('M55 63 L-47 142','#bf7144',11);
 box(-79,107,66,47,10,'@wood',stroke('#563541',4));box(-79,106,66,24,8,'@woodL');box(-52,123,11,14,3,'@gold');
 p('M-34 67 Q-63 99 -123 89 Q-102 92 -98 108 Q-116 117 -132 116 Q-77 138 -32 94Z','@scarf',stroke('#733947',3));p('M-78 42 Q-3 74 72 40 L64 75 Q20 106 -29 89 Q-69 77 -78 42Z','@scarf',stroke('#72384a',4));line('M-69 64 Q-14 100 55 71','#ffc162',3);
 if(mood==='yay'){line('M-57 92 Q-96 77 -113 42 M63 88 Q87 78 112 40','#374763',39);line('M-57 92 Q-96 77 -113 42 M63 88 Q87 78 112 40','#98b1c2',32)}
 else{e(-65,98,21,32,'@fur',1,18,stroke('#364862',3));e(61,96,20,32,'@fur',1,-27,stroke('#364862',3))}
 g(0,0,1,tilt);
 for(let j of [-1,1]){g(93*j,-34,j,0,'',1);e(0,0,58,60,'#30405a');e(0,-4,56,57,'@fur');for(let i=0;i<12;i++){let a=i*PI/6;e(45*cos(a),-2+47*sin(a),13,12,i<5?'#768ea7':'#aec8d0')};e(0,1,39,41,'#f9eddd');e(3,4,30,31,'#db9997');p('M-15 22 Q-12 -30 26 -7 Q-4 -30 -15 0Z','#bb7480');end()}
 p('M-98 6 Q-98 -51 -52 -73 Q-27 -86 -5 -81 L-19 -95 Q5 -96 19 -83 Q28 -94 36 -92 L33 -81 C78 -76 104 -41 104 5 C108 48 64 71 9 74 Q-89 77 -98 6Z','@fur',stroke('#344960',4));
 p('M-89 7 Q-98 -54 -48 -71 Q-29 -78 -14 -78 Q-49 -59 -54 -29 Q-78 -14 -89 7','#e6efe2',op(.46));p('M-68 26 Q-40 49 -10 34 Q43 -9 88 26 Q77 66 10 69 Q-56 70 -68 26Z','@cream');
 for(let j of [-1,1]){let dx=47*j+11;glow(dx+9*j,23,28,'cheek',.92,.53);
 if(mood==='yay')line('M'+pt(dx-11,4)+' q11 -16 22 0','#242038',6);
 else{e(dx,-2,13,16,'#f7f4da');e(dx+2,mood==='down'?2:-3,10.9,13.8,'@eye');e(dx+6,mood==='down'?-2:-8,3.8,4.2,'#fff');e(dx-1,3,1.6,1.6,'#ffedac')}
 line('M'+pt(dx-11,-25+(j===1&&mood==='hmm'?-6:0))+' q10 -6 19 -1','#47516b',3.75)}
 p('M-6 20 Q-5 -9 12 -11 Q33 -11 34 19 Q34 34 14 34 Q-6 34 -6 20Z','#232338');e(6,1,6,4,'#626277',1,-32);
 if(mood==='hmm')e(19,46,6,5,'#443249');else if(mood==='yay'){p('M-1 42 Q15 49 34 40 Q19 71 -1 42Z','#4c2945');p('M7 49 Q17 44 26 49 Q17 60 7 49Z','#fa8780')}else line('M3 42 Q16 53 28 41','#4a3245',3.2);
 leaf(-65,-61,15,39,-57,'#427153','#a7bd54');leaf(-65,-63,14,37,7,'#487951','#b9d361');flower(-68,-58,11,'@bud');end();
 if(mood==='book'){g(3,115,.81,6);p('M-88 -42 L-4 -27 L79 -49 L87 32 L3 49 L-83 38Z','#1b3c5c',stroke('#c58549',5));line('M-3 -24 V46','#efd38c',3);star(42,-1,17);end();for(let j of [-1,1])e(j*64,113,17,22,'@fur',1,j*34,stroke('#435971',3))}
 end()
}
function ribbonBook(x,y,z,ang=0){
 g(x,y,z,ang);glow(0,45,460,'shade',.98,.57);
 p('M-355 -161 Q-184 -209 -5 -164 Q163 -220 351 -167 L378 193 Q193 156 0 211 Q-189 171 -373 192Z','@cover',stroke('#112c43',9));
 p('M126 135 L207 145 L215 225 L178 208 L140 234Z','@scarf');
 for(let j of [-1,1]){g(0,0,j,0,'',1);p('M1 -152 Q142 -207 340 -163 L366 177 Q186 152 1 196Z','#c9965c',stroke('#a87743',3));
 p('M1 -154 Q142 -218 340 -173 L362 165 Q186 142 1 191Z','#fae2a6',stroke('#ab794e',2));
 p('M0 -157 Q153 -219 335 -178 L355 154 Q160 137 0 181Z','@paperL',stroke('#e2ba74',2));
 line('M20 -147 Q155 -201 321 -164 L337 138 Q159 118 20 164Z','#c09458',2.7,.68);line('M28 -143 Q165 -191 314 -157','#c09458',1.5,.5);
 for(let [a,b] of [[41,-136],[300,-143],[313,116],[44,136]])star(a,b,7,'#b6854c');
 line('M3 -153 Q-2 1 3 179','#ad7b4b',2.2,.54);end()}
}
function daisy(x,y,k){g(x,y,k);line('M4 0 Q16 -33 -4 -69','#2c7061',7);leaf(6,-24,21,49,-59,'#2c8067','#78a65c');leaf(9,-41,19,39,48,'#307661','#6ca44c');for(let i=0;i<9;i++)e(-5+16*sin(i*.698),-76-16*cos(i*.698),8,16,'#fffdf0',1,i*40,stroke('#deb982',1.5));e(-5,-76,12,12,'#ef9c39');e(-8,-80,7,6,'#ffd367');p('M-30 -15 H33 L23 21 H-20Z','@woodL');box(-35,-17,72,11,3,'#aa5138');end()}
function tray(x,y,k,wave=false,empty=false){g(x,y,k);glow(0,30,394,'shade',1,.31);box(-307,-90,614,202,75,'#50343b',stroke('#3b3946',5));box(-304,-99,608,195,73,'@gold',stroke('#5d4241',4));box(-289,-84,578,162,61,'@water',stroke('#64494b',4));
 if(!empty){let name='surface'+prefix++;add('<defs><clipPath id="'+name+'"><rect x="-287" y="-83" width="574" height="160" rx="60"/></clipPath></defs>');g(0,0,1,0,'clip-path="url(#'+name+')"');
 if(wave){let id='ripples'+prefix++;add('<defs><filter id="'+id+'" x="-30%" y="-50%" width="160%" height="200%"><feTurbulence type="turbulence" baseFrequency=".004 .047" numOctaves="2" seed="9" result="waves"/><feDisplacementMap in="SourceGraphic" in2="waves" scale="45" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="3.8"/></filter></defs>');g(0,0,1,0,'filter="url(#'+id+')"')}
 g(0,-76,1,0,op(.91),-.357);arch(0,0,1,'wood');end();if(wave)end();box(-290,-84,580,162,3,'#3784ab',op(.18));end()}
 for(let j of [-1,1]){g(0,0,j,0,'',1);p('M-225 -73 L-173 -73 L-255 47 Q-276 42 -276 4Z','#cefafa',op(.26));line('M-198 -77 H-218 Q-271 -75 -280 -34','#fff3c2',3.2,.85);box(-338,-22,43,47,14,'none',stroke('#e3ae58',11));end()}
 if(wave){for(let i=0;i<8;i++){let x=R(-155,120),y=R(-62,50);line('M'+pt(x-100,y)+' q46 -13 92 0 t101 -3','#d0ffff',R(2,5),.72)}for(let j of [-1,1])for(let i=0;i<3;i++)e(96*j,26*j,40+i*20,7+i*6,'none',.72,0,stroke('#d1f8e7',2))}
 else{line('M-238 46 h65 M184 34 h65 M-258 34 h33','#dcffff',3,.63);star(242,-45,9)}end()}
export function scene(id,animatedPlate=false){
 live=animatedPlate;
 if(id===14)return cover();
 prefix=0;const sunset=id===11;S='<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="900" viewBox="0 0 1000 600">';defs(sunset);
 if([3,5,9].includes(id))g(0,0,1,0,'filter="url(#soft)"');
 forest(sunset,[1,2,3,11].includes(id)?id:0);
 if([3,5,9].includes(id))end();
 if([1,2].includes(id)){glow(529,248,520,'light',.38,.8);glow(755,80,373,'aura',.32)}
 if(id===5)box(0,0,1000,600,0,'#513292',op(.26));
 if(id===15)followLight();
 else if(id===16){box(0,0,1000,600,0,'#10264a',op(.42));foreground(.82);tia(157,430,.94,-9,'look');}
 else if(id===4){arch(564,472,1.04);lamp(818,465,.52);foreground(.87);tia(206,413,.94,-12,'hmm')}
 else stage(id);
 add('</svg>');return S
}
// Additional books share Tia, the brush palette, and the same drawing coordinates.
export function chapter(draw,id){
 live=false;prefix=0;seed=8021+id*111;
 S='<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="900" viewBox="0 0 1000 600">';
 defs(false);
 draw(id,{add,g,end,op,stroke,p,line,e,box,txt,grad,glow,star,moon,leaf,spray,shrub,flower,fireflies,woodGrain,butterfly,tia,ribbonBook,magnifier,crystal,seed:value=>{seed=value},R,pick,rnd,pt,n});
 add('</svg>');return S;
}
function evidenceMap(x,y,scale=1,a=-10){g(x,y,scale,a);glow(0,20,171,'shade',.79,.68);
 p('M-144 -60 L-45 -99 L45 -72 L135 -98 L148 58 L42 88 L-48 68 L-133 99Z','@paper',stroke('#af714b',5));p('M-45 -98 L45 -71 L42 88 L-48 68Z','#e3b877',op(.45));line('M-46 -96 L-48 65 M45 -71 L42 85','#aa825a',2,.5);
 for(let [x,y] of [[-109,-13],[-88,-41],[15,23],[108,4],[-5,-57]]){p('M'+pt(x,y-16)+'l-13 27 h26Z','#45736a');line('M'+pt(x,y+4)+'v16','#775640',3)}
 line('M-95 60Q-11 68 -69 1 Q-98 -30 -5 -16 T64 -20','#b6533f',5.2);line('M-95 60Q-11 68 -69 1 Q-98 -30 -5 -16 T64 -20','#ffe6bd',5.6,.39);
 e(-95,59,8,8,'#be4748');e(77,-33,35,35,'#1c4756',1,0,stroke('#db9d48',4));txt(77,-15,'?',53,'#ffe4a3','Georgia',700);
 end()}
function picnic(x,y,k){g(x,y,k);glow(0,8,145,'shade',.7,.27);
 line('M-64 -68 C-66 -163 65 -169 66 -65','#532f33',14);line('M-64 -68 C-66 -163 65 -169 66 -65','#d58a42',8);
 p('M-89 -71 L-72 -2 Q-1 11 72 -2 L89 -71Z','@woodL',stroke('#683e39',4));for(let j=-4;j<=4;j++)line('M'+pt(j*18,-68)+' L'+pt(j*15,-1),'#ffc56d',3,.77);
 for(let j of [-20,-39,-58])line('M'+pt(-75+(j+20)/5,j)+'q82 9 155 0','#743739',3,.59);
 e(-39,-83,25,23,'#ca4d42');leaf(-37,-104,13,31,53,'#8ba34a');e(18,-90,46,18,'#ffa355',1,-31);
 box(-95,-80,190,20,8,'@gold',stroke('#6a3a31',4));p('M-78 -76 L-21 -82 L22 -63 L-36 -32Z','#fff0c0');for(let i=0;i<4;i++)line('M'+pt(-72+14*i,-74)+'l34 31','#d9675a',6,.84);end()}
function guide(){
 ribbonBook(501,305,1.14,-3);
 txt(-169,-100,'A real daisy',29,'#324e52');txt(170,-100,'A magic star',29,'#324e52');
 for(let j of [-1,1]){g(169*j,0);box(-113,37,226,83,23,'@water',stroke('#286471',3));line('M-93 49 H-43 M65 102 H90','#d9fff4',3);
 if(j===-1){g(0,54,1,0,op(.81),-.56);daisy(0,0,.91);end();daisy(0,14,.96)}
 else{glow(0,-27,94,'aura');star(0,-29,47,'#c16a33',5,.5);star(0,-30,42,'@gold',5,.5);star(-55,-45,8,'#d5923d');star(46,-5,8,'#bd774a');star(35,-65,5,'#bd774a');line('M-49 83 h50 m16 0 h28','#ccffff',2.4)}end()}
 end();foreground(.57);tia(894,498,.67,12,'hmm',-1);
}
function invite(){
 p('M520 414 Q355 364 257 385 Q297 415 501 461Z','#cfba84');p('M501 435 Q784 370 873 404 Q739 405 561 468Z','#dec388');
 g(588,75,1.1,4);glow(0,398,225,'shade',.78,.25);
 box(-21,7,42,406,7,'@wood',stroke('#5f3d38',5));line('M-12 14 V405','#ecae63',3,.67);e(0,8,22,9,'#d4934c',1,0,stroke('#603939',4));
 for(let j=0;j<3;j++){let d=j===1?-1:1;g(0,45+j*51,d,j===1?5:-4,'',1);p('M-127 -22 H101 L146 0 L101 25 H-127Z','@woodL',stroke('#522d31',4));woodGrain(-116,-20,204,45);line('M-122 -18 H93 L134 0','#ffe18c',2,.7);
 for(let q of [-98,74])e(q,0,5,5,'#583c32');if(j===0){e(0,0,12,12,'#ffe297');for(let t=0;t<8;t++)star(17*cos(t*PI/4),17*sin(t*PI/4),2.6)}
 if(j===1){g(0,0,-1,0,'',1);moon(0,0,17);end()}if(j===2)star(0,0,20,'#ffe7a4',5,.5);end()}
 g(0,261,1,-13);box(-98,-65,196,126,7,'@paper',stroke('#91543d',4));p('M-95 57 L-12 -12 Q4 -23 17 -9 L96 58Z','#eac28d');p('M-98 -61 L-11 11 Q2 20 15 10 L98 -61Z','#fff4ca',stroke('#c48658',3));
 e(3,12,24,24,'#ad4645',1,9,stroke('#863f44',3));e(2,10,18,18,'#d9534b');butterfly(3,12,.52,0,'gold',false);e(0,-51,7,7,'@gold',1,0,stroke('#654034',2));end();end();
 foreground(.92);picnic(797,546,.94);tia(263,361,1.18,-7,'book');butterfly(372,148,.78,-26)
}
function forks(){
 for(let [x,y] of [[221,363],[495,353],[766,365]]){p('M'+pt(x-43,y-6)+' Q'+pt(x-48,422)+' 322 604 H675 Q'+pt(x+84,418)+' '+pt(x+38,y-5)+'Z','@road')}
 for(let [x,y,sym] of [[220,368,'sun'],[494,349,'moon'],[766,365,'star']]){arch(x,y,.60,'open',sym);
 g(x,y-221,1);e(0,0,39,39,'#243b51',1,0,stroke('#fbd296',4));if(sym==='moon')moon(0,0,26);else if(sym==='star')star(0,0,26,'#ffea91',5,.48);else{e(0,0,13,13,'#ffd46d');for(let i=0;i<10;i++){let a=i*PI/5;line('M'+pt(cos(a)*18,sin(a)*18)+' L'+pt(cos(a)*26,sin(a)*26),'#ffdd7d',4)}}end()}
 foreground(.76);evidenceMap(278,467,1.04,-7);tia(826,446,.78,9,'look',-1)
}
function dotted(d,c='#ffefae',w=3){p(d,'none',stroke(c,w)+' stroke-dasharray="4 10"')}
function arcMotion(x,y,k,which,c='#fff2b4'){
 g(x,y,k);if(which===0){dotted('M-54 36 Q-69 -19 26 -43',c,4);p('M14 -50 L41 -47 L21 -29Z',c)}
 if(which===1){dotted('M-39 34 C-137 -63 84 -80 59 -4 Q42 51 -27 12',c,4);p('M-11 6 L-43 1 L-23 25Z',c)}
 if(which===2){dotted('M-51 -52 Q-48 26 35 39',c,4);p('M26 25 L52 41 L26 52Z',c)}
 end()
}
function dance(){
 box(0,0,1000,600,0,'#072046',op(.47));g(508,270,1,-3);
 for(let r=0;r<2;r++){g(0,r*198-95);for(let i=0;i<3;i++){
  g((i-1)*237,0);glow(0,0,127,'bloom',.22);e(0,0,104,80,'#142c52',.8,0,stroke('#afd7c4',1.6));arcMotion(0,0,1.15,i);
  for(let j of [-1,0,1]){let x=[23,13,32][i]+j*42, y=[3,-9,-19][i]+j*12;butterfly(x,y,j?.54:.7,[24,-15,-31][i]+j*20)}
  if(i<2){line('M112 0 h13 m-7 -7 l7 7 -7 7','#ffe9ad',3)}
  if(!r)txt(0,-93,['Rise','Circle','Dip'][i],27,'#ffe9b1','Georgia',700);end()
 }end()}end();foreground(.54);tia(125,491,.78,-9,'hmm');butterfly(884,469,1.86,16)
}
function magnifier(x,y,k,a){g(x,y,k,a);glow(0,30,110,'shade',.8,.95);box(-14,42,28,119,9,'@woodL',stroke('#603e39',4));for(let t of [58,72,139])box(-16,t,32,10,3,'@gold',stroke('#78432c',2));e(0,0,62,62,'#8ad6db',.73);e(0,0,63,63,'none',1,0,stroke('#604040',14));e(0,0,63,63,'none',1,0,stroke('#edbb66',8));line('M-44 8 A44 44 0 0 1 -7 -43','#fff4c9',6,.91);star(-25,-24,7,'#fffcde');end()}
function desk(){
 arch(645,366,.77);tia(280,268,1.04,-11,'look');
 p('M45 359 H949 L1045 585 H-30Z','@wood',stroke('#543237',6));for(let i=1;i<=4;i++)line('M0 '+(358+55*i)+'H1000','#633438',4,.8);woodGrain(0,363,915,204);
 tray(715,455,.67,false,true);
 ribbonBook(287,466,.51,-6);
 for(let i=0;i<3;i++){arcMotion(-170,83*i-93,.45,i,'#906340');butterfly(-140,83*i-97,.65,-16,'blue',false)}
 moon(161,-62,32,'#86553a');for(let i=0;i<4;i++)line('M83 '+(10+i*24)+'h161','#b57953',5,.72);end();
 magnifier(459,401,.85,-26);foreground(.49)
}
function reflection(wobbly){
 arch(496,337,.76);lamp(716,326,.4);foreground(.72);
 tray(496,466,1.04,wobbly);tia(144,392,.79,wobbly?13:6,wobbly?'hmm':'down');
 if(wobbly){for(let i=0;i<3;i++)line('M'+pt(259+i*16,380-i*4)+' q-1 -18 -16 -22','#ffedbe',3,.89)}
}
function caseNotes(){
 arch(739,361,.74);box(0,0,1000,600,0,'#0b3a4f',op(.35));
 ribbonBook(422,323,1.06,-8);
 txt(-172,-94,'The dance',28,'#3e4c50');txt(175,-94,'In the water',28,'#3e4c50');
 for(let j=0;j<2;j++){for(let i=0;i<3;i++){let x=-255+i*83,y=-28+j*96;arcMotion(x,y,.39,i,'#995535');butterfly(x+10,y,.71,[-25,19,-9][i],'blue',false)}}
 g(174,85,.43);arch(0,0,1,'wood');end();line('M78 105 q21 -5 45 0 t45 0 t45 0 t45 0','#3d8698',3);
 for(let i of [-1,1]){line('M'+(i*161-48)+' 128 h96','#bf8951',1.6);star(i*161,128,6,'#9d5b43')}
 end();foreground(.49);tia(845,417,.94,11,'look',-1)
}
function fern(x,y,k){
 g(x,y,k);p('M-96 198 Q-94 64 -31 36 H33 Q108 47 120 202Z','@cover',stroke('#274552',4));p('M-42 39 Q-2 98 46 40 L55 111 L-43 113Z','#f9d79a');e(0,-21,82,104,'#553342');e(6,-17,62,73,'#b9684c');e(10,-18,60,69,'#c8815d');
 p('M-59 -32 Q-15 -22 32 -68 Q40 -42 68 -27 L65 -92 Q-30 -121 -59 -32Z','#452e39');
 for(let j of [-1,1]){e(9+27*j,-9,6,9,'#31253c');e(11+27*j,-12,2,2,'#fff5c5');line('M'+pt(1+27*j,-23)+'q8 -6 16 -2','#48303b',3.4);glow(10+34*j,9,18,'cheek',.68,.52)}
 line('M4 21 q10 9 21 -1','#6d3337',3.3);g(-3,-77,1,-6);p('M-85 4 L-52 -65 Q-41 -95 40 -73 L80 3Z','@gold',stroke('#763e32',4));box(-72,-21,144,20,6,'#38735c');e(0,0,120,20,'@gold',1,0,stroke('#72422c',4));leaf(-58,-10,20,71,-30,'#285b55','#97c76c');leaf(-60,-7,19,42,19,'#367659','#c0bf67');flower(-60,-6,14,'@bud');end();end()
}
function mechanism(mode){
 arch(259,418,.855,mode);glow(322,287,197,'aura',.4);
 fern(837,223,1.03);g(640,387,1.57);lamp(0,0,1,mode!=='wood');end();
 // Three real, equally weighted, labelled controls on one walnut console.
 g(625,464,.94,-3);box(-314,-97,628,208,33,'#493142',stroke('#37293c',6));box(-314,-106,628,200,29,'@wood',stroke('#e1a257',6));box(-304,-96,608,181,25,'none',stroke('#e7b869',2));
 for(let i=0;i<3;i++){g(-196+i*196,-31);
 e(0,0,50,50,'#25354d',1,0,stroke('#d99650',7));if(i===0){for(let j=0;j<6;j++){let a=PI*j/3; e(cos(a)*29,sin(a)*29,9,9,['#f25a71','#ffd363','#87cd77','#42e1e0','#57a0ff','#db7aff'][j])}e(0,0,13,13,'@gold')}
 if(i===1){for(let j=0;j<8;j++){let a=PI+j*PI/7;line('M'+pt(32*cos(a),32*sin(a))+' L'+pt(41*cos(a),41*sin(a)),'#ffd479',3.7)}line('M0 10 L23 -16','#eb8954',6); e(0,10,9,9,'@gold')}
 if(i===2){for(let j=-2;j<=2;j++)box(-30,j*12-5,60,9,2,j===0?'#ffeab0':'@gold');}
 box(-84,57,168,42,12,'#fee3aa');txt(0,86,['COLOR','SPEED','SHUTTER'][i],25,'#482e38','Trebuchet MS');end()
 }end();foreground(.37);tia(154,477,.72,-15,'look')
}
function crystal(x,y,k,a){g(x,y,k,a);glow(0,-24,108,'bloom',.99);p('M-53 -51 L-23 -83 L25 -86 L55 -48 L38 -7 L2 11 L-32 -2Z','@gem',stroke('#ecfff2',3));p('M-53 -51 L-17 -41 L2 11 L-32 -2Z','#5baeb8',op(.68));p('M-23 -83 L-17 -41 L25 -86 L-2 -89Z','#e8fffa');p('M-17 -41 L25 -86 L25 -38 L2 11Z','#d1f9ff',op(.78));p('M55 -48 L25 -38 L2 11 L38 -7Z','#827bcc',op(.72));line('M-53 -51 L-17 -41 L25 -38 L55 -48 M-17 -41 L2 11 L25 -38','#fbffff',2,.83);star(-24,-69,17,'#fff4b5');star(31,-47,8,'#fcffff');end()}
function garden(){
 glow(526,215,440,'light',1,.85);
 p('M34 340 Q200 192 464 331 Q670 221 971 292 V435 H20Z','#7eb786',op(.74));
 for(let i=0;i<33;i++){let x=R(110,891);e(x,330-45*Math.abs(x-500)/400,R(31,83),R(25,52),pick(['#779d66','#699c72','#80a96c']),.78)}
 p('M80 364 Q274 302 501 356 Q690 324 968 314 L963 463 H49Z','#abcd76');
 for(let j of [-1,1]){g(j===1?0:1000,0,j,0,'',1);for(let i=0;i<16;i++){
   const x=R(138,350),bottom=R(347,395),top=R(163,298)+(x-160)*.2;
   line('M'+pt(x,bottom)+' Q'+pt(x-28,(top+bottom)/2)+' '+pt(x,top),'#40795a',3.3);
   for(let t=0;t<5;t++){leaf(x-6,bottom-18-t*14,13,43,t%2?49:-56,'#4f925d','#9fc766')}
   if(i%2)for(let t=0;t<6;t++){flower(x+sin(2*t)*8,top+9*t,6+t*.8,i%3?'#c082cc':'#f48c70',t*16)}
   else flower(x,top,13,'#fff2be');
 }end()}
 for(let i=0;i<142;i++){let x=R(115,884),y=R(305,403);e(x,y,2.7,1.7,pick(['#ffdc87','#fff5c6','#ffeade','#60936c']),.95)}
 for(let i=0;i<3;i++){let x=R(594,806);p('M'+pt(x,0)+'l51 0 -242 419 -90 0Z','#fff7bf','filter="url(#haze)" '+op(.2))}
 glow(519,261,290,'light',.75,.85);
 for(let h of [0,1]){g(h?1000:0,0,h?-1:1,0,'',1);p('M-20 12 Q90 63 119 181 V550 H-9Z','@wood',stroke('#573541',5));for(let i=0;i<4;i++)line('M'+pt(20+i*28,49+i*35)+'V499','#613c36',5);line('M0 139 L116 240 M-10 330 L112 421','#e6a257',18);box(89,293,43,26,5,'@gold');end()}
 for(let i=0;i<80;i++){let x=R(130,861),y=R(346,475);if(x>633&&y>370)continue;flower(x,y,R(3,8),pick(['@bud','#ffeead','#fff6da','#ab82ed']),R(-40,40))}
 p('M387 416 L739 394 L918 518 L449 540Z','#fff0c4',stroke('#fcdd9e',5));
 for(let i=0;i<7;i++)line('M'+pt(414+i*49,415-i*3)+' L'+pt(477+i*68,540-i*3),'#da5652',18,.56);
 for(let i=0;i<4;i++)line('M'+pt(411+i*14,434+i*30)+' l'+n(363+i*29)+' -22','#e85f58',12,.53);
 picnic(711,433,.93);for(let [x,y,k] of [[346,465,.78],[475,489,1.14],[585,500,.68]]){g(x,y,k);glow(0,27,114,'shade',.62,.2);box(-62,-42,124,71,16,'@stone');e(0,-42,68,15,'#e9dfa9',1,0,stroke('#c29250',3));crystal(-3,-50,.93,R(-14,13));end()}
 foreground(.68);tia(157,405,.96,-8,'yay');line('M825 577 Q753 499 831 413','#367755',9);leaf(805,507,29,77,-45,'#2e825e','#91b05c');flower(830,415,29,'@bud');butterfly(827,362,1.24,-22,'gold');fireflies(32,330)
}
function stage(id){switch(id){case 1:invite();break;case 2:forks();break;case 3:guide();break;case 5:dance();break;case 6:desk();break;case 7:case 8:reflection(id===7);break;case 9:caseNotes();break;case 10:case 12:case 13:mechanism(id===12?'purple':id===13?'wood':'blue');break;case 11:garden();break;default:throw Error('Unknown frame')}}

// The title plate has space for live lettering on the left; the reveal is composed from the same gate.
function cover(){
 prefix=0;seed=410;
 S='<svg xmlns="http://www.w3.org/2000/svg" width="2200" height="1375" viewBox="0 0 1000 625">';defs(false);
 add('<defs>');
 grad('veil',['#081b30','#102b49','#123552/.97','#12445c/.7','#21475c/0'],'0','0','.715','0');
 grad('nightfall',['#06162a/.5','#061831/0','#143557/0','#07152b/.84']);
 grad('ray',['#fff9b5/.82','#bdfdd1/.18','#88d8e6/0']);
 add('</defs>');
 box(0,0,1000,625,0,'#0e2b49');
 g(101,-10,.97,0,'',1.08);forest(false,7);end();
 box(0,0,1000,625,0,'#164584',op(.34));
 glow(702,180,355,'bloom',.72);glow(649,236,255,'light',.43);
 for(let i=0;i<9;i++){let x=R(568,920);p('M'+pt(x,0)+'l'+pt(R(12,63),0)+' -295 538 -86 0Z','@ray',op(R(.08,.38))+' filter="url(#soft)"')}
 g(0,0,1,0,'filter="url(#soft)"');arch(766,402,.837);end();
 arch(766,402,.837);
 glow(781,240,162,'ice',.2);
 lamp(939,412,.42);box(0,0,1000,625,0,'@veil');box(0,0,1000,625,0,'@nightfall');
 // A painted frame of curling branches and bell-shaped flowers
 for(let side of [1,-1]){g(side===1?0:1000,0,side,0,'',1);
 p('M-24 -20 H476 Q381 5 328 26 C243 74 230 28 148 91 Q66 154 30 267 Q11 364 -18 387Z','#091f35');
 p('M-15 5 Q33 118 14 189 Q13 86 178 56 Q36 105 29 295 Q6 364 -26 385Z','#14374b');
 line('M-2 220 Q29 86 101 75 T319 13','#2a6572',3,.61);
 for(let i=0;i<30;i++){let t=R(0,1),x=10+306*t,y=9+102*(1-t)**3+R(-6,6);leaf(x,y,R(12,34),R(22,67),R(102,186),'#12394b',pick(['#1d5763','#216269','#1b4f67']))}
 for(let i=0;i<12;i++){let x=R(7,138),y=12+83*(1-x/270)**3;let k=R(25,130);line('M'+pt(x,y)+'q-12 30 0 '+n(k),'#478579',1.1,.76);for(let j=0;j<k;j+=20)leaf(x-5,y+j,6,18,j%40?155:220,'#245961','#539171')}
 p('M-20 336 Q39 445 97 467 Q183 527 293 580 L436 647 H-20Z','#0c223a');
 for(let i=0;i<29;i++){let x=R(0,330),y=446+173*Math.sqrt(x/345)+R(-6,32);shrub(x,y,R(27,73),'#155062','#286d66')}
 for(let i=0;i<12;i++){let x=R(0,294),y=481+143*(x/290);spray(x,y,R(50,119),R(-15,49),'#235c67',pick(['#57a285','#64b696','#437e81']))}
 for(let i=0;i<33;i++){let x=R(0,399),y=459+182*Math.sqrt(x/411)+R(-28,44);if(i%3===0)glow(x,y,36,'aura',.32);flower(x,y,R(3.1,10.7),pick(['@bud','#ffbab0','#f0a65c','#f58785','#e8beff']),R(-25,32))}
 for(let i=0;i<20;i++){let x=R(0,386);leaf(x,643,R(20,53),R(44,127),R(-30,69),'#0c2138','#12394b')}
 end()}
 for(let i=0;i<70;i++){const x=R(8,997),y=R(26,608);if(x>82&&x<465&&y>84&&y<535)continue;let r=R(.4,2);glow(x,y,9*r,'aura',.44);e(x,y,r,r,'#fff3b7',.88);if(i%4===0)star(x,y,r*3.9)}
 glow(688,439,270,'ice',.41,.85);glow(707,541,245,'shade',.94,.3);
 // Tia holds a polished lens, glancing toward the case title.
 tia(731,359,1.29,7,'look',-1);
 g(545,372,.98,-34);box(-12,50,24,118,9,'@woodL',stroke('#552f37',4));for(let t of [68,78,145])box(-16,t,32,9,3,'@gold');
 e(0,0,65,65,'#50dfe9',.16);e(0,0,63,63,'none',1,0,stroke('#48333d',15));e(0,0,63,63,'none',1,0,stroke('@gold',10));line('M-44 -6 A46 46 0 0 1 -7 -47','#cefcff',4,.81);star(-25,-41,6,'#fffcdc');end();
 e(609,473,25,20,'@fur',1,-24,stroke('#344562',3.7));
 for(let j=0;j<3;j++)line('M'+pt(594+j*7,472-j*4)+'l4 5','#637991',1.8,.8);
 butterfly(547,377,.94,14);butterfly(524,212,.63,-18);butterfly(917,269,.72,33);
 glow(905,539,86,'ice',.43);
 for(let [x,y,k,a] of [[906,550,.77,14],[955,564,.48,-16],[870,567,.47,-23],[64,523,.43,-8]])crystal(x,y,k,a);
 for(let side of [1,-1]){g(side===1?0:1000,628,side,0,'',1);for(let i=0;i<20;i++){let x=R(-7,235);shrub(x,10,R(20,67),'#10314a','#185663');if(i%3===0)flower(x,-R(7,44),R(4,8),'@bud')}end()}
 add('</svg>');return S;
}
function followLight(){
 // The light stops at the casebook. The same patch of gate reappears behind it.
 arch(452,406,.91);lamp(835,433,.88);tray(474,516,.66);foreground(.62);
 const name='patchGate';
 add('<defs><clipPath id="'+name+'"><path d="M380 143 L463 155 L445 267 L363 255Z"/></clipPath></defs>');
 g(0,0,1,0,'clip-path="url(#patchGate)"');g(452,406,.91);door();end();end();
 e(825,360,41,35,'#8deaff',.22);p('M827 352 L585 208 L558 364 L821 371Z','#65deff',op(.42)+' filter="url(#soft)"');
 p('M828 355 L585 221 L562 350 L828 366Z','#b6f6ff',op(.38));
 for(let i=0;i<60;i++){let t=R(0,1),x=825-240*t,y=361-74*t+R(-53,46)*t;e(x,y,R(.7,2),R(1,2),'#d2ffff',R(.42,1))}
 tia(299,380,1.05,-7,'hmm');
 g(522,287,.96,8);box(-69,-87,140,177,11,'#112843',stroke('#172939',4));box(-65,-83,132,172,9,'@cover',stroke('#ce8c48',4));box(-56,-72,113,151,8,'none',stroke('#e7b869',2));line('M-48 -73 V77','#bd944f',2);
 for(let [x,y,k,a] of [[-14,-37,.66,-16],[21,5,.77,18],[-15,39,.65,-22]])butterfly(x,y,k,a);
 end();line('M372 470 Q430 436 453 355','#38546b',39);line('M372 470 Q430 436 453 355','#a8bdc7',31);e(457,352,25,21,'@fur',1,-23,stroke('#394e68',3));
}
