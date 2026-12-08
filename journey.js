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
function catalogHome(){
 const all=items(), active=all.filter(isOn);
 return '<section class="landing"><div class="landing-copy"><div class="eyebrow">하루를 그림처럼</div><h1>오늘, 뭐 해볼까?</h1><p>초록이와 우리 집 하루를 시작해요.</p></div>'+picture('story')+'</section><div class="shelf-heading"><h2>놀이 고르기</h2></div><div class="menu-grid">'+GROUPS.filter(g=>active.some(a=>a.group===g.id)).map((g,index)=>{
  return '<button class="menu-card illustrated tone-'+g.tone+'" data-action="group" data-id="'+g.id+'">'+picture(COVER[g.id])+'<span class="card-copy"><strong>'+esc(g.name)+'</strong><small>'+esc(g.sub)+'</small></span><span class="card-arrow" aria-hidden="true">›</span></button>'
 }).join('')+'</div>'+(active.length?'':'<section class="panel"><p>보이는 활동이 없어요. 보호자 모드에서 활동을 골라 주세요.</p></section>')+
 '<button class="album-peek" data-action="album">'+art('leaf')+'<span><strong>내 스티커북</strong><small>지금 모은 스티커 '+bank()+'장</small></span><span class="pill">'+bank()+' / '+model.goal+'</span></button>';
}
function listView(){
 const g=gi(chosenGroup);if(!g)return catalogHome();
 const available=items().filter(a=>a.group===g.id&&isOn(a));
 return '<section class="shelf-banner tone-'+g.tone+'"><div class="eyebrow">활동 고르기</div><h1>'+esc(g.name)+'</h1><p>'+esc(g.sub)+'</p></section><div class="activity-grid">'+available.map(a=>{
  const current=statusOf(a), badge=current==='pending'?'보호자 확인 중':current?'오늘 했어요':isReward(a)?'스티커 1장':a.together?'보호자와 함께':'';
  return '<button class="activity-card illustrated tone-'+g.tone+'" data-action="activity" data-id="'+esc(a.id)+'">'+(COVER[a.id]?picture(COVER[a.id]):'<div class="motif" aria-hidden="true">'+(a.group==='safety'?'✦':'❧')+'</div>')+'<span class="card-copy"><strong>'+esc(a.title)+'</strong><small>'+esc(a.intro)+'</small>'+(badge?chip(badge):'')+'</span></button>'
 }).join('')+'</div>';
}
function getCurrent(){return byId(chosenId)}
function resetRound(){answered=false;feedback='';counted=[];placed=[];selected=-1}
function completeActivity(a){if(!logFor()[a.id]){logFor()[a.id]=isReward(a)?'pending':'done';save(isReward(a)?'보호자에게 확인을 부탁해요.':'오늘 활동을 해봤어요!')}else draw()}
function ready(a){
 const s=statusOf(a);
 return s==='pending'?'<p class="task-done">보호자 확인을 기다리고 있어요.</p>':s?'<p class="task-done">오늘 해봤어요!</p>':b('다 했어요','finish',a.id,'primary')
}
function dinoPanel(n){
 return '<p class="echo-card"><small>초록이를 따라 말해요</small><strong>'+esc(dinoLines[n][1])+'</strong></p>';
}
function illustratedStep(a,n){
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
 if(a)readLine(isStudio(a)?studioSay(a):voiceLine(a,cursor));
}
function detailView(){
 const a=getCurrent();if(!a||!isOn(a))return listView();
 if(isStudio(a))return studioDetail(a);
 if(a.kind==='trace'||a.kind==='voice')return trace(a.kind);
 const isQuiz=a.kind==='quiz', length=(isQuiz?a.rounds:a.steps).length, done=cursor>=length;
 const supervision=a.together?'<div class="supervision">'+chip('보호자와 함께')+'<details><summary>보호자 안내</summary><p>'+esc(a.coaching)+'</p></details></div>':'';
 const title='<div class="topline detail-head"><h1>'+esc(a.title)+'</h1>'+chip(done?'완료':(cursor+1)+' / '+length)+'</div><p class="muted detail-intro">'+esc(a.intro)+'</p>'+supervision;
 if(done)return title+'<section class="panel finish-panel">'+art('leaf')+'<h2>끝까지 해봤어요</h2>'+ready(a)+'<div class="buttons">'+b('한 번 더','restart',a.id,'quiet')+b('다른 활동 고르기','back-group',a.group,'quiet')+'</div></section>';
 let content='';
 if(isQuiz){
  const current=a.rounds[cursor], servingGame=current.visual.startsWith('plate:');
  const controls=servingGame?'':answers(current);
  content='<div class="lesson-heading"><h2>'+esc(current.prompt)+'</h2>'+listen()+'</div>'+visual(current.visual)+controls+'<p class="quiz-note" role="status">'+esc(feedback||' ')+'</p>'+
  (answered?'<div class="buttons">'+b(cursor===length-1?'마치기':'다음 문제','forward','','primary')+'</div>':'');
 }else{
  content=illustratedStep(a,cursor)+'<div class="lesson-heading"><h2 class="child-step">'+esc(a.steps[cursor])+'</h2>'+listen(a.id==='pool'?'초록이 말 듣기':'다시 듣기')+'</div>'+(a.id==='pool'?dinoPanel(cursor):'')+'<div class="buttons">'+(cursor?b('이전','previous-step','','quiet'):'')+(cursor===length-1?b('다 했어요','finish-steps',a.id,'primary'):b('다음','forward','','primary'))+'</div>';
 }
 return title+'<section class="panel activity-detail '+(a.group==='math'?'math-stage':'story-stage')+'">'+content+'</section>';
}
function shapeArt(s){const names={circle:'동그라미',triangle:'세모',square:'네모','?':'빈자리'};return '<span role="img" aria-label="'+names[s]+'" class="shape-icon '+(s==='?'?'missing':s)+'">'+(s==='?'?'<span>?</span>':'')+'</span>'}
const apple='<svg class="apple" viewBox="0 0 80 80" aria-hidden="true"><path fill="#56845a" d="M42 22C43 9 59 8 65 11c-3 11-12 16-23 11Z"/><path stroke="#67482f" stroke-width="4" stroke-linecap="round" fill="none" d="M40 25c2-8-1-13-6-18"/><path fill="#c3523f" d="M40 25C18 11 7 28 11 47c3 16 14 27 23 25 4-1 6-2 9-2 6 1 9 4 16-1 11-8 17-28 9-39-6-10-17-10-28-5Z"/><path fill="#e67e59" d="M21 42c-2-5 3-14 9-13 4 1 0 6-3 10s-4 6-6 3Z"/><path fill="#a53731" d="M66 41c0 12-9 24-16 26 7-9 9-19 8-23Z" opacity=".54"/></svg>';
const SHAPES={'동그라미':'circle','세모':'triangle','네모':'square'};
function answers(r){
 return '<div class="answer-grid polished-answers">'+r.choices.map((x,i)=>{
  const answerShape=SHAPES[x];
  return '<button type="button" class="quiet" data-action="answer" data-id="'+i+'" '+(answered?'disabled':'')+'>'+(answerShape?shapeArt(answerShape).replace('role="img"','aria-hidden="true"'):'')+esc(x)+'</button>';
 }).join('')+'</div>';
}
function fruits(n,tap=false){return Array.from({length:Number(n)},(_,i)=>{
 const mark=counted.indexOf(i)+1;
 return tap?'<button class="fruit-button count-apple" type="button" data-action="count-fruit" data-id="'+i+'" aria-label="'+(i+1)+'번째 사과 짚기" aria-pressed="'+(mark>0)+'">'+apple+(mark?'<span class="fruit-number">'+mark+'</span>':'')+'</button>':'<span class="fruit-token" aria-hidden="true">'+apple+'</span>';
}).join('')}
function basket(target){
 const options=Array.from({length:6},(_,i)=>'<div class="orchard-cell">'+(placed.includes(i)?'':'<button class="fruit-button move-fruit '+(selected===i?'picked':'')+'" data-fruit="'+i+'" data-action="select-fruit" data-id="'+i+'" aria-label="'+(i+1)+'번째 사과 고르기" aria-pressed="'+(selected===i)+'" '+(answered?'disabled':'')+'>'+apple+'</button>')+'</div>').join('');
 const inside=placed.map((i,n)=>'<button class="fruit-button return-fruit" data-action="remove-fruit" data-id="'+i+'" aria-label="'+(n+1)+'번째 사과 빼기" '+(answered?'disabled':'')+'>'+apple+'</button>').join('');
 return '<div class="market"><div class="order-ticket" aria-label="주문 사과 '+target+'개"><span>오늘의 주문</span><strong>'+target+'</strong><span>개</span></div><div class="orchard-block"><div class="orchard-source" aria-label="옮길 사과">'+options+'</div><p>사과를 잡고 바구니로 옮겨요.</p></div><div class="drop-basket" role="group" aria-label="사과 바구니, '+placed.length+'개"><button class="drop-target" type="button" data-action="drop-fruit" aria-label="고른 사과를 바구니에 넣기" '+(answered?'disabled':'')+'></button><div class="basket-apples">'+inside+'</div>'+(inside?'':'<span class="basket-empty" aria-hidden="true">여기에 담아요</span>')+'</div><div class="market-bottom"><span aria-live="polite">'+placed.length+'개 담았어요</span>'+b('다 담았어요','check-plate','','primary',answered||!placed.length)+'</div></div>';
}
function visual(v){
 if(!v)return '';
 const [t,...p]=v.split(':');
 if(t==='fruit')return '<div class="count-board"><div class="visual-row" aria-label="사과 그림">'+fruits(p[0],true)+'</div><p class="small counted" aria-live="polite">'+(counted.length?'짚은 사과 '+counted.length+'개':'사과를 하나씩 눌러 보세요.')+'</p></div>';
 if(t==='plate')return basket(Number(p[0]));
 if(t==='compare')return '<div class="visual-row dual-plates"><div class="compare-tray" aria-label="왼쪽 '+p[0]+'개">'+fruits(p[0])+'</div><div class="compare-tray" aria-label="오른쪽 '+p[1]+'개">'+fruits(p[1])+'</div></div>';
 if(t==='words'){const x={butterfly:'🦋',apple:'🍎',grapes:'🍇',wind:'🍃'};return '<div class="visual-row word-picture">'+p.map(i=>'<span aria-hidden="true">'+x[i]+'</span>').join('')+'</div>'}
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
 const n=bank();
 return startPanel('내 스티커북','한 장씩 모아 우리 집 약속을 채워요.','우리 집 기록')+'<section class="panel album"><div class="topline"><h2>모은 스티커</h2>'+chip(n+' / '+model.goal+'장')+'</div><div class="grid" aria-label="스티커 '+n+'장">'+Array.from({length:model.goal},(_,i)=>'<span class="slot '+(i<n?'full':'')+'" aria-hidden="true">'+(i<n?'❧':i+1)+'</span>').join('')+'</div><p><strong>'+esc(model.reward)+'</strong></p><p class="muted">'+(n>=model.goal?'보호자와 보상 이야기를 해봐요.':(model.goal-n)+'장 더 모으면 돼요.')+'</p></section>'
}
function catalogSetup(){
 const g=gi(parentGroup)||GROUPS[0], all=items(), matches=all.filter(a=>a.group===g.id&&a.title.includes(libraryFilter.trim()));
 const totals=all.filter(a=>a.group===g.id), n=totals.filter(isOn).length;
 return '<section class="panel admin-catalog"><div class="topline"><div><h2>아이 화면에 보일 활동</h2><p class="muted small">대분류별로 켜거나 숨길 수 있습니다. 숨겨도 기록은 남습니다.</p></div>'+chip(all.filter(isOn).length+' / '+all.length+'개')+'</div><div class="buttons">'+b('입학 준비 추천만 켜기','preset','','quiet')+b('모두 보이기','all-on','','quiet')+'</div><label class="field">대분류<select id="parentGroup">'+GROUPS.map(q=>'<option value="'+q.id+'"'+(q.id===g.id?' selected':'')+'>'+esc(q.name)+'</option>').join('')+'</select></label><label class="field">활동 검색<input id="catalogSearch" type="search" placeholder="이 대분류에서 이름 검색" value="'+esc(libraryFilter)+'"></label><div id="catalogList"><p class="muted small">'+esc(g.name)+' · '+n+' / '+totals.length+'개 표시</p>'+matches.map(a=>'<article class="settings-row"><div><strong>'+esc(a.title)+'</strong><small>'+esc(a.coaching||a.intro)+'</small></div><div class="toggles"><label><input type="checkbox" data-pref="show" data-id="'+esc(a.id)+'" aria-label="'+esc(a.title)+' 표시" '+(isOn(a)?'checked':'')+'> 표시</label>'+(a.group==='habits'?'<label><input type="checkbox" data-pref="sticker" data-id="'+esc(a.id)+'" aria-label="'+esc(a.title)+' 스티커" '+(isReward(a)?'checked':'')+'> 스티커</label>':'')+'</div></article>').join('')+(matches.length?'':'<p class="muted">이름에 맞는 활동이 없어요.</p>')+'</div></section>';
}
function catalogInit(){
 const group=$('#parentGroup'), filter=$('#catalogSearch'), list=$('#catalogList');
 group.onchange=()=>{parentGroup=group.value;libraryFilter='';draw();$('#parentGroup').focus()};
 filter.oninput=()=>{libraryFilter=filter.value;const temp=document.createElement('div');temp.innerHTML=catalogSetup();list.innerHTML=temp.querySelector('#catalogList').innerHTML};
 const update=e=>{
  const x=e.target;if(!x.dataset.pref)return;const a=byId(x.dataset.id);if(!a)return;
  const key=x.dataset.pref;if(key!=='show'&&!(key==='sticker'&&a.group==='habits'))return;
  prefs()[a.id]={...pref(a.id),[key]:x.checked};
  try{localStorage.setItem('haru-leaf-book-v1',JSON.stringify(model));announce('아이 화면에 반영했습니다.')}catch{announce('저장에 실패했습니다.')}
  const temp=document.createElement('div');temp.innerHTML=catalogSetup();
  const n=list.querySelector('p');if(n)n.textContent=temp.querySelector('#catalogList p').textContent;
  const total=$('.admin-catalog .topline .pill');if(total)total.textContent=items().filter(isOn).length+' / '+items().length+'개';
 };
 list.onchange=update;
}
function onJourney(action,id){
 if(onStudio(action,id,getCurrent()))return true;
 if(action==='narrate'){readLine(voiceLine(getCurrent(),cursor),true);return true}
 if(['previous-step','forward','finish-steps','restart'].includes(action))stopDino();
 if(action==='group'||action==='back-group'){if(gi(id)){chosenGroup=id;go('group')}return true}
 if(action==='album'){go('album');return true}
 if(action==='activity'){
  const a=byId(id);if(a&&isOn(a)){chosenId=a.id;chosenGroup=a.group;cursor=0;resetRound();resetStudio();go('detail');travelPrompt()}return true
 }
 if(action==='restart'){cursor=0;resetRound();draw();travelPrompt();return true}
 if(action==='previous-step'){cursor=Math.max(0,cursor-1);draw();travelPrompt();return true}
 if(action==='answer'){
  const a=getCurrent(), r=a?.rounds?.[cursor];if(!r||answered)return true;
  answered=Number(id)===r.answer;feedback=answered?'찾았어요!':r.hint;draw();readLine(answered?soundText[a.id==='sounds'?16:2]:r.hint);return true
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
  if(!confirm(action==='preset'?'아이 화면에 입학 준비 추천 활동만 보이도록 바꿀까요? 기록은 유지됩니다.':'모든 활동을 다시 표시할까요?'))return true;
  const more=new Set(['count','compare','story','trace','turn','pool']);
  for(const a of items())prefs()[a.id]={...pref(a.id),show:action==='all-on'||!!a.starter||more.has(a.id)};
  save('아이 화면에 반영했습니다.');return true;
 }
 return false
}
function parentSources(){return '<details class="panel"><summary>이 앱의 활동 기준</summary><p class="muted">만 3~4세가 보호자와 짧게 놀고 일상에서 반복해 보도록 구성했습니다. 발달 평가나 교육 진단 도구는 아닙니다.</p><ul><li><a href="https://www.moe.go.kr/boardCnts/view.do?boardID=294&amp;boardSeq=78061&amp;lev=0&amp;m=020402&amp;s=moe" target="_blank" rel="noopener">교육부 · 놀이 중심 누리과정</a></li><li><a href="https://www.cdc.gov/act-early/milestones/3-years.html" target="_blank" rel="noopener">CDC · 만 3세 놀이와 일상</a> · <a href="https://www.cdc.gov/act-early/milestones/4-years.html" target="_blank" rel="noopener">만 4세 놀이와 일상</a></li><li><a href="https://www.cdc.gov/drowning/prevention/index.html" target="_blank" rel="noopener">CDC · 수영장 안전과 보호자 감독</a></li><li><a href="https://www.govinfo.gov/content/pkg/GOVPUB-HE23_1100-PURL-gpo65456/pdf/GOVPUB-HE23_1100-PURL-gpo65456.pdf#page=61" target="_blank" rel="noopener">Head Start · 유아 수 세기와 수량 비교</a></li><li><a href="https://www.cdc.gov/clean-hands/about/" target="_blank" rel="noopener">CDC · 손 씻기</a> · <a href="https://www.mouthhealthy.org/life-stages/babies-and-kids/healthy-habits-babies-and-kids" target="_blank" rel="noopener">미국치과협회 · 유아 양치</a></li></ul></details>'}
