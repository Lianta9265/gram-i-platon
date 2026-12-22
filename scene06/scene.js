'use strict';
const finale6=(()=>{
 const img=name=>{let im=new Image();im.src='scene06/'+name;im.decode().catch(()=>{});return im};
 const map=img('sources/Спряжение.png'),table=img('sources/Окончания.png'),empty=img('empty.svg'),jaw=img('beak.webp');
 const ready=im=>im.complete&&im.naturalWidth>0;
 let n,u,t;
 const age=(i,a=0)=>n===i?u-a:n<i?-100:100;
 const ramp=(i,a=0,d=.45)=>ease(age(i,a)/d);
 const during=(i,a,b,d=.38)=>ramp(i,a,d)*(1-ramp(i,b,d));
 function part(im,x,y,w,h,a=1){
  if(a<=0||!ready(im))return;
  g.save();g.globalAlpha*=clamp(a);g.drawImage(im,x*2,y*2,w*2,h*2,x,y,w,h);g.restore()
 }
 function reveal(x,y,w,h,i,a,d=.44){
  const p=ramp(i,a,d);
  if(p>0)part(map,x,y,w,h,p)
 }
 function spot(x,y,c,r=15){
  g.save();glow(c,18);disk(x,y,r,c+'45');star(x,y,r*.96,white);g.restore()
 }
 function rim(x,y,w,h,r,c,k){
  fade4(k,()=>{glow(c,14);rect(x,y,w,h,r,c+'12',c,3.3)})
 }
 // The colored paths are the actual pixels of the approved chart.
 function trace(x,y,w,h,p,dir,c,dx=0){
  p=clamp(p);if(!p)return;
  const horizontal=dir==='l'||dir==='r',a=dir==='l'?x+w*(1-p):x,b=dir==='u'?y+h*(1-p):y;
  part(map,a,b,horizontal?w*p:w,horizontal?h:h*p);
  if(p<1)spot(horizontal?(dir==='l'?a:x+w*p):x+w/2+dx,horizontal?y+h/2:(dir==='u'?b:y+h*p),c,11)
 }
 function chart(){
  if(n>16){part(map,0,0,1920,1080);return}
  g.save();g.globalAlpha*=1-ramp(4,3.15,.6);
  reveal(460,66,1000,67,1,2.92,.66);
  reveal(320,134,1280,43,2,.13,.86);
  reveal(383,178,682,47,2,4.8,.7);
  reveal(1065,178,491,47,2,7.03,.44);
  fade4(during(2,7.23,8.9),()=>{
   const z=ramp(2,7.25,.95);glow(mint,12);ln(1076,222,1076+420*z,222,mint,4);if(z<1)star(1076+420*z,222,11,white)
  });
  g.restore();
  g.save();g.globalAlpha*=1-ramp(6,3.1,.44);
  reveal(90,229,1756,73,3,.53,.71);
  g.restore();
  reveal(693,318,535,119,4,1.95,.6);
  trace(593,350,101,50,ramp(4,5.11,.82),'l',mint);
  trace(916,437,88,71,ramp(4,5.86,.85),'d',gold);
  rim(614,356,76,38,18,mint,during(5,.45,1.8)+during(6,0,3.09));
  if(n===6&&u>1.15&&u<3.65)spot(mix(694,593,ease((u-1.15)/2.5)),375,mint);
  if(n>=6){
   g.save();g.globalAlpha*=(1-ramp(7,0,.7)+ramp(11,2.64,.8))*(1-ramp(13,0,.65));
   reveal(72,305,521,114,6,2.58,.58);
   const p=ramp(6,4.23,1.3);
   if(p)part(map,72,419,521,579*p);g.restore()
  }
  rim(922,448,76,38,18,gold,during(7,1.34,3)+during(8,.1,3.72));
  reveal(691,495,390,144,8,2.94,.5);
  // Reveal the little prefix from the edge, keeping its original silhouette.
  let peek=ramp(8,3.97,1.04);
  if(peek){part(map,1081,494,148*peek,149);if(peek<1)spot(1081+148*peek,565,gold,12)}
  rim(696,510,528,128,26,gold,during(9,.4,3.37));
  trace(916,639,88,65,ramp(10,0,.73),'d',mint);
  reveal(724,704,474,82,10,.78,.5);
  trace(939,786,42,54,ramp(10,2.1,.68),'d',mint);
  reveal(692,840,535,130,10,2.85,.61);
  trace(612,880,82,48,ramp(10,4.33,.77),'l',mint);
  trace(593,880,19,48,ramp(12,2.63,.56),'l',mint);
  trace(1227,881,85,45,ramp(10,5.04,.78),'r',gold);
  rim(696,842,528,122,28,gold,during(11,.1,1.8));
  rim(614,885,76,38,18,mint,during(11,1.97,3.1)+during(12,.11,3.17));
  if(n===12){
   let p=ramp(12,.56,2.71);
   if(p>0&&p<1){glow(mint,13);ln(696,904,696-p*102,904,'#d2fff5',4);spot(696-p*102,904,mint,14);glow('transparent',0)}
   rim(78,310,513,680,30,mint,during(12,3.14,5.43))
  }
  rim(1231,887,76,38,18,gold,during(13,.72,2.86));
  trace(1227,550,85,46,ramp(13,1.85,.84),'r',gold);
  trace(1305,596,9,142,ramp(14,.08,1.05),'d',gold);
  trace(1305,738,9,143,ramp(14,.08,1.05),'u',gold);
  trace(1314,721,13,35,ramp(14,1.11,.35),'r',gold);
  if(n===14&&u>1.07&&u<2.04)spot(1309,738,gold,16*Math.sin(pi*(u-1.07)/.97));
  reveal(1327,304,523,117,14,1.52,.58);
  if(n>=14){
   for(let [x,w] of [[1327,17],[1828,22]])reveal(x,421,w,549,14,1.52,.65);
   reveal(1327,970,523,26,14,1.52,.65)
  }
  reveal(1344,421,484,65,15,.13,.54);
  reveal(1344,486,484,46,15,3.06,.6);
  // The second formula is visual only. No further dialogue is synthesized.
  const extra=[[532,40,1.02],[572,42,2.31],[614,54,4.4],[668,69,6.02],[737,48,7.32],[785,31,8.65],[816,37,9.65],[853,34,10.98],[887,34,12.29],[921,49,13.68]];
  for(let [top,h,a] of extra)reveal(1344,top,484,h,16,a,.46);
  rim(1345,426,481,238,20,mint,during(16,4.85,5.53));
  rim(1345,679,481,289,20,lilac,during(16,14.14,14.9));
  if(n===16)part(map,52,52,1816,976,ramp(16,16.40,.53))
 }
 function link(x,y,y2,c,p,side){
  if(p<=0||p>=1)return;
  fade4(Math.min(1,Math.sin(pi*p)*2.6),()=>{
   const edge=x+side*(side<0?392:300),start=x+side*167;
   const f=ease(p*1.53),dest=mix(y,y2,f);
   glow(c,12);ln(start,y,edge,y,c,3.7);ln(edge,y,edge,dest,c,3.7);
   if(f>.98)ln(edge,y2,start,y2,c,3.7);
   spot(edge,dest,c,12);
   rim(x-171,y-28,342,55,18,c,.91);rim(x-183,y2-28,366,55,18,c,ease((f-.6)/.4))
  })
 }
 function largeTable(){
  part(empty,0,0,1920,1080);
  const start=u-6.57;
  part(table,80,68,1760,108,ease(start/.4));
  part(table,80,176,405,540,ease((start-.3)/.55));
  part(table,80,787,405,190,ease((start-.6)/.53));
  for(let i=0;i<2;i++){
   const k=start-.73-i*2.19,x=i?1152:485,w=i?672:667;
   const y=813*ease(k/1.78);
   if(y>0)part(table,x,176,w,Math.min(540,y));
   if(y>611)part(table,x,787,w,y-611)
  }
  part(table,80,716,1744,71,ease((start-.38)/.57));
  if(start>4.6){
   link(810,676,833,mint,(start-4.78)/1.75,-1);
   link(1480,676,833,lilac,(start-6.5)/1.75,1);
   link(810,539,914,mint,(start-8.28)/1.73,-1);
   link(1480,539,914,lilac,(start-9.98)/1.73,1)
  }
 }
 // Optical moves keep the teaching area separate from the actors and caption.
 function camera(){
  let z=1,x=960,y=540;
  function move(i,a,d,s,cx,cy){const k=ramp(i,a,d);z=mix(z,s,k);x=mix(x,cx,k);y=mix(y,cy,k)}
  move(1,1.4,1.45,1.28,960,419);
  move(4,3.8,1.42,1.73,960,513);
  move(6,.14,1.45,1.45,702,560);
  move(6,3.5,1.44,1.29,757,650);
  move(7,0,1.65,1.75,960,533);
  move(8,2.25,1.45,1.94,960,529);
  move(10,.1,2.22,1.335,960,649);
  move(11,1.73,1.8,1.303,754,651);
  move(13,0,1.79,1.313,1200,651);
  move(14,1.7,1.95,1.328,1232,651);
  move(15,0,1.2,1.348,1240,651);
  move(16,1.48,1.32,1.341,1242,651);
  move(16,14.58,2.38,1,960,540);
  return [z,x,y]
 }
 function board(){
  const big=during(6,5.96,18.73,1.18),study=during(16,2.5,14.55,1.16);
  const end=ramp(18,4.03,1.76);
  const scale=mix(.6,5/6,Math.max(big,study,end));
  const ty=mix(371,450,Math.max(big,study,end));
  g.save();g.translate(800,ty);g.scale(scale,scale);g.translate(-960,-540);
  const crop=1-Math.max(big,study,end);
  if(crop>0){
   const r=35*crop;
   rect(r,r,1920-r*2,1080-r*2,64*crop);g.clip()
  }
  const swap=during(6,6.24,18.75,.47);
  if(n>=17)part(map,0,0,1920,1080);
  else{
   part(empty,0,0,1920,1080);
   if(swap<1){
    const [z,x,y]=camera();
    g.save();rect(52,52,1816,976,49);g.clip();
    g.translate(960,540);g.scale(z,z);g.translate(-x,-y);
    if(z>1)part(empty,53,53,1814,974);
    chart();g.restore()
   }
   fade4(swap,largeTable)
  }
  if(n===18&&u>=5.8&&u<8.36){
   const k=(u-5.8)/2.56;
   g.save();g.lineWidth=6;g.shadowBlur=24;g.shadowColor=gold;
   const length=2*(1842+1002-240)+120*pi;
   g.setLineDash([260,length-260]);g.lineDashOffset=260-length*k;
   g.globalAlpha=Math.sin(pi*k)**.6;rect(39,39,1842,1002,60,null,'#fff1ac',7);g.restore()
  }
  g.restore();
  return 1-ease((Math.max(big,study,end)-.04)/.61)
 }

 const cuts=[
  ['a',184,260,0,0],['a',260,360,1,56],['b',225,278,56,163],
  ['a',0,63,163,208],['a',63,181,208,279],['a',181,223,279,301],
  ['a',223,276,0,0],['b',0,73,4,48],['a',8,109,48,138],
  ['a',109,182,138,211],['a',182,254,211,273],['a',254,358,273,300],
  ['b',224,278,0,0],['a',14,82,11,46],['a',82,177,46,126],
  ['a',177,252,126,220],['b',276,327,220,257],
  ['a',0,49,258,291],['a',49,171,291,359]
 ];
 function frames(i,s){
  const [k,l,r,b,c]=cuts[i],f=clamp(s/(i===16?3.5:i===18?4.55:i===6?7:finaleLines[i][1]));
  return [k,Math.round(mix(l,r,f)),Math.round(mix(b,c,f))]
 }
 function prime(i,s){
  if(i>=cuts.length)return;
  const [k,j,h]=frames(i,s);
  if(k==='a')takeDialog('ask',j);else shot5('bird',j);
  if(i!==0&&i!==6&&i!==12)takeDialog('reason',h)
 }
 function bird(k,j,amp){
  const ask=k==='a';
  const [im,[,sx,sy,sw,sh,x,y,w,h,bx,by,theta]]=ask?takeDialog('ask',j):shot5('bird',j);
  if(!ready(im))return;
  g.save();pad4(125,698,96,true);
  const size=ask?.407:.392;
  g.translate(125+(x-(ask?446:594))*size,696+(y-(ask?694:714))*size);g.scale(size,size);
  g.drawImage(im,sx,sy,sw,sh,0,0,w,h);
  if(ask&&ready(jaw)){
   const [a,b,deg]=beakPath6[j],p=amp<.17?0:amp<.64?1:2;
   g.translate(a,b);g.rotate(deg*pi/180);
   g.drawImage(jaw,p*142,0,142,160,-48,-28,142,160)
  }else if(!ask&&ready(jaw5)&&j<345){
   g.translate(bx,by);g.rotate(theta*pi/180);
   g.drawImage(jaw5,0,0,130,130,-34,-40,130,130);
   if(amp>0){g.globalAlpha*=amp;g.drawImage(jaw5,130,0,130,130,-34,-40,130,130)}
  }
  g.restore()
 }
 function pointer(amp){
  const ret=n===12,go=ret?.51:1.18,p=ease((u-go)/(ret?2.72:2.47)),lift=ease(u/.95)*(1-ease((u-4.46)/1.2));
  const angle=mix(-.74,ret?-.47:.34,lift)+(p-.6)*.23;
  const tip=actorGram4(1462,698,240,t,amp>.17,2,0,.08-.21*lift+.07*Math.sin(u*3),angle,-.08*lift);
  if(!tip)return;
  const [z,cx,cy]=camera(),x=800+.6*z*(mix(695,593,p)-cx),y=371+.6*z*((ret?904:375)-cy);
  g.save();spot(...tip,mint,13);
  fade4(ease((u-go+.53)/.45)*(1-ease((u-go-(ret?2.69:2.46))/.45)),()=>{
   glow(mint,9);g.beginPath();g.moveTo(...tip);g.bezierCurveTo(tip[0]-158,tip[1]-70,x+151,y-64,x,y);
   g.strokeStyle='#94fff992';g.lineWidth=2.2;g.stroke();spot(x,y,mint,10)
  });
  g.restore()
 }
 function opening(amp){
  if(!reels4?.g.ok)return;
  let j=at5(u,[0,0],[.42,9],[2.29,48],[3.63,81],[4.32,105],[8.01,105],[8.68,80],[10.12,49],[11.6,0]);
  let speaking=u>=4.24&&u<8.13;
  const beat=at5(u,[4.24,0],[4.73,.72],[5.02,.17],[5.52,.3],[6.19,.95],[7.17,.23],[7.69,1],[8.07,0]);
  walk4('g',j,false,t,amp>.14,beat,speaking);
  if(speaking&&u>6.6&&u<8.1){
   const k=ease((u-6.6)/.53)*(1-ease((u-7.73)/.37));
   fade4(k,()=>{glow(gold,17);star(800,128,10+11*k,gold);ln(800-160*k,128,800+160*k,128,gold,2.5)})
  }
 }
 function render(i,sec,time,movie){
  n=i;u=sec;t=time;prepareReels4();
  const [_,dur,who,text]=finaleLines[n],track=finaleSound[n],parrot=who==='Платон';

  if(u>dur-1.72)prime(n+1,0);
  let cap=u<track.duration+.12&&(n!==0||u>4.26)?text:'';
  if(n===2&&cap)cap=u<4.82?text.split(' и безударные')[0]:'и безударные'+text.split(' и безударные')[1];
  if(n===6&&cap)cap=u<4.7?text.split(' Вот')[0]:'Вот наша таблица!';
  if(n===8&&cap)cap=u<2.15?text.split(' Может')[0]:'Может'+text.split(' Может')[1];
  if(n===1&&cap)cap=u<2.91?text.split(' Зачем')[0]:'Зачем'+text.split(' Зачем')[1];
  if(el('spoken').textContent!==cap)el('spoken').textContent=cap;
  const vis=board();
  const sample=(!exporting&&running&&idx===start6+n&&platonAudio&&!spoken)?platonAudio.currentTime:u;
  const amp=lip5(track,sample);
  fade4(vis,()=>{
   const [k,j,h]=frames(n,u);bird(k,j,parrot?amp:0);
   if(n===0)opening(amp);
   else if(n===6||n===12)pointer(amp);
   else{
    g.save();g.translate(1465,698);g.scale(.92,.92);g.translate(-1456,-697);
    robotDialog(h,t,parrot?0:amp);g.restore()
   }
  });
  if(cap)caption(cap,who,t);
  if(!movie&&!running&&!ended){g.fillStyle='#0d082555';g.fillRect(0,0,W,H);button(800,430,344,'Продолжить','resume')}
 }
 function load(){prime(0,0);prepareReels4();return Promise.all([map,table,empty,jaw].map(im=>im.decode()))}
 return {render,load,map,table}
})();
function drawFinale6(i,u,t,movie){finale6.render(i,u,t,movie)}

// Local file downloads need a same-document URL in Chrome.
if(location.protocol==='file:'){
 const memo=document.createElement('script');
 memo.src='scene06/memo.js';
 document.head.appendChild(memo)
}
