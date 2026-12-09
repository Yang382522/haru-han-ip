'use strict';
const curriculumAreas={habits:'신체운동·건강',play:'신체운동·건강',safety:'신체운동·건강',words:'의사소통',feelings:'사회관계',arts:'예술경험',math:'자연탐구',nature:'자연탐구'};
const curriculumTopics={habits:'건강하게 생활하기',play:'신체활동 즐기기',safety:'안전하게 생활하기',words:'듣기와 말하기',feelings:'더불어 생활하기',math:'생활 속에서 탐구하기',nature:'자연과 더불어 살기',arts:'창의적으로 표현하기'};
const curriculumRecent=[...ART_EXPANSION.map(a=>({...a,group:'arts'})),...NATURE_EXPANSION.map(a=>({...a,group:'nature'})),...EVERYDAY_EXPANSION].map(a=>({...a,kind:'curriculum',topic:a.topic||curriculumTopics[a.group]}));
GROUPS.push({id:'arts',name:'그림과 소리',sub:'색을 칠하고, 소리를 내고, 이야기를 꾸며요',icon:'pen',tone:'rose'},{id:'nature',name:'자연 관찰',sub:'궁금한 것을 살펴보고, 결과를 비교해요',icon:'leaf',tone:'sage'});
ACTIVITIES.push(...curriculumRecent);
const curriculumArt={arts:['#f4dceb','#f2c789','#bc776c'],nature:['#dde8d2','#f3d486','#67815f'],words:['#f4e2c3','#eec386','#b67152'],feelings:['#f2dcd5','#e9af9d','#ac675f'],play:['#dce8df','#eed08a','#577b67'],habits:['#f3e4cf','#ecc18f','#b17b55']};
const isSceneArt=s=>typeof s==='string'&&(/^(?:\.\/)?[a-zA-Z0-9_/-]+\.(webp|svg|png)$/.test(s)||s.startsWith('data:image/svg+xml,'));
function symbol(s){return isSceneArt(s)?'<img class="nur-symbol nur-illustration" src="'+esc(s)+'" alt="" draggable="false">':'<span class="nur-symbol" aria-hidden="true">'+esc(s)+'</span>'}
function nurseryCover(a){
 const round=a.rounds[0], figures=a.coverSymbols||[...(round.show||[]),...round.cards].map(c=>c[1]).filter(s=>s&&!isSceneArt(s)&&s.length<=10).slice(0,3);
 const [bg,leaf,ink]=curriculumArt[a.group]||curriculumArt.nature;
 const fig=figures.length?figures:['✺','✦','❧'];
 const middle=fig.length>2?fig[1]:fig[0], left=fig.length>1?fig[0]:'✧', right=fig.length>2?fig[2]:'✧';
 const safe=s=>String(s).replace(/[&<>]/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[v]));
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 278"><rect width="500" height="278" fill="'+bg+'"/><path d="M0 222Q86 174 180 217T357 206Q436 162 500 195V278H0Z" fill="'+leaf+'" opacity=".43"/><circle cx="249" cy="132" r="107" fill="#fffbec" opacity=".68"/><ellipse cx="256" cy="209" rx="90" ry="12" fill="'+ink+'" opacity=".15"/><g fill="none" stroke="'+ink+'" opacity=".46" stroke-width="3" stroke-linecap="round"><path d="M32 224q42-27 32-74m-7 37-26-11m30 0 21-22m378 79q-29-34-19-64m5 31 23-14"/><path d="M77 65h24m-12-12v24m322 10h21m-10-11v22"/></g><g text-anchor="middle" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif" fill="'+ink+'"><text x="127" y="166" font-size="63" transform="rotate(-11 127 139)">'+safe(left===middle?'✧':left)+'</text><text x="253" y="174" font-size="113">'+safe(middle)+'</text><text x="380" y="160" font-size="63" transform="rotate(12 380 134)">'+safe(right)+'</text></g></svg>';
 return 'data:image/svg+xml;base64,'+btoa(Array.from(new TextEncoder().encode(svg),b=>String.fromCharCode(b)).join(''));
}
COVER.arts=ART_EXPANSION[0].photo;COVER.nature=nurseryCover({...NATURE_EXPANSION[0],group:'nature'});
for(const a of curriculumRecent) COVER[a.id]=a.group==='arts'&&a.photo?a.photo:nurseryCover(a);
let nurseryAt=0,nurseryResult='',nurserySolved=false,nurseryTrade=[],nurseryPick=-1,nurseryFlash=-1,nurseryDemo=false,nurseryEpoch=0,nurseryClocks=[],nurseryInk='#bb725e',nurseryStrokes=[],nurseryVisited=new Set();
function nurseryCancel(){
 nurseryEpoch++;nurseryClocks.forEach(clearTimeout);nurseryClocks=[];nurseryDemo=false;nurseryFlash=-1;
}
function nurseryReset(full=false){
 nurseryCancel();if(full)nurseryAt=0;nurseryResult='';nurserySolved=false;nurseryTrade=[];nurseryPick=-1;nurseryInk='#bb725e';nurseryStrokes=[];nurseryVisited=new Set();
}
function nurseryCurrent(a){return a?.kind==='curriculum'?a.rounds[nurseryAt]:null}
function nurseryPrompt(a){const r=nurseryCurrent(a);return nurseryResult||r?.say||soundText[7]}
function nurseryFigures(cards){return '<div class="nur-figures">'+cards.map(c=>'<figure>'+symbol(c[1])+'<figcaption>'+esc(c[0])+'</figcaption></figure>').join('')+'</div>'}
const isExperiment=(a,r)=>r.free&&['nature-float','nature-ramp','nature-absorb','nature-magnify'].includes(a.id);
function experimentScene(a,i){
 const pick=i===0||i===1, svg=(part,label)=>'<div class="nur-experiment"><svg viewBox="0 0 480 168" role="img" aria-label="'+esc(label)+'"><rect width="480" height="168" rx="19" fill="#e8eedf"/>'+part+'</svg></div>';
 if(a.id==='nature-float'){
  const leaf='<g class="nur-bob" color="#657c48"><path d="M188 71q25-35 78-18q-24 36-71 25z" fill="#89a562" stroke="#45633d" stroke-width="3"/><path d="M188 78l57-17" stroke="#516e43" stroke-width="3"/></g>';
  const stone='<g class="nur-sink"><path d="M207 139q-8-11 9-25q30-14 48 5l8 22q-42 13-65-2z" fill="#818279" stroke="#5e685e" stroke-width="3"/></g>';
  return svg('<path d="M0 82Q54 69 111 79t111 0t115 0t143 2V168H0z" fill="#93bfbe"/><path d="M0 86q54-13 111-3t111 0t115 0t143 2M89 118h80m149 12h62" fill="none" stroke="#e0f1e6" stroke-width="4" stroke-linecap="round"/>'+(pick?(i===0?leaf:stone):''),pick?(i===0?'잎이 수면에 떠 있는 모습':'돌이 물속 바닥에 놓인 모습'):'잔잔한 연못');
 }
 if(a.id==='nature-ramp'){
  const ball='<g class="nur-roll"><circle cx="364" cy="113" r="28" fill="#deb46e" stroke="#866645" stroke-width="4"/><path d="M354 94l17-4 11 15-9 15-20-1-9-13zM373 120l3 19m-23-20-13 11" fill="none" stroke="#866645" stroke-width="3"/></g>';
  const box='<g class="nur-slide"><path d="M339 113l45 12-8 29-45-12z" fill="#cb9f71" stroke="#866645" stroke-width="4"/><path d="M354 117l-9 29" stroke="#fae6be" stroke-width="5"/></g>';
  return svg('<path d="M35 61L414 156H35Z" fill="#ccab89"/><path d="M34 62l379 95" stroke="#8b6651" stroke-width="5" stroke-linecap="round"/>'+(pick?(i===0?ball:box):''),pick?(i===0?'경사로를 구르는 공':'경사로를 따라 내려가는 상자'):'기울어진 길');
 }
 if(a.id==='nature-absorb'){
  const mat=i===0?'#d8af8e':'#9eadd0';
  return svg('<rect x="100" y="75" width="280" height="68" rx="12" fill="'+mat+'"/><path d="M118 89h244m-244 40h244" stroke="#fff1de" stroke-width="3" stroke-dasharray="'+(i===0?'4 8':'40 1')+'"/>'+(pick?(i===0?'<ellipse class="nur-spread" cx="240" cy="108" rx="67" ry="20" fill="#7e837b" opacity=".52"/>':'<path class="nur-droplet" d="M240 76q19 22 19 28q0 18-19 18t-19-18q0-6 19-28z" fill="#75b6c6" stroke="#477a87" stroke-width="3"/>'):''),pick?(i===0?'천 안으로 젖은 자리가 번져요':'비닐 위에 물방울이 맺혀 있어요'):'물방울을 떨어뜨려요');
 }
 const detail=i===0?'<path d="M195 113q-31-84 94-72q-7 84-94 72z" fill="#91ad65"/><path d="M191 119l80-66m-61 50 2-30m15 15 26 0m-11-11 2-20" stroke="#4d6a46" stroke-width="4" fill="none"/>':'<g fill="#ce8f4d"><circle cx="221" cy="70" r="17"/><circle cx="253" cy="70" r="17"/><circle cx="221" cy="101" r="17"/><circle cx="253" cy="101" r="17"/></g><g fill="#755536"><circle cx="232" cy="80" r="4"/><circle cx="247" cy="87" r="4"/><circle cx="229" cy="97" r="4"/></g>';
 return svg('<circle cx="237" cy="83" r="66" fill="#fff8e4" stroke="#577568" stroke-width="8"/><path d="M287 131l50 30" stroke="#577568" stroke-width="18" stroke-linecap="round"/>'+(pick?detail:''),pick?(i===0?'돋보기로 본 잎맥':'돋보기로 본 꽃 가운데의 점'):'돋보기');
}
function curriculumPreview(a){
 if(a.kind!=='curriculum')return null;
 return (typeof replayExample==='function'?replayExample(a):a.rounds).map(r=>({caption:r.say,html:isExperiment(a,r)?experimentScene(a,0):nurseryFigures(r.show?.length?r.show:r.cards)}));
}
function nurseryPaint(r){return '<div class="nur-paint">'+(isSceneArt(r.show?.[0]?.[1])?'<img class="nur-paint-reference" src="'+esc(r.show[0][1])+'" alt="">':'')+'<canvas id="nurseryCanvas" aria-label="손가락으로 그림 그리는 도화지"></canvas></div>'+b('도화지 지우기','nur-clear','','quiet')}
function curriculumView(a){
 const r=nurseryCurrent(a), chipText=r?(nurseryAt+1)+' / '+a.rounds.length:'놀이를 했어요';
 const head='<div class="topline detail-head"><h1>'+esc(a.title)+'</h1>'+chip(chipText)+'</div><p class="muted detail-intro">'+esc(a.intro)+'</p>';
 if(!r)return head+'<section class="panel finish-panel">'+art('leaf')+'<h2>끝까지 해봤어요</h2>'+ready(a)+'<div class="buttons">'+b('한 번 더','nur-restart','','quiet')+b('다른 활동 고르기','back-group',a.group,'quiet')+'</div></section>';
 const sound=r.goal&&r.memory!==false||r.demo||r.sound;
 const playsound=sound?b(r.goal?'불빛과 소리 보기':'보기 소리 듣기','nur-demo','','quiet',nurseryDemo):'';
 const order=r.goal?'<div class="nur-order" aria-label="순서 놀이 진행">'+r.goal.map((_,i)=>'<span>'+(nurseryTrade[i]===undefined?'·':symbol(r.cards[nurseryTrade[i]][1]))+'</span>').join('')+'</div>':'';
 const scene=isExperiment(a,r)?experimentScene(a,nurseryPick):r.show?.length&&!r.canvas?'<div class="nur-clue">'+nurseryFigures(r.show)+'</div>':'';
 const picks=r.cards.map(([label,shape,value],i)=>{
  const picked=nurseryPick===i||nurseryFlash===i;
  const painted=r.canvas&&typeof value==='string'&&/^#[\da-f]{6}$/i.test(value);
  return '<button type="button" class="nur-card'+(picked?' picked':'')+'" data-action="nur-option" data-id="'+i+'" aria-pressed="'+picked+'" '+(nurseryDemo||nurserySolved&&!r.free&&!r.canvas||r.goal&&r.memory===false&&nurseryTrade.includes(i)?'disabled':'')+'>'+(painted?'<span class="nur-swatch" style="--swatch:'+value+'"></span>':symbol(shape))+'<span>'+esc(label)+'</span></button>';
 }).join('');
 const experimentTip=isExperiment(a,r)?'<p class="nur-experiment-count">'+(nurseryVisited.size<r.cards.length?'두 가지를 모두 눌러 비교해요.':'두 가지를 모두 살펴봤어요.')+'</p>':'';
 const canNext=nurserySolved||(r.free&&(isExperiment(a,r)?nurseryVisited.size===r.cards.length:nurseryPick>=0))||r.canvas&&nurseryStrokes.length;
 return head+'<section class="panel nur-stage nur-'+a.group+'"><div class="lesson-heading"><h2>'+esc(r.say)+'</h2>'+listen()+'</div>'+scene+order+(r.canvas?nurseryPaint(r):'')+'<div class="nur-controls">'+playsound+'</div><div class="nur-choices">'+picks+'</div>'+experimentTip+'<p class="nur-answer" role="status">'+esc(nurseryResult||'')+'</p><div class="buttons nur-next">'+b(nurseryAt+1===a.rounds.length?'놀이 마치기':'다음 놀이','nur-next','','primary',!canNext)+(r.goal&&nurseryTrade.length&&!nurserySolved?b('처음부터','nur-undo','','quiet'):'')+'</div></section>';
}
function nurseryTone(freq){
 if(!narration)return;
 try{
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  if(!AudioEngine)return;
  ac??=new AudioEngine();if(ac.state==='suspended')ac.resume().catch(()=>{});
  const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=freq;o.connect(g);g.connect(ac.destination);
  const t=ac.currentTime;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.20,t+.04);g.gain.exponentialRampToValueAtTime(.001,t+.30);o.start(t);o.stop(t+.33);
 }catch{}
}
function nurseryFocus(sel){view.querySelector(sel)?.focus({preventScroll:true})}
function nurseryDemoPlay(r){
 if(!r||(r.goal&&r.memory===false)||nurseryDemo)return;
 const seq=r.goal||r.demo||[r.sound]; if(seq.some(n=>!Number.isFinite(n)))return;
 stopDino();nurseryCancel();nurseryDemo=true;if(!nurserySolved&&r.goal)nurseryTrade=[];
 const epoch=nurseryEpoch;
 seq.forEach((n,i)=>nurseryClocks.push(setTimeout(()=>{if(epoch!==nurseryEpoch)return;nurseryFlash=r.goal?n:-1;nurseryTone(r.goal?(Number(r.cards[n]?.[2])||350+140*n):n);draw()},i*620)));
 nurseryClocks.push(setTimeout(()=>{if(epoch!==nurseryEpoch)return;nurseryFlash=-1;nurseryDemo=false;draw();nurseryFocus('[data-action="nur-option"]:not(:disabled)')},seq.length*620));draw();
}
function nurseryFeedback(msg,read=true){nurseryResult=msg;draw();if(read)readLine(msg);nurseryFocus(nurserySolved?'[data-action="nur-next"]':'[data-action="nur-option"]:not(:disabled)')}
function curriculumAction(a,action,id){
 if(a?.kind!=='curriculum'||page!=='detail')return false;
 const r=nurseryCurrent(a);
 if(action==='narrate'){readLine(r?.say||soundText[7],true);return true}
 if(!action.startsWith('nur-'))return false;
 if(action==='nur-restart'){beginReplay(byId(a.id));nurseryReset(true);draw();travelPrompt();return true}
 if(!r)return true;
 if(action==='nur-demo'){nurseryDemoPlay(r);return true}
 if(action==='nur-undo'){nurseryTrade=[];nurseryPick=-1;nurseryResult='';draw();return true}
 if(action==='nur-clear'){nurseryStrokes=[];nurseryResult='';draw();return true}
 if(action==='nur-next'){
  if(!nurserySolved&&!(r.free&&(isExperiment(a,r)?nurseryVisited.size===r.cards.length:nurseryPick>=0))&&!(r.canvas&&nurseryStrokes.length))return true;
  nurseryAt++;nurseryReset();if(nurseryAt>=a.rounds.length){completeActivity(a);readLine(soundText[7])}else{draw();travelPrompt()}return true;
 }
 if(action!=='nur-option'||nurseryDemo||nurserySolved&&!r.free&&!r.canvas)return true;
 const i=Number(id), c=r.cards[i];if(!c)return true;
 nurseryPick=i;
 if(r.canvas){if(/^#[0-9a-f]{6}$/i.test(c[2]))nurseryInk=c[2];draw();nurseryFocus('[data-action="nur-option"][data-id="'+i+'"]');return true}
 const hasTone=Number.isFinite(c[2]);
 if(hasTone){stopDino();nurseryTone(c[2])}
 if(r.free){nurseryVisited.add(i);nurseryFeedback(r.effects?.[i]||r.win||'내가 고른 소리나 그림이에요!',!hasTone);return true}
 if(r.goal){
  if(r.memory!==false&&!hasTone){stopDino();nurseryTone(350+140*i)}
  if(r.goal[nurseryTrade.length]!==i){nurseryTrade=[];nurseryFeedback(r.hint||'다시 한 번 살펴봐요.');return true}
  nurseryTrade.push(i);
  if(nurseryTrade.length===r.goal.length){nurserySolved=true;nurseryFeedback(r.win||'순서대로 놓았어요!',!hasTone)}
  else{nurseryResult='';draw();nurseryFocus('[data-action="nur-option"]:not(:disabled)')}
  return true;
 }
 nurserySolved=i===r.answer;nurseryFeedback(nurserySolved?(r.win||'찾았어요!'):(r.hint||'다시 한 번 살펴봐요.'));return true;
}
function curriculumInit(){
 const canvas=$('#nurseryCanvas');if(!canvas)return;
 const rect=canvas.getBoundingClientRect(), ratio=Math.min(devicePixelRatio||1,2);
 canvas.width=rect.width*ratio;canvas.height=rect.height*ratio;
 const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=11;
 let pointer=null,stroke=null;
 function redraw(){ctx.clearRect(0,0,rect.width,rect.height);for(const s of nurseryStrokes){const [x,y]=s.points[0];ctx.strokeStyle=s.color;ctx.beginPath();ctx.moveTo(x*rect.width,y*rect.height);ctx.lineTo(x*rect.width+.15,y*rect.height+.15);s.points.slice(1).forEach(([a,b])=>ctx.lineTo(a*rect.width,b*rect.height));ctx.stroke()}}
 function point(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]}
 redraw();
 canvas.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;canvas.setPointerCapture(pointer);stroke={color:nurseryInk,points:[point(e)]};nurseryStrokes.push(stroke);redraw();const n=view.querySelector('[data-action="nur-next"]');if(n)n.disabled=false};
 canvas.onpointermove=e=>{if(e.pointerId===pointer){stroke.points.push(point(e));redraw()}};
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===pointer){pointer=null;stroke=null}};
}
function curriculumLines(){
 return [...new Set(curriculumRecent.flatMap(a=>a.rounds.flatMap(r=>[r.say,r.hint,r.win,...(r.effects||[])] )).concat(['내가 고른 소리나 그림이에요!','다시 한 번 살펴봐요.','순서대로 놓았어요!','찾았어요!']).filter(Boolean))];
}
