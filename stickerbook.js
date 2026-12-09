'use strict';
/* The stamp book reads existing day records. Redeeming a reward spends progress,
   not the keepsakes. All artwork is local, drawn specifically for these stamps. */
const STAMP_STYLES=Object.freeze({
 tidy:['train','clay'],
 brush:['tooth','sky'],
 wash:['soap','sky'],
 bag:['bag','butter'],
 dress:['shoe','clay']
});
const STAMP_ART=Object.freeze({
 train:'<path fill="#73967b" d="M8 22h32v12H8z"/><rect x="25" y="12" width="12" height="18" rx="2" fill="#e3ac58"/><path stroke="#fff5d8" stroke-width="2" d="M29 16h5v5h-5z"/><path stroke="#344b3e" stroke-width="3" stroke-linecap="round" d="M11 35h28M13 21v-6h5"/><circle cx="16" cy="34" r="4" fill="#aa5a49"/><circle cx="33" cy="34" r="4" fill="#aa5a49"/>',
 tooth:'<path d="M24 14C17 9 11 13 12 20c1 5 4 7 5 14 1 5 4 6 5 1l2-6 2 6c1 5 4 4 5-1 1-7 4-9 5-14 1-7-5-11-12-6Z" fill="#fff8e5" stroke="#588582" stroke-width="2.6"/><path stroke="#88b2a7" stroke-width="2.5" stroke-linecap="round" d="M37 7v8m-4-4h8"/><path fill="#dba15e" d="M20 17c2 1 4 2 7 2v2c-4 0-6-1-8-2z"/>',
 soap:'<rect x="9" y="24" width="30" height="13" rx="6" fill="#e2a891" stroke="#b3735f" stroke-width="2"/><path d="M16 30h15" stroke="#fff5df" stroke-width="2.4" stroke-linecap="round"/><g fill="#f6faf1" stroke="#6c9f98" stroke-width="2"><circle cx="19" cy="18" r="5"/><circle cx="31" cy="13" r="4"/><circle cx="10" cy="11" r="2.5"/></g>',
 bag:'<path fill="none" stroke="#676c48" stroke-width="3" stroke-linecap="round" d="M19 15v-3a5 5 0 0 1 10 0v3"/><path d="M13 21a9 9 0 0 1 9-8h4a9 9 0 0 1 9 8l2 14a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4Z" fill="#b07754"/><rect x="17" y="26" width="14" height="8" rx="3" fill="#f3cf83"/><path stroke="#fff2cd" stroke-width="2" stroke-linecap="round" d="M19 21h10"/>',
 shoe:'<path d="M10 17h13l5 7 10 4a6 6 0 0 1 3 6H9c-2-5 0-11 1-17Z" fill="#9b6151"/><path stroke="#f4d7b1" stroke-width="2.5" stroke-linecap="round" d="m24 22-4 3m8 0-4 3"/><path d="M8 33h33v4H8z" fill="#fff4d5" stroke="#a07458" stroke-width="1.5"/>',
 leaf:'<path d="M12 34C8 22 19 10 36 10c1 14-7 27-19 27Z" fill="#7fa275" stroke="#537458" stroke-width="2"/><path fill="none" stroke="#f1ebc4" stroke-width="2" stroke-linecap="round" d="M13 36 29 19m-10 9v-7m4 4h6"/>',
 gift:'<rect x="9" y="19" width="30" height="20" rx="4" fill="#bb7c63"/><rect x="7" y="16" width="34" height="7" rx="3" fill="#dd9a77"/><path stroke="#ffebae" stroke-width="3" fill="none" stroke-linecap="round" d="M24 37V16m0 0c-14 0-12-12-6-8 3 2 6 8 6 8Zm0 0c14 0 12-12 6-8-3 2-6 8-6 8Z"/>'
});
function stamp(id='',gift=false){
 const [motif,tone]=gift?['gift','clay']:(Object.hasOwn(STAMP_STYLES,id)?STAMP_STYLES[id]:['leaf','sage']);
 return '<span class="leaf-stamp stamp-'+tone+'" aria-hidden="true"><svg viewBox="0 0 48 48">'+STAMP_ART[motif]+'</svg></span>';
}
function stampRecords(state){
 return Object.entries(model.days).sort(([a],[b])=>b.localeCompare(a)).flatMap(([date,row])=>Object.entries(row).reverse().filter(([,s])=>s===state).map(([id])=>({date,id})));
}
function stampDate(date){const [y,m,d]=date.split('-').map(Number);return (y===Number(day().slice(0,4))?'':y+'년 ')+m+'월 '+d+'일'}
function stampName(id){return byId(id)?.title||'이전에 모은 습관'}
function stampItem({date,id}){
 return '<li>'+stamp(id)+'<div><strong>'+esc(stampName(id))+'</strong><time datetime="'+esc(date)+'">'+stampDate(date)+'</time></div></li>';
}
function albumButton(){
 const n=bank(), remaining=model.goal-n;
 return '<button type="button" class="album-peek sticker-peek" data-action="album">'+stamp()+'<span><strong>내 스티커북</strong><small>'+(remaining<=0?'약속한 스티커를 다 모았어요!':n?'이번 약속까지 '+remaining+'장 더 모아요':'습관을 해내면 스티커를 받아요')+'</small></span><span class="pill">'+n+'장</span></button>';
}
function stickerBook(){
 const all=stampRecords('sticker'), n=bank(), goal=model.goal, left=Math.max(0,goal-n), pending=stampRecords('pending');
 // An ascending current-progress strand; earlier spent stamps only live in keepsakes.
 const active=all.slice(0,n).reverse();
 const path=Array.from({length:goal},(_,i)=>active[i]
  ?'<li class="stamp-path-full" aria-label="'+(i+1)+'번째, '+esc(stampName(active[i].id))+'">'+stamp(active[i].id)+'</li>'
  :'<li class="stamp-path-empty" aria-label="'+(i+1)+'번째 빈 자리">'+(i===goal-1?stamp('',true):'<span>'+(i+1)+'</span>')+'</li>').join('');
 const extras=n>goal?'<p class="stamp-extra">'+(n-goal)+'장은 다음 약속에 쓸 수 있어요.</p>':'';
 return '<section class="stamp-cover"><div><div class="eyebrow">우리 집 습관 기록</div><h1>내 스티커북</h1><p>오늘 해낸 일이 그림 스티커가 돼요.</p></div>'+stamp()+'</section>'+
 '<section class="panel stamp-goal"><div class="stamp-goal-heading"><div class="eyebrow">이번 약속</div><h2>'+esc(model.reward)+'</h2></div><div class="stamp-progress"><strong>'+n+'장</strong><span> / 목표 '+goal+'장</span></div>'+
 '<div class="stamp-meter" role="progressbar" aria-label="약속까지 모은 스티커" aria-valuemin="0" aria-valuemax="'+goal+'" aria-valuenow="'+Math.min(n,goal)+'"><span style="width:'+Math.min(100,Math.round(100*n/goal))+'%"></span></div>'+
 '<p class="stamp-hint">'+(left?'앞으로 '+left+'장을 더 모으면 돼요.':'다 모았어요! 보호자에게 스티커북을 보여 주세요.')+'</p>'+
 '<ol class="stamp-path" aria-label="이번 약속의 스티커 자리">'+path+'</ol>'+extras+'</section>'+
 (pending.length?'<section class="panel stamp-waiting"><h2>확인을 기다려요</h2><p class="muted">보호자가 확인하면 그림 스티커가 생겨요.</p><ul class="stamp-history">'+pending.map(stampItem).join('')+'</ul></section>':'')+
 '<section class="panel stamp-keepsakes"><div class="topline"><h2>지금까지 받은 스티커</h2>'+pill(all.length+'장')+'</div><p class="muted">보상을 받아도 받은 스티커는 여기에 남아요.</p>'+
 (all.length?'<ul class="stamp-history">'+all.slice(0,12).map(stampItem).join('')+'</ul>'+(all.length>12?'<details><summary>이전 스티커 '+(all.length-12)+'장 보기</summary><ul class="stamp-history">'+all.slice(12).map(stampItem).join('')+'</ul></details>':''):'<p class="stamp-empty-book">'+stamp()+'<span>“다 했어요”를 누르고 보호자가 확인하면 첫 장을 받을 수 있어요.</span></p>')+'</section>';
}
function stickerEditRow({date,id},canRevoke){
 const name=stampName(id), dayLabel=stampDate(date), action=b('승인 취소','revoke-sticker',date+':'+id,'quiet',!canRevoke)
  .replace('<button ', '<button aria-label="'+esc(name+' · '+dayLabel+' 스티커 승인 취소')+'" ');
 return '<li class="stamp-edit-row">'+stamp(id)+'<div><strong>'+esc(name)+'</strong><time datetime="'+esc(date)+'">'+esc(dayLabel)+'</time></div>'+action+'</li>';
}
function stickerEdit(){
 const all=stampRecords('sticker'), canRevoke=bank()>0, limit=12;
 return '<details class="stamp-edit" id="sticker-edits"><summary id="sticker-edit-title">붙인 스티커 수정 <span>('+all.length+'장)</span></summary>'+
 (all.length?'<p class="muted small">'+(canRevoke?'승인을 취소하면 스티커 한 장이 빠지고, 활동은 다시 확인할 수 있어요. 이미 받은 보상은 바뀌지 않아요.':'보상에 쓸 수 있는 스티커가 0장이에요. 이미 보상에 사용한 수만큼은 취소할 수 없어요.')+'</p><ul class="stamp-edit-list">'+all.slice(0,limit).map(row=>stickerEditRow(row,canRevoke)).join('')+'</ul>'+
 (all.length>limit?'<details><summary>이전 기록 '+(all.length-limit)+'장 보기</summary><ul class="stamp-edit-list">'+all.slice(limit).map(row=>stickerEditRow(row,canRevoke)).join('')+'</ul></details>':''):'<p class="muted small">아직 붙인 스티커가 없어요.</p>')+'</details>';
}
function stickerSettings(){
 const n=bank(), goal=model.goal;
 return '<section class="panel stamp-admin"><div class="topline"><h2>스티커와 보상</h2>'+pill('보상에 쓸 수 있는 '+n+'장')+'</div><p class="muted small">하루 생활에서 스티커를 켠 활동만, 보호자가 완료를 확인한 뒤 지급됩니다. 같은 활동은 하루 한 장입니다.</p><form data-form="reward">'+fld('목표 스티커 수','<input type="number" name="goal" min="1" max="40" required value="'+goal+'">')+fld('아이 화면의 보상 이름','<input name="reward" required maxlength="70" value="'+esc(model.reward)+'">')+'<div class="buttons"><button type="submit">보상 설정 저장</button></div></form><div class="stamp-admin-use"><p><strong>'+esc(model.reward)+'</strong><small>'+(n<goal?'보상 사용까지 '+(goal-n)+'장 남았습니다.':goal+'장을 사용하면 '+(n-goal)+'장이 남습니다.')+'</small></p>'+b('보상 사용하기','redeem','','quiet',n<goal)+'</div></section>';
}
function stampStatus(a,s){
 if(s!=='pending'&&s!=='sticker')return '';
 const waiting=s==='pending';
 return '<div class="stamp-status task-done '+(waiting?'stamp-status-waiting':'')+'">'+stamp(a.id)+'<div><strong>'+(waiting?'보호자 확인을 기다려요':'그림 스티커를 받았어요!')+'</strong><small>'+(waiting?'확인하면 스티커북에 붙어요.':'스티커북에서 그림을 찾아보세요.')+'</small></div></div>'+b('스티커북 보기','album','','quiet');
}
