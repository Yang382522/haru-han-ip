'use strict';
const curriculumAreas={habits:'신체운동·건강',play:'신체운동·건강',safety:'신체운동·건강',words:'의사소통',feelings:'사회관계',arts:'예술경험',math:'자연탐구',nature:'자연탐구'};
const curriculumTopics={habits:'건강하게 생활하기',play:'신체활동 즐기기',safety:'안전하게 생활하기',words:'듣기와 말하기',feelings:'더불어 생활하기',math:'생활 속에서 탐구하기',nature:'자연과 더불어 살기',arts:'창의적으로 표현하기'};
const curriculumRecent=[...ART_EXPANSION.map(a=>({...a,group:'arts'})),...NATURE_EXPANSION.map(a=>({...a,group:'nature'})),...EVERYDAY_EXPANSION].map(a=>({...a,kind:'curriculum',topic:a.topic||curriculumTopics[a.group]}));
GROUPS.push({id:'arts',name:'그림과 소리',sub:'색을 칠하고, 소리를 내고, 이야기를 꾸며요',icon:'pen',tone:'rose'},{id:'nature',name:'자연 관찰',sub:'궁금한 것을 살펴보고, 결과를 비교해요',icon:'leaf',tone:'sage'});
ACTIVITIES.push(...curriculumRecent);
const curriculumArt={arts:['#f4dceb','#f2c789','#bc776c'],nature:['#dde8d2','#f3d486','#67815f'],words:['#f4e2c3','#eec386','#b67152'],feelings:['#f2dcd5','#e9af9d','#ac675f'],play:['#dce8df','#eed08a','#577b67'],habits:['#f3e4cf','#ecc18f','#b17b55']};
const isSceneArt=s=>typeof s==='string'&&(/^(?:\.\/)?[a-zA-Z0-9_/-]+\.(webp|svg|png)$/.test(s)||s.startsWith('data:image/svg+xml,'));
function symbol(s,label){
 const count=typeof s==='string'&&s.match(/^quantity:([1-5])$/);
 if(count)return '<span class="leaf-count-objects" aria-hidden="true">'+objectPicture('apple').repeat(Number(count[1]))+'</span>';
 const painted=paperChoice(s,label); if(painted)return painted;
 if(isSceneArt(s))return '<img class="nur-symbol nur-illustration" src="'+esc(s)+'" alt="" draggable="false">';
 return '<span class="nur-symbol" aria-hidden="true">'+esc(s)+'</span>';
}
COVER.arts='art-sky-ink';COVER.nature='nature-birdwatch';
for(const a of curriculumRecent) COVER[a.id]=a.id;
const lightRound=curriculumRecent.find(a=>a.id==='nature-shadow').rounds[0];
Object.assign(lightRound,{free:true,cards:BOOK_BASE['nature-shadow'],effects:[BOOK_COPY.lightOn,BOOK_COPY.lightOff]});
delete lightRound.answer;
let nurseryFamilyOpen=false;
let nurseryAt=0,nurseryResult='',nurserySolved=false,nurseryTrade=[],nurseryPick=-1,nurseryFlash=-1,nurseryDemo=false,nurseryEpoch=0,nurseryClocks=[],nurseryInk='#bb725e',nurseryStrokes=[],nurseryVisited=new Set(), nurseryHeard=false, nurseryWrong=-1, nurseryGallery=[];
function nurseryCancel(){
 nurseryEpoch++;nurseryClocks.forEach(clearTimeout);nurseryClocks=[];nurseryDemo=false;nurseryFlash=-1;
}
function nurseryReset(full=false){
 nurseryCancel();if(full){nurseryAt=0;nurseryGallery=[];nurseryFamilyOpen=false;}nurseryResult='';nurserySolved=false;nurseryTrade=[];nurseryPick=-1;nurseryInk='#bb725e';nurseryStrokes=[];nurseryVisited=new Set();nurseryHeard=false;nurseryWrong=-1;if(typeof resetEnglishRound==='function')resetEnglishRound(nurseryAt);
}
function nurseryCurrent(a){return a?.kind==='curriculum'?a.rounds[nurseryAt]:null}
function nurseryPrompt(a){const r=nurseryCurrent(a);return nurseryResult||r?.say||soundText[7]}
function nurseryFigures(cards){return '<div class="nur-figures">'+cards.map(c=>'<figure>'+symbol(c[1],c[0])+'<figcaption>'+esc(c[0])+'</figcaption></figure>').join('')+'</div>'}
const isExperiment=(a,r)=>r.free&&['nature-float','nature-ramp','nature-absorb','nature-magnify','nature-shadow'].includes(a.id);
function experimentScene(a,i){
 const scenes={
  'nature-shadow':[['light-on','손전등 빛에 공룡 그림자가 나왔어요'],['light-off','불이 꺼져 그림자가 안 보여요']],
  'nature-float':[['float-leaf','잎이 수면에 떠 있는 모습'],['float-rock','돌이 물속 바닥에 놓인 모습'],['float-base','잔잔한 물']],
  'nature-ramp':[['ball','경사로를 구르는 공'],['box','경사로를 따라 내려가는 상자'],['ramp-base','기울어진 길']],
  'nature-absorb':[['absorb-wet','천이 물을 머금었어요'],['absorb-beads','비닐 위에 물방울이 맺혔어요'],['drop','물방울을 떨어뜨려요']],
  'nature-magnify':[['zoom-leaf','돋보기로 본 잎맥'],['zoom-flower','돋보기로 본 꽃의 가운데'],['magnifier','돋보기']]
 }[a.id];
 const [key,label]=scenes[i]||scenes.at(-1);
 return '<div class="nur-experiment leaf-experiment" role="img" aria-label="'+esc(label)+'">'+leafScene(key)+'</div>';
}
function curriculumPreview(a){
 if(a.kind!=='curriculum')return null;
 return (a.group==='english'?a.rounds:replayExample(a)).map((r,i)=>({caption:a.group==='english'&&!r.free?r.say+' · '+r.meaning:bookCaption(a,r,i),html:(isExperiment(a,r)?experimentScene(a,0):r.canvas?bookCover(a.id,a.title):nurseryFigures(isLiteralSocial(a)?r.cards:r.show?.length?r.show:r.cards))+bookGuideMarkup(a,r,i,true)}));
}
function nurseryPaint(a,r){
 const src=r.show?.[0]?.[1];
 return '<div class="book-drawing">'+(src?'<figure class="book-inspiration">'+(symbol(src,r.show[0][0])||bookCover(a.id,a.title))+'<figcaption>'+esc(r.show[0][0])+'</figcaption></figure>':'')+'<div class="nur-paint"><canvas id="nurseryCanvas" aria-label="손가락으로 그림 그리는 도화지"></canvas></div></div>';
}
const isLiteralSocial=a=>['leaf-my-boundary','leaf-friend-ask','leaf-happy-help','english-hello','english-kind-words'].includes(a.id);
function curriculumView(a){
 const r=nurseryCurrent(a), name=bookTitle(a);
 if(a.group==='english'&&englishIsStudy(a,r))return englishStudyView(a,r);
 if(!r)return '<section class="book-done">'+(nurseryGallery.length?'<div class="book-gallery">'+nurseryGallery.map((img,i)=>'<img src="'+img+'" alt="내가 그린 '+(i+1)+'번째 그림">').join('')+'</div>':bookCover(a.id))+'<div><p>놀이를 마쳤어요</p><h1>'+esc(name)+'</h1>'+ready(a)+'<div class="buttons">'+b('한 번 더','nur-restart','','primary')+b('다른 놀이','back-group',a.group,'quiet')+'</div></div></section>';
 const memory=r.goal&&r.memory!==false;
 const sound=!!(memory||r.demo||r.sound), experiment=isExperiment(a,r);
 const selection=!isLiteralSocial(a)&&r.free&&!experiment&&nurseryPick>=0&&!/^[●◆▁▅█✧]$/.test(r.cards[nurseryPick]?.[1])?r.cards[nurseryPick]:null;
 const pic=bookCover(a.id), hasScene=!!(experiment||r.show?.length||r.canvas||selection);
 const playsound=sound?'<button class="book-demo" data-action="nur-demo" type="button" '+(nurseryDemo?'disabled':'')+'>'+bookSpeakerSvg+'<span>'+esc(nurseryDemo?'듣는 중':nurseryHeard?'다시 들어요':BOOK_COPY.demo)+'</span></button>':'';
 const order=r.goal?'<div class="nur-order" aria-label="순서 놀이 진행">'+r.goal.map((_,i)=>'<span class="'+(nurseryTrade[i]!==undefined?'filled':'')+'">'+(nurseryTrade[i]===undefined?'<i></i>':symbol(r.cards[nurseryTrade[i]][1],r.cards[nurseryTrade[i]][0]))+'</span>').join('')+'</div>':'';
 const stage=experiment?experimentScene(a,nurseryPick):a.id==='nature-shadow'?experimentScene(a,1):r.canvas?nurseryPaint(a,r):r.show?.length?'<div class="book-clue">'+nurseryFigures(r.show)+'</div>':'';
 const reaction=selection?'<div class="book-response" aria-hidden="true">'+symbol(selection[1],selection[0])+'</div>':'';
 const choices=r.cards.map(([label,shape,value],i)=>{
  const picked=nurseryPick===i||nurseryFlash===i;
  const painted=typeof value==='string'&&/^#[\da-f]{6}$/i.test(value);
  const tone=Number.isFinite(value)&&/^[●◆▁▅█✧]$/.test(shape);
  const pic=painted?'<span class="nur-swatch" style="--swatch:'+value+'"></span>':tone?leafTone(label,i):symbol(shape,label);
  const visited=experiment&&nurseryVisited.has(i)||r.goal&&r.memory===false&&nurseryTrade.includes(i);
  const locked=nurseryDemo||memory&&!nurseryHeard||nurserySolved&&!r.free&&!r.canvas||r.goal&&r.memory===false&&nurseryTrade.includes(i);
  return '<button type="button" aria-label="'+esc(label)+'" class="book-choice'+(picked?' picked':'')+(nurseryWrong===i?' try-again':'')+(visited?' visited':'')+(a.group==='english'&&!r.free&&englishMisses>=2&&!nurserySolved&&i===r.answer?' coached':'')+'" data-action="nur-option" data-id="'+i+'" aria-pressed="'+picked+'" '+(locked?'disabled':'')+'><span class="book-choice-art">'+pic+'</span><span class="book-choice-label">'+esc(label)+'</span>'+(visited?'<span class="book-choice-mark">'+bookTick+'</span>':'')+'</button>';
 }).join('');
 const canNext=!!(nurserySolved||r.free&&(experiment?nurseryVisited.size===r.cards.length:nurseryPick>=0)||r.canvas&&nurseryStrokes.length);
 const note=nurseryResult||(experiment?(nurseryVisited.size<r.cards.length?BOOK_COPY.both:BOOK_COPY.done):memory&&nurseryHeard?BOOK_COPY.turn:'');
 return '<section class="book-play book-tone-'+a.group+(isLiteralSocial(a)?' leaf-social':'')+(r.canvas?' book-paint-play':'')+'"><header class="book-play-head"><div class="book-page-icon">'+pic+'</div><h1>'+esc(name)+'</h1>'+bookProgress(nurseryAt,a.rounds.length)+bookListen(a.group==='english'?'영어 다시 듣기':undefined)+'</header><div class="book-page"><h2 class="book-cue">'+esc(bookCaption(a,r,nurseryAt))+'</h2>'+((['leaf-story-order','leaf-listen-find'].includes(a.id)||a.group==='english'&&!r.free)&&r.key?'<details class="book-transcript"><summary>들은 말 보기</summary><p'+(a.group==='english'?' lang="en"':'')+'>'+esc(r.say)+'</p></details>':'')+((hasScene||a.id==='nature-shadow')?stage+reaction:'')+(sound?'<div class="book-demo-wrap">'+playsound+'</div>':'')+order+'<div class="book-choices '+(r.canvas?'book-palette':'')+'">'+choices+'</div><div class="book-foot"><p class="book-note" role="status">'+(a.group==='english'&&nurseryResult&&(/[A-Za-z]/).test(nurseryResult)?'<span lang="en" class="english-echo">'+esc(note)+'</span>'+(nurserySolved&&r.meaning?'<small class="english-meaning">'+esc(r.meaning)+'</small>':''):esc(note))+'</p><div class="book-actions">'+(a.group==='english'&&!r.free&&!nurserySolved?b('그림 소리 듣기','nur-en-study','','quiet'):'')+(r.goal&&nurseryTrade.length&&!nurserySolved?b('다시 놓기','nur-undo','','quiet'):'')+(r.canvas?b('한 획 지우기','nur-clear','','quiet',!nurseryStrokes.length):'')+bookNext(nurseryAt+1===a.rounds.length?BOOK_COPY.finish:BOOK_COPY.next,canNext)+'</div></div>'+bookGuideMarkup(a,r,nurseryAt)+'</div></section>';
}
function nurseryTone(freq){
 if(!narration)return;
 try{
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  if(!AudioEngine)return;
  ac??=new AudioEngine();if(ac.state==='suspended')ac.resume().catch(()=>{});
  const t=ac.currentTime;
  for(const [ratio,amp,tail] of [[1,.17,.48],[2.01,.035,.23],[3.11,.012,.12]]){
   const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=freq*ratio;o.connect(g);g.connect(ac.destination);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.013);g.gain.exponentialRampToValueAtTime(.0001,t+tail);o.start(t);o.stop(t+tail+.02);o.onended=()=>{o.disconnect();g.disconnect()};
  }
 }catch{}
}
function nurseryFocus(sel){view.querySelector(sel)?.focus({preventScroll:true})}
function nurseryDemoPlay(r){
 if(!r||(r.goal&&r.memory===false)||nurseryDemo)return;
 const seq=r.goal||r.demo||[r.sound]; if(seq.some(n=>!Number.isFinite(n)))return;
 stopDino();nurseryCancel();nurseryDemo=true;if(!nurserySolved&&r.goal)nurseryTrade=[];
 const epoch=nurseryEpoch;
 seq.forEach((n,i)=>nurseryClocks.push(setTimeout(()=>{if(epoch!==nurseryEpoch)return;nurseryFlash=r.goal?n:-1;nurseryTone(r.goal?(Number(r.cards[n]?.[2])||350+140*n):n);draw()},i*620)));
 nurseryClocks.push(setTimeout(()=>{if(epoch!==nurseryEpoch)return;nurseryFlash=-1;nurseryDemo=false;nurseryHeard=true;nurseryWrong=-1;draw();nurseryFocus('[data-action="nur-option"]:not(:disabled)')},seq.length*620));draw();
}
function nurseryFeedback(msg,read=true){nurseryResult=msg;draw();if(read)readLine(msg);nurseryFocus(nurserySolved?'[data-action="nur-next"]':'[data-action="nur-option"]:not(:disabled)')}
function curriculumAction(a,action,id){
 if(a?.kind!=='curriculum'||page!=='detail')return false;
 const r=nurseryCurrent(a);
 if(a.group==='english'&&englishPlayAction(a,r,action,id))return true;
 if(action==='narrate'){readLine(a.group==='english'&&englishIsStudy(a,r)?EN_CUE.kind:bookCue(a,r,nurseryAt)||soundText[7],true);return true}
 if(!action.startsWith('nur-'))return false;
 if(action==='nur-restart'){beginReplay(byId(a.id));nurseryReset(true);draw();travelPrompt();return true}
 if(!r)return true;
 if(action==='nur-family-guide'){nurseryFamilyOpen=!nurseryFamilyOpen;draw();nurseryFocus('.book-family-toggle');return true}
 if(action==='nur-demo'){nurseryDemoPlay(r);return true}
 if(action==='nur-undo'){nurseryTrade=[];nurseryPick=-1;nurseryResult='';draw();return true}
 if(action==='nur-clear'){nurseryStrokes.pop();nurseryResult='';draw();return true}
 if(action==='nur-next'){
  if(!nurserySolved&&!(r.free&&(isExperiment(a,r)?nurseryVisited.size===r.cards.length:nurseryPick>=0))&&!(r.canvas&&nurseryStrokes.length))return true;
  if(r.canvas){const pad=$('#nurseryCanvas');if(pad){const thumb=document.createElement('canvas');thumb.width=360;thumb.height=Math.max(110,Math.round(360*pad.height/pad.width));const t=thumb.getContext('2d');t.fillStyle='#fff8e5';t.fillRect(0,0,thumb.width,thumb.height);t.drawImage(pad,0,0,thumb.width,thumb.height);nurseryGallery.push(thumb.toDataURL('image/png'));}}
  nurseryAt++;nurseryReset();if(nurseryAt>=a.rounds.length){completeActivity(a);readLine(soundText[7])}else{draw();travelPrompt()}return true;
 }
 if(action!=='nur-option'||nurseryDemo||(r.goal&&r.memory!==false&&!nurseryHeard)||nurserySolved&&!r.free&&!r.canvas)return true;
 const i=Number(id), c=r.cards[i];if(!c)return true;
 nurseryPick=i;nurseryWrong=-1;
 if(r.canvas){if(/^#[0-9a-f]{6}$/i.test(c[2]))nurseryInk=c[2];draw();nurseryFocus('[data-action="nur-option"][data-id="'+i+'"]');return true}
 const hasTone=Number.isFinite(c[2]);
 if(hasTone){stopDino();nurseryTone(c[2])}
 if(r.free){nurseryVisited.add(i);nurseryFeedback(r.effects?.[i]||r.win||'내가 고른 소리나 그림이에요!',!hasTone);return true}
 if(r.goal){
  if(r.memory!==false&&!hasTone){stopDino();nurseryTone(350+140*i)}
  if(r.goal[nurseryTrade.length]!==i){nurseryTrade=[];nurseryWrong=i;nurseryFeedback(r.hint||'다시 한 번 살펴봐요.');return true}
  nurseryTrade.push(i);
  if(nurseryTrade.length===r.goal.length){nurserySolved=true;nurseryFeedback(r.win||'순서대로 놓았어요!',!hasTone)}
  else{nurseryResult='';draw();nurseryFocus('[data-action="nur-option"]:not(:disabled)')}
  return true;
 }
 nurserySolved=i===r.answer;if(!nurserySolved)nurseryWrong=i;
 if(a.group==='english'&&!nurserySolved&&++englishMisses>=2){nurseryFeedback('이 그림을 같이 눌러요: '+r.meaning,false);readLine(r.win);nurseryFocus('[data-action="nur-option"][data-id="'+r.answer+'"]');return true}
 nurseryFeedback(nurserySolved?(r.win||'찾았어요!'):(r.hint||'다시 한 번 살펴봐요.'));return true;
}
function curriculumInit(){
 const canvas=$('#nurseryCanvas');if(!canvas)return;
 const rect=canvas.getBoundingClientRect(), ratio=Math.min(devicePixelRatio||1,2);
 canvas.width=rect.width*ratio;canvas.height=rect.height*ratio;
 const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=Math.max(7,Math.min(14,rect.width*.022));
 let pointer=null,stroke=null;
 function redraw(){ctx.clearRect(0,0,rect.width,rect.height);for(const s of nurseryStrokes){const [x,y]=s.points[0];ctx.strokeStyle=s.color;ctx.globalAlpha=.86;ctx.beginPath();ctx.moveTo(x*rect.width,y*rect.height);ctx.lineTo(x*rect.width+.15,y*rect.height+.15);let prev=s.points[0];s.points.slice(1).forEach(([a,b])=>{ctx.quadraticCurveTo(prev[0]*rect.width,prev[1]*rect.height,(prev[0]+a)*rect.width/2,(prev[1]+b)*rect.height/2);prev=[a,b]});ctx.lineTo(prev[0]*rect.width,prev[1]*rect.height);ctx.stroke()}}
 function point(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]}
 redraw();
 canvas.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;canvas.setPointerCapture(pointer);stroke={color:nurseryInk,points:[point(e)]};nurseryStrokes.push(stroke);redraw();const n=view.querySelector('[data-action="nur-next"]');if(n)n.disabled=false;const undo=view.querySelector('[data-action="nur-clear"]');if(undo)undo.disabled=false};
 canvas.onpointermove=e=>{if(e.pointerId===pointer){stroke.points.push(point(e));redraw()}};
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===pointer){pointer=null;stroke=null}};
}
function curriculumLines(){
 return [...new Set(curriculumRecent.flatMap(a=>a.rounds.flatMap(r=>[r.say,r.hint,r.win,...(r.effects||[])] )).concat(['내가 고른 소리나 그림이에요!','다시 한 번 살펴봐요.','순서대로 놓았어요!','찾았어요!']).filter(Boolean))];
}
