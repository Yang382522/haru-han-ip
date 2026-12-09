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
const showOtherPlay=()=>model.otherPlay===true;
const childCanPlay=a=>!!a&&isOn(a)&&(a.group==='habits'||a.group==='safety'||a.id==='trace'||a.id==='count'||showOtherPlay());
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
let chosenShelf='learn';
const homeCover=a=>COVER[a.id]?picture(COVER[a.id]):art('leaf');
function catalogHome(){
 const active=items().filter(childCanPlay);
 const main=PLAY_STARTERS.map(([id,title])=>[active.find(a=>a.id===id),title]).filter(([a])=>a).map(([a,title])=>pickCard(title,'activity',a.id,homeCover(a),gi(a.group)?.tone||'sage')).join('');
 const shortcuts=HOME_SECTIONS.filter(s=>s.id!=='learn'||showOtherPlay()).map(s=>'<button type="button" class="first-door home-'+s.id+'" data-action="home-section" data-id="'+s.id+'"><span class="first-door-art" aria-hidden="true">'+picture(s.hero)+'</span><span>'+esc(s.id==='learn'?'다른 놀이':s.label)+'</span></button>').join('');
 return '<section class="first-home first-home-two" aria-labelledby="home-heading"><h1 id="home-heading">오늘 뭐 해볼까요?</h1>'+(main?'<div class="pick-grid home-first-picks" aria-label="바로 하는 놀이">'+main+'</div>':'')+'<div class="first-doors" aria-label="생활, 안전과 스티커북">'+shortcuts+'<button type="button" class="first-door first-album" data-action="album" aria-label="내 스티커북"><span class="first-door-art" aria-hidden="true">'+stamp()+'</span><span>스티커북</span></button></div></section>';
}
const PICKS_PER_PAGE=4;
let shelfPage=0, activityPage=0, fromPlayStarter=false;
const PLAY_STARTERS=[['trace','따라 쓰기'],['count','수놀이']];
function returnToPicker(){go(fromPlayStarter?'menu':'group')}
function pickPage(cards,index){
 const pages=Math.max(1,Math.ceil(cards.length/PICKS_PER_PAGE)), at=Math.min(pages-1,Math.max(0,index));
 const pager=pages===1?'':'<nav class="pick-pager" aria-label="목록 페이지">'+b('‹ 이전','pick-page',at-1,'quiet',at===0)+'<span aria-live="polite" aria-label="'+(at+1)+' / '+pages+' 페이지">'+(at+1)+' / '+pages+'</span>'+b('다음 ›','pick-page',at+1,'quiet',at===pages-1)+'</nav>';
 return (cards.length?'<div class="pick-grid">'+cards.slice(at*PICKS_PER_PAGE,(at+1)*PICKS_PER_PAGE).join('')+'</div>':'<p class="home-empty">지금 보이는 활동이 없어요.</p>')+pager;
}
function pickCard(title, action, id, cover, tone='', badge=''){
 return '<button type="button" class="pick-card tone-'+tone+'" data-action="'+action+'" data-id="'+esc(id)+'"><span class="pick-art" aria-hidden="true">'+cover+'</span><strong>'+esc(title)+'</strong>'+(badge?'<small>'+esc(badge)+'</small>':'')+'</button>';
}
function shelfView(){
 const shelf=HOME_SECTIONS.find(s=>s.id===chosenShelf)||HOME_SECTIONS[1];
 if(!showOtherPlay())return catalogHome();
 const active=items().filter(childCanPlay), pinned=homePinned(active);
 const groups=shelf.groups.map(gi).filter(g=>g&&active.some(a=>a.group===g.id));
 const cards=groups.map(g=>pickCard(g.name,'group',g.id,picture(COVER[g.id]),g.tone));
 if(pinned.length)cards.push(pickCard('우리 집 바로가기','group','favorite',homeCover(pinned[0]),'green'));
 return '<section class="pick-screen" aria-labelledby="shelf-title"><h1 id="shelf-title">'+esc(shelf.id==='learn'?'모든 놀이':shelf.label)+'</h1>'+pickPage(cards,shelfPage)+'</section>';
}
function listView(){
 const g=gi(chosenGroup), pinned=chosenGroup==='favorite';if(!g&&!pinned)return catalogHome();
 const available=pinned?homePinned(items().filter(childCanPlay)):items().filter(a=>a.group===g.id&&childCanPlay(a));
 const cards=available.map(a=>{
  const current=statusOf(a), badge=current==='pending'?'보호자 확인 중':current?'오늘 했어요':'';
  return pickCard(bookTitle(a),'activity',a.id,homeCover(a),gi(a.group)?.tone||'green',badge);
 });
 return '<section class="pick-screen" aria-labelledby="activity-list-title"><h1 id="activity-list-title">'+esc(pinned?'우리 집 바로가기':g.name)+'</h1>'+pickPage(cards,activityPage)+'</section>';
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
 if(a.group==='habits'&&COVER[a.id])return '<div class="lesson-picture">'+picture(COVER[a.id],a.title)+'</div>';
 if(COVER[a.id])return '<div class="lesson-picture wide-story">'+picture(COVER[a.id],a.title)+'</div>';
 return '';
}
function travelPrompt(){
 const a=getCurrent();
 if(['trace','voice'].includes(a?.kind)&&tracePage==='write'){readLine(traceSpeechName());return}
 if(a?.group==='english'&&englishIsStudy(a,nurseryCurrent(a))){readLine(EN_CUE.kind);return}
 if(a)readLine(a.kind==='curriculum'?(bookCue(a,nurseryCurrent(a),nurseryAt)||soundText[7]):isStudio(a)?studioSay(a):voiceLine(a,cursor));
}
function detailView(){
 const a=getCurrent();if(!childCanPlay(a))return catalogHome();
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
function shapeArt(s){
 const names={circle:'동그라미',triangle:'세모',square:'네모','?':'빈자리'};
 return s==='?'?'<span role="img" aria-label="빈자리" class="shape-icon missing"><span>?</span></span>':
 '<span role="img" aria-label="'+names[s]+'" class="leaf-shape">'+leafScene('wood-'+s)+'</span>';
}
const apple='<img class="apple" src="./leaf-apple.webp" alt="" draggable="false">';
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
const choiceWordArt={butterfly:()=>objectPicture('butterfly'),apple:()=>objectPicture('apple'),grapes:()=>leafScene('grapes'),wind:()=>leafScene('wind')};
function equalPlateIcon(key){
 const pair=replayToken(key)+replayToken(key);
 return '<span class="choice-equal-img" aria-hidden="true"><span class="leaf-sample-plate">'+pair+'</span><span class="leaf-sample-plate">'+pair+'</span></span>';
}
function plateChoices(p,r){
 const groups=[p[0],p[1]].map((n,i)=>quizChoice(i,(i?'오른쪽':'왼쪽')+' 접시, '+n+'개',fruits(n,false,p[2]),'','compare-tray'));
 return '<div class="choice-compare"><div class="visual-row dual-plates">'+groups.join('')+'</div>'+quizChoice(2,r?.choices[2]||'두 접시에 똑같이 있어요',equalPlateIcon(p[2]),'똑같아요','choice-equal')+'</div>';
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
 if(t==='named-shape')return '';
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
 const g=gi(parentGroup)||GROUPS[0], totals=items().filter(a=>a.group===g.id), n=totals.filter(childCanPlay).length;
 const query=libraryFilter.trim().toLocaleLowerCase('ko'), matches=totals.filter(a=>[a.title,bookTitle(a),a.intro,curriculumAreas[a.group],a.topic||curriculumTopics[a.group]].some(x=>String(x??'').toLocaleLowerCase('ko').includes(query)));
 return '<p class="muted admin-catalog-count">'+esc(g.name)+' · '+n+' / '+totals.length+'개 표시'+(query?' · 검색 '+matches.length+'개':'')+'</p><div class="admin-cards">'+matches.map(a=>'<article class="settings-row admin-activity"><button type="button" class="admin-cover-button" aria-label="'+esc(bookTitle(a))+' 미리보기" aria-expanded="false" aria-controls="admin-preview-'+esc(a.id)+'" data-admin-preview="'+esc(a.id)+'">'+parentCover(a)+'<span class="admin-cover-label">화면 보기</span></button><div class="admin-card-info"><strong>'+esc(bookTitle(a))+'</strong><small>'+esc(a.intro||a.coaching)+'</small>'+(a.legacy?'':'<span class="admin-nuri-tag">'+esc(curriculumAreas[a.group]+' · '+(a.topic||curriculumTopics[a.group]))+'</span>')+'</div><div class="toggles"><label title="아이 화면에 표시"><input type="checkbox" data-pref="show" data-id="'+esc(a.id)+'" aria-label="'+esc(a.title)+' 표시" '+(isOn(a)?'checked':'')+'> 표시</label><label class="parent-pin" title="아이 첫 화면에 바로가기 추가"><input type="checkbox" data-pref="pin" data-id="'+esc(a.id)+'" aria-label="'+esc(bookTitle(a))+' 바로가기에 고정" '+(isOn(a)&&pref(a.id).pin?'checked':'')+' '+(isOn(a)?'':'disabled')+'> 바로가기에 고정</label>'+(a.group==='habits'?'<label title="보호자 확인 후 스티커 지급"><input type="checkbox" data-pref="sticker" data-id="'+esc(a.id)+'" aria-label="'+esc(a.title)+' 스티커" '+(isReward(a)?'checked':'')+'> 스티커</label>':'')+'</div><div id="admin-preview-'+esc(a.id)+'" class="admin-preview" hidden></div></article>').join('')+'</div>'+(matches.length?'':'<p class="muted">검색과 맞는 활동이 없어요.</p>');
}
function catalogSetup(){
 const g=gi(parentGroup)||GROUPS[0], all=items();
 const access='<div class="parent-play-access"><div><strong>아이 놀이 범위</strong><p class="muted small">'+(showOtherPlay()?'다른 놀이도 열려 있어요.':'따라 쓰기와 수놀이만 보여요. 다른 놀이는 보관 중이에요.')+'</p></div>'+b(showOtherPlay()?'다른 놀이 숨기기':'다른 놀이 다시 열기','toggle-other-play','','quiet')+'</div>';
 return '<section class="panel admin-catalog">'+access+'<div class="topline"><div><h2>아이 화면에 보일 활동</h2><p class="muted small">그림을 눌러 미리 보세요. 고정한 활동은 다른 놀이 → 우리 집 바로가기에 보여요.</p><p id="pinCount" class="muted small">홈 바로가기 '+homePinned(all).length+' / '+HOME_PIN_MAX+'개</p></div>'+chip(all.filter(childCanPlay).length+' / '+all.length+'개')+'</div><div class="admin-filters"><label class="field">대분류<select id="parentGroup">'+GROUPS.map(q=>'<option value="'+q.id+'"'+(q.id===g.id?' selected':'')+'>'+esc(q.name)+'</option>').join('')+'</select></label><label class="field">활동 검색<input id="catalogSearch" type="search" placeholder="이 대분류에서 검색" value="'+esc(libraryFilter)+'"></label></div><div class="buttons">'+b('입학 준비 추천 켜기','preset','','quiet')+b('모든 활동 표시','all-on','','quiet')+'</div><div id="catalogList">'+catalogRows()+'</div></section>';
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
  if(key==='pin'&&x.checked&&(!isOn(a)||homePinned().length>=HOME_PIN_MAX&&!pref(a.id).pin)){x.checked=false;announce('바로가기는 활동을 3개까지 고정할 수 있어요. 하나를 빼고 다시 골라 주세요.');return}
  prefs()[a.id]={...pref(a.id),[key]:x.checked,...(key==='show'&&!x.checked?{pin:false}:{})};
  if(key==='show'){const p=x.closest('.settings-row')?.querySelector('[data-pref="pin"]');if(p){p.disabled=!x.checked;p.checked=!!pref(a.id).pin&&x.checked}}
  const pinCount=$('#pinCount');if(pinCount)pinCount.textContent='홈 바로가기 '+homePinned().length+' / '+HOME_PIN_MAX+'개';
  try{localStorage.setItem('haru-leaf-book-v1',JSON.stringify(model));announce('아이 화면에 반영했습니다.')}catch{announce('저장에 실패했습니다.')}
  const all=items(), g=gi(parentGroup)||GROUPS[0], totals=all.filter(a=>a.group===g.id);
  const n=list.querySelector('.admin-catalog-count');
  if(n)n.textContent=g.name+' · '+totals.filter(childCanPlay).length+' / '+totals.length+'개 표시'+(libraryFilter.trim()?' · 검색 '+list.querySelectorAll('.admin-activity').length+'개':'');
  const total=$('.admin-catalog .topline .pill');if(total)total.textContent=all.filter(childCanPlay).length+' / '+all.length+'개';
 };
}
function onJourney(action,id){
 if(curriculumAction(getCurrent(),action,id))return true;
 if(onStudio(action,id,getCurrent()))return true;
 if(action==='narrate'){readLine(['trace','voice'].includes(mode())&&tracePage==='write'?traceSpeechName():voiceLine(getCurrent(),cursor),true);return true}
 if(['previous-step','forward','finish-steps','restart'].includes(action))stopDino();
 if(action==='toggle-other-play'&&page==='parent'){
  model.otherPlay=!showOtherPlay();childPage='menu';shelfPage=activityPage=0;
  save(model.otherPlay?'다른 놀이를 열었어요.':'따라 쓰기와 수놀이만 남겼어요.');return true
 }
 if(action==='pick-page'&&(page==='group'||page==='shelf')){
  const index=Number(id);if(!Number.isInteger(index)||index<0)return true;
  if(page==='group')activityPage=index;else shelfPage=index;
  draw();window.scrollTo(0,0);focusViewHeading();return true
 }
 if(action==='group'||action==='back-group'){
  if(action==='back-group')returnToPicker();
  else if(gi(id)||id==='favorite'){chosenGroup=id;activityPage=0;go('group')}
  return true
 }
 if(action==='album'){go('album');return true}
 if(action==='activity'){
  const a=byId(id);if(childCanPlay(a)){fromPlayStarter=page==='menu';traceReset();if(a.kind==='voice')tracePage='speak';chosenId=a.id;if(page!=='group'){chosenGroup=a.group;activityPage=Math.max(0,Math.floor(items().filter(q=>q.group===a.group&&isOn(q)).findIndex(q=>q.id===a.id)/PICKS_PER_PAGE))}cursor=0;beginReplay(a);resetRound();resetStudio();nurseryReset(true);go('detail');travelPrompt()}return true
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
  if(!confirm(action==='preset'?'입학 준비 추천 12개와 바로가기에 고정한 활동만 보이게 바꿀까요? 기록은 유지됩니다.':'모든 활동을 다시 표시할까요?'))return true;
  const starterSet=new Set(['tidy','brush','wash','count','story','leaf-listen-find','emotion','help','cross','mirror','art-sky-ink','nature-float']);
  for(const a of items())prefs()[a.id]={...pref(a.id),show:action==='all-on'||starterSet.has(a.id)||pref(a.id).pin===true};
  save('아이 화면에 반영했습니다.');return true;
 }
 return false
}
function parentSources(){return '<details class="panel"><summary>이 앱의 활동 기준</summary><p class="muted">만 3~5세 공통 교육과정인 2019 개정 누리과정의 5개 영역을 참고해 새로 만든 놀이입니다. 앱 메뉴는 관심사별로 나눴으며, 누리과정에 연계한 활동에는 해당 영역을, 영어에는 별도 가정 놀이 표시를 붙였습니다. 놀이를 고르는 참고로 써 주세요. 진단이나 평가 도구는 아닙니다.</p><ul><li><a href="https://www.unsw.edu.au/content/dam/pdfs/unsw-canberra/research/2022-10-korean-research-initiatives/2022-10-B1Unit02.pdf#page=3" target="_blank" rel="noopener">한글 획순 참고: UNSW 한국어 자료</a></li><li><a href="https://www.moe.go.kr/boardCnts/view.do?boardID=294&amp;boardSeq=78061&amp;lev=0&amp;m=020402&amp;s=moe" target="_blank" rel="noopener">교육부 · 2019 개정 누리과정</a> · <a href="https://i-nuri.go.kr/board/boardFile/download/26/374/26129.do" target="_blank" rel="noopener">누리과정 5개 영역 해설서</a></li><li><a href="https://www.cdc.gov/act-early/milestones/3-years.html" target="_blank" rel="noopener">CDC · 만 3세 놀이와 일상</a> · <a href="https://www.cdc.gov/act-early/milestones/4-years.html" target="_blank" rel="noopener">만 4세 놀이와 일상</a></li><li><a href="https://www.cdc.gov/drowning/prevention/index.html" target="_blank" rel="noopener">CDC · 수영장 안전과 보호자 감독</a></li><li><a href="https://www.govinfo.gov/content/pkg/GOVPUB-HE23_1100-PURL-gpo65456/pdf/GOVPUB-HE23_1100-PURL-gpo65456.pdf#page=61" target="_blank" rel="noopener">Head Start · 유아 수 세기와 수량 비교</a></li><li><a href="https://www.cdc.gov/clean-hands/about/" target="_blank" rel="noopener">CDC · 손 씻기</a> · <a href="https://www.mouthhealthy.org/life-stages/babies-and-kids/healthy-habits-babies-and-kids" target="_blank" rel="noopener">미국치과협회 · 유아 양치</a></li></ul></details>'}
