'use strict';
const hero3=new Image();
hero3.src='scene3/heroes.jpg';
const examples3=[
 ['они стро','я','т дом','строить','II','-ят','строят'],
 ['котята мурлыч','у','т','мурлыкать','I','-ут','мурлычут'],
 ['тени ре','ю','т','реять','I','-ют','реют'],
 ['кто-то кле','и','т обои','клеить','II','-ит','клеит'],
 ['муравьи тащ','а','т ветку','тащить','II','-ат','тащат'],
 ['медведь вороча','е','тся','ворочаться','I','-ет','ворочается']
];
const hint3=[[13,14],[15,16],[17,18,19],[20,21,22]];
let gramRequest3=0,gramPos3=-1,gramTail3=0,cue3=0,phase3='',hintIndex=0,answerTime=0,badLetter='',gramStart=-1,gramWord=-1,gramUntil=0;
const isTask3=i=>i>=taskStart&&i<final3;
function waitForIrina3(dt){
  // Windows can queue synthesis while the system voice starts up.
  // Do not advance the board before the first word or clip slow speech.
  if(gramWord>=0||gramStart>=0&&clock-gramStart>.45)elapsed+=dt;
  if(clock-Math.max(gramRequest3,gramWord,gramStart)>45){stopTalk();tip('Голос Грэма недоступен. Продолжаем с субтитрами.')}
}
function prepareThird(i){
  gramTail3=0;
  if(i<sceneStart){cue3=0;return}
  phase3=isTask3(i)?'ask':'talk';hintIndex=0;badLetter='';
  cue3=isTask3(i)?0:i===final3?23:i-sceneStart+1;
  if(!isTask3(i))shots[i]=lines3[cue3];
  if(isTask3(i)){shots[i]=tasks3[i-taskStart];if(!auto)cv.focus({preventScroll:true})}
  gramStart=gramWord=gramPos3=-1;gramRequest3=clock;
  platonTracks[i]=tracks3[cue3];
}
function bindGram3(text,id){
  gramStart=gramWord=gramPos3=-1;gramRequest3=clock;
  text.onstart=()=>{if(id===epoch)gramStart=clock};
  text.onboundary=e=>{
    if(id!==epoch||e.name!=='word')return;
    if(gramWord<0){elapsed=0;gramStart=clock}
    gramWord=clock;gramPos3=e.charIndex;
    const word=text.text.slice(e.charIndex).split(/[\s,.!?]/)[0];
    gramUntil=clock+.09+.067*word.length;
  };
}
function endGram3(){
  gramUntil=clock;gramPos3=Infinity;
  gramTail3=clock+.22;
}
function showHint3(){
  stopTalk();phase3='hint';elapsed=0;
  cue3=hint3[idx-taskStart][hintIndex];shots[idx]=lines3[cue3];platonTracks[idx]=tracks3[cue3];
  el('spoken').textContent=shots[idx][3];voice(shots[idx]);redraw();
}
function answer3(letter){
  if(phase3!=='ask'||!running||auto||!isTask3(idx))return;
  answerTime=clock;
  if(letter===examples3[idx-taskStart+2][1])resolve3(true);
  else{phase3='miss';badLetter=letter;fx('fail')}
  redraw();
}
function resolve3(correct){
  stopTalk();answerTime=clock;phase3='done';cue3=0;elapsed=0;
  let j=idx-taskStart+2, ex=examples3[j];
  shots[idx]=tasks3[j-2];platonTracks[idx]=null;
  el('spoken').textContent=ex[0]+ex[1]+ex[2];
  if(correct)fx(idx===52?'win':'tap');else fx('tap');
}
function tickTask3(){
  if(phase3==='miss'&&clock-answerTime>.68)showHint3();
  else if(phase3==='hint'&&spoken&&clock>=gramTail3&&elapsed>=shots[idx][1]){
    if(++hintIndex<hint3[idx-taskStart].length)showHint3();else resolve3(false)
  }else if(phase3==='done'&&clock-answerTime>1.8)enter(idx+1)
}
function limb3(path,x,y,ang){
  g.save();g.translate(x,y);g.rotate(ang);g.translate(-x,-y);
  g.clip(new Path2D(path));g.drawImage(hero3,0,0);g.restore()
}
// The two articulated legs use the full-length reference illustration.
function legs3(step,lift){
  g.save();g.translate(294,419);g.scale(.846,.846);g.translate(-1030,-530);
  limb3('M956 519 Q1024 536 1103 518 L1115 571 L1114 588 L1078 622 L1057 628 Q1048 644 1020 634 L1015 626 L944 596 Q939 545 956 519',1025,554,0);
  limb3('M944 570 Q989 572 1002 605 L990 642 L978 713 L980 733 Q1001 759 1009 871 L1000 885 L1001 899 C992 923 899 928 877 902 L884 866 Q892 774 925 736 L930 729 L932 629Z',969,584,step*.132);
  limb3('M1062 619 Q1081 583 1114 579 L1134 621 L1164 712 L1161 727 Q1206 767 1191 850 Q1233 861 1229 893 Q1202 919 1066 874 L1074 811 Q1083 758 1115 732 L1111 715 L1085 647Z',1098,603,-step*.132);
  g.restore()
}
function robot3(x,y,w,t,say,pose,step,nod,angle){
  let tip;

  g.save();g.translate(x,y);g.scale(w/512,w/512);
  g.save();g.scale(1,.12);glow(mint,16);disk(0,0,188,'#251737cf','#76ebdc',5);disk(0,0,160,null,'#87eaed70',3);g.restore();
  g.translate(-294,-748-Math.abs(step)*6);
  legs3(step);
  g.translate(294,442);g.rotate(.015*Math.sin(t*2.1)+step*.035);g.translate(-294,-442);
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
    g.clip(mask);g.drawImage(chars[pose],0,0);
    if(pose===2){
      const v=g.getTransform().transformPoint(new DOMPoint(34,127));
      tip=[v.x*W/cv.width,v.y*H/cv.height]
    }
    g.restore()
  }else{layer(false);layer(true)}
  if(say){glow(mint,30);disk(pose===1?249:319,371,22,'#9fffffa8')}
  g.restore();return tip
}
function sphere3(x,y,r,t,amount,gesture){
  g.save();g.translate(x,y);g.scale(r/150,r/150);
  let tint=g.createConicGradient(t*.48,0,0);
  [mint,'#78eaff','#cb83ff','#96429c','#ffa94d','#ffe9af',mint].forEach((c,i)=>tint.addColorStop(i/6,c));
  glow(amount>0?mint:'#a864ff',amount>0?32:17);disk(0,0,144,'#160d34e6',tint,5);
  glow('transparent',0);disk(0,0,151,null,'#ffedc291',1.7);
  g.save();disk(0,0,141);g.clip();g.globalAlpha=.29;disk(0,0,142,tint);g.globalAlpha=1;
  g.translate(0,6+Math.sin(2*t)*3);g.rotate(.034*Math.sin(t*1.87)+(gesture?-.075:0));
  g.scale(.59,.59);g.translate(-231,-229);
  let wing=gesture||Math.sin(t*1.25)>.92;
  g.save();g.translate(200,246);g.rotate(.055*Math.sin(2.5*t)+(gesture?-.085:0));g.translate(-200,-246);
  g.beginPath();g.rect(0,0,415,256);g.clip();
  const open=amount>46;
  g.drawImage(chars[open?4:3],open?-2:0,open?1:0);
  const blink=Math.max(0,1-Math.abs(t%4.63-2.8)/.115);
  if(blink>0){
    g.save();g.beginPath();g.ellipse(243,107,29,25,-.13,0,tau);g.clip();
    g.fillStyle=grad(77,55,'#ffae24','#ffd645');g.fillRect(207,76,73,55*blink);
    ln(208,76+55*blink,277,76+55*blink,'#54252c',3);g.restore()
  }
  g.restore();
  g.save();g.beginPath();g.rect(0,251,512,261);g.clip();g.drawImage(chars[3],0,0);g.restore();
  if(wing){
    g.save();g.translate(335,322);g.rotate(.095*Math.sin(4*t));g.translate(-335,-322);
    g.clip(new Path2D('M342 287 L374 256 L375 120 L525 120 L525 512 L356 512 L344 399 L330 350 Z'));g.drawImage(chars[5],27,0);g.restore()
  }
  g.restore();
  const glass=g.createRadialGradient(-18,-17,65,0,0,145);
  glass.addColorStop(0,'#ffffff00');glass.addColorStop(.8,'#d7fdff19');glass.addColorStop(1,'#e5ffff87');disk(0,0,141,glass);
  g.beginPath();g.ellipse(-72,-96,37,7,-.64,0,tau);g.fillStyle='#ffffffb0';g.fill();disk(-109,-60,5,white);
  star(146*Math.cos(t*.62),146*Math.sin(t*.62),9,white);g.restore()
}

// Miniatures on the six examples
function icon3(j,x,y,t){
 g.save();g.translate(x,y);
 const ink='#281842',peach='#ffaf72',cream='#ffe1ac';
 function oval(a,b,rx,ry,fill,r=0){
  g.beginPath();g.ellipse(a,b,rx,ry,r,0,tau);g.fillStyle=fill;g.fill()
 }
 function shape(path,col){g.fillStyle=col;g.fill(new Path2D(path))}
 if(j===0){
   rect(-21,-4,42,29,4,cream);rect(8,-23,8,17,1,peach);
   shape('M-30 0 L-2 -26 Q0 -28 3 -25 L30 0 L23 4 L0 -16 L-23 5 Z',pink);
   rect(-13,5,11,20,2,'#a45858');rect(5,3,10,11,2,'#299eac');disk(-5,15,1.3,cream);disk(0,-6,4,'#da8563');
   ln(-22,25,22,25,'#b48780',4)
 }else if(j===1){
   g.rotate(Math.sin(t*3)*.07);
   shape('M-22 0 L-25 -24 L-8 -14 L8 -14 L25 -24 L22 2Z',peach);
   shape('M-19 -7 L-21 -18 L-12 -11 M19 -7 L21 -18 L12 -11','#f57876');
   oval(0,4,24,20,peach);oval(0,11,14,10,cream);
   for(let a of [-1,1]){g.beginPath();g.arc(a*10,4,4,pi,tau);g.strokeStyle=ink;g.lineWidth=2.8;g.stroke();for(let b of [0,6])ln(16*a,9+b,29*a,7+b*1.5,cream,1.6)}
   oval(0,9,4,3,'#91475c');ln(0,12,0,15,ink,1.5)
 }else if(j===2){
   shape('M5 -26 A25 25 0 1 0 26 12 Q-6 14 5 -26',cream);
   star(16,-13,7+Math.sin(t*3),white);star(30,-2,4,sky);
   shape('M-31 26 L-13 7 L-5 17 L3 10 L30 26Z','#8870d9')
 }else if(j===3){
   g.rotate(-.22);rect(-18,-19,32,42,4,'#9df1ec');
   for(let a of [-9,4])for(let b of [-6,9])star(a,b,6,'#5a88ba');
   rect(-18,-24,38,11,5,cream,'#eb9252',2);disk(15,-18,5,peach,cream);disk(15,-18,2,ink);
   rect(-22,18,36,9,4,peach,cream);disk(10,22,4,cream)
 }else if(j===4){
   const c='#ff906d';g.translate(0,Math.sin(6*t)*1.2);
   ln(-25,-8,24,-22,cream,4);ln(-16,-11,-12,-20,cream,3);oval(-7,-21,8,4,mint,-.4);
   for(let i=-1;i<=1;i++){ln(0,4,i*13,15,c,2.5);ln(i*13,15,i*18-3,24,c,2.5)}
   oval(-16,5,12,9,c);disk(0,4,7,peach);disk(15,-1,10,c);disk(18,-3,3.7,white);disk(19,-3,2,ink);ln(22,-7,26,-14,c,2);ln(11,-8,9,-16,c,2)
 }else{
   for(let a of [-1,1]){disk(18*a,-15,10,peach);disk(18*a,-15,5,'#a85948')}
   oval(0,2,25,22,'#cd8058');oval(0,10,14,11,cream);
   for(let a of [-1,1])disk(a*10,-2,3,ink);
   oval(0,7,6,4,ink);ln(0,10,0,13,ink,2)
 }
 g.restore()
}
function spell3(j,t,active,done,flash,wrong){
 const [prefix,letter,suffix]=examples3[j],x=559+j%2*482,y=228+Math.floor(j/2)*112;
 const color=wrong?pink:done?mint:active?gold:'#6b5c96';
 g.save();
 if(active)glow(color,11);
 rect(x-231,y-46,462,92,23,grad(y-46,92,done?'#224156':active?'#513354':'#362551',done?'#172c42':'#1b1438'),color,active?3:1.6);glow('transparent',0);
 icon3(j,x-183,y,t);
 let sz=36;
 while(sz>25){font(sz);if(measure(prefix+suffix)+39<354)break;sz--}
 const gap=done?measure(letter):35;
 const width=measure(prefix)+measure(suffix)+gap,start=x+32-width/2,slot=start+measure(prefix)+gap/2;
 txt(prefix,start,y,sz,white,'N','left');
 txt(suffix,slot+gap/2,y,sz,white,'N','left');
 if(done){
  if(flash>=0&&flash<.76)sparkle(slot,y,flash/.76,60);
  glow(mint,12);txt(letter,slot,y,sz,mint,'N')
 }else{
  if(active)glow(color,9);
  rect(slot-16,y-22,32,48,9,active?'#110d24':'#120c29',wrong?pink:active?gold:lilac,2);
  if(wrong)txt(badLetter,slot,y,sz,pink);
  else ln(slot-8,y+12,slot+8,y+12,active?gold:lilac,2.4);
  if(active&&phase3==='ask')hotspot('focus',x-230,y-44,460,88,'Пропуск')
 }
 g.restore();return [slot,y]
}
// Mask only displayed answers. The original dialogue and speech inputs stay intact.
function concealThirdAnswers3(text,revealed,n=0){
 const forms=[['строят','стро…т'],['мурлычут','мурлыч…т'],['реют','ре…т'],['клеит','кле…т'],['тащат','тащ…т'],['ворочается','вороча…тся']];
 forms.forEach(([word,gap],j)=>{
   if(!revealed[j])text=text.replace(new RegExp('(?<![а-яё])'+word+'(?![а-яё])','giu'),match=>match[0]===match[0].toUpperCase()?gap[0].toUpperCase()+gap.slice(1):gap)
 });
 const j=n>=5&&n<=7?0:n>=8&&n<=11?1:n>=13&&n<=14?2:n>=15&&n<=16?3:n>=17&&n<=19?4:n>=20&&n<=22?5:-1;
 if(j>=0&&!revealed[j]){
   text=text.replace(/-(ят|ут|ют|ит|ат|ет)(?![а-яё])/giu,'-…');
   if(n===11||n===19)text=text.replace(/(?<![а-яё])([чщ])[уа](?![а-яё])/giu,'$1…').replace(/(буквой\s+«?)[уа]/giu,'$1…')
 }
 return text
}
function ribbon3(n,j,f,t,movie,solved,revealed){
 const choice=j>=2&&!n;
 let ex=examples3[j],c=ex?.[4]==='I'?mint:gold;
 rect(327,520,946,137,22,grad(520,140,'#17112f','#100c24'),'#68548f',1.8);
 if(choice&&!solved){
  txt(!movie&&phase3==='miss'?'Проверим по начальной форме':'Какую букву вставим?',800,548,29,gold,'M');
  'аеиоуяюы'.split('').forEach((letter,k)=>{
    let x=460+k*97,key='letter-'+letter,over=hover===key||movie&&solved&&ex[1]===letter;
    g.save();if(over)glow(mint,11);
    rect(x-40,575,80,66,17,over?'#346974':'#30234d',over?mint:'#977bbc',2.2);txt(letter,x,603,39,white,'M');g.restore();
    if(!movie&&phase3==='ask')hotspot(key,x-43,569,86,78,letter)
  });return
 }
 if(n===23){txt('Все шесть букв на месте!',800,565,38,gold,'M');rich([['I спряжение   ',mint],['-ет, -ут, -ют',white],['      II спряжение   ',gold],['-ит, -ат, -ят',white]],800,615,30);return}
 if(n<=4&&n>0){
  if(n<=2){txt(n===1?'Вставь пропущенные буквы':'Личные окончания без ударения',800,565,36,gold,'M');txt(n===1?'Сначала два примера разберёт Грэм.':'Как выбрать гласную?',800,616,30,lilac)}
  if(n===3){txt('Безударное личное окончание',800,561,34,white);if(f>.4)txt('Поставь глагол в начальную форму',800,613,35,mint,'M')}
  if(n===4){txt('Если личное окончание безударное',800,552,28,lilac);
    for(let [a,b,d,h] of [['Не на -ить?',496,.18,gold],['Не исключение?',788,.42,gold],['I спряжение',1101,.69,mint]]){
     g.save();g.globalAlpha=.15+.85*ease((f-d)/.08);txt(a,b,608,30,h,'M');if(b>500)txt('→',b===788?622:958,608,28,white);g.restore()
    }
  }return
 }
 if(n===12){txt('Твой ход!',800,565,38,gold,'M');txt('Впиши пропущенные буквы в четырёх глаголах.',800,617,30,white);return}
 if(n===11||n===19){
  let a=revealed[j]?(n===11?'у':'а'):'…';rich([['ч',white],[a,gold,true],['   щ',white],[a,gold,true]],800,562,47);
  txt('Пиши с буквой «'+a+'»',800,618,31,lilac);return
 }
 if(n===21){
  rich([['ворочать',white],['ся',f<.39?pink:'#6a5975'],['    →    ',lilac],['вороч',white],['ать',mint,true]],800,562,39);
  txt('При определении спряжения «-ся» можно отбросить',800,616,29,lilac);return
 }
 let first=[5,8,13,15,17,20].includes(n),second=[6,9,14,16,18,22].includes(n);
 let [a,b,d,inf,cls,ending,form]=ex;
 if(first){
  txt((j===3||j===5?'Что делает?':'Что делают?')+'     →     Что делать?',800,555,31,lilac);
  if(f>(n===17?.37:n===20?.25:.29))txt(concealThirdAnswers3(form,revealed,n),610,611,39,white,'M');
  if(f>.57)txt('→',800,611,40,gold);
  if(f>(n===5||n===8?.79:n===20?.72:.76))txt(inf,988,611,39,c,'M');return
 }
 let pair=j===3?'-ит':j===5?'-ет':cls==='I'?'-ут или -ют':'-ат или -ят';
 let showEnd=revealed[j]&&(!second||f>.69&&n>=13);
 const lemma=j===5?'ворочать':inf;
 rich([[lemma.slice(0,-3),white],[lemma.slice(-3),c,true]],503,568,35);
 txt(j===5?'без «-ся»':'что делать?',503,619,25,lilac);
 if(!second||f>.3){
  txt('→',645,568,32,lilac);txt(cls+' спряжение',802,568,34,c,'M');
  txt('не исключение',800,619,25,lilac)
 }
 if(showEnd){txt('→',958,568,32,lilac);if(!solved&&pair.includes(' или ')){
    const endings=pair.split(' или '),a=n===7?.69:n===10?.64:.67,b=n===7?.89:n===10?.82:.84;
    rich([[endings[0],f>=a&&f<b?white:c,f>=a&&f<b],[' или ',lilac],[endings[1],f>=b?white:c,f>=b]],1100,566,36)
   }else txt(solved?ending:pair,1100,566,38,c,'M');txt(j===3||j===5?'3-е л., ед. ч.':'3-е л., мн. ч.',1100,619,25,lilac)}
}

function drawThird(i,u,t,movie){
 const task=isTask3(i),n=movie?(task?0:i===final3?23:i-36):cue3;
 const sh=movie&&task?tasks3[i-49]:shots[i];
 const [key,dur,who,line]=sh;
 let f=clamp(u/dur);
 if(!muted&&!spoken&&who==='Грэм'&&gramPos3>=0){
   let marks={5:[[16,.32],[28,.56],[45,.81]],8:[[19,.32],[29,.56],[46,.81]],6:[[32,.52],[51,.78]],9:[[33,.52],[45,.78]],7:[[47,.74],[54,.95]],10:[[33,.72],[41,.91]]}[n];
   if(marks){const next=marks.find(([pos])=>pos>gramPos3);
    f=Math.max(marks.filter(([pos])=>pos<=gramPos3).at(-1)?.[1]||0,Math.min(f,next?next[1]-.06:1))}
 }
 const tr=tracks3[n],playing=movie||running,pt=who==='Платон';
 const time=exporting?u:platonAudio?.currentTime??u;
 const amount=pt&&playing&&(movie||muted||!spoken&&!platonAudio?.paused)?tr?.envelope[Math.floor(time/.04)]||0:0;
 const talking=who==='Грэм'&&playing&&(movie||muted?f<.91:!spoken&&gramStart>=0&&(gramWord<0?elapsed>0:clock<gramUntil));
 const j=task?i-47:n>=5&&n<=7?0:n>=8&&n<=11?1:-1;
 const explanationComplete=(movie||muted)?u>=dur:spoken&&u>=(tracks3[n]?.duration??dur);
 const solved=task&&(movie?u>=dur:phase3==='done')||(n===7||n===11)&&explanationComplete;
 const miss=task&&!movie&&phase3==='miss';
 let cap=line,doneCount=0,spots=[];
 const revealed=examples3.map((_,k)=>task?(k<j||k===j&&solved):n===23||n===12||k===0&&(n>7||n===7&&solved)||k===1&&n===11&&solved);
 panel(t);
 for(let k=0;k<6;k++){
   let done=revealed[k];
   if(done)doneCount++;
   const flash=solved&&k===j?(task?(movie?u-dur*.58:t-answerTime):n===7?t-(gramTail3-.22):u-(tracks3[n]?.duration??dur)):-1;
   const scan=n===1&&Math.min(5,Math.floor(f*6))===k;
   spots.push(spell3(k,t,k===j||scan,done,flash,miss&&k===j))
 }
 let title=n===1||n===2?'У Грэма всё получается':n===23?'Готово!':task?(solved?'Проверяем окончание':n?'Разберём вместе':'Вставь пропущенную букву'):'Безударные личные окончания';
 txt(title,743,133,39,white,'M');
 for(let k=0;k<6;k++)disk(1152+k*20,133,6,k<doneCount?mint:'#34264c',k<doneCount?mint:'#9e88c2',1.6);
 ribbon3(n,j,f,t,movie,solved,revealed);
 if(task&&solved){let ex=examples3[j];cap=(!movie&&hintIndex?'Запомни':'Верно')+'! '+ex[0][0].toUpperCase()+ex[0].slice(1)+ex[1]+ex[2]+'.'}
 if(miss)cap='Послушай объяснение и проследи за подсветкой.';
 const drift=n===1?ease(u/1.4):1,point=n>=5&&n<=12,question=n===2||n===6&&f<.52||n===9&&f<.46;
 let walk=n===1?.32*(1-drift):n===5||n===8?Math.sin(pi*ease(u/2.2)):n===12?Math.sin(pi*f):n===23?Math.sin(pi*f):0;
 const step=walk*Math.sin(u*8);
 const rx=1458+(n===1?75:-40)*walk+4*Math.sin(t*1.2),ry=697+Math.sin(t*1.7)*3;
 const rw=point?318:question?287:310,pose=question?1:point&&n!==12?2:0;
 const ox=144+8*Math.sin(t*.86),oy=314+104*Math.sin(.34*t)+9*Math.sin(1.4*t);
 sphere3(ox,oy,120+4*Math.sin(t*.91),t,amount,pt&&(f<.25||n===11||n===1));
 const angle=pose===2?.055*Math.sin(t*2.7)+.12*Math.cos(pi*f):.105*Math.sin(t*1.9);
 const crystal=robot3(rx,ry,rw,t,talking,pose,step,question?-.067:talking?.04*Math.sin(t*4.4):0,angle);
 let a=n===1?Math.min(5,Math.floor(f*6)):j;
 if((point&&!question||n===1||task&&n)&&a>=0){
   let [tx,ty]=spots[a],fromLeft=n===1||task&&n;
   let [sx,sy]=fromLeft?[ox+97,oy+37]:crystal;
   let dest=ty+33;
   g.save();glow(fromLeft?mint:gold,8);
   let shade=g.createLinearGradient(sx,sy,tx,dest);shade.addColorStop(0,fromLeft?'#83eee7c0':'#ffd885c4');shade.addColorStop(.5,'#6dfdfc3a');shade.addColorStop(1,'#78fffaad');
   g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(sx+(fromLeft?70:-70),dest+28,tx+(fromLeft?-105:105),dest+27,tx,dest);g.strokeStyle=shade;g.lineWidth=2.5;g.stroke();
   star(tx,dest,9+2*Math.sin(t*6),mint);g.restore()
 }
 
 if(pose===2){
   let [sx,sy]=crystal;
   g.save();glow(mint,19);disk(sx,sy,17+3*Math.sin(5*t),'#4afffa62');star(sx-6,sy-4,11,white);g.restore()
 }
 if(n===12&&f>.03){
   const a=ease((f-.52)/.48);
   wand(mix(rx-193,823,a),mix(ry-397,548,a)-145*Math.sin(a*pi),.54+.53*a)
 }
 if(task&&movie&&!solved)wand(812,604,.65);
 if(!movie&&ended){button(800,805,482,'Повторить урок','again');return}
 cap=concealThirdAnswers3(cap,revealed,n);
 if(el('spoken').textContent!==cap)el('spoken').textContent=cap;
 caption(cap,who,t);
 if(!movie&&!running){g.fillStyle='#0d082555';g.fillRect(0,0,W,H);button(800,430,344,'Продолжить','resume')}
 else if(!movie&&task&&phase3==='ask'&&ptr)wand(...ptr,.68)
 if(n===1&&u<.47){g.fillStyle='rgba(13,7,30,'+(1-ease(u/.47))*.7+')';g.fillRect(0,0,W,H)}
}
