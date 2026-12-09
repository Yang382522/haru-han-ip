'use strict';
let chosenGroup='',chosenId='',cursor=0,answered=false,feedback='',parentGroup='habits',libraryFilter='',counted=[],placed=[],selected=-1;
const baseIds=new Set(ACTIVITIES.map(a=>a.id));
function items(){return ACTIVITIES.concat(model.missions.filter(a=>!baseIds.has(a.id)).map(a=>({...a,group:'habits',intro:a.text,steps:[a.text||'보호자와 함께 해봐요.'],kind:'steps',reward:a.sticker,legacy:true})),model.cards.filter(a=>!baseIds.has(a.id)).map(a=>({...a,group:'habits',kind:'steps',intro:'우리 집 생활 카드',legacy:true})))}
function prefs(){
 const raw=model.catalog;
 if(!raw||typeof raw!=='object'||Array.isArray(raw))model.catalog={};
 return model.catalog;
}
function pref(id){const p=prefs();return Object.hasOwn(p,id)&&p[id]&&typeof p[id]==='object'?p[id]:{}}
const isOn=a=>pref(a.id).show!==false;
const isReward=a=>a.group==='habits'&&(pref(a.id).sticker??!!a.reward)===true;
function statusOf(a){return model.days[day()]?.[a.id]}
function byId(id){return items().find(x=>x.id===id)}
function gi(id){return GROUPS.find(x=>x.id===id)}
function chip(s){return pill(s)}
function startPanel(title,sub,label='오늘은'){return '<section class="hero section-hero"><div><div class="eyebrow">'+esc(label)+'</div><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div></section>'}
const HOME_SECTIONS=[
 {id:'life',label:'생활',note:'씻고, 챙기고, 정리해요',hero:'wash',groups:['habits']},
 {id:'learn',label:'놀이',note:'세고, 듣고, 그려요',hero:'shape',groups:['math','words','english','feelings','play','arts','nature']},
 {id:'safe',label:'안전 약속',note:'밖에 나가기 전 살펴봐요',hero:'pool-cover',groups:['safety']}
];
const HOME_PIN_MAX=3;
const homePinned=(all=items())=>all.filter(a=>isOn(a)&&pref(a.id).pin===true).slice(0,HOME_PIN_MAX);
function quickPlay(active){
 const pins=homePinned(active);
 const plan=pins.length?pins:['wash','give','nature-float'].map(k=>active.find(a=>a.id===k)).filter(Boolean).slice(0,1);
 if(!plan.length)return '';
 return '<section class="quick-play" aria-labelledby="quick-play-title"><h2 id="quick-play-title">'+(pins.length?'우리 집 바로가기':'처음이라면')+'</h2><div class="quick-play-grid">'+plan.map(a=>'<button type="button" class="quick-play-tile" data-action="activity" data-id="'+esc(a.id)+'" aria-label="'+esc(bookTitle(a))+' 바로 시작">'+(COVER[a.id]?picture(COVER[a.id]):art('leaf'))+'<span>'+esc(bookTitle(a))+'</span><i aria-hidden="true">▶</i></button>').join('')+'</div></section>';
}
function catalogHome(){
 const all=items(), active=all.filter(isOn);
 const sections=HOME_SECTIONS.map(({groups,...s})=>({...s,groups:groups.map(gi).filter(Boolean),count:active.filter(a=>groups.includes(a.group)).length}));
 const shortcuts=sections.map(s=>'<button type="button" class="home-short home-'+s.id+'" data-action="home-section" data-id="'+s.id+'" aria-controls="home-'+s.id+'">'+picture(s.hero)+'<span><strong>'+esc(s.label)+'</strong><small>'+s.count+'개 활동</small></span></button>').join('');
 const shelves=sections.map(s=>{
  const groups=s.groups.map(g=>({g,count:active.filter(a=>a.group===g.id).length})).filter(x=>x.count);
  return '<section id="home-'+s.id+'" class="home-shelf home-'+s.id+'" aria-labelledby="home-title-'+s.id+'"><header class="home-shelf-head"><div><h2 id="home-title-'+s.id+'" tabindex="-1">'+esc(s.label)+'</h2><p>'+esc(s.note)+'</p></div>'+chip(s.count+'개 활동')+'</header>'+
  (groups.length?'<div class="home-group-grid'+(groups.length===1?' home-single':'')+'">'+groups.map(({g,count})=>'<button class="home-group tone-'+g.tone+'" data-action="group" data-id="'+g.id+'">'+picture(COVER[g.id])+'<span class="home-group-copy"><strong>'+esc(g.name)+'</strong><small>'+esc(g.sub)+'</small></span><span class="home-count">'+count+'개</span></button>').join('')+'</div>':'<p class="home-empty">지금 보이는 활동이 없어요.</p>')+'</section>';
 }).join('');
 return '<section class="home-intro" aria-labelledby="home-heading"><div><h1 id="home-heading">오늘, 뭐 해볼까?</h1><p>우리 집 활동 '+active.length+'개'+(all.length>active.length?' · 보호자 모드에서 더 보기':'')+'</p></div>'+bookCover('book-home')+'</section><div class="home-shortcuts" aria-label="활동 분류 바로 가기">'+shortcuts+'</div>'+quickPlay(active)+albumButton()+shelves;
}
function listView(){
 const g=gi(chosenGroup);if(!g)return catalogHome();
 const available=items().filter(a=>a.group===g.id&&isOn(a));
 const home=HOME_SECTIONS.find(s=>s.groups.includes(g.id));
 return '<section class="shelf-banner tone-'+g.tone+'"><div class="list-meta"><span class="eyebrow">'+esc(home?.label||'활동 고르기')+'</span>'+chip(available.length+'개 활동')+'</div><h1>'+esc(g.name)+'</h1><p>'+esc(g.sub)+'</p></section><div class="activity-grid">'+available.map(a=>{
  const current=statusOf(a), badge=current==='pending'?'보호자 확인 중':current?'오늘 했어요':isReward(a)?'스티커 1장':a.together?'보호자와 함께':'';
  return '<button class="activity-card illustrated tone-'+g.tone+'" data-action="activity" data-id="'+esc(a.id)+'">'+(COVER[a.id]?picture(COVER[a.id]):'<div class="motif" aria-hidden="true">'+(a.group==='safety'?'✦':'❧')+'</div>')+'<span class="card-copy"><strong>'+esc(bookTitle(a))+'</strong><small>'+esc(a.intro)+'</small>'+(badge?chip(badge):replayCount(a)?chip('매번 다른 문제'):'')+'</span></button>'
 }).join('')+'</div>';
}
function getCurrent(){const a=byId(chosenId);return a&&replayActive?.id===a.id?{...a,rounds:replayActive.rounds}:a}
let quizSelection=-1;
function resetRound(){answered=false;feedback='';counted=[];placed=[];selected=-1;quizSelection=-1}
function completeActivity(a){if(!logFor()[a.id]){logFor()[a.id]=isReward(a)?'pending':'done';save(isReward(a)?'보호자에게 확인을 부탁해요.':'오늘 활동을 해봤어요!')}else draw()}
function ready(a){
 const s=statusOf(a);
 return (s==='pending'||s==='sticker')?stampStatus(a,s):s?'<p class="task-done">오늘 해봤어요!</p>':b('다 했어요','finish',a.id,'primary')
}
function dinoPanel(n){
 return '<p class="echo-card"><small>초록이를 따라 말해요</small><strong>'+esc(dinoLines[n][1])+'</strong></p>';
}
function illustratedStep(a,n){
 const animated=typeof storyMotion==='function'?storyMotion(a,n):'';
 if(animated)return animated;
 if(a.id==='pool'&&dinoLines[n])return '<div class="lesson-picture dino-picture">'+picture('pool','손을 흔드는 초록색 아기 공룡 초록이')+'</div>';
 if(a.id==='tidy')return '<div class="lesson-picture">'+picture(['tidy-train','tidy-book','tidy-floor'][n],a.steps[n])+'</div>';
 if(a.gallery){
  const alts=['거울 앞에서 칫솔에 치약을 준비하는 아이','세면대 거울을 보며 앞니를 닦는 아이','어금니 쪽을 닦는 아이','칫솔을 컵에 세워 두는 아이'];
  return '<div class="lesson-picture"><img class="story-picture" src="./brush-'+(n+1)+'.webp" alt="'+esc(alts[n])+'"></div>';
 }
 if(a.group==='habits'&&COVER[a.id])return '<div class="lesson-picture">'+picture(COVER[a.id],a.title)+'</div>';
 if(COVER[a.id])return '<div class="lesson-picture wide-story">'+picture(COVER[a.id],a.title)+'</div>';
 return '';
}
function travelPrompt(){
 const a=getCurrent();
 if(a?.group==='english'&&englishIsStudy(a,nurseryCurrent(a))){readLine(EN_CUE.kind);return}
 if(a)readLine(a.kind==='curriculum'?(bookCue(a,nurseryCurrent(a),nurseryAt)||soundText[7]):isStudio(a)?studioSay(a):voiceLine(a,cursor));
}
function detailView(){
 const a=getCurrent();if(!a||!isOn(a))return listView();
 if(a.kind==='curriculum')return curriculumView(a);
 if(isStudio(a))return studioDetail(a);
 if(a.kind==='trace'||a.kind==='voice')return trace(a.kind);
 const isQuiz=a.kind==='quiz', length=(isQuiz?a.rounds:a.steps).length, done=cursor>=length;
 const supervision=a.together?'<div class="supervision">'+chip('보호자와 함께')+'<details><summary>보호자 안내</summary><p>'+esc(a.coaching)+'</p></details></div>':'';
 const title='<div class="topline detail-head"><h1>'+esc(a.title)+'</h1>'+(isQuiz&&a.group==='math'&&!done?bookProgress(cursor,length):chip(done?'완료':(cursor+1)+' / '+length))+'</div><p class="muted detail-intro">'+esc(a.intro)+'</p>'+supervision;
 if(done)return title+'<section class="panel finish-panel">'+art('leaf')+'<h2>끝까지 해봤어요</h2>'+ready(a)+'<div class="buttons">'+b('한 번 더','restart',a.id,'quiet')+b('다른 활동 고르기','back-group',a.group,'quiet')+'</div></section>';
 let content='';
 if(isQuiz){
  const current=a.rounds[cursor], servingGame=current.visual.startsWith('plate:');
  const controls=servingGame||pictureQuiz(current.visual)?'':answers(current);
  content='<div class="lesson-heading"><h2>'+esc(current.prompt)+'</h2>'+(a.group==='math'||a.id==='sounds'?bookListen():listen())+'</div>'+visual(current.visual,current)+controls+'<p class="quiz-note" role="status">'+esc(feedback||' ')+'</p>'+
  (answered?'<div class="buttons">'+b(cursor===length-1?'마치기':'다음 문제','forward','','primary')+'</div>':'');
 }else{
  content=illustratedStep(a,cursor)+'<div class="lesson-heading"><h2 class="child-step">'+esc(a.steps[cursor])+'</h2>'+listen(a.id==='pool'?'초록이 말 듣기':'다시 듣기')+'</div>'+(a.id==='pool'?dinoPanel(cursor):'')+'<div class="buttons">'+(cursor?b('이전','previous-step','','quiet'):'')+(cursor===length-1?b('다 했어요','finish-steps',a.id,'primary'):b('다음','forward','','primary'))+'</div>';
 }
 return title+'<section class="panel activity-detail '+(a.group==='math'?'math-stage':'story-stage')+'">'+content+'</section>';
}
function shapeArt(s){const names={circle:'동그라미',triangle:'세모',square:'네모','?':'빈자리'};return '<span role="img" aria-label="'+names[s]+'" class="shape-icon '+(s==='?'?'missing':s)+'">'+(s==='?'?'<span>?</span>':'')+'</span>'}
const apple='<svg class="apple" viewBox="0 0 80 80" aria-hidden="true"><path fill="#56845a" d="M42 22C43 9 59 8 65 11c-3 11-12 16-23 11Z"/><path stroke="#67482f" stroke-width="4" stroke-linecap="round" fill="none" d="M40 25c2-8-1-13-6-18"/><path fill="#c3523f" d="M40 25C18 11 7 28 11 47c3 16 14 27 23 25 4-1 6-2 9-2 6 1 9 4 16-1 11-8 17-28 9-39-6-10-17-10-28-5Z"/><path fill="#e67e59" d="M21 42c-2-5 3-14 9-13 4 1 0 6-3 10s-4 6-6 3Z"/><path fill="#a53731" d="M66 41c0 12-9 24-16 26 7-9 9-19 8-23Z" opacity=".54"/></svg>';
const SHAPES={'동그라미':'circle','세모':'triangle','네모':'square'};
function selectionClass(i){return quizSelection!==i?'':answered?' choice-confirmed':' choice-try-again'}
function quizChoice(i,label,pictureHtml,caption='',css=''){
 return '<button type="button" class="quiet choice-tap '+css+selectionClass(i)+'" aria-label="'+esc(label)+'" data-action="answer" data-id="'+i+'" '+(answered?'disabled':'')+'>'+pictureHtml+(caption?'<span class="choice-label">'+esc(caption)+'</span>':'')+(quizSelection===i&&answered?'<span class="choice-correct" aria-hidden="true">'+bookTick+'</span>':'')+'</button>';
}
function pictureQuiz(v){return v?.startsWith('compare:')||v?.startsWith('words:')}
function answers(r){
 return '<div class="answer-grid polished-answers">'+r.choices.map((x,i)=>{
  const shape=SHAPES[x],number=/^[1-6]$/.test(x)?Number(x):0;
  let icon=r.objectOrder?replayObjectArt(replayObjects[r.objectOrder[i]]):shape?shapeArt(shape):number?'<span class="choice-pips choice-pips-'+number+'" aria-hidden="true">'+Array.from({length:number},()=>'<i></i>').join('')+'</span>':'';
  return quizChoice(i,x,icon,x,r.objectOrder?'object-answer':number?'choice-number':'');
 }).join('')+'</div>';
}
const choiceWordArt={
 butterfly:()=>objectPicture('butterfly'),apple:()=>objectPicture('apple'),
 grapes:()=>'<svg class="paper-token" viewBox="0 0 96 92" aria-hidden="true"><ellipse cx="48" cy="81" rx="28" ry="5" fill="#7d6b5426"/><path d="M46 30q0-14 13-19" stroke="#82624e" fill="none" stroke-width="3.5" stroke-linecap="round"/><path d="M46 27Q32 8 19 18q3 17 27 9Z" fill="#879d64"/><g fill="#a27d9f" stroke="#876580" stroke-width="1.5"><circle cx="35" cy="36" r="9"/><circle cx="53" cy="36" r="9"/><circle cx="66" cy="48" r="9"/><circle cx="28" cy="50" r="9"/><circle cx="45" cy="52" r="9"/><circle cx="38" cy="65" r="9"/><circle cx="55" cy="66" r="9"/><circle cx="46" cy="76" r="8"/></g><path d="m31 33 3-2m15 1 3-2m8 15 3-2m-23 6 3-2" fill="none" stroke="#d5b7c3" stroke-width="2.4" stroke-linecap="round"/></svg>',
 wind:()=>'<svg class="paper-token" viewBox="0 0 96 92" aria-hidden="true"><path d="M14 37h48c13 0 14-16 3-18-6-1-10 2-10 7M10 48h67c14 0 15 17 3 18-5 0-9-2-10-6M16 58h31" stroke="#78a2a1" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M31 72q17-7 28 2-14 15-28-2Z" fill="#90a66d"/><path d="m34 73 18 4" stroke="#597a58" stroke-width="2" stroke-linecap="round"/></svg>'
};
const equalPlateIcon='<svg class="choice-equal-img" viewBox="0 0 116 62" aria-hidden="true"><path d="M16 20H3v20h37V20H27m62 0H76v20h37V20h-13" fill="#e5d6ba" stroke="#ab8c60" stroke-width="2" transform="translate(0 7)"/><ellipse cx="21.5" cy="24" rx="19" ry="9" fill="#f9ebd1" stroke="#ab8c60" stroke-width="2.5"/><ellipse cx="94.5" cy="24" rx="19" ry="9" fill="#f9ebd1" stroke="#ab8c60" stroke-width="2.5"/><g fill="#769266"><circle cx="16" cy="23" r="4"/><circle cx="27" cy="23" r="4"/><circle cx="89" cy="23" r="4"/><circle cx="100" cy="23" r="4"/></g><path d="M50 23h16m-16 10h16" stroke="#597960" stroke-width="3.6" stroke-linecap="round"/></svg>';
function plateChoices(p,r){
 const groups=[p[0],p[1]].map((n,i)=>quizChoice(i,(i?'오른쪽':'왼쪽')+' 접시, '+n+'개',fruits(n,false,p[2]),'','compare-tray'));
 return '<div class="choice-compare"><div class="visual-row dual-plates">'+groups.join('')+'</div>'+quizChoice(2,r?.choices[2]||'두 접시에 똑같이 있어요',equalPlateIcon,'똑같아요','choice-equal')+'</div>';
}
function wordChoices(p,r){
 const names={butterfly:'나비',apple:'사과',grapes:'포도',wind:'바람'};
 return '<div class="choice-words">'+p.map((key,i)=>{const name=r?.choices[i]??names[key];return quizChoice(i,name,choiceWordArt[key]?.()||'',name,'choice-word')}).join('')+'</div>';
}
function fruits(n,tap=false,key='apple'){
 const name=replayTokens.find(x=>x[0]===key)?.[1]||'사과',token=replayToken(key);return Array.from({length:Number(n)},(_,i)=>{
 const mark=counted.indexOf(i)+1;
 return tap?'<button class="fruit-button count-apple" type="button" data-action="count-fruit" data-id="'+i+'" aria-label="'+(i+1)+'번째 '+name+' 짚기" aria-pressed="'+(mark>0)+'">'+token+(mark?'<span class="fruit-number">'+mark+'</span>':'')+'</button>':'<span class="fruit-token" aria-hidden="true">'+token+'</span>';
}).join('')}
function basket(target,tone){
 const coloredApple=replayApple(tone);
 const options=Array.from({length:6},(_,i)=>'<div class="orchard-cell">'+(placed.includes(i)?'':'<button class="fruit-button move-fruit '+(selected===i?'picked':'')+'" data-fruit="'+i+'" data-action="select-fruit" data-id="'+i+'" aria-label="'+(i+1)+'번째 사과 고르기" aria-pressed="'+(selected===i)+'" '+(answered?'disabled':'')+'>'+coloredApple+'</button>')+'</div>').join('');
 const inside=placed.map((i,n)=>'<button class="fruit-button return-fruit" data-action="remove-fruit" data-id="'+i+'" aria-label="'+(n+1)+'번째 사과 빼기" '+(answered?'disabled':'')+'>'+coloredApple+'</button>').join('');
 return '<div class="market"><div class="order-ticket" aria-label="주문 사과 '+target+'개"><span>오늘의 주문</span><strong>'+target+'</strong><span>개</span></div><div class="orchard-block"><div class="orchard-source" aria-label="옮길 사과">'+options+'</div><p>사과를 잡고 바구니로 옮겨요.</p></div><div class="drop-basket" role="group" aria-label="사과 바구니, '+placed.length+'개"><button class="drop-target" type="button" data-action="drop-fruit" aria-label="고른 사과를 바구니에 넣기" '+(answered?'disabled':'')+'></button><div class="basket-apples">'+inside+'</div>'+(inside?'':'<span class="basket-empty" aria-hidden="true">여기에 담아요</span>')+'</div><div class="market-bottom"><span aria-live="polite">'+placed.length+'개 담았어요</span>'+b('다 담았어요','check-plate','','primary',answered||!placed.length)+'</div></div>';
}
function visual(v,r){
 if(!v)return '';
 const [t,...p]=v.split(':');
 if(t==='fruit')return '<div class="count-board"><div class="visual-row" aria-label="세어 볼 그림">'+fruits(p[0],true,p[1])+'</div><p class="small counted" aria-live="polite">'+(counted.length?'짚은 그림 '+counted.length+'개':'그림을 하나씩 눌러 보세요.')+'</p></div>';
 if(t==='plate')return basket(Number(p[0]),p[1]);
 if(t==='compare')return plateChoices(p,r);
 if(t==='words')return wordChoices(p,r);
 if(t==='object')return '<div class="visual-row replay-clue">'+replayObjectArt(replayObjects[Number(p[0])],answered||!!feedback)+'</div>';
 if(t==='outline')return '<div class="visual-row shape-board">'+shapeArt(p[0])+'</div>';
 if(t==='named-shape')return '<div class="visual-row replay-clue replay-spoken" aria-hidden="true">◖ ♪</div>';
 const shapes=t==='shapes'?['circle','triangle','square']:[...p,'?'];
 return '<div class="visual-row shape-board">'+shapes.map(shapeArt).join('')+'</div>';
}
function moveApple(i){
 if(answered||i<0||i>=6||placed.includes(i))return;
 placed.push(i);selected=-1;feedback='';draw();readLine(soundText[8+placed.length]);
}
let grab=null;
function basketInit(){
 const market=$('.market');if(!market)return;
 market.addEventListener('pointerdown',e=>{
  const btn=e.target.closest('[data-fruit]');if(!btn||btn.disabled||!e.isPrimary||e.button!==0)return;
  grab={button:btn,id:e.pointerId,i:Number(btn.dataset.fruit),x:e.clientX,y:e.clientY,ghost:null};
  btn.setPointerCapture(e.pointerId);
 });
 market.addEventListener('pointermove',e=>{
  if(!grab||grab.id!==e.pointerId)return;
  if(!grab.ghost&&Math.hypot(e.clientX-grab.x,e.clientY-grab.y)<8)return;
  if(!grab.ghost){
   grab.ghost=document.createElement('div');grab.ghost.className='fruit-ghost';grab.ghost.innerHTML=apple;document.body.append(grab.ghost);grab.button.classList.add('lifting');
  }
  grab.ghost.style.transform='translate('+e.clientX+'px,'+e.clientY+'px) translate(-50%,-50%)';
  market.querySelector('.drop-basket').classList.toggle('hover-drop',!!document.elementFromPoint(e.clientX,e.clientY)?.closest('.drop-basket'));
 });
 const end=(e,cancel)=>{
  if(!grab||grab.id!==e.pointerId)return;
  const g=grab;grab=null;
  g.ghost?.remove();g.button.classList.remove('lifting');
  market.querySelector('.drop-basket').classList.remove('hover-drop');
  if(g.ghost){
   market.classList.add('just-dragged');setTimeout(()=>market.classList.remove('just-dragged'),0);
   if(!cancel&&document.elementFromPoint(e.clientX,e.clientY)?.closest('.drop-basket'))moveApple(g.i);
  }
 };
 market.addEventListener('pointerup',e=>end(e,false));
 market.addEventListener('pointercancel',e=>end(e,true));
 market.addEventListener('lostpointercapture',e=>end(e,true));
}
function albumView(){
 return stickerBook();
}
function parentCover(a){
 const key=a.id==='pool'?'pool':Object.hasOwn(COVER,a.id)?COVER[a.id]:null;
 if(key)return picture(key).replace('<img ','<img loading="lazy" decoding="async" ');
 return '<span class="admin-activity-cover-blank">'+art(a.legacy?'leaf':(gi(a.group)?.icon||'leaf'))+'<small>'+esc(a.legacy?'우리 집 카드':'활동 카드')+'</small></span>';
}
function previewScene(a){
 const scenes=typeof curriculumPreview==='function'?curriculumPreview(a):null;
 if(scenes?.length)return scenes;
 if(Object.hasOwn(studioActivities,a.id)){
  const c=studioActivities[a.id];
  if(c.mode==='rhythm')return [{html:'<div class="sound-pads"><span class="sound-pad"><span class="pad-symbol">●</span>숲빛 북</span><span class="sound-pad pad-1"><span class="pad-symbol">◆</span>햇빛 북</span></div>',caption:'같은 순서로 북을 눌러요.'}];
  if(c.mode==='breath')return [{html:'<div class="breath-stage"><div class="breath-flower" aria-hidden="true">'+Array.from({length:6},(_,i)=>'<span style="--petal:'+i+'"></span>').join('')+'<i></i></div></div>',caption:'꽃이 커지면 들이쉬고, 작아지면 내쉬어요.'}];
  return c.rounds.filter((r,i)=>c.rounds.findIndex(q=>q[0]===r[0])===i).map(([image,caption,_line,seconds,type])=>({html:picture(image,caption),caption:caption+(type==='timer'?' · '+seconds+'초':'')}));
 }
 if(a.id==='story')return [{html:'<div class="story-canvas">'+picture('story','초록이와 그림책')+storyClues.map(c=>'<span class="admin-story-marker" style="--mark-x:'+c.x+'%;--mark-y:'+c.y+'%"></span>').join('')+'</div>',caption:'그림의 빛나는 곳을 누르면 이야기가 들려요.'}];
 if(a.id==='emotion')return [{html:'<div class="feel-grid">'+feelingClues.map(c=>'<div class="feel-button">'+faceArt(c.tone)+'<span>'+esc(c.name)+'</span></div>').join('')+'</div>',caption:'표정을 눌러 어떤 마음인지 들어요.'}];
 if(a.kind==='trace'||a.kind==='voice')return [{html:'<div class="admin-preview-trace" aria-label="나무 따라 쓰기판">나무</div>',caption:a.kind==='voice'?'말한 낱말이 따라 쓰기판에 나타나요.':'낱말을 고르고 글자 위에 따라 써요.'}];
 if(a.kind==='quiz'){
  return replayExample(a).map(r=>{
   const preview=document.createElement('template');
   const before=[counted,placed,selected,answered,quizSelection];
   try{[counted,placed,selected,answered,quizSelection]=[[],[],-1,false,-1];preview.innerHTML=visual(r.visual,r)+(pictureQuiz(r.visual)||r.visual.startsWith('plate:')?'':answers(r))}
   finally{[counted,placed,selected,answered,quizSelection]=before}
   preview.content.querySelectorAll('button').forEach(btn=>{
    const span=document.createElement('span');span.className=btn.className;span.innerHTML=btn.innerHTML;btn.replaceWith(span);
   });
   preview.content.querySelectorAll('.market-bottom,.counted').forEach(x=>x.remove());
   return {html:preview.innerHTML,caption:r.prompt};
  });
 }
 if(a.steps){
  const hasMotion=typeof MOTION_STEPS!=='undefined'&&Object.hasOwn(MOTION_STEPS,a.id);
  const steps=a.steps.length>1&&!a.gallery&&!hasMotion&&!['tidy'].includes(a.id)?a.steps.slice(0,1):a.steps;
  return steps.map((caption,i)=>({html:illustratedStep(a,i),caption}));
 }
 return [{html:parentCover(a),caption:a.intro}];
}
function parentPreview(a){
 return '<p class="admin-preview-label"><strong>아이 화면 미리보기</strong><span>'+(replayCount(a)?'랜덤 출제의 예시예요. ':'')+'기록과 스티커는 바뀌지 않아요.</span></p><div class="admin-scenes">'+previewScene(a).map(({html,caption})=>'<figure><div class="admin-scene-frame">'+(html||'<p class="muted">장면 그림이 없는 카드예요.</p>')+'</div><figcaption>'+esc(caption)+'</figcaption></figure>').join('')+'</div>';
}
function catalogRows(){
 const g=gi(parentGroup)||GROUPS[0], totals=items().filter(a=>a.group===g.id), n=totals.filter(isOn).length;
 const query=libraryFilter.trim().toLocaleLowerCase('ko'), matches=totals.filter(a=>[a.title,bookTitle(a),a.intro,curriculumAreas[a.group],a.topic||curriculumTopics[a.group]].some(x=>String(x??'').toLocaleLowerCase('ko').includes(query)));
 return '<p class="muted admin-catalog-count">'+esc(g.name)+' · '+n+' / '+totals.length+'개 표시'+(query?' · 검색 '+matches.length+'개':'')+'</p><div class="admin-cards">'+matches.map(a=>'<article class="settings-row admin-activity"><button type="button" class="admin-cover-button" aria-label="'+esc(bookTitle(a))+' 미리보기" aria-expanded="false" aria-controls="admin-preview-'+esc(a.id)+'" data-admin-preview="'+esc(a.id)+'">'+parentCover(a)+'<span class="admin-cover-label">화면 보기</span></button><div class="admin-card-info"><strong>'+esc(bookTitle(a))+'</strong><small>'+esc(a.intro||a.coaching)+'</small>'+(a.legacy?'':'<span class="admin-nuri-tag">'+esc(curriculumAreas[a.group]+' · '+(a.topic||curriculumTopics[a.group]))+'</span>')+'</div><div class="toggles"><label title="아이 화면에 표시"><input type="checkbox" data-pref="show" data-id="'+esc(a.id)+'" aria-label="'+esc(a.title)+' 표시" '+(isOn(a)?'checked':'')+'> 표시</label><label class="parent-pin" title="아이 첫 화면에 바로가기 추가"><input type="checkbox" data-pref="pin" data-id="'+esc(a.id)+'" aria-label="'+esc(bookTitle(a))+' 홈에 고정" '+(isOn(a)&&pref(a.id).pin?'checked':'')+' '+(isOn(a)?'':'disabled')+'> 홈에 고정</label>'+(a.group==='habits'?'<label title="보호자 확인 후 스티커 지급"><input type="checkbox" data-pref="sticker" data-id="'+esc(a.id)+'" aria-label="'+esc(a.title)+' 스티커" '+(isReward(a)?'checked':'')+'> 스티커</label>':'')+'</div><div id="admin-preview-'+esc(a.id)+'" class="admin-preview" hidden></div></article>').join('')+'</div>'+(matches.length?'':'<p class="muted">검색과 맞는 활동이 없어요.</p>');
}
function catalogSetup(){
 const g=gi(parentGroup)||GROUPS[0], all=items();
 return '<section class="panel admin-catalog"><div class="topline"><div><h2>아이 화면에 보일 활동</h2><p class="muted small">그림을 누르면 화면을 미리 볼 수 있어요. 홈에 고정해도 나머지 활동은 그대로예요.</p><p id="pinCount" class="muted small">홈 바로가기 '+homePinned(all).length+' / '+HOME_PIN_MAX+'개</p></div>'+chip(all.filter(isOn).length+' / '+all.length+'개')+'</div><div class="admin-filters"><label class="field">대분류<select id="parentGroup">'+GROUPS.map(q=>'<option value="'+q.id+'"'+(q.id===g.id?' selected':'')+'>'+esc(q.name)+'</option>').join('')+'</select></label><label class="field">활동 검색<input id="catalogSearch" type="search" placeholder="이 대분류에서 검색" value="'+esc(libraryFilter)+'"></label></div><div class="buttons">'+b('입학 준비 추천 켜기','preset','','quiet')+b('모든 활동 표시','all-on','','quiet')+'</div><div id="catalogList">'+catalogRows()+'</div></section>';
}
function catalogInit(){
 const group=$('#parentGroup'), filter=$('#catalogSearch'), list=$('#catalogList');
 group.onchange=()=>{parentGroup=group.value;libraryFilter='';filter.value='';list.innerHTML=catalogRows()};
 filter.oninput=()=>{libraryFilter=filter.value;list.innerHTML=catalogRows()};
 list.onclick=e=>{
  const tap=e.target.closest('button[data-admin-preview]');
  if(!tap)return;
  const panel=document.getElementById(tap.getAttribute('aria-controls')), a=byId(tap.dataset.adminPreview);
  if(!panel||!a)return;
  const open=panel.hidden;
  tap.setAttribute('aria-expanded',String(open));
  tap.querySelector('.admin-cover-label').textContent=open?'미리보기 닫기':'화면 보기';
  if(open&&!panel.firstChild)panel.innerHTML=parentPreview(a);
  panel.hidden=!open;
 };
 list.onchange=e=>{
  const x=e.target;if(!x.dataset.pref)return;const a=byId(x.dataset.id);if(!a)return;
  const key=x.dataset.pref;if(!['show','pin'].includes(key)&&!(key==='sticker'&&a.group==='habits'))return;
  if(key==='pin'&&x.checked&&(!isOn(a)||homePinned().length>=HOME_PIN_MAX&&!pref(a.id).pin)){x.checked=false;announce('홈에는 활동을 3개까지 고정할 수 있어요. 하나를 빼고 다시 골라 주세요.');return}
  prefs()[a.id]={...pref(a.id),[key]:x.checked,...(key==='show'&&!x.checked?{pin:false}:{})};
  if(key==='show'){const p=x.closest('.settings-row')?.querySelector('[data-pref="pin"]');if(p){p.disabled=!x.checked;p.checked=!!pref(a.id).pin&&x.checked}}
  const pinCount=$('#pinCount');if(pinCount)pinCount.textContent='홈 바로가기 '+homePinned().length+' / '+HOME_PIN_MAX+'개';
  try{localStorage.setItem('haru-leaf-book-v1',JSON.stringify(model));announce('아이 화면에 반영했습니다.')}catch{announce('저장에 실패했습니다.')}
  const all=items(), g=gi(parentGroup)||GROUPS[0], totals=all.filter(a=>a.group===g.id);
  const n=list.querySelector('.admin-catalog-count');
  if(n)n.textContent=g.name+' · '+totals.filter(isOn).length+' / '+totals.length+'개 표시'+(libraryFilter.trim()?' · 검색 '+list.querySelectorAll('.admin-activity').length+'개':'');
  const total=$('.admin-catalog .topline .pill');if(total)total.textContent=all.filter(isOn).length+' / '+all.length+'개';
 };
}
function onJourney(action,id){
 if(curriculumAction(getCurrent(),action,id))return true;
 if(onStudio(action,id,getCurrent()))return true;
 if(action==='narrate'){readLine(voiceLine(getCurrent(),cursor),true);return true}
 if(['previous-step','forward','finish-steps','restart'].includes(action))stopDino();
 if(action==='group'||action==='back-group'){if(gi(id)){chosenGroup=id;go('group')}return true}
 if(action==='album'){go('album');return true}
 if(action==='activity'){
  const a=byId(id);if(a&&isOn(a)){chosenId=a.id;chosenGroup=a.group;cursor=0;beginReplay(a);resetRound();resetStudio();nurseryReset(true);go('detail');travelPrompt()}return true
 }
 if(action==='restart'){cursor=0;const a=byId(chosenId);if(a)beginReplay(a);resetRound();draw();travelPrompt();return true}
 if(action==='previous-step'){cursor=Math.max(0,cursor-1);draw();travelPrompt();return true}
 if(action==='answer'){
  const a=getCurrent(), r=a?.rounds?.[cursor],i=Number(id);if(page!=='detail'||a?.kind!=='quiz'||!r||answered||!Number.isInteger(i)||i<0||i>=r.choices.length)return true;
  quizSelection=i;answered=i===r.answer;feedback=answered?'찾았어요!':r.hint;draw();
  (answered?view.querySelector('[data-action="forward"]'):view.querySelector('[data-action="answer"][data-id="'+i+'"]'))?.focus({preventScroll:true});
  readLine(answered?soundText[a.id==='sounds'?16:2]:r.hint);return true
 }
 if(action==='count-fruit'){
  const i=Number(id),a=getCurrent(),r=a?.rounds?.[cursor];
  if(r?.visual.startsWith('fruit:')&&i>=0&&i<Number(r.visual.split(':')[1])&&!counted.includes(i)){counted.push(i);draw();readLine(soundText[8+counted.length]);view.querySelector('[data-action="count-fruit"][data-id="'+i+'"]')?.focus()}return true
 }
 if(['select-fruit','drop-fruit','remove-fruit','check-plate'].includes(action)){
  const r=getCurrent()?.rounds?.[cursor];if(!r?.visual.startsWith('plate:')||answered||$('.market.just-dragged'))return true;
  if(action==='select-fruit'){selected=selected===Number(id)?-1:Number(id);draw();if(selected>=0)$('[data-action="select-fruit"][data-id="'+selected+'"]')?.focus();return true}
  if(action==='drop-fruit'){if(selected<0){readLine(soundText[14]);return true}moveApple(selected);$('[data-action="check-plate"]')?.focus();return true}
  if(action==='remove-fruit'){placed=placed.filter(x=>x!==Number(id));feedback='';draw();return true}
  if(!placed.length)return true;
  const target=Number(r.visual.split(':')[1]);
  answered=placed.length===target;feedback=soundText[answered?4:placed.length<target?5:6];draw();readLine(feedback);
  return true
 }
 if(action==='finish-steps'){
  const a=getCurrent();if(a?.kind==='steps'&&a.id===id&&cursor===a.steps.length-1){cursor+=1;completeActivity(a);readLine(soundText[isReward(a)?15:7])}return true
 }
 if(action==='forward'){
  const a=getCurrent();if(!a||(a.kind==='quiz'&&!answered))return true;
  cursor+=1;resetRound();draw();if(a.kind==='quiz'&&cursor===a.rounds.length){completeActivity(a);readLine(soundText[7])}else travelPrompt();return true
 }
 if(action==='finish'){
  const a=byId(id);if(!a||!isOn(a))return true;
  completeActivity(a);return true
 }
 if(page==='parent'&&(action==='preset'||action==='all-on')){
  if(!confirm(action==='preset'?'입학 준비 추천 12개와 홈에 고정한 활동만 보이게 바꿀까요? 기록은 유지됩니다.':'모든 활동을 다시 표시할까요?'))return true;
  const starterSet=new Set(['tidy','brush','wash','count','story','leaf-listen-find','emotion','help','cross','mirror','art-sky-ink','nature-float']);
  for(const a of items())prefs()[a.id]={...pref(a.id),show:action==='all-on'||starterSet.has(a.id)||pref(a.id).pin===true};
  save('아이 화면에 반영했습니다.');return true;
 }
 return false
}
function parentSources(){return '<details class="panel"><summary>이 앱의 활동 기준</summary><p class="muted">만 3~5세 공통 교육과정인 2019 개정 누리과정의 5개 영역을 참고해 새로 만든 놀이입니다. 앱 메뉴는 관심사별로 나눴으며, 누리과정에 연계한 활동에는 해당 영역을, 영어에는 별도 가정 놀이 표시를 붙였습니다. 놀이를 고르는 참고로 써 주세요. 진단이나 평가 도구는 아닙니다.</p><ul><li><a href="https://www.moe.go.kr/boardCnts/view.do?boardID=294&amp;boardSeq=78061&amp;lev=0&amp;m=020402&amp;s=moe" target="_blank" rel="noopener">교육부 · 2019 개정 누리과정</a> · <a href="https://i-nuri.go.kr/board/boardFile/download/26/374/26129.do" target="_blank" rel="noopener">누리과정 5개 영역 해설서</a></li><li><a href="https://www.cdc.gov/act-early/milestones/3-years.html" target="_blank" rel="noopener">CDC · 만 3세 놀이와 일상</a> · <a href="https://www.cdc.gov/act-early/milestones/4-years.html" target="_blank" rel="noopener">만 4세 놀이와 일상</a></li><li><a href="https://www.cdc.gov/drowning/prevention/index.html" target="_blank" rel="noopener">CDC · 수영장 안전과 보호자 감독</a></li><li><a href="https://www.govinfo.gov/content/pkg/GOVPUB-HE23_1100-PURL-gpo65456/pdf/GOVPUB-HE23_1100-PURL-gpo65456.pdf#page=61" target="_blank" rel="noopener">Head Start · 유아 수 세기와 수량 비교</a></li><li><a href="https://www.cdc.gov/clean-hands/about/" target="_blank" rel="noopener">CDC · 손 씻기</a> · <a href="https://www.mouthhealthy.org/life-stages/babies-and-kids/healthy-habits-babies-and-kids" target="_blank" rel="noopener">미국치과협회 · 유아 양치</a></li></ul></details>'}
