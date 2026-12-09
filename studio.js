'use strict';
const studioActivities = {
 freeze:{mode:'timed',cover:'pose-march',intro:'그림과 소리 신호에 맞춰 제자리에서 걷고 멈춰요.',welcome:'그림을 보세요. 출발 하면 제자리에서 걷고, 멈춰 하면 그대로 멈춰요.',tip:'주변에 부딪힐 것이 없는 곳에서, 뛰지 않고 제자리에서 합니다.',rounds:[
  ['pose-march','제자리에서 걸어요','출발! 제자리에서 천천히 걸어요.',5,'go'],
  ['pose-still','그대로 멈춰요','멈춰! 발을 바닥에 두고 그대로 있어요.',4,'stop'],
  ['pose-march','다시 걸어요','다시 출발! 한 발씩 걸어 봐요.',5,'go'],
  ['pose-still','그대로 멈춰요','멈춰! 두 발을 바닥에 딱.',4,'stop'],
  ['pose-march','마지막으로 걸어요','마지막 출발! 제자리에서 걸어요.',5,'go'],
  ['pose-still','멈춰요','멈춰! 발을 바닥에 두고 그대로 있어요.',4,'stop']]},
 mirror:{mode:'timed',cover:'pose-tree',intro:'아이 그림의 자세를 하나씩 따라 해요.',welcome:'그림 속 친구가 움직이면, 나도 따라 해 봐요.',tip:'두 발을 바닥에 두고 편하게 움직여요. 몸이 불편하면 그 동작은 건너뜁니다.',rounds:[
  ['pose-tree','나무처럼 위로','나무처럼 두 손을 위로 쭉 올려요.',6,'move'],
  ['pose-wings','비행기처럼 옆으로','비행기처럼 양팔을 옆으로 펴요.',6,'move'],
  ['pose-knees','두 손은 무릎 위','손을 무릎에 대고 무릎을 살짝 굽혀요.',6,'move'],
  ['pose-still','두 발은 바닥에','이제 두 발을 바닥에 딱 두고 편하게 서 봐요.',5,'stop']]},
 rhythm:{mode:'rhythm',cover:'pose-clap',intro:'색 불빛과 북소리를 따라 같은 순서로 눌러요.',welcome:'색과 소리를 잘 보세요. 불빛이 끝나면 같은 차례로 눌러요.',tip:'첫 판은 두 번만 들려줍니다. 도중에 언제든 다시 들을 수 있어요.',rounds:[[0,1],[1,1,0],[0,1,0]]},
 wash:{mode:'wash',cover:'wash',intro:'손 씻는 그림을 보고, 거품 타이머에 맞춰 문질러요.',welcome:'먼저 물로 손을 적시고 비누를 묻혀요.',tip:'젖은 손으로 태블릿을 다루지 않도록 물에서 떨어진 곳에 두세요. 아이가 손 씻는 중에는 버튼을 누르지 않아도 자동으로 다음 그림으로 넘어갑니다.',rounds:[
  ['wash-wet','물을 묻히고 비누를 짜요','먼저 물로 손을 적시고 비누를 묻혀요.',9,'prep'],
  ['wash-rub','거품으로 문질러요','손바닥, 손등, 손가락 사이를 거품으로 문질러요.',20,'timer'],
  ['wash-rinse','헹구고 말려요','흐르는 물로 거품을 헹구고 깨끗한 수건으로 손을 말려요.',0,'rinse']]},
 calm:{mode:'breath',cover:'calm',intro:'꽃이 커지고 작아지는 속도를 따라 편하게 숨 쉬어요.',welcome:'꽃이 커지면 숨을 들이쉬고, 작아지면 천천히 내쉬어요. 힘들면 그냥 쉬어도 돼요.',tip:'억지로 숨을 크게 쉬거나 참을 필요가 없습니다.',rounds:Array.from({length:6},(_,i)=>i%2?[null,'천천히 내쉬어요','천천히 내쉬어요.',4,'out']:[null,'편하게 들이쉬어요','편하게 들이쉬어요.',3,'in'])}
};
const storyClues=[
 {x:46,y:36,label:'초록이',line:'초록이가 바닥에 앉아서 그림책을 보고 있어요.'},
 {x:50,y:70,label:'그림책',line:'책 왼쪽에는 사과나무가 있고, 오른쪽에는 토끼가 앉아 있어요.'},
 {x:87,y:21,label:'나뭇잎',line:'초록색 잎이 긴 줄기에 달려 있어요. 꼭 작은 나무 같아요.'}
];
const feelingClues=[
 {name:'기뻐요',tone:'happy',line:'기뻐요! 보고 싶던 친구를 만나서 입이 활짝 웃어요.'},
 {name:'속상해요',tone:'sad',line:'속상해요. 쌓아 둔 블록이 무너졌어요. 눈물이 날 수도 있어요.'},
 {name:'화나요',tone:'angry',line:'화나요. 아직 놀고 있는데 친구가 장난감을 가져갔어요. 말로 알려 줄 수 있어요.'},
 {name:'걱정돼요',tone:'worry',line:'걱정돼요. 처음 가는 곳이라 무슨 일이 있을지 궁금하고 긴장돼요.'}
];
const extrasStudio={
 feelings:'얼굴을 하나 눌러 보세요. 그 표정은 어떤 마음일까요?',

 story:'그림 속에서 동그랗게 빛나는 곳을 하나씩 눌러 보세요.',
 end:'여기까지 해봤어요. 편하게 쉬거나 한 번 더 해도 좋아요.',
 rhythmTry:'괜찮아요. 불빛과 소리를 한 번 더 들려줄게요.',
 rhythmReady:'이번에는 네 차례!',
 rhythmCorrect:'같은 차례로 눌렀어요!',
 washDone:'손 씻기가 끝났어요!'
};
const studioLines=()=>Array.from(new Set(Object.values(studioActivities).flatMap(x=>[x.welcome,...(x.mode==='rhythm'?[]:x.rounds.map(r=>r[2]))]).concat(storyClues.map(x=>x.line),feelingClues.map(x=>x.line),Object.values(extrasStudio))));
let sceneClock=null,sceneFrame=null,sceneEnd=0,sceneRun=false,scenePos=0,sceneEpoch=0,rhythmAt=0,sceneFlash=-1,sceneHint='',storyFound=new Set(),storyActive=-1;
const isStudio=a=>!!a&&(!!studioActivities[a.id]||a.id==='story'||a.id==='emotion');
function clearSceneTimers(){
 clearTimeout(sceneClock);cancelAnimationFrame(sceneFrame);sceneClock=null;sceneFrame=null;sceneEpoch++;sceneRun=false;stopBeat();
}
function resetStudio(){clearSceneTimers();scenePos=0;sceneFlash=-1;sceneHint='';rhythmAt=0;storyFound=new Set();storyActive=-1}
function sceneNavigationStop(){clearSceneTimers()}
function studioWelcome(a){return a?.id==='story'?extrasStudio.story:a?.id==='emotion'?extrasStudio.feelings:studioActivities[a?.id]?.welcome}
function studioSay(a){
 if(a.id==='story')return storyActive>=0?storyClues[storyActive].line:extrasStudio.story;
 if(a.id==='emotion')return storyActive>=0?feelingClues[storyActive].line:extrasStudio.feelings;
 const c=studioActivities[a.id];return !sceneRun||c.mode==='rhythm'?c.welcome:c.rounds[scenePos]?.[2]||c.welcome;
}
function studioTitle(a,detail){
 const text=studioActivities[a.id]?.tip;
 return '<div class="topline detail-head"><h1>'+esc(a.title)+'</h1>'+(detail?chip(detail):'')+'</div><p class="muted detail-intro">'+esc(a.intro)+'</p>'+(text?'<details class="studio-note"><summary>보호자 안내</summary><p>'+esc(text)+'</p></details>':'');
}
function studioDone(a){
 return studioTitle(a,'완료')+'<section class="panel finish-panel">'+art('leaf')+'<h2>끝까지 해봤어요</h2>'+ready(a)+'<div class="buttons">'+b('한 번 더','studio-restart','','quiet')+b('다른 활동 고르기','back-group',a.group,'quiet')+'</div></section>';
}
function storyView(a){
 if(scenePos===99)return studioDone(a);
 const clues=storyClues.map((r,i)=>'<button type="button" class="story-dot '+(storyFound.has(i)?'found':'')+'" style="--x:'+r.x+'%;--y:'+r.y+'%" data-action="story-spot" data-id="'+i+'" aria-label="'+r.label+'">'+(storyFound.has(i)?'✓':'<span></span>')+'</button>').join('');
 return studioTitle(a,storyFound.size+' / 3')+'<section class="panel studio-panel"><div class="story-canvas">'+picture('story','초록이가 방 안에서 그림책을 보는 모습')+clues+'</div><div class="lesson-heading"><h2>'+esc(storyActive<0?'그림을 눌러 이야기를 들어봐요':storyClues[storyActive].label)+'</h2>'+listen()+'</div><p class="scene-caption" aria-live="polite">'+esc(storyActive<0?'반짝이는 곳을 눌러 보세요.':storyClues[storyActive].line)+'</p>'+(storyFound.size===3?b('그림 탐험 마치기','studio-finish','','primary'):'')+'</section>';
}
function faceArt(tone){
 const art={
  happy:['#efc77a','M36 76 Q60 99 84 76','M27 57q7-10 15 0 M78 57q8-10 15 0'],
  sad:['#a8c5d7','M40 85 Q60 66 80 85','M29 58h9 M81 58h9'],
  angry:['#dd9a82','M39 83 Q60 70 81 83','M26 47l17 8 M77 55l17-8 M30 62h8 M80 62h8'],
  worry:['#b1c5a3','M53 80 Q60 73 67 80 Q60 86 53 80','M26 58q8-10 16-6 M78 52q8-4 16 6 M30 63h6 M84 63h6']
 }[tone];
 return '<svg viewBox="0 0 120 120" class="feeling-face" aria-hidden="true"><circle cx="60" cy="60" r="51" fill="'+art[0]+'" stroke="#886858" stroke-width="2"/><circle cx="26" cy="74" r="8" fill="#c86d5d" opacity=".35"/><circle cx="94" cy="74" r="8" fill="#c86d5d" opacity=".35"/><path d="'+art[1]+' '+art[2]+'" fill="none" stroke="#493c38" stroke-linecap="round" stroke-width="5"/></svg>';
}
function feelingView(a){
 if(scenePos===99)return studioDone(a);
 const current=feelingClues[storyActive];
 const tiles=feelingClues.map((card,i)=>'<button type="button" class="feel-button '+(storyActive===i?'is-picked':'')+'" data-action="feeling-select" data-id="'+i+'" aria-pressed="'+(storyActive===i)+'">'+faceArt(card.tone)+'<span>'+esc(card.name)+'</span></button>').join('');
 return studioTitle(a,storyFound.size+' / 4')+'<section class="panel studio-panel"><div class="lesson-heading"><h2>'+esc(current?.name||'어떤 마음일까요?')+'</h2>'+listen()+'</div><div class="feel-grid">'+tiles+'</div><p class="scene-caption" aria-live="polite">'+esc(current?.line||'얼굴을 눌러 어떤 마음인지 들어 보세요.')+'</p>'+(current?b('마치기','studio-finish','','primary'):'')+'</section>';
}
function studioDetail(a){
 if(a.id==='story')return storyView(a);
 if(a.id==='emotion')return feelingView(a);
 const c=studioActivities[a.id];
 if(scenePos===99)return studioDone(a);
 const running=sceneRun, phase=c.rounds[scenePos], intro=!running&&(!scenePos||c.mode==='rhythm');
 let artHtml='', label='', action='', counter='';
 if(c.mode==='rhythm'){
  const soundPads=['숲빛 북','햇빛 북'].map((n,i)=>'<button type="button" aria-label="'+n+'" class="sound-pad pad-'+i+(sceneFlash===i?' lit':'')+'" data-action="rhythm-pad" data-id="'+i+'" '+(sceneRun?'disabled':'')+'><span class="pad-symbol" aria-hidden="true">'+(i===0?'●':'◆')+'</span><span>'+n+'</span></button>').join('');
  label=sceneHint||'북소리를 따라 눌러요';artHtml='<div class="sound-pads">'+soundPads+'</div><div class="beat-progress" aria-label="'+rhythmAt+'개 맞혔어요">'+phase.map((n,i)=>'<span class="'+(i<rhythmAt?'filled':'')+'"></span>').join('')+'</div>';
  action=b(sceneRun?'들어 보세요':sceneHint?'다시 듣기':'소리 들려줘','rhythm-demo','','primary',sceneRun);
 }else{
  const [image,title,line,seconds,kind]=phase;
  label=(intro&&c.mode!=='wash')?(c.mode==='breath'?'꽃의 움직임을 따라 숨 쉬어요':'그림을 보고 준비해요'):title;
  if(c.mode==='breath')artHtml='<div class="breath-stage '+(running?'breath-'+kind:'')+'" style="--phase-time:'+seconds+'s"><div class="breath-flower" aria-hidden="true">'+Array.from({length:6},(_,i)=>'<span style="--petal:'+i+'"></span>').join('')+'<i></i></div></div>';
  else artHtml='<div class="pose-stage cue-'+kind+(c.mode==='wash'?' wash-scene':'')+'">'+picture(image,title)+(kind==='timer'?'<div class="soap-bubbles" aria-hidden="true"><i></i><i></i><i></i></div>':'')+'</div>';
  if(running&&seconds)counter='<div class="cue-meter" role="progressbar" aria-label="남은 시간" aria-valuemin="0" aria-valuemax="'+seconds+'" aria-valuenow="'+seconds+'"><i></i></div>'+(kind==='timer'?'<p class="wash-seconds"><strong id="scene-seconds">20</strong>초</p>':'');
  action=c.mode==='wash'?(kind==='prep'?(running?b('잠깐 멈추기','studio-pause','','quiet'):b('손 씻기 시작','studio-begin','','primary')):kind==='rinse'?b('손 씻기 끝','studio-finish','','primary'):b('잠깐 멈추기','studio-pause','','quiet')):running?b('그만하기','studio-restart','','quiet'):b('시작','studio-begin','','primary');
 }
 const progress=c.mode==='rhythm'?(scenePos+1)+' / '+c.rounds.length:c.mode==='wash'?(scenePos+1)+' / 3':running?(scenePos+1)+' / '+c.rounds.length:'준비';
 return studioTitle(a,progress)+'<section class="panel studio-panel"><div class="cue-label lesson-heading"><h2 aria-live="polite">'+esc(label)+'</h2>'+listen()+'</div>'+artHtml+counter+'<div class="studio-buttons buttons">'+action+'</div></section>';
}
function schedulePhase(a,duration){
 clearTimeout(sceneClock);cancelAnimationFrame(sceneFrame);
 const v=++sceneEpoch;sceneEnd=performance.now()+duration*1000;
 const tick=()=>{
  if(v!==sceneEpoch||!sceneRun)return;
  const ms=Math.max(0,sceneEnd-performance.now()),bar=$('.cue-meter'), s=Math.ceil(ms/1000);
  if(bar){bar.querySelector('i').style.transform='scaleX('+ms/(duration*1000)+')';bar.setAttribute('aria-valuenow',s)}
  const label=$('#scene-seconds');if(label&&label.textContent!==String(s))label.textContent=s;
  if(ms>0)sceneFrame=requestAnimationFrame(tick);
 };
 tick();sceneClock=setTimeout(()=>{if(v!==sceneEpoch||page!=='detail'||getCurrent()?.id!==a.id)return;scenePos++;startScenePhase(a)},duration*1000);
}
function finishStudio(a){
 resetStudio();scenePos=99;completeActivity(a);readLine(a.id==='wash'?extrasStudio.washDone:extrasStudio.end);
}
function startScenePhase(a){
 const phase=studioActivities[a.id].rounds[scenePos];if(!phase){finishStudio(a);return}
 sceneRun=phase[3]>0;draw();readLine(phase[2]);if(sceneRun)schedulePhase(a,phase[3]);
}
let drumEngine=null,beats=[];
function stopBeat(){for(const o of beats){try{o.stop()}catch{}}beats=[]}
function drum(i){
 if(!narration)return;
 try{
  const Type=window.AudioContext||window.webkitAudioContext;if(!Type)return;drumEngine??=new Type();
  if(drumEngine.state!=='running')drumEngine.resume().catch(()=>{});
  const osc=drumEngine.createOscillator(),gain=drumEngine.createGain(),now=drumEngine.currentTime;
  osc.type='sine';osc.frequency.setValueAtTime(i===0?393:589,now);osc.frequency.exponentialRampToValueAtTime(i===0?250:453,now+.18);
  gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.23,now+.015);gain.gain.exponentialRampToValueAtTime(.0001,now+.26);
  osc.connect(gain).connect(drumEngine.destination);osc.start();osc.stop(now+.28);beats.push(osc);
  osc.onended=()=>{beats=beats.filter(x=>x!==osc);osc.disconnect();gain.disconnect()};
 }catch{}
}
function rhythmDemo(a){
 clearSceneTimers();stopDino();sceneRun=true;rhythmAt=0;sceneHint='보고 들어요';sceneFlash=-1;draw();
 const run=sceneEpoch, arr=studioActivities[a.id].rounds[scenePos];
 if(narration){try{const Type=window.AudioContext||window.webkitAudioContext;if(Type){drumEngine??=new Type();drumEngine.resume().catch(()=>{})}}catch{}}
 let k=0;
 const next=()=>{
  if(run!==sceneEpoch||getCurrent()?.id!==a.id||page!=='detail')return;
  if(k>=arr.length){sceneRun=false;sceneHint=extrasStudio.rhythmReady;draw();readLine(sceneHint);return}
  sceneFlash=arr[k++];draw();drum(sceneFlash);
  sceneClock=setTimeout(()=>{sceneFlash=-1;draw();sceneClock=setTimeout(next,280)},515);
 };
 sceneClock=setTimeout(next,210);
}
function rhythmTap(a,i){
 if(sceneRun||sceneHint!==extrasStudio.rhythmReady)return;
 const arr=studioActivities[a.id].rounds[scenePos];drum(i);
 if(arr[rhythmAt]!==i){rhythmAt=0;sceneFlash=-1;sceneHint='다시 보고 들어요';draw();readLine(extrasStudio.rhythmTry);return}
 rhythmAt++;sceneFlash=i;draw();
 const pulse=++sceneEpoch;
 sceneClock=setTimeout(()=>{
  if(pulse!==sceneEpoch||page!=='detail'||getCurrent()?.id!==a.id)return;
  sceneFlash=-1;draw();
 },250);
 if(rhythmAt===arr.length){
  sceneHint='같은 차례로 눌렀어요!';draw();readLine(extrasStudio.rhythmCorrect);
  clearTimeout(sceneClock);sceneClock=setTimeout(()=>{
   if(pulse!==sceneEpoch||page!=='detail'||getCurrent()?.id!==a.id)return;
   scenePos++;if(scenePos>=studioActivities[a.id].rounds.length){finishStudio(a);return}
   rhythmAt=0;sceneFlash=-1;sceneHint='';draw();
  },1400);
 }
}
function onStudio(action,id,a){
 if(!isStudio(a)||page!=='detail')return false;
 switch(action){
  case 'narrate':readLine(studioSay(a),true);break;
  case 'studio-restart':if(a.id==='rhythm')beginReplay(byId(a.id));resetStudio();draw();readLine(studioWelcome(a));break;
  case 'studio-pause':resetStudio();draw();break;
  case 'studio-begin':
   resetStudio();startScenePhase(a);break;
  case 'studio-finish':finishStudio(a);break;
  case 'rhythm-demo':rhythmDemo(a);break;
  case 'rhythm-pad':rhythmTap(a,Number(id));break;
  case 'feeling-select':{
   const i=Number(id),clue=feelingClues[i];if(clue){storyActive=i;storyFound.add(i);draw();readLine(clue.line);$('[data-action="feeling-select"][data-id="'+i+'"]')?.focus()}break
  }
  case 'story-spot':{
   const i=Number(id),clue=storyClues[i];if(clue){storyActive=i;storyFound.add(i);draw();readLine(clue.line);$('[data-action="story-spot"][data-id="'+i+'"]')?.focus()}break
  }
  default:return false;
 }
 return true;
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&sceneRun&&page==='detail'&&isStudio(getCurrent())){resetStudio();stopDino();draw()}});
