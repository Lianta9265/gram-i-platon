'use strict';
// Native word boundaries pace the actual lesson. The same cues drive muted playback.
const dialogueBoard=(()=>{
 const coral='#ff7978',teal='#61ffcf',ice='#ede7ff',quiet='#cfbdf8';
 const line=dialogLines[1][3];
 const words=[[0,0],[20,1.8],[32,2.95],[42,3.95],[50,4.5],[61,5.65],[72,6.3],[79,6.65],[84,7.25],[87,7.45],[99,8.7],[113,9.9],[121,10.65],[135,11.95],[142,12.42],[150,13],[161,14.2],[172,14.88],[176,15.03],[181,16.6],[183,16.86],[190,17.55],[202,18.3],[211,18.96],[223,19.76]];
 let token=-1,anchor=-1,since=0,position=0,earlier=-1;
 function clockFor(u){
  const live=!exporting&&!muted&&gramPos3>=0;
  if(!live)return u;
  if(token!==epoch||earlier>u){anchor=-1;token=epoch;position=0;earlier=0}
  let a=0;
  while(a+1<words.length&&words[a+1][0]<=gramPos3)a++;
  const mark=words[a][1],next=words[a+1]?.[1]??20.65;
  if(a!==anchor){anchor=a;since=u}
  // Keep gestures continuous even when Windows batches two boundary events.
  const target=Math.min(next-.001,mark+u-since);
  position=Math.min(target,position+1.55*(u-earlier));
  earlier=u;
  return position
 }
 function sub(n,v){
  if(!n)return v<3.39?dialogLines[0][3].split(', а что')[0]+',':'а что'+dialogLines[0][3].split(', а что')[1];
  if(n===2)return '';
  let k=0;
  for(const [at,pos] of [[0,0],[5.65,61],[8.7,99],[11.95,135],[16.6,181]])if(v>=at)k=pos;
  const end={0:v<3.95?42:61,61:99,99:135,135:v<14.2?161:181,181:line.length};
  return line.slice(k,end[k]).trim()
 }
 function shine(x,y,r,c){
  const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c+'50');gr.addColorStop(1,c+'00');
  disk(x,y,r,gr)
 }
 function show(dt,draw){fade4(ease(dt/.22),()=>{g.translate(0,7*(1-ease(dt/.27)));draw()})}
 function arrow(x,y,x2,p,c){
  if(p<=0)return;
  let to=mix(x,x2,ease(p));
  g.save();glow(c,6);ln(x,y,to,y,c,3.5);
  let d=10*ease(p);ln(to-d,y-d*.76,to,y,c,3.5);ln(to-d,y+d*.76,to,y,c,3.5);g.restore()
 }
 // Position stress independently of font combining-mark support.
 function word(s,x,y,size,accent=-1,col=ice,highlight=99,hot=teal){
  font(size,'VyBold,M');let px=x-measure(s)/2;
  for(let i=0;i<s.length;i++){
   const w=measure(s[i]),color=s[i]==='?'?gold:i>=highlight?hot:col;
   txt(s[i],px+w/2,y,size,color,'VyBold,M');
   if(i===accent&&s[i]!=='Ё')ln(px+w*.43,y-size*.49,px+w*.6+3,y-size*.65,gold,Math.max(3,size*.085));
   px+=w
  }
 }
 function result(b,y,v,proof){
  const dt=v-(b?15.33:6.84),x=1061;
  const cross=ease((dt-.62)/.23),stroke=ease((dt-1.13)/.47);
  const erase=ease((proof-2.99)/.36),right=ease((proof-3.49)/.33);
  const impact=Math.sin(pi*clamp((v-(b?19.17:18.38))/.79));
  const s=57,first=b?'ВЫЛЬ':'ВЫЛЕТ';
  font(s,'VyBold,M');
  word(first,x-24-measure(first)/2,y,s,1);
  txt('ШЬ',x+24,y,s,ice,'VyBold,M','left');
  const ring=right?teal:erase===1?gold:coral;
  if(dt>=0)shine(x,y,47+18*impact,ring);
  if(dt<0)txt('?',x,y,s,gold,'VyBold,M');
  fade4((1-erase)*ease(dt/.2),()=>{
   const k=(1-erase*.55)*(1+.095*Math.sin(pi*clamp(dt/.39))+.07*impact);
   g.save();g.translate(x,y);g.scale(k,k);glow(coral,11);
   txt(b?'И':'Е',0,0,s,coral,'VyBold,M');
   if(stroke){
    let x2=mix(-17,17,stroke),y2=mix(-25,25,stroke);
    glow('transparent',0);ln(-17,-25,x2,y2,'#351431',12);
    ln(-17,-25,x2,y2,coral,6);
    if(stroke<1)star(x2,y2,8,white)
   }
   g.restore();
   if(cross>0){
    g.translate(1229,y);g.scale(cross,cross);glow(coral,12);
    ln(-13,-13,13,13,coral,7);ln(-13,13,13,-13,coral,7)
   }
  });
  if(erase>0&&!right)fade4(erase,()=>ln(x-17,y+24,x+17,y+24,teal,3));
  fade4(right,()=>{
   glow(teal,18);txt(b?'Е':'И',x,y,57+7*Math.sin(pi*right),teal,'VyBold,M');
   ln(1208,y,1221,y+12,teal,7);ln(1221,y+12,1245,y-16,teal,7);
   if(proof<4.3)sparkle(x,y,clamp((proof-3.49)/.81),62)
  })
 }
 function row(b,v,q){
  const y=b?464:222,dt=v-(b?9.9:2.95),deduce=v-(b?12.42:3.95),why=v-(b?14.2:5.65);
  const proof=q-(b?4.72:.37),old=1-ease(proof/.34);
  const start=v-(b?8.7:.08);
  const dim=b?(q>0?.42+.58*ease((proof+.36)/.36):1):1-.28*ease((v-8.62)/.62)*(1-ease((v-16.6)/.5));
  const inf=b?'ВЫЛИТЬ':'ВЫЛЕТЕТЬ';
  fade4(dim,()=>{
   fade4(old,()=>{
    show(start,()=>word(b?'ВЫЛЬ?ШЬ':'ВЫЛЕТ?ШЬ',464,y,37,1));
    arrow(591,y,642,(dt+.19)/.27,gold);
    show(dt,()=>word(inf,775,y,36,1));
    arrow(900,y,950,(deduce+.11)/.29,coral);
    show(deduce,()=>{glow(coral,8);txt((b?'II':'I')+' спряжение',1113,y,36,coral,'M')});
    show(why,()=>{
     txt(b?'на -ить':v>=7.25?'не на -ить,':'не на -ить',b?546:423,y+99,b?34:28,gold,'M');
     if(!b)show(v-7.25,()=>txt('не исключение',617,y+99,28,quiet,'N'));
     arrow(751,y+99,798,(why-.1)/.3,coral)
    })
   });
   if(proof>0){
    show(proof-.3,()=>word(inf,464,y,36,1));
    arrow(591,y,642,(proof-.74)/.32,teal);
    show(proof-1.03,()=>word(b?'ЛЬЁШЬ':'ЛЕТИШЬ',775,y,45,b?-1:3,ice,b?2:3));
    arrow(900,y,950,(proof-1.7)/.34,teal);
    show(proof-2,()=>{glow(teal,8);txt((b?'I':'II')+' спряжение',1113,y,36,teal,'M')});
    show(proof-1.37,()=>{
     txt('Ударное окончание',472,y+99,28,quiet,'N');
     word(b?'-ЁШЬ':'-ИШЬ',685,y+99,33,b?-1:1,teal)
    });
    arrow(751,y+99,798,(proof-2.6)/.38,teal);
   }
   show(deduce-.42,()=>result(b,y+99,v,proof))
  })
 }
 function question(u,t){
  const move=ease((u-3.43)/.57);
  fade4(1-move,()=>{
   theatre5.paint(59.23+u,10+u);
   for(let [x,y,at] of [[903,254,1.11],[869,516,2.21]]){
    const f=clamp((u-at)/.57),light=Math.sin(pi*clamp((u-at)/1.18));
    if(f>0)fade4((1-ease((u-3.01)/.36))*(.55+.44*light),()=>{
     let end=x-99+197*ease(f);glow(teal,12);ln(x-99,y+53,end,y+53,teal,4);
     if(f<1)star(end,y+53,10,white)
    })
   }
  });
  fade4(move,()=>{
   txt('А если…',792,162,48,gold,'M');
   word('ВЫЛЕТ?ШЬ',795,294,73,1);
   word('ВЫЛЬ?ШЬ',795,448,73,1);
   show(u-5.87,()=>txt('определить спряжение',792,555,36,ice,'N'));
   show(u-6.47,()=>txt('по начальной форме?',792,612,42,gold,'M'))
  })
 }
 function paint(n,u,v,t){
  panel(t);
  if(!n){question(u,t);return}
  const q=n===2?u:-1;
  if(n===2)v=20.65;
  fade4((1-ease(q/.28))*ease((v+.1)/.33),()=>txt('Как Грэм мог бы ошибиться',800,132,42,gold,'M'));
  show(q-.29,()=>txt('Проверяем без приставки ВЫ-',800,132,41,teal,'M'));
  fade4(ease((v-8.29)/.42),()=>{
   const light=g.createLinearGradient(328,0,1272,0);
   light.addColorStop(0,'#ac8bfa00');light.addColorStop(.5,'#b798f79c');light.addColorStop(1,'#ac8bfa00');
   ln(328,392,1272,392,light,2);star(800,392,6,quiet)
  });
  row(false,v,q);row(true,v,q)
 }
 return {paint,clockFor,sub}
})();

const assetsDialog=new Map();
function takeDialog(k,j){
 const frames=k==='ask'?askFrames:reasonFrames;
 const frame=frames[Math.round(clamp(j/360)*360)];
 for(let h=frame[0];h<=Math.min(frame[0]+2,22);h++){
  const key=k+h;
  if(!assetsDialog.has(key)){
   const a=new Image();a.decoding='async';a.src='scene05/dialog/'+key+'.webp';
   assetsDialog.set(key,a);a.decode().catch(()=>{})
  }
 }
 return [assetsDialog.get(k+frame[0]),frame]
}
function parrotDialog(n,v,t){
 // Mouth poses are registered to the upper beak and baked at the question's phonation times.
 const j=!n?at5(v,[0,0],[.65,27],[1.12,51],[1.77,76],[2.24,85],[2.85,97],[3.45,111],[5.2,134],[7.32,160],[8.36,183]):
 at5(v,[0,183],[1.55,208],[4.75,231],[7.36,242],[14.58,255],[15.34,262],[16.1,274],[16.82,285],[17.35,306],[18.15,343],[19.28,353],[20.6,360]);
 const [im,[,sx,sy,sw,sh,x,y,w,h]]=takeDialog('ask',j);
 if(!im.naturalWidth)return;
 g.save();
  pad4(166,696,107,true);const scale=.433;
  g.translate(166+(x-445)*scale,695+(y-694)*scale);g.scale(scale,scale);
  g.drawImage(im,sx,sy,sw,sh,0,0,w,h);
 g.restore()
}
function robotDialog(j,t,amp){
 const [im,[,sx,sy,sw,sh,x,y,w,h,mx,my,angle,r]]=takeDialog('reason',j);
 if(!im.naturalWidth)return;
 g.save();pad4(1456,697,111,false);
 const scale=.53;
 g.translate(1456+(x-640)*scale,697+(y-674)*scale);g.scale(scale,scale);
 g.drawImage(im,sx,sy,sw,sh,0,0,w,h);
 if(mx){
  g.translate(mx,my);g.rotate(angle*pi/180);
  const a=5+amp*22,bend=j>127&&j<226?-3:6;
  g.fillStyle='#190e22';g.beginPath();g.moveTo(-r,-bend*.5);g.quadraticCurveTo(0,bend-amp*12,r,-bend*.5);
  g.quadraticCurveTo(0,bend+a,-r,-bend*.5);g.fill();
  if(amp>.23){
   g.save();g.clip();g.fillStyle='#f08497';g.beginPath();g.ellipse(0,amp*10+4,r*.57,5*amp,0,0,tau);g.fill();g.restore()
  }
 }
 g.restore()
}
function listenDialog(u,t){
 const turn=ease((u-3.45)/.22),ready=ease((u-5.29)/.23);
 fade4(1-turn,()=>{
  const look=at5(u,[0,.05],[.43,-.06],[1.32,-.18],[1.96,-.1],[2.62,.12],[3.3,.06],[3.65,.14]);
  const arm=at5(u,[0,-.09],[.81,-.18],[1.47,.18],[1.94,.11],[2.65,-.58],[3.22,-.69],[3.68,-.8]);
  const tip=actorGram4(1279,697,239,t,false,2,0,look,arm,-.05*ease(u/1.5));
  if(tip){glow(mint,19);disk(...tip,19,'#4afffa62');star(...tip,11,white)}
 });
 if(turn>0&&ready<1&&reels4.g.ok)fade4(turn*(1-ready),()=>{
  g.translate(1456,697);g.scale(.78,.78);g.translate(-1456,-697);
  walk4('g',at5(u,[3.45,37],[4.05,29],[4.56,22],[5.38,9]),false,t)
 });
 
 fade4(ready,()=>robotDialog(at5(u,[5.29,0],[6.16,7],[7.3,16],[8.36,24]),t,0))
}
function drawDialog(n,u,t,movie){
 prepareReels4();
 const v=n===1?dialogueBoard.clockFor(u):u;
 const cap=dialogueBoard.sub(n,v);
 if(el('spoken').textContent!==cap)el('spoken').textContent=cap;
 const zoom=n===2?ease(u/1.1):0;
 g.save();g.translate(800,382+68*zoom);g.scale(1+.365*zoom,1+.365*zoom);g.translate(-800,-382);
 // Tighten the shot on the robot while he compares the two cases.
 const focus=n===1?ease((v-5)/1.71)*(1-ease((v-13.05)/1.8)):0;
 if(focus){
  g.translate(1600,454);g.scale(1+.187*focus,1+.187*focus);g.translate(-1600,-454);space(t)
 }
 dialogueBoard.paint(n,u,v,t);
 fade4(1-ease(zoom/.78),()=>{
  const x=n===2?20.64:v;
  fade4(1-ease((focus-.89)/.11),()=>parrotDialog(n,x,t));
  if(!n)listenDialog(u,t);
  else{
   const j=at5(x,[0,24],[1.49,40],[2.93,61],[3.4,70],[4.36,88],[5.55,112],[7.38,124],[8.62,137],[9.91,151],[10.66,166],[11.96,182],[12.57,199],[14.27,219],[15.03,225],[15.95,249],[16.6,265],[17.83,290],[18.28,305],[18.48,315],[18.89,326],[19.12,333],[20.6,360]);
   const talk=n===1&&(muted||exporting?x<20.35&&!(x>15.5&&x<16.6):!spoken&&gramStart>=0&&(gramWord<0||gramUntil>clock));
   robotDialog(j,t,talk?.23+.77*Math.abs(Math.sin(15.5*u)*Math.cos(3.71*u)):0)
  }
 });
 g.restore();
 if(cap)caption(cap,dialogLines[n][2],t);
 if(!movie&&ended){button(800,805,482,'Повторить урок','again');return}
 if(!movie&&!running){g.fillStyle='#0d082555';g.fillRect(0,0,W,H);button(800,430,344,'Продолжить','resume')}
}
takeDialog('ask',0);takeDialog('reason',0);

