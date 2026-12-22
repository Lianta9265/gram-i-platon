'use strict';
// Animated cutouts use the same two illustrations as scene 3.
const parts4={
 left:'M394 524 Q362 489 337 533 L308 552 L260 524 Q232 495 224 501 Q212 505 241 534 L237 540 L174 534 Q159 535 162 546 L199 571 L221 580 L131 641 Q145 658 227 616 L189 672 Q211 671 261 630 L242 680 L276 653 L278 684 L306 667 L315 678 L332 653 L341 667 L360 624 Q426 609 394 524Z',
 right:'M548 493 L578 511 L615 523 L672 482 L695 461 Q718 433 730 447 Q737 452 718 479 L733 482 L789 470 Q815 480 766 505 L740 524 L709 533 L821 562 Q798 578 714 554 L769 600 Q745 606 681 571 L713 622 Q692 622 653 587 L674 633 L634 612 L638 639 L608 608 L602 630 L580 608 L577 620 L549 608Z',
 body:'M321 454 Q329 437 385 439 L516 470 Q582 482 567 565 L557 606 Q592 643 555 643 L549 694 L497 743 L441 743 L391 688 L383 667 Q350 685 333 652 L315 549 Z',
 tail:'M399 670 Q348 739 250 768 Q268 776 312 765 L244 804 L288 793 L311 780 L300 805 L323 796 L371 765 L407 728Z',
 legA:'M393 687 Q434 694 467 743 L436 818 L416 857 L416 883 Q402 936 330 913 L331 886 L352 843 L363 777 L380 709Z',
 legB:'M477 737 Q504 714 546 687 L571 729 L578 781 L571 810 L576 822 Q631 842 626 881 Q603 902 501 867 L499 833 L490 778Z'
};
for(const k in parts4)parts4[k]=new Path2D(parts4[k]);
function fade4(a,fn){if(a>0){g.save();g.globalAlpha*=clamp(a);fn();g.restore()}}
function bird4(x,y,h,t,amp,wave,fly,step,nod){
 g.save();g.translate(x,y);g.scale(h/632,h/632);g.translate(-469,-918);
 function limb(k,a,b,r){
   g.save();g.translate(a,b);g.rotate(r);g.translate(-a,-b);g.clip(parts4[k]);g.drawImage(hero3,0,0);g.restore()
 }
 limb('tail',398,698,.091*Math.sin(3*t)+.16*wave+.28*fly);
 limb('legB',509,725,-.18*step-.34*fly);limb('legA',429,721,.18*step+.35*fly);
 g.translate(470,687);g.rotate(.018*Math.sin(2*t)+nod*.22);g.translate(-470,-687+3*Math.sin(3*t));
 limb('right',554,550,-.68*wave+fly*.69*Math.sin(t*14)+.089*Math.cos(t*3.1)-amp*.0013);
 limb('body',466,666,0);
 limb('left',373,561,.34*wave-fly*.69*Math.sin(t*14)-.11*Math.cos(t*2.8)+amp*.0009);
 g.translate(460,472);g.rotate(.045*Math.sin(2.25*t)+nod);g.scale(.855,.855);g.translate(-243,-211);
 // Keep the suit collar stationary. The upper beak follows the volume of the current word.
 g.clip(new Path2D('M30 0 H420 V205 L350 197 L336 218 L329 232 Q256 281 161 229 L158 187 H30Z'));
 let open=amp>40;
 g.drawImage(chars[open?4:3],open?-2:0,open?1:0);
 let blink=clamp(1-Math.abs(t%4.82-2.15)/.11);
 if(blink){
   g.beginPath();g.ellipse(243,107,30,28,-.12,0,tau);g.clip();
   g.fillStyle=grad(76,54,'#fa9b19','#ffdf47');g.fillRect(208,76,72,60*blink);
   ln(208,76+60*blink,280,76+60*blink,'#632a21',3)
 }
 g.restore()
}
function beam4(sx,sy,tx,ty,a,t){
 fade4(a,()=>{
   let grad=g.createLinearGradient(sx,sy,tx,ty);
   grad.addColorStop(0,'#ffe298ee');grad.addColorStop(.48,'#7dfce94a');grad.addColorStop(1,'#a8fffadd');
   glow(mint,10);g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(sx-81,sy-42,tx+112,ty+75,tx,ty);
   g.lineWidth=3;g.strokeStyle=grad;g.stroke();star(tx,ty,11+3*Math.sin(t*9),white)
 })
}
const forms4=[
 ['спать','сп','ишь','сп','ят',0],['кричать','крич','ишь','крич','ат',4],['лететь','лет','ишь','лет','ят',2],
 ['лить','ль','ёшь','ль','ют',3],['шить','шь','ёшь','шь','ют',1],['жить','жив','ёшь','жив','ут',5]
];
function table4(n,u,t){
 const s=n?11:u,sort=ease((s-4.42)/1.41),grid=ease((s-8.16)/1.26);
 const check=n<4?0:n===4?ease((u-1.17)/2.79):1;
 const fix=n<6?0:n===6?ease((u-.18)/1.06):1;
 const title=sort<.5?'Шесть глаголов':fix>.5?'Проверка по личным окончаниям':'Версия Грэма';
 const headers=fix>.5?['II','I']:['I','II'];
 fade4(ease(s/1.1)*Math.abs(2*sort-1)*Math.abs(2*fix-1),()=>{
   txt(title,800,143,42,fix>.5?mint:gold,'M');
   for(let d of [-1,1]) {font(42,'M');star(800+d*(measure(title)/2+39),143,11,mint)}
 });
 let target=null;
 for(let col=0;col<2;col++){
   let x=555+col*490,accent=col?sky:gold;
   fade4(sort,()=>{
     rect(x-236,198,472,450,24,'#211a40ce','#695698',2);
     rect(x-234,200,468,66,22,'#392654');
     fade4(Math.abs(2*fix-1),()=>{
       let label=headers[col]+' спряжение';
       let wrong=check>.8&&fix<.5;
       txt(label,x,233,34,wrong?pink:fix>.5?mint:accent,'M');
       if(wrong){font(34,'M');let w=measure(label);ln(x-w/2-5,245,x+w/2+5,222,pink,4)}
       txt(fix>.5?(col?'окончания -ёшь, -ут, -ют':'окончания -ишь, -ат, -ят'):(col?'на -ить, но не брить, не стелить':'не на -ить, не исключение'),x,291,24,fix>.5?mint:lilac)
     });
     fade4(grid,()=>{
       for(let i of [-75,85])ln(x+i,323,x+i,629,'#675986',1.6);
       ['Глагол','ты','они'].forEach((w,i)=>txt(w,x+[-154,5,157][i],340,26,i?sky:lilac,'M'));
       for(let j=0;j<4;j++)ln(x-222,368+88*j,x+222,368+88*j,'#675986',1.5)
     })
   })
 }
 forms4.forEach(([name,root,end,b,z,k],j)=>{
   let col=+(j>2),row=j%3,x=555+col*490,y=412+row*88;
   let entry=ease((s-1.95-k*.16)/.52);
   let tx=mix(490+k%3*310,x-154*grid,sort),ty=mix(322+Math.floor(k/3)*159,mix(377+row*95,y,grid),sort);
   ty+=24*(1-entry)-(col?72:-72)*Math.sin(pi*sort);
   fade4(entry,()=>{
     fade4(1-sort,()=>rect(tx-136,ty-53,272,106,23,grad(ty-50,105,'#473466','#2e234d'),'#9482bd',2));
     txt(name,tx,ty,mix(47,38,sort)-10*grid,sort<.5?white:col?sky:gold)
   });
   for(let m=0;m<2;m++){
     let cx=x+(m?157:5),delay=.34+(row*4+col*2+m)*.255;
     let a=n<2?0:n>2?1:ease((u-delay)/.28);
     if(n===2&&u>=delay-.12&&u<delay+.135)target=[cx,y+23];
     fade4(grid*(1-a),()=>rect(cx-55,y-23,110,46,12,'#141134','#70628f',1.4));
     let f=clamp((check-row*.18-col*.055)*2.1);
     fade4(a,()=>{
       let sy=y+14*(1-a);
       if(f)fade4(.115*f,()=>rect(cx-70,y-29,140,58,14,mint));
       rich([[m?b:root,white],[m?z:end,f>.04?mint:white,f>.04]],cx,sy,28);
       if(a<1)sparkle(cx,y+4,a,50)
     })
   }
 });
 if(!n&&s>4.18&&s<6)target=[mix(1190,413,ease((s-4.18)/1.82)),351-66*Math.sin(sort*pi)];
 return target
}
// When sound is active, only a word boundary or the end of the utterance
// may unlock an answer. The timeline is used for silent viewing and export.
function board4(n,u,t,heard){
 if(n===7)return;
 if(n===8||n===9){
   let s=n===8?u:10;
   let words=[['Определять',1.34],['спряжение',1.83],['по',2.57],['начальной',2.76],['форме',3.21],['можно',4.04],['только',4.35],['у',4.68],['глаголов',4.79],['с',5.23],['безударными',5.37],['личными',5.98],['окончаниями!',6.34]];
   fade4(1-ease((s-1)/.36),()=>txt('Запомни, Грэм!',800,220,61,gold,'M'));
   for(let [a,b,y,sz] of [[0,5,161,39],[5,9,247,42],[9,13,336,44]]){
     const group=words.slice(a,b);font(sz);
     let x=800-measure(group.map(w=>w[0]).join(' '))/2;
     group.forEach(([word,at],j)=>{
       const on=s>=at&&s<(words[a+j+1]?.[1]??7);
       fade4(ease((s-at)/.12),()=>{
         if(on)glow(mint,15);
         txt(word,x,y,sz,on?mint:a===9?gold:white,'N','left')
       });
       font(sz);x+=measure(word+' ')
     })
   }
   if(n===9&&heard('ударные',1.65))fade4(ease((u-.55)/.3),()=>{
     rect(390,417,820,123,34,'#2a2048','#8976a1',2);
     rich([['А ',white],['ударные',mint,true],[' мы и без правил напишем!',white]],800,478,38)
   });
 }else if(n===10||n===11){
   let wrong=n===11||heard('летэшь',1.76),right=n===11||heard('летишь',3.54);
   txt('лететь',800,164,56,gold,'M');
   for(let k=0;k<2;k++){
     let x=581+438*k,show=k?right:wrong,c=k?mint:pink;
     rect(x-197,250,394,201,31,'#20193e',show?c:'#705d8d',2.5);
     if(show){
       rich([['лет',white],[k?'и':'е',c,true],['шь',white]],x,328,70);
       if(!k)ln(x-127,345,x+127,309,pink,5);
       txt(k?'Верно':'Ошибка',x,405,31,c,'M')
     }else txt('лет…шь',x,333,61,lilac)
   }
 }else if(n>=12){
   for(let row=0;row<=n-12;row++){
     let words=lines4[12+row][3].split(' '),sz=row?47:49;
     font(sz);let x=800-measure(words.join(' '))/2;
     words.forEach((word,j)=>{
       let lit=n===row+12&&heard(word,[[0,.26,1.05,1.28],[0,.5,1.35]][row][j]);
       let color=lit?mint:row?gold:white;
       if(lit)glow(mint,12);txt(word,x,144+77*row,sz,color,'N','left');glow('transparent',0);
       x+=measure(word+' ')
     })
   }
 }
}
function drawFourth(n,u,t,movie){
 prepareReels4();
 const [,dur,who,line,voiceLine]=lines4[n],track=tracks4[sound4[n]];
 const active=movie||running,sim=muted||movie&&exporting;
 const heard=(word,sec)=>sim||(spoken&&gramPos3<0)?u>=sec:gramPos3>=(voiceLine||line).indexOf(word);
 const mouth=active&&track&&(sim||!spoken&&!platonAudio?.paused)?track.envelope[Math.floor(u/.04)]||0:0;
 const say=active&&who==='Грэм'&&(sim?u<dur*.91:!spoken&&gramStart>=0&&(gramWord<0?u>0:clock<gramUntil));
 const takeTime=u;
 let cap=!n&&(u<2.24||u>=4.22)?'':line;
 if(!n)u=timeIntro4(takeTime);
 if(n===8)cap=u<1.33?'Запомни, Грэм!':u<4.02?'Определять спряжение по начальной форме…':u<5.21?'Определять спряжение по начальной форме можно только у глаголов…':line;
 if(n===10){
   if(!heard('летэшь',1.76))cap='Никто же не напишет…';
   else if(!heard('летишь',3.54))cap='Никто же не напишет «летешь» вместо «лет…шь».'
 }
 if(el('spoken').textContent!==cap)el('spoken').textContent=cap;
 panel(t);
 let target=null;
 if(n<=7)fade4(n===7?1-ease(u/.58):1,()=>{target=table4(n,u,t)});
 if(n>=8)fade4(n===11?1-ease(u/.6):1,()=>board4(n,u,t,heard));
 if(n<7)showIntro4(n,takeTime,t);
 else{
 const fly=n?1:ease((u-.36)/1.43),escape=n?1:ease((u-.33)/.63);
 const land=!n?Math.sin(pi*clamp((u-1.65)/.4)):0;
 const bh=282+26*(1-fly)-13*land;
 const wave=n===0?Math.max(ease((u-1.64)/.38)-ease((u-2.35)/.66),ease((u-7.68)/.46)-ease((u-8.62)/.7)):n===8?ease(u/.52)-ease((u-1)/.42)+.7*(ease((u-4.51)/.54)-ease((u-6.52)/.57)):who==='Платон'?.52*Math.sin(pi*clamp(u/dur)):0;
 if(escape<1){
   fade4(1-escape,()=>sphere3(146,302,123-escape*65,t,0,true));
   sparkle(146,302,escape,152)
 }
 // On the tail of the rule, turn back before Gram's next caption appears.
 const entry=n===7,teaching=n===8;
 const ret=teaching?u-7.28:n===9?u+(lines4[8][1]-7.28):n>9?99:-1;
 const back=ret>=0;
 const filmP=reels4.p.ok&&n>=7;
 const pj=entry?mix(2,88,clamp(u/dur)):back?mix(11,88,clamp(ret/2.91)):88;
 const bx=166+31*Math.sin(fly*pi),by=695-271*(1-fly)-164*Math.sin(fly*pi);
 if(filmP){
   const resting=back?ret>=2.91:teaching;
   const listening=.31+.13*Math.sin(t*2.45)+.35*Math.sin(3.2*u)*Math.exp(-u);
   const anticipation=teaching?-.78*ease((u-6.99)/.29):0;
   walk4('p',pj,back,t,mouth,back?listening:wave+anticipation,resting)
 }
 fade4(escape*(!filmP?1:0),()=>{
   pad4(bx,696,107*fly,true);
   const listen=n===5?.11:n===4?-.13*Math.cos(2*u):n===12||n===13?-.065*Math.sin(3.1*u):.032*Math.sin(t*1.3);
   bird4(bx,by,bh,t,mouth,wave,1-fly,0,.045*Math.sin(t*3)+listen+land*.12)
 });
 if(!n&&(u>=1.97&&u<2.77||u>=8.1&&u<8.9))sparkle(282,by-224,(u-(u>5?8.1:1.97))/.8,113);
 }
 let pose=n<=3?2:n===4?(u<1.52?2:1):n<=7?1:n===8?0:n===10?2:0;
 const rx=1456-(pose===1?12:0),ry=697;
 const aim=n===2?ease(u/.29)*(1-ease((u-3.37)/.67)):0;
 const angle=!n?.05-.42*Math.sin(2*pi*ease((u-3.8)/2.37)):n===2?aim*(-.22+.13*Math.cos(u*5.94)-.043*u):n===10?-.08-.22*ease(u/.73)+.18*Math.cos(1.5*u):.11*Math.sin(t*1.9);
 const filmG=reels4.g.ok&&n>=11;
 
 let tip;
 if(filmG)walk4('g',n===11?mix(0,105,clamp(u/dur)):105,false,t,say,Math.sin(pi*clamp(u/dur)),n>=12);
 fade4(filmG?0:1,()=>{
   const lean=pose===1?-.052+.08*Math.sin(3*u):pose===2?-.11*aim+.028*Math.cos(2.1*t):.045*Math.sin(2.52*t);
   const nod=pose===1?-.09+.08*Math.sin(2.7*u):say?.062*Math.sin(t*4.4):.032*Math.sin(t*2.3);
   tip=actorGram4(rx,ry,302,t,say,pose,0,nod,angle,lean)
 });


 if(tip){
   g.save();glow(mint,19);disk(...tip,17+3*Math.sin(5*t),'#4afffa62');star(...tip,11,white);g.restore();
   if(n===10&&heard('летэшь',1.76))target=[heard('летишь',3.54)?1019:581,457];
   if(target)beam4(...tip,...target,1,t)
 }
 if(!movie&&ended){button(800,805,482,'Повторить урок','again');return}
 if(cap)caption(cap,who,t);
 if(!movie&&!running){g.fillStyle='#0d082555';g.fillRect(0,0,W,H);button(800,430,344,'Продолжить','resume')}
 if(!n&&u<.47){g.fillStyle='rgba(13,7,30,'+(1-ease(u/.47))*.7+')';g.fillRect(0,0,W,H)}
}


function actorGram4(x,y,w,t,say,pose,step,nod,angle,lean){
  let tip;

  g.save();g.translate(x,y);g.scale(w/512,w/512);
  g.save();g.scale(1,.12);glow(mint,16);disk(0,0,188,'#251737cf','#76ebdc',5);disk(0,0,160,null,'#87eaed70',3);g.restore();
  g.translate(-294,-748-Math.abs(step)*6);
  legs3(step);
  g.translate(294,442);g.rotate(.015*Math.sin(t*2.1)+lean);g.translate(-294,-442);
  let dx=pose===1?43:0,dy=pose===1?-3:0;
  g.translate(dx,dy);
  // Separate head and torso at the small flexible neck.
  let neck=pose===1?263:pose===2?296:297;
  function layer(head){
    g.save();
    if(head){g.translate(neck,251);g.rotate(.028*Math.sin(t*2.2)+nod);g.translate(-neck,-251)}
    g.beginPath();if(!head)g.rect(-5,-5,522,522);g.rect(143,0,310,head?245:243);g.clip('evenodd');g.drawImage(chars[pose],0,0);
    if(head&&say){
      let [mx,my,a]=[[248,199,.18],[219,204,.18],[261,201,.09]][pose];
      g.translate(mx,my);g.rotate(a);
      let h=6+10*Math.abs(Math.sin(t*14.6)*Math.cos(t*3.5));
      g.fillStyle='#180f22';g.beginPath();g.ellipse(0,0,pose===1?10:28,h,0,0,tau);g.fill();
      g.fillStyle='#ba5073';g.beginPath();g.ellipse(0,h*.51,pose===1?6:17,h*.32,0,0,tau);g.fill()
    }
    g.restore()
  }
  if(pose===2||pose===0){
    // Pivot the pointing arm around its shoulder, keeping the crystal attached.
    const mask=new Path2D(pose===2?'M-10 40 H154 V228 L222 246 L203 321 L155 357 H-10Z':'M-10 90 H148 V243 L193 285 L176 333 L147 397 H-10Z');
    g.save();const cut=new Path2D(mask);cut.rect(-12,-12,540,540);g.clip(cut,'evenodd');layer(false);layer(true);g.restore();
    g.save();g.translate(192,289);g.rotate(angle);g.translate(-192,-289);
    g.clip(mask);
    if(pose===2){
      // Elbow and wrist flex independently of the shoulder. The tip
      // exported for the light ray uses the exact same transform.
      const forearm=new Path2D('M-10 40H145V220L135 273L125 318L113 341H-10Z');
      const upper=new Path2D(forearm);upper.rect(-14,-14,550,550);
      g.save();g.clip(upper,'evenodd');g.drawImage(chars[pose],0,0);g.restore();
      g.translate(115,289);g.rotate(.092*Math.sin(t*4.8)-lean*.48);g.translate(-115,-289);
      g.clip(forearm)
    }
    g.drawImage(chars[pose],0,0);
    if(pose===2){
      const v=g.getTransform().transformPoint(new DOMPoint(34,127));
      tip=[v.x*W/cv.width,v.y*H/cv.height]
    }
    g.restore()
  }else{layer(false);layer(true)}
  if(say){glow(mint,30);disk(pose===1?249:319,371,22,'#9fffffa8')}
  g.restore();return tip
}

// Decoded frames from the two silent Kling shots. One clock for voice,
// stop/step/seek and animation, including file:// playback in Chrome.
const footage4={p:[[0,2,2,415,376,58,252,610,553],[0,424,2,416,377,57,251,612,554],[0,846,2,416,377,57,250,612,555],[0,1268,2,416,378,57,249,612,556],[0,2,385,417,378,56,249,613,556],[0,424,385,418,379,55,247,614,558],[0,846,385,418,377,54,250,614,555],[0,1268,385,410,370,57,261,603,544],[0,2,768,392,363,62,271,577,534],[0,424,768,366,359,71,277,538,528],[0,846,768,326,360,89,275,480,530],[0,1268,768,292,368,111,264,430,541],[0,2,1151,266,374,131,255,391,550],[0,424,1151,256,378,135,249,376,556],[0,846,1151,253,379,133,248,372,557],[0,1268,1151,262,379,129,247,386,558],[1,2,2,281,378,121,248,413,556],[1,439,2,298,377,113,247,438,555],[1,876,2,313,377,106,247,460,555],[1,1313,2,324,377,101,245,477,555],[1,2,390,333,379,98,243,490,558],[1,439,390,354,379,98,242,521,557],[1,876,390,373,374,103,241,549,550],[1,1313,390,388,369,109,241,570,542],[1,2,778,408,374,119,239,600,550],[1,439,778,422,381,133,242,620,560],[1,876,778,430,384,149,250,632,565],[1,1313,778,433,380,167,261,637,559],[1,2,1166,429,379,187,275,631,558],[1,439,1166,420,374,205,283,618,550],[1,876,1166,398,374,227,283,586,550],[1,1313,1166,367,378,251,277,540,556],[2,2,2,341,382,275,271,501,562],[2,458,2,327,386,296,266,481,567],[2,914,2,348,389,313,261,512,572],[2,1370,2,367,397,325,249,539,584],[2,2,417,375,398,337,248,552,585],[2,458,417,377,394,351,253,555,580],[2,914,417,376,386,364,266,553,567],[2,1370,417,365,381,380,279,537,561],[2,2,832,354,373,397,291,520,549],[2,458,832,355,373,417,292,522,548],[2,914,832,358,382,435,285,526,562],[2,1370,832,366,388,453,280,538,570],[2,2,1247,390,392,467,275,573,577],[2,458,1247,409,389,478,268,602,572],[2,914,1247,428,398,490,257,630,585],[2,1370,1247,452,411,501,257,665,604],[3,2,2,469,414,512,268,689,609],[3,483,2,477,408,526,281,701,600],[3,964,2,474,410,546,294,697,603],[3,1445,2,459,401,569,307,675,590],[3,2,436,435,401,592,307,640,590],[3,483,436,400,406,619,300,588,597],[3,964,436,375,410,647,294,552,603],[3,1445,436,376,413,667,289,553,608],[3,2,870,380,422,685,276,559,621],[3,483,870,401,430,701,265,590,632],[3,964,870,411,430,715,264,605,633],[3,1445,870,416,424,731,273,612,624],[3,2,1304,415,413,745,289,611,607],[3,483,1304,407,409,763,302,598,601],[3,964,1304,398,400,783,314,585,588],[3,1445,1304,400,400,807,314,588,588],[4,2,2,402,408,830,307,591,600],[4,520,2,401,415,853,300,590,611],[4,1038,2,411,420,871,297,605,618],[4,1556,2,436,431,887,283,641,634],[4,2,494,463,443,898,268,681,651],[4,520,494,492,454,905,267,723,668],[4,1038,494,509,464,914,281,749,683],[4,1556,494,514,460,928,289,756,677],[4,2,986,509,458,951,293,748,673],[4,520,986,478,463,1000,285,703,681],[4,1038,986,428,473,1075,271,630,695],[4,1556,986,364,481,1170,259,536,707],[4,2,1478,345,484,1204,254,507,712],[4,520,1478,355,488,1199,256,522,718],[4,1038,1478,373,483,1185,262,549,711],[4,1556,1478,393,480,1163,267,578,706],[5,2,2,418,477,1140,271,615,702],[5,513,2,455,475,1133,275,669,698],[5,1024,2,483,471,1133,280,710,693],[5,1535,2,498,469,1133,284,733,689],[5,2,483,507,466,1134,287,745,686],[5,513,483,506,464,1134,290,744,683],[5,1024,483,497,463,1135,292,731,681],[5,1535,483,488,461,1135,295,718,678],[5,2,964,477,459,1135,298,702,675]],g:[[0,2,2,386,574,1362,135,508,755],[0,392,2,385,573,1365,136,506,754],[0,782,2,376,572,1377,137,495,753],[0,1172,2,365,574,1395,135,480,755],[0,2,589,353,578,1417,130,464,760],[0,392,589,341,581,1440,126,449,764],[0,782,589,331,582,1460,124,436,766],[0,1172,589,322,583,1476,124,424,767],[0,2,1176,315,579,1484,126,415,762],[0,392,1176,309,568,1485,129,407,748],[0,782,1176,309,565,1470,133,406,743],[0,1172,1176,319,561,1444,138,420,738],[0,2,1763,333,556,1426,145,438,731],[0,392,1763,340,557,1416,150,448,733],[0,782,1763,337,555,1417,157,443,730],[0,1172,1763,325,549,1417,164,427,723],[1,2,2,325,552,1393,161,428,726],[1,435,2,309,559,1373,152,407,735],[1,868,2,287,569,1358,138,377,749],[1,1301,2,277,582,1348,123,365,766],[1,2,642,313,591,1304,110,412,777],[1,435,642,359,597,1261,102,472,785],[1,868,642,394,598,1226,99,518,787],[1,1301,642,416,597,1200,100,547,786],[1,2,1282,427,608,1180,108,562,800],[1,435,1282,429,616,1165,123,565,810],[1,868,1282,428,615,1149,139,563,809],[1,1301,1282,416,609,1137,147,547,801],[1,2,1922,392,611,1131,144,516,804],[1,435,1922,352,617,1137,136,463,812],[1,868,1922,294,626,1151,124,387,824],[1,1301,1922,241,636,1168,111,317,837],[2,2,2,250,646,1152,98,329,850],[2,463,2,299,651,1087,91,394,857],[2,924,2,342,654,1032,88,450,860],[2,1385,2,367,652,998,90,483,858],[2,2,677,375,646,986,98,493,850],[2,463,677,378,635,979,114,497,835],[2,924,677,372,632,982,132,490,832],[2,1385,677,367,625,982,142,483,822],[2,2,1352,340,625,974,140,448,823],[2,463,1352,319,631,947,133,420,830],[2,924,1352,296,641,926,119,389,844],[2,1385,1352,280,653,907,104,369,859],[2,2,2027,315,663,865,91,414,872],[2,463,2027,374,669,805,83,492,880],[2,924,2027,424,671,756,80,558,883],[2,1385,2027,457,670,720,81,601,882],[3,2,2,476,678,693,90,626,892],[3,490,2,484,692,671,105,637,910],[3,978,2,482,698,653,122,634,919],[3,1466,2,469,691,637,132,617,909],[3,2,728,445,689,629,135,586,906],[3,490,728,413,689,627,135,543,906],[3,978,728,379,689,626,135,499,906],[3,1466,728,358,689,611,134,471,907],[3,2,1454,350,690,589,133,461,908],[3,490,1454,357,690,563,133,470,908],[3,978,1454,377,689,526,135,496,906],[3,1466,1454,410,688,475,136,539,905],[3,2,2180,434,696,439,128,571,916],[3,490,2180,447,708,420,115,588,932],[3,978,2180,448,717,418,103,590,943],[3,1466,2180,440,722,432,95,579,950],[4,2,2,439,724,447,90,578,953],[4,445,2,436,724,460,89,574,953],[4,888,2,431,724,474,90,567,952],[4,1331,2,423,722,490,92,556,950],[4,2,730,411,721,508,93,541,949],[4,445,730,400,721,523,93,526,949],[4,888,730,391,721,532,93,515,949],[4,1331,730,391,721,530,93,514,949],[4,2,1458,399,721,518,93,525,949],[4,445,1458,409,721,503,93,538,949],[4,888,1458,422,721,485,93,555,949],[4,1331,1458,430,722,472,92,566,950],[4,2,2186,435,722,464,92,573,950],[4,445,2186,435,722,462,92,573,950],[4,888,2186,431,722,467,92,567,950],[4,1331,2186,423,722,477,92,557,950],[5,2,2,413,722,491,92,543,950],[5,419,2,401,721,506,93,527,949]]};
let reels4=null;
function prepareReels4(){
 if(reels4)return;
 reels4={};
 for(const k of ['p','g']){
   const files=Array.from({length:1+footage4[k].at(-1)[0]},(_,i)=>{
     const im=new Image();im.decoding='async';im.src='scene4/motion/'+k+i+'.webp';return im
   });
   reels4[k]={files,ok:false};
   Promise.all(files.map(f=>f.decode())).then(()=>reels4[k].ok=true).catch(()=>console.warn('Не удалось загрузить кадры '+k));
 }
}
function patch4(key,j){
 const [sheet,x,y,w,h,ox,oy,ow,oh]=footage4[key][j];
 g.drawImage(reels4[key].files[sheet],x,y,w,h,0,0,ow,oh)
}
// Each line contains frame, source foot X, scene foot X, ground line, scale.
// On each support interval the planted foot maps to one fixed point.
const stepsP4=[
 [0,358,166,795,.523],[15,358,166,795,.523],[21,437,204,804,.52],
 [28,604,300,823,.514],[37,611,300,823,.505],[40,857,437,830,.504],
 [44,885,449,842,.5],[50,1036,559,887,.48],[59,1040,559,887,.478],
 [62,1300,702,892,.47],[65,1291,709,906,.465],[70,1391,769,956,.443],
 [75,1391,769,956,.437],[79,1542,833,963,.428],[88,1542,833,963,.428]
];
const stepsG4=[
[0,1700,1456,880,.571],[8,1700,1456,880,.571],[12,1800,1510,866,.565],
[14,1515,1355,877,.56],[22,1500,1355,877,.535],[25,1449,1320,923,.523],
[26,1367,1272,938,.521],[36,1354,1272,938,.515],[38,1065,1138,954,.507],
[46,1056,1138,953,.486],[48,963,1095,972,.48],[49,963,1095,1005,.478],
[50,854,1048,1031,.476],[58,854,1048,1031,.469],[64,933,1086,1033,.462],
[81,933,1086,1033,.462]
];
function interp4(keys,j){
 let i=1;while(i<keys.length-1&&keys[i][0]<j)i++;
 let a=keys[i-1],b=keys[i],k=clamp((j-a[0])/(b[0]-a[0]));
 return a.map((v,m)=>mix(v,b[m],k))
}
function pad4(cx,y,r,platon){
 g.save();g.translate(cx,y);g.scale(1,.12);glow(mint,11);disk(0,0,r,'#251737cf','#76ebdc',2.5);
 if(!platon)disk(0,0,r*.85,null,'#87eaed70',1.7);
 g.restore()
}
function walk4(key,j,mirror,t,amp=0,gesture=0,rest=false){
 const bird=key==='p',keys=bird?stepsP4:stepsG4;
 const extra=!bird&&j>=50;if(extra)j-=24;
 j=Math.max(0,Math.min(footage4[key].length-1,Math.round(j)));
 const [,px,dx,floor,scale]=interp4(keys,j);
 const [,,,,,x,y,w,h]=footage4[key][j];
 let cx=interp4(bird?[[0,166],[14,166],[25,256],[36,350],[49,509],[59,606],[70,764],[78,800],[88,800]]:[[0,1456],[10,1456],[16,1395],[27,1300],[36,1212],[49,1077],[57,1042],[61,1024],[81,1024]],j)[1];
 g.save();if(extra)g.translate(-224,0);if(mirror){g.translate(966,0);g.scale(-1,1)}
 pad4(cx,bird?696:697,bird?107:111,bird);
 g.translate(dx+(x-px)*scale,(bird?695:697)+(y-floor)*scale);g.scale(scale,scale);
 if(!rest)patch4(key,j);
 else if(bird)teacher4(t,amp,gesture);
 else poet4(t,amp,gesture);
 g.restore()
}
function joint4(key,j,cut,px,py,angle,inside){
 g.save();g.translate(px,py);g.rotate(angle);g.translate(-px,-py);
 g.clip(cut);patch4(key,j);if(inside)inside();g.restore()
}
function base4(key,j,parts){
 g.save();for(let path of parts){let inv=new Path2D(path);inv.rect(-50,-50,1600,1600);g.clip(inv,'evenodd')}
 patch4(key,j);g.restore()
}
const pHead4=new Path2D('M170 -5H443L411 142L406 186Q362 241 235 241L244 166Z');
const pArm4=new Path2D('M-6 170H190L230 236L240 329L228 368L166 421H-6Z');
function teacher4(t,amp,gesture){
 base4('p',88,[pArm4,pHead4]);
 joint4('p',88,pArm4,214,285,.025*Math.sin(t*3.4)+.31*gesture);
 joint4('p',88,pHead4,331,214,.05*Math.sin(t*2.3)+.065*gesture+.024*(amp/100),()=>{
   const a=clamp((amp-14)/70);
   if(a>0){
     g.save();g.translate(326,129);g.rotate(-.29*a);g.translate(-326,-129);
     g.clip(new Path2D('M289 171Q322 154 326 124Q358 191 291 186Z'));patch4('p',88);g.restore();
     g.beginPath();g.moveTo(295,166);g.quadraticCurveTo(322,154,326,123);g.quadraticCurveTo(332+12*a,168+10*a,295+14*a,166+17*a);g.closePath();g.fillStyle='#280f25';g.fill();
     g.beginPath();g.ellipse(312+4*a,161+9*a,10*a,6*a,-.47,0,tau);g.fillStyle='#fc8290';g.fill()
   }
   const blink=clamp(1-Math.abs(t%3.89-1.47)/.125);
   if(blink)for(let [x,y,w] of [[349,87,23],[250,100,9]]){
      g.save();g.beginPath();g.ellipse(x,y,w,24,-.06,0,tau);g.clip();
      g.fillStyle=grad(y-24,48,'#fe9d20','#f9d21f');g.fillRect(x-w-1,y-25,w*2+2,50*blink);
      ln(x-w,y-25+50*blink,x+w,y-25+50*blink,'#633326',3);g.restore()
   }
 })
}


const gHead4=new Path2D('M161 -4H510V270H195L161 213Z');
const gHand4=new Path2D('M-5 75H143L127 312L108 392L45 391H-5Z');
function poet4(t,say,beat){
 base4('g',81,[gHead4,gHand4]);
 joint4('g',81,gHand4,88,373,-.068+.121*Math.sin(4.2*t)*beat-.18*beat);
 joint4('g',81,gHead4,296,267,-beat*.14+.041*Math.sin(t*3.4)+.023*Math.sin(t*7.7),()=>{
  if(!say)return;
  g.save();g.translate(291,213);g.rotate(.25);
  let h=9+23*Math.abs(Math.sin(t*14.6)*Math.cos(t*3.5));
  g.fillStyle='#1f1230';g.beginPath();g.moveTo(-42,-7);g.quadraticCurveTo(-1,12,42,-7);g.bezierCurveTo(25,h+9,-22,h+10,-42,-7);g.fill();
  g.beginPath();g.ellipse(1,h*.48+2,19,h*.21,0,0,tau);g.fillStyle='#ca6688';g.fill();g.restore()
 });
 if(say){g.save();glow(mint,24);disk(236,391,29,'#8fffff72');g.restore()}
}


