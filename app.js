'use strict';
const initial={v:1,goal:20,reward:'함께 하고 싶은 활동 고르기',spent:0,missions:[{id:'tidy',title:'자기 전에 장난감 정리',text:'장난감을 제자리에 놓고 보호자에게 보여줘요.',sticker:true},{id:'bag',title:'내일 가방 챙기기',text:'내일 가져갈 물건을 보호자와 함께 확인해요.',sticker:false}],cards:[{id:'brush',title:'양치 순서',icon:'○',steps:['칫솔과 치약을 준비해요.','치아의 바깥쪽과 안쪽을 닦아요.','씹는 면도 빠뜨리지 않아요.','치약을 뱉고 칫솔을 헹궈 제자리에 둬요.']}],days:{}};
const $=s=>document.querySelector(s), view=$('#view'), key='haru-leaf-book-v1';
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const day=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())};
const uid=()=>crypto.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
const fresh=()=>JSON.parse(JSON.stringify(initial));
let model=fresh();try{const src=localStorage.getItem(key);if(src)model=validate(JSON.parse(src))}catch{announce('저장된 기록을 불러오지 못했어요. 보호자 모드에서 백업을 복원할 수 있어요.')}
let page='menu', childPage='menu', lastChildActivity='', step={}, word='나무', spoken='', voiceRun=null;
function announce(s){$('#notice').textContent=s}
function logFor(d=day()){return model.days[d]??={}}
function earned(){return Object.values(model.days).reduce((a,d)=>a+Object.values(d).filter(s=>s==='sticker').length,0)}
function bank(){return Math.max(0,earned()-model.spent)}
function save(note=''){try{localStorage.setItem(key,JSON.stringify(model));announce(note)}catch{announce('이 기기에 저장하지 못했어요. 보호자 모드에서 기록을 백업해 주세요.')}draw()}
function pill(s){return '<span class="pill">'+esc(s)+'</span>'}
function b(label,action,id='',klass='',disabled=false){return '<button type="button" class="'+klass+'" data-action="'+action+'" data-id="'+esc(id)+'"'+(disabled?' disabled':'')+'>'+esc(label)+'</button>'}
function art(name){return leafScene(name==='pen'?'draw-picture':'leaf','tile-picture')}
const mode=()=>page==='detail'?getCurrent()?.kind:page;
const currentWord=()=>mode()==='voice'?spoken:word;
function trace(){
 const isVoice=mode()==='voice';
 const options=isVoice?'<div class="voice-controls">'+b('말하기','speak','','primary')+'<p id="voiceNote" class="muted small" role="status">기기 내 음성 인식을 쓸 수 없으면, 입력칸에서 아이패드 키보드의 마이크를 눌러 말해 보세요.</p></div>':'<div class="buttons presets trace-picture-options" aria-label="따라 쓸 낱말 고르기">'+[['나무','tree'],['바다','wave'],['사과','apple'],['하늘','sky']].map(([w,pic])=>'<button type="button" class="quiet trace-picture-choice" aria-pressed="'+(word===w)+'" data-action="choose" data-id="'+w+'">'+(objectPicture(pic)||paperSvg(pic))+'<span>'+w+'</span></button>').join('')+'</div>';
 return '<h1 class="section-title">'+(isVoice?'말하고 쓰기':'글씨 연습')+'</h1><section class="panel trace-panel">'+listen()+options+'<label class="field">'+(isVoice?'말한 낱말':'따라 쓸 글자')+'<input id="word" maxlength="12" value="'+esc(currentWord())+'" autocomplete="off" spellcheck="false" placeholder="'+(isVoice?'예: 사과':'예: 나무')+'"></label><div class="trace-paper"><span class="guide">'+esc(currentWord())+'</span><canvas aria-label="따라 쓰기 연습판"></canvas></div><div class="buttons">'+b('다시 쓰기','wipe')+'</div></section>'
}
function say(){
 const field=$('#word'), msg=$('#voiceNote'), R=window.SpeechRecognition||window.webkitSpeechRecognition;
 field.focus();
 if(!R||!('processLocally' in R.prototype)||typeof R.available!=='function'){
  msg.textContent='키보드의 마이크 버튼을 누르고 말해 보세요. 받아 적힌 글자가 바로 연습판에 나와요.';
  return
 }
 if(voiceRun)return;
 msg.textContent='기기 내 한국어 인식을 확인하고 있어요.';
 const settings={langs:['ko-KR'],processLocally:true};
 R.available(settings).then(status=>{
  if(mode()!=='voice'||!msg.isConnected)return;
  if(status!=='available'){msg.textContent='이 기기의 바로 듣기는 준비되지 않았어요. 키보드의 마이크를 눌러 말해 보세요.';return}
  const r=new R();r.lang='ko-KR';r.processLocally=true;r.interimResults=false;r.maxAlternatives=1;voiceRun=r;
  r.onstart=()=>{msg.textContent='듣고 있어요. 낱말 하나를 말해 주세요.'};
  r.onresult=e=>{if(mode()!=='voice'||!field.isConnected)return;field.value=e.results[0][0].transcript.trim().slice(0,12);field.oninput();msg.textContent='받아 적은 낱말이에요. 이제 손가락으로 써봐요.'};
  r.onerror=()=>{msg.textContent='바로 듣기가 안 됐어요. 입력칸의 키보드 마이크를 써 보세요.'};
  r.onend=()=>{voiceRun=null};
  try{r.start()}catch{voiceRun=null;msg.textContent='키보드의 마이크 버튼으로 말해 보세요.'}
 }).catch(()=>{msg.textContent='키보드의 마이크 버튼으로 말해 보세요.'})
}
function fld(label,h){return '<label class="field">'+label+h+'</label>'}
function missionForm(m={}){return '<form data-form="mission" data-id="'+esc(m.id??'')+'">'+fld('이름','<input name="title" required maxlength="50" value="'+esc(m.title)+'">')+fld('안내 문구','<input name="text" maxlength="120" value="'+esc(m.text)+'">')+'<label><input type="checkbox" name="sticker" '+(m.sticker?'checked':'')+'> 완료 확인 후 스티커 지급</label><div class="buttons"><button type="submit">저장</button>'+(m.id&&model.missions.length>1?b('이 항목 삭제','delete-mission',m.id,'quiet'):'')+'</div></form>'}
function cardForm(c={}){return '<form data-form="card" data-id="'+esc(c.id??'')+'">'+fld('카드 이름','<input name="title" required maxlength="50" value="'+esc(c.title)+'">')+fld('순서 (한 줄에 한 단계)','<textarea name="steps" required maxlength="900">'+esc(c.steps?.join('\n'))+'</textarea>')+'<div class="buttons"><button type="submit">저장</button>'+(c.id&&model.cards.length>1?b('이 카드 삭제','delete-card',c.id,'quiet'):'')+'</div></form>'}
function parent(){
 const pending=[];for(const [d,row] of Object.entries(model.days).sort(([a],[b])=>b.localeCompare(a)))for(const [id,s] of Object.entries(row))if(s==='pending'){const m=byId(id);if(m)pending.push('<div class="mission"><strong>'+esc(m.title)+'</strong><small>'+d+'</small><div class="buttons">'+b('확인하고 스티커 주기','approve',d+':'+id,'primary')+b('스티커 없이 완료','pending-done',d+':'+id,'quiet')+b('완료 취소','undo',d+':'+id,'quiet')+'</div></div>')}
 return '<section class="hero"><div><div class="eyebrow">우리 집 설정</div><h1>보호자 모드</h1><p>완료를 확인하고, 우리 집에 맞게 내용을 바꿔요.</p></div></section><div class="parent-grid"><section class="panel vstack quick-review" aria-labelledby="pendingTitle"><h2 id="pendingTitle" tabindex="-1">스티커 확인 '+pending.length+'건</h2>'+(pending.join('')||'<p class="muted">확인할 활동이 없어요.</p>')+stickerEdit()+'</section>'+catalogSetup()+stickerSettings()+'<div class="layout"><section class="panel"><h2>우리 집 습관 추가</h2><p class="small muted">직접 추가한 습관은 ‘하루 생활’에 표시됩니다. 기본 활동의 노출과 보상은 위에서 설정합니다.</p>'+model.missions.filter(m=>!baseIds.has(m.id)).map(m=>'<details><summary>'+esc(m.title)+'</summary>'+missionForm(m)+'</details>').join('')+'<details><summary>새 습관 추가</summary>'+missionForm()+'</details></section><section class="panel"><h2>우리 집 카드 추가</h2>'+model.cards.filter(c=>!baseIds.has(c.id)).map(c=>'<details><summary>'+esc(c.title)+'</summary>'+cardForm(c)+'</details>').join('')+'<details><summary>새 카드 만들기</summary>'+cardForm()+'</details></section></div><section class="panel"><h2>기록 백업</h2><p class="muted small">이 기기에서만 보관돼요. 기기 변경 전 파일로 내보내 주세요.</p><div class="buttons">'+b('파일로 저장','export')+b('백업 불러오기','import')+'<input id="backup" type="file" accept=".json,application/json" hidden></div></section>'+parentSources()+'</div>'
}
function traceInit(){
 const canvas=view.querySelector('canvas'), ctx=canvas.getContext('2d');
 const reset=()=>{const box=canvas.getBoundingClientRect(),r=Math.min(2,devicePixelRatio||1);canvas.width=box.width*r;canvas.height=box.height*r;ctx.setTransform(r,0,0,r,0,0);ctx.lineWidth=8;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#315646'};
 reset();let id=null;
 const pos=e=>{const a=canvas.getBoundingClientRect();return [e.clientX-a.left,e.clientY-a.top]};
 canvas.onpointerdown=e=>{if(id!==null)return;id=e.pointerId;canvas.setPointerCapture(id);const [x,y]=pos(e);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.1,y+.1);ctx.stroke()};
 canvas.onpointermove=e=>{if(id!==e.pointerId)return;ctx.lineTo(...pos(e));ctx.stroke()};
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(id===e.pointerId)id=null};
 const field=$('#word'),guide=view.querySelector('.guide');const fit=()=>{guide.textContent=currentWord();guide.style.fontSize='min(18vw, '+Math.floor(canvas.clientWidth/Math.max(2,[...currentWord()].length)*.86)+'px, 155px)'};fit();field.oninput=()=>{if(mode()==='voice')spoken=field.value;else word=field.value;fit();reset()};
}
function initSoundControl(){
 $('#soundToggle').onclick=()=>{narration=!narration;try{localStorage.setItem('leaf-narration',narration?'on':'off')}catch{};if(!narration){stopDino();stopBeat();narrationStatus(null);voiceSession('auto')}else prepareVoice();$('#soundControl').innerHTML=muteButton();initSoundControl();if(narration&&page==='detail')travelPrompt();$('#soundToggle').focus()};
 const retry=$('#soundRetry');if(retry)retry.onclick=retryNarration;
}
function draw(){
 $('#soundControl').innerHTML=muteButton();initSoundControl();
 document.querySelectorAll('nav button').forEach(x=>x.dataset.page===page?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
 const inChild=page!=='parent'&&page!=='videos';
 for(const [id,active] of [['#childTab',inChild],['#parentBtn',page==='parent'],['#videoTab',page==='videos']]){
  const tab=$(id);if(active)tab?.setAttribute?.('aria-current','page');else tab?.removeAttribute?.('aria-current');
 }
 $('#childNav').hidden=!inChild||page==='menu';
 view.closest?.('.shell')?.setAttribute('data-view',page);
 const shelfBack=$('#backShelf');if(shelfBack)shelfBack.hidden=page!=='group'||!(chosenGroup==='favorite'||HOME_SECTIONS[1].groups.includes(chosenGroup));
 view.closest?.('.shell')?.setAttribute('data-activity',page==='detail'?(getCurrent()?.id||''):'');
 if(page==='detail')lastChildActivity=getCurrent()?.id||lastChildActivity;
 const editsOpen=page==='parent'&&$('#sticker-edits')?.open;
 view.innerHTML=({menu:catalogHome,shelf:shelfView,group:listView,detail:detailView,album:albumView,parent,videos:videoView})[page]();
 $('#backGroup').hidden=page!=='detail';
 if(page==='detail'){if(['trace','voice'].includes(mode()))traceInit();basketInit();if(mode()==='curriculum')curriculumInit()}
 if(page==='parent'){catalogInit();if(editsOpen)$('#sticker-edits').open=true;}
 if(page==='parent')$('#backup').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>2e6)throw Error();const data=validate(JSON.parse(await file.text()));if(confirm('지금 기록을 백업 파일의 내용으로 바꿀까요?')){model=data;step={};save('백업을 복원했어요.')}}catch{announce('이 파일은 하루 한 잎 백업으로 읽을 수 없어요.')}};
}
function validate(s){
 const txt=(v,max)=>typeof v==='string'&&v.length<=max;
 const code=v=>typeof v==='string'&&/^[\w-]{1,80}$/.test(v)&&!['constructor','prototype','__proto__'].includes(v);
 const int=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
 const list=(a,check)=>Array.isArray(a)&&a.length>0&&a.length<=100&&a.every(x=>x&&code(x.id)&&check(x))&&new Set(a.map(x=>x.id)).size===a.length;
 if(!s||s.v!==1||!int(s.goal,1,40)||!int(s.spent,0,100000)||!txt(s.reward,70)||!list(s.missions,m=>txt(m.title,50)&&txt(m.text,120)&&typeof m.sticker==='boolean')||!list(s.cards,c=>txt(c.title,50)&&Array.isArray(c.steps)&&c.steps.length>0&&c.steps.length<=12&&c.steps.every(x=>txt(x,900)))||!s.days||Array.isArray(s.days)||typeof s.days!=='object')throw Error('bad backup');
 for(const [d,row] of Object.entries(s.days)){if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!row||Array.isArray(row)||typeof row!=='object')throw Error('bad history');for(const [id,st] of Object.entries(row))if(!code(id)||!['done','pending','sticker'].includes(st))throw Error('bad record')}
 const clean={};
 if(s.catalog&&typeof s.catalog==='object'&&!Array.isArray(s.catalog))for(const [id,v] of Object.entries(s.catalog)){if(!code(id)||!v||typeof v!=='object')continue;clean[id]={};if(typeof v.show==='boolean')clean[id].show=v.show;if(typeof v.sticker==='boolean')clean[id].sticker=v.sticker;if(v.pin===true&&v.show!==false&&Object.values(clean).filter(p=>p.pin===true).length<3)clean[id].pin=true}
 s.catalog=clean;return s;
}
let usingKeyboard=false;
document.addEventListener('keydown',e=>{if(['Tab','Enter',' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))usingKeyboard=true});
document.addEventListener('pointerdown',()=>{usingKeyboard=false},{passive:true});
document.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest('button[data-action]'))prepareVoice()},true);
function focusViewHeading(){
 if(!usingKeyboard||!view.querySelector)return;
 const h=view.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
}
function go(p){narrationStatus(null);sceneNavigationStop();nurseryCancel();stopDino();if(voiceRun){try{voiceRun.abort()}catch{}voiceRun=null}page=p;announce('');draw();window.scrollTo(0,0);focusViewHeading()}
$('#backGroup').onclick=()=>go('group');
if($('#backShelf'))$('#backShelf').onclick=()=>{chosenShelf='learn';go('shelf')};
document.querySelector('nav').onclick=e=>{const p=e.target.closest('[data-page]');if(p)go(p.dataset.page)};
function switchMode(p){
 if(page!=='parent'&&page!=='videos')childPage=page;
 if(page!==p)go(p);
}
$('#childTab').onclick=()=>switchMode(page==='parent'||page==='videos'?childPage:page);
$('#parentBtn').onclick=()=>switchMode('parent');
$('#videoTab').onclick=()=>switchMode('videos');
view.addEventListener('click',e=>{
 const btn=e.target.closest('button[data-action]');if(!btn)return;
 const {action:a,id}=btn.dataset;
 if(a==='home-section'&&page==='menu'){
  const section=HOME_SECTIONS.find(s=>s.id===id);if(!section)return;
  chosenShelf=section.id;shelfPage=activityPage=0;
  if(section.groups.length===1){chosenGroup=section.groups[0];go('group')}else go('shelf');
  return;
 }
 if(a==='video-play'&&page==='videos'){openVideo(id);return}
 if(a==='video-jump'&&page==='videos'){
  const t=document.getElementById('videos-title-'+id);
  if(t){t.focus({preventScroll:true});t.closest('section')?.scrollIntoView({block:'start'})}
  return;
 }
 if(onJourney(a,id))return;
 if(a==='speak'&&mode()==='voice'){stopDino();say();return}
 if(a==='choose'&&mode()==='trace'){word=id;draw();readLine(id);return}
 if(a==='wipe'){traceInit();return}
 if(page!=='parent')return;
 if(a==='revoke-sticker'){
  const [d,k]=id.split(':'), row=model.days[d];
  if(row?.[k]!=='sticker')return;
  if(bank()===0){announce('이미 보상에 사용한 수만큼은 취소할 수 없어요.');return}
  const known=!!byId(k);
  row[k]=known?'pending':'done';
  save(known?'스티커 1장을 뗐어요. 다시 확인하거나 스티커 없이 완료할 수 있어요.':'스티커 1장을 뗐어요. 이전 활동의 완료 기록은 그대로 남아요.');
  if(usingKeyboard){
   const same=known&&[...document.querySelectorAll('[data-action="approve"]')].find(el=>el.dataset.id===id);
   (same||$('#sticker-edit-title'))?.focus();
  }
  return;
 }
 if(a==='approve'||a==='undo'||a==='pending-done'){
  const [d,k]=id.split(':'), row=model.days[d];
  if(row?.[k]!=='pending')return;
  if(a==='undo')delete row[k];else row[k]=a==='approve'?'sticker':'done';
  save(a==='approve'?'스티커 1장을 붙였어요.':a==='pending-done'?'스티커 없이 완료로 남겼어요.':'완료 기록을 취소했어요.');
  if(usingKeyboard)($('[data-action="approve"]')||$('#pendingTitle'))?.focus({preventScroll:true});
  return;
 }
 if(a==='redeem'&&bank()>=model.goal&&confirm('“'+model.reward+'”에 스티커 '+model.goal+'장을 사용할까요? 모아둔 그림 스티커 기록은 남아요.')){model.spent+=model.goal;save('보상을 사용했어요.')}
 if(a==='delete-mission'||a==='delete-card'){const key=a==='delete-mission'?'missions':'cards';if(model[key].length>1&&confirm('이 항목을 지울까요? 이미 받은 스티커는 유지돼요.')){model[key]=model[key].filter(x=>x.id!==id);if(key==='missions')for(const row of Object.values(model.days))if(row[id]==='pending')delete row[id];save('항목을 지웠어요.')}}
 if(a==='export'){const f=new Blob([JSON.stringify(model,null,2)],{type:'application/json'}),u=URL.createObjectURL(f),link=document.createElement('a');link.href=u;link.download='하루한잎-'+day()+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),10000)}
 if(a==='import')$('#backup').click();
});
view.addEventListener('submit',e=>{
 e.preventDefault();if(page!=='parent')return;
 const form=e.target, f=new FormData(form),kind=form.dataset.form,id=form.dataset.id||uid(),s=k=>String(f.get(k)??'').trim();
 if(kind==='reward'){const g=+s('goal');if(g<1||g>40||!Number.isInteger(g)||!s('reward'))return;model.goal=g;model.reward=s('reward');save('보상 설정을 저장했어요.');return}
 if(!s('title'))return;
 let field, result;
 if(kind==='mission'){field='missions';result={id,title:s('title'),text:s('text'),sticker:f.has('sticker')}}
 if(kind==='card'){field='cards';const steps=s('steps').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!steps.length||steps.length>12){announce('순서는 1~12단계로 입력해 주세요.');return}result={id,title:s('title'),steps};step[id]=0}
 if(!field)return;
 const i=model[field].findIndex(x=>x.id===id);if(i<0){if(model[field].length>=100){announce('항목은 종류별로 100개까지 저장할 수 있어요.');return}model[field].push(result)}else model[field][i]=result;
 save('저장했어요.');
});
function showFullLibraryOnUpdate(){
 const release='leaf-full-library-r9';
 let visited=false;try{visited=localStorage.getItem(release)==='yes'}catch{}
 if(visited)return;
 const options=prefs(), hidden=Object.values(options).filter(v=>v?.show===false);
 for(const p of hidden)delete p.show;
 try{
  if(hidden.length)localStorage.setItem(key,JSON.stringify(model));
  localStorage.setItem(release,'yes');
 }catch{}
}
showFullLibraryOnUpdate();
draw();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
