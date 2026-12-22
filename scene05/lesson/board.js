'use strict';
// Adapted directly from the supplied scene05/src/animation.js. Same mascot, IK and theft timing.
const theatre5=(()=>{
const PI=Math.PI,T=2*PI,{sin,cos}=Math,cl=x=>Math.max(0,Math.min(1,x)),sm=x=>cl(x)**2*(3-2*cl(x)),r=(t,a,d)=>sm((t-a)/d),mix=(x,y,p)=>x+(y-x)*p,arc=(t,a,d)=>sin(PI*cl((t-a)/d));
function rect(x,y,w,h,rad,c,st,l=2){g.beginPath();g.roundRect(x,y,w,h,rad);if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=l;g.stroke()}}
function line(x,y,X,Y,c,w){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function star(x,y,z,c){g.save();g.translate(x,y);g.fillStyle=c;g.beginPath();g.moveTo(0,-z);for(let k=0;k<4;k++){g.quadraticCurveTo(z*.08,-z*.08,z,0);g.rotate(PI/2)}g.fill();g.restore()}
function grad(y,d,...cs){let v=g.createLinearGradient(0,y,0,y+d);cs.forEach((c,k)=>v.addColorStop(k/(cs.length-1),c));return v}
const A=new Image();A.src='scene05/Приставка ВЫ.png';
const font5=new FontFace('VyBold','url("scene05/src/Montserrat_700Bold.ttf")');
document.fonts.add(font5);font5.load().catch(()=>{});
function cut(d){g.save();let path=new Path2D(d);g.clip(path);g.drawImage(A,0,0,1280,1280);g.restore()}
function leg(side,phase,weight,jump){
let h=side?766:420,oy=side?835:865,cy=1208,ang=phase+(side?PI:0),step=cos(ang),up=Math.max(0,sin(ang)),xf=h+(side?55:-55)+weight*step*216+(side?88:-96)*jump,yf=cy-weight*(71+up*156)-jump*(side?193:105);
let dx=xf-h,dy=yf-62-oy,L=Math.hypot(dx,dy),bend=Math.sqrt(Math.max(0,151**2-L*L/4)),kx=h+dx/2+bend*dy/L,ky=oy+dy/2-bend*dx/L;
function limb(x,y,u,v){let m=grad(y,v-y,'#501540','#ab4698','#4f1348');line(x,y,u,v,'#380f37',68);line(x,y,u,v,m,62);for(let j=0;j<3;j++){let a=j/3+.05,c=a+.14;g.lineCap='butt';line(mix(x,u,a),mix(y,v,a),mix(x,u,c),mix(y,v,c),'#df88ce',59);g.lineCap='round'}}
limb(h,oy,kx,ky);limb(kx,ky,xf,yf-70);
g.save();g.translate(xf,yf-23);g.rotate(-.27+weight*(.45*step+.3*up)-jump*.42);g.translate(-270,-1159);cut('M140 1038 L240 1038 Q300 1095 337 1079 L403 1099 L404 1262 L139 1260 Z');g.restore()}
function hand(x,y,rot){g.save();g.translate(x,y);g.rotate(rot);g.translate(-946,-252);cut('M887 215 L1020 119 L1200 50 L1265 191 L1193 353 L910 338 L875 276Z');g.restore()}
function mascot(x,y,s,t,phase,run,jump,laugh,reach,turn,tilt,indignant=0){
g.save();g.translate(x,y);g.scale(s,s);g.translate(-600,-870);leg(0,phase,run,jump);leg(1,phase,run,jump);
g.translate(600,870);g.rotate(tilt);g.translate(-600,-870);
let ax=709,ay=413,wx=1090-reach*104-run*28*sin(phase),wy=308-reach*64+run*64*cos(phase);
wx=mix(wx,768,turn);wy=mix(wy,209,turn);let kx=(ax+wx)/2+58,ky=(ay+wy)/2+48*(1-reach);
for(let [c,w] of [['#390827',61],['#782054',48],['#973169',19]]){line(ax,ay,kx,ky,c,w);line(kx,ky,wx,wy,c,w)}
cut('M0 0 H741 V305 L669 363 L695 388 L751 416 L1248 353 L1239 866 L863 862 L815 842 L743 851 L640 864 L605 917 L461 895 L384 891 L360 937 H0Z');
let angle=mix(.63*(1-reach)+.36*run*sin(phase),-.72,turn);
hand(wx,wy,angle);
if(indignant>0){
 g.save();g.globalAlpha*=indignant;
 // Lower the inner ends of both eyebrows, purse the mouth in surprise.
 line(342,206,410,242,'#551036',16);line(451,237,511,188,'#551036',16);
 g.beginPath();g.ellipse(429,378,46,39,-.17,0,T);g.fillStyle='#600d36';g.fill();
 g.beginPath();g.ellipse(432,397,26,12,-.17,0,T);g.fillStyle='#ff668c';g.fill();
 for(let q of [-1,0,1])star(350+q*127,-26-54*(1-Math.abs(q)),31,'#ffcd58');
 g.restore()
}
let gx=wx+182*cos(angle)+50*sin(angle),gy=wy+182*sin(angle)-50*cos(angle);
let a=g.getTransform(),p=[a.a*gx+a.c*gy+a.e,a.b*gx+a.d*gy+a.f];g.restore();return p}
function mark(x,y,k,crown,t){g.save();g.translate(x,y);g.scale(k,k);g.shadowColor='#ffb116';g.shadowBlur=19;line(-20,19,18,-20,'#ff9e16',21);line(-20,17,18,-22,'#fff094',13);line(-18,13,15,-21,'#fffdeb',5);if(crown>0){g.globalAlpha=crown;star(19,-24,12+5*sin(6*t),'white');star(-34,-7,8,'#ffffb0');star(36,9,7,'#ffe46f')}g.restore()}
function row(t,second,scale,Y,off){
g.save();g.translate(800,Y);g.scale(scale,scale);g.translate(-800,-435);
let reveal=off>=1.02, free=r(off,.92,.48), finish=r(off,1.05,.65);
let idx=second?2:3,delay=second?4.1:8.55;
let shift=r(t,4.92,1.53),xx=mix(second?530:390,542,shift),iy=second?327:302,ix=xx+idx*140+70;
xx=mix(xx,second?450:380,free);
ix=xx+idx*140+70;
let mystery=off<.9?r(t,delay,.32):1-r(off,.87,.30);
for(let [k,l] of [...(second?'ЛЬЁШЬ':'ЛЕТИШЬ')].entries()){let x=xx+k*140+70;g.save();g.translate(x,505);g.font='177px VyBold,M';g.textAlign='center';g.textBaseline='alphabetic';let active=k>=idx&&finish>0;
if(active){g.shadowBlur=24*finish;g.shadowColor='#17f4e3'}
if(k===idx){g.shadowColor=mystery>.5?'#ffa844':'#0fe3df';g.shadowBlur=18;g.scale(1,1-.95*Math.max(arc(t,delay,.32),arc(off,.87,.30)));if(mystery>.5)l='?'}
let c=k===idx||active?(mystery>.5?['#fff5ba','#ffb02f']:['#cafffa','#00ddc1']):['#ffffff','#d4cbfc'];g.fillStyle='#5e518c';g.fillText(l,0,6,137);g.fillStyle=grad(-128,136,...c);g.fillText(l,0,0,137);g.restore()}
let approach=cl((t-.93)/1.8),ret=r(t,5.02,1.46),jump=arc(t,3.58,.91),drop=arc(t,6.02,.61),phase=(t-1.14)*PI/.151,run=arc(t,.90,1.89)**.32+arc(t,5.02,1.46)**.37,la=arc(t,2.77,.86)+arc(t,7.69,.75),laugh=la*Math.abs(sin(15*t)),reach=r(t,3.39,.59),turn=r(t,4.17,.83),tilt=.089*run*sin(phase)-.061*laugh-.048*r(t,6.55,.36),x=mix(second?-540:-175,715,1-(1-approach)**1.42)-343*ret,y=652-(second?167:137)*jump-147*r(t,5.95,.64)-42*drop-13*run*Math.abs(sin(phase))-13*laugh;
let s=.33;
let eject=r(off,.28,.62),hop=arc(off,.01,.62),shock=arc(off,-.04,.24);
let idle=cl((t-9)/.7)*(1-r(off,-.44,.34));
tilt+=idle*(.025*sin(t*2.3)+.042*arc(t%4.7,1,.53))+.17*shock-.42*hop-2.8*eject;
turn-=idle*.15*(1+sin(t*3.6))+.73*hop;reach-=.42*hop;
jump+=hop+eject;
x-=eject*760;y+=shock*25-130*hop-119*eject;
g.save();g.globalAlpha*=1-cl(hop+eject);
g.save();g.translate(x,775-147*r(t,5.95,.64));g.scale(1,.09);let grad2=g.createRadialGradient(0,0,1,0,0,163);grad2.addColorStop(0,'#040217cc');grad2.addColorStop(1,'#04021700');g.fillStyle=grad2;g.fillRect(-164,-164,328,328);g.restore();g.restore()
let handPos=(!A.naturalWidth||eject===1)?[x,y]:mascot(x,y,s,t,phase,run,jump,laugh,reach,turn,tilt,r(off,-.1,.18));
let f=r(t,4.04,.34),hx=mix(ix,handPos[0],f),hy=mix(iy,handPos[1]-18,f)-48*arc(t,4.04,.8);
let end=r(t,6.48,.59);hx=mix(hx,x+63,end);hy=mix(hy,y-252,end)-20*arc(t,6.48,.59);
// The two dots of Ё lift as light. Only after leaving the vowel can they form the acute.
let cargo=second?r(t,4.5,.32):1;
if(second&&t>=4.08&&cargo<1){
 let lift=r(t,4.08,.31);
 for(let d of [-1,1])star(hx+26*d*(1-cargo),hy-6,14*lift*(1-cargo),'#fff3ab')
}
if(off>=0){
 let travel=r(off,.12,1.02);
 hx=mix(435,ix,travel);hy=mix(253,second?332:302,travel)-103*sin(PI*travel);
 if(second){
  cargo=1-r(off,.34,.29);
  const light=r(off,.34,.29)*(1-r(off,1.04,.24));
  for(let d of [-1,1])star(hx+26*d*travel,hy,15*light,'#fff7b9')
 }
 end=1-travel;
 for(let j=0;j<10;j++){
   const f=r(off-.022*j,.12,1.02);
   if(f>0&&f<1)star(mix(435,ix,f),mix(253,second?332:302,f)-103*sin(PI*f),9-j*.7,'#ffea9a')
 }
 if(off>.98&&off<1.68){
  let f=cl((off-.98)/.7);
  for(let j=0;j<16;j++)star(ix+cos(j*2.4)*f*145,423+sin(j*2.4)*f*121,10*(1-f),j%2?'#fef5a2':'#51ffea')
 }
}
if(cargo>0)mark(hx,hy,cargo*(1+arc(t,4,.44)*.22+end*.13),end,t);
if(off>-.48&&off<.29){
 const f=r(off,-.48,.48);
 g.save();g.globalAlpha*=1-r(off,.01,.28);g.shadowBlur=26;g.shadowColor='#ff8256';
 for(let [col,w] of [['#e35054',22],['#ffe39f',13],['#ffffff',6]])line(272,486,mix(272,510,f),mix(486,367,f),col,w);
 g.restore()
}
for(let start of [4.05,6.87,...(second?[]:[8.66])]){let q=cl((t-start)/.68);if(q>0&&q<1){let u=start>8?ix:start>6?x+65:880,v=start>8?431:start>6?255:iy;for(let j=0;j<18;j++){let a=j*2.4,p=(50+j%5*16)*q;star(u+cos(a)*p,v+sin(a)*p+q*q*24,9*(1-q),['#ffc04a','#fff6ae','#59fff8'][j%3])}}}
g.restore()}

function paint(time,returnTime=-10){
 g.save();rect(285,79,1030,606,30);g.clip();
 g.translate(800,382);g.scale(.771,.771);g.translate(-800,-441);
 g.lineCap='round';
 for(let k=0;k<26;k++)star(176+k*199%1234,120+k*131%630,Math.max(0,sin(time*2+k))*5,'#fff4d8');
 let z=r(time,9.46,1.02);
 g.save();g.globalAlpha*=r(time,0,.31);
 row(time,false,1-.35*z,435-166*z,returnTime-3.2);g.restore();
 if(time>=10.5){g.globalAlpha*=r(time,10.5,.4);row(time-10.5,true,.65,609,returnTime-6.37)}
 g.restore()
}
function point(t){
 let bottom=t>=5,off=t-(bottom?6.37:3.2),f=r(off,-.48,.48);
 return [800+.771*.65*(mix(272,510,f)-800),382+.771*((bottom?609:269)-441+.65*(mix(486,367,f)-435)),off]
}
return {paint,point,A,font5};
})();
