'use strict';
/* Each pool consists of authored situations or generated valid templates.
   Use a shuffle bag per step, not a random sort of the same two answers. */
const replayShapes=['circle','triangle','square'], replayShapeName={circle:'동그라미',triangle:'세모',square:'네모'};
const replayObjects=[
 ['바퀴','circle','#ba7259','#edc7a2','wheel'],['접시','circle','#799f83','#e6ecbc','plate'],['보름달','circle','#d8ac55','#f2df92','moon'],['단추','circle','#a17b9f','#e1b4a4','button'],['탁상시계','circle','#69969e','#d3e8de','clock'],['손거울','circle','#8aa9b0','#e6f0f1','mirror'],
 ['깃발','triangle','#be776d','#ecc9a0','flag'],['텐트 앞','triangle','#839365','#f0d195','tent'],['삼각 지붕','triangle','#a87160','#f2c6a5','roof'],['샌드위치','triangle','#c48d4e','#efe1a3','toast'],['연의 세모 조각','triangle','#7d8ea4','#e8cc99','kite'],['삼각 악기','triangle','#ba9862','#f4d594','music'],
 ['창문','square','#6d99a1','#d0e6d7','window'],['네모 쿠션','square','#ab7966','#efd1af','cushion'],['손수건','square','#79937a','#e1dca8','cloth'],['네모 블록','square','#a588b7','#eccce0','block'],['타일','square','#789793','#b9d5ca','tile'],['네모 선물 상자','square','#b57870','#eed1a5','gift']
];
function replayObjectArt(o,edge=false){
 const [name,type,main,light,kind]=o;
 const shapes={circle:'<circle cx="80" cy="73" r="43"/>',triangle:'<path d="M80 26l50 88H30Z"/>',square:'<rect x="39" y="32" width="82" height="82" rx="4"/>'};
 const outline=shapes[type].replace('/>',' pathLength="100"/>');
 const detail={
  wheel:'<circle cx="80" cy="73" r="25"/><path d="M80 48v50m-25-25h50m-43-18 36 36m0-36L62 91"/><circle cx="80" cy="73" r="7" fill="'+light+'"/>',
  plate:'<circle cx="80" cy="73" r="32"/><circle cx="80" cy="73" r="27" opacity=".42"/>',
  moon:'<circle cx="72" cy="64" r="12" fill="#fff2bf" stroke="none"/><circle cx="98" cy="83" r="8" fill="#fff2bf" stroke="none"/><circle cx="63" cy="96" r="5" fill="#fff2bf" stroke="none"/>',
  button:'<circle cx="80" cy="73" r="32"/><path d="M71 65h1m16 0h1m-18 16h1m16 0h1" stroke-width="8" stroke-linecap="round"/>',
  clock:'<circle cx="80" cy="73" r="34"/><path d="M80 47v5m0 42v5M54 73h5m42 0h5M80 59v14l13 6" stroke-linecap="round"/>',
  mirror:'<circle cx="80" cy="73" r="35" fill="'+light+'"/><path d="M55 76l26-25m-20 40 35-32" stroke="#fff" opacity=".8"/>',
  flag:'<path d="M46 100h67L80 43Z" fill="'+light+'" stroke="none"/><path d="M79 27v-7" stroke-linecap="round"/>',
  tent:'<path d="M61 113l19-44 21 44Z" fill="'+light+'"/><path d="M80 70v44"/>',
  roof:'<path d="M44 95h73m-60-20h47M68 55h25m-20 20-7 20m23 0-5 19" stroke-width="2"/><rect x="69" y="90" width="22" height="24" rx="2" fill="'+light+'"/>',
  toast:'<path d="M80 41l38 66H42Z" fill="'+light+'"/><path d="M62 88q10-6 17 0t18 0" opacity=".72"/>',
  kite:'<path d="M80 26v88m-49-1 49-32 50 32" stroke="'+light+'"/><path d="M80 114q-14 13 7 22" stroke-linecap="round"/>',
  music:'<path d="M80 44l34 57H47Z" stroke="'+light+'" stroke-width="5"/><circle cx="80" cy="26" r="5" fill="'+light+'"/>',
  window:'<rect x="49" y="41" width="62" height="64" rx="2" fill="'+light+'"/><path d="M80 40v65M48 72h64"/><path d="M52 62l10-12m27 46 17-16" stroke="#fff"/>',
  cushion:'<rect x="48" y="41" width="64" height="64" rx="7" stroke="'+light+'" stroke-dasharray="5 5"/><circle cx="80" cy="73" r="9" fill="'+light+'"/>',
  cloth:'<path d="M50 42v62m12-62v62m36-62v62m12-62v62M50 51h60M50 63h60M50 95h60" stroke="'+light+'" stroke-width="3"/>',
  block:'<path d="M51 52h58v50H51z" fill="'+light+'"/><path d="M51 52l9-10m49 10 4-10m-4 60 4 6" opacity=".55"/>',
  tile:'<rect x="48" y="41" width="64" height="64" rx="2" fill="'+light+'"/><path d="M80 47l26 26-26 26-26-26Z" fill="'+main+'"/><circle cx="80" cy="73" r="9" fill="'+light+'"/>',
  gift:'<path d="M39 65h82v15H39Z M73 32h14v82H73Z" fill="'+light+'" stroke="none"/><path d="M80 42q-29-6-15-15 11-6 15 15 3-21 15-15 14 9-15 15Z" fill="'+light+'"/>'
 }[kind];
 return '<svg class="replay-obj" viewBox="0 0 160 147" role="img" aria-label="'+esc(name)+'"><rect x="4" y="3" width="152" height="137" rx="20" fill="#f8efdb"/><ellipse cx="80" cy="122" rx="55" ry="7" fill="#ac8965" opacity=".24"/><g fill="'+main+'" stroke="#674f45" stroke-width="3.3">'+shapes[type]+'</g><g fill="none" stroke="#674f45" stroke-width="2.6">'+detail+'</g>'+(edge?'<g class="paper-edge" fill="none" stroke="#f5edc9" stroke-width="5" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="0">'+outline+'</g>':'')+'</svg>';
}
function replayShuffle(list){
 const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;
}
const rd=(key,prompt,choices,correct,hint,visual,ex={})=>({key,prompt,choices,correct,hint,visual,...ex});
const replayVoice={
 object:'이 물건은 어떤 모양과 닮았어요?',
 outline:'같은 모양의 물건을 골라요.',
 pickShape:'말한 모양과 닮은 물건을 찾아요.',
 circle:'동그라미 모양 물건을 골라요.',
 triangle:'세모 모양 물건을 골라요.',
 square:'네모 모양 물건을 골라요.',
 shapeHint:'가운데 말고, 바깥 테두리를 천천히 따라가 봐요.',
 count:'그림이 몇 개예요? 하나씩 눌러서 세어 봐요.',
 countHint:'아직 누르지 않은 그림이 있는지 살펴봐요.',
 compare:'어느 쪽에 더 많아요? 똑같으면 똑같아요를 골라요.',
 compareHint:'양쪽에서 하나씩 짝을 지으면 어디에 남을까요?',
 pattern:'빈자리에 이어지는 모양을 골라요.',
 patternHint:'처음부터 차례로 짚으며 어떤 무늬가 반복되는지 봐요.',
 order:'주문표만큼 사과를 하나씩 바구니에 옮겨요.',
 beat:'불빛과 소리를 보고 들은 차례대로 눌러요.',
 beatHint:'첫 소리부터 한 번 더 들어봐요.',
 beatWin:'같은 순서로 소리를 이었어요.'
};
const replayTokens=[['apple','사과','🍎'],['pear','배','🍐'],['acorn','도토리','🌰'],['strawberry','딸기','🍓'],['star','별','⭐'],['tangerine','귤','🍊']];
const replayOrderVoice=['','사과 한 개를 바구니에 담아요.','사과 두 개를 바구니에 담아요.','사과 세 개를 바구니에 담아요.','사과 네 개를 바구니에 담아요.','사과 다섯 개를 바구니에 담아요.','사과 여섯 개를 바구니에 담아요.'];
const shapePool=[
 replayObjects.map((o,i)=>rd('object-'+i,replayVoice.object,Object.values(replayShapeName),replayShapeName[o[1]],replayVoice.shapeHint,'object:'+i)),
 replayObjects.map((o,i)=>rd('outline-'+i,replayVoice.outline,[],i,replayVoice.shapeHint,'outline:'+o[1],{objectChoices:replayObjects.map((d,j)=>d[1]===o[1]?null:j).filter(j=>j!==null)})),
 replayObjects.map((o,i)=>rd('voice-'+i,replayVoice[o[1]],[],i,replayVoice.shapeHint,'named-shape:'+o[1],{objectChoices:replayObjects.map((d,j)=>d[1]===o[1]?null:j).filter(j=>j!==null)}))
];
const replayRange=(l,h)=>Array.from({length:h-l+1},(_,i)=>l+i);
const countPool=[[1,2,3],[2,3,4],[3,4,5,6]].map(ns=>replayTokens.flatMap(([token,name])=>ns.map(n=>rd(token+n,replayVoice.count,[...new Set([Math.max(1,n-1),n,Math.min(6,n+1),n===6?4:n===1?3:n])].slice(0,3).map(String),String(n),replayVoice.countHint,'fruit:'+n+':'+token,{tokenName:name}))));
const comparePool=[[1,2,3],[2,3,4,5],[3,4,5,6]].map(ns=>replayTokens.flatMap(([token])=>ns.flatMap(l=>ns.map(r=>rd(token+':'+l+':'+r,replayVoice.compare,['왼쪽','오른쪽','똑같아요'],l===r?'똑같아요':l>r?'왼쪽':'오른쪽',replayVoice.compareHint,'compare:'+l+':'+r+':'+token)))));
const permutations=replayShapes.flatMap(a=>replayShapes.filter(b=>b!==a).map(b=>[a,b,replayShapes.find(c=>c!==a&&c!==b)]));
const patternPool=[[[[0,1],3]],[[[0,0,1],5],[[0,1,1],5]],[[[0,1,2],5],[[0,1],5],[[0,1,2],4]]].map(ps=>ps.flatMap(([motif,n])=>permutations.map(symbols=>{
 const seq=Array.from({length:n},(_,i)=>motif[i%motif.length]), answer=motif[n%motif.length];
 return rd(seq.join('')+':'+symbols.join(''),replayVoice.pattern,Object.values(replayShapeName),replayShapeName[symbols[answer]],replayVoice.patternHint,'pattern:'+seq.map(i=>symbols[i]).join(':'));
})));
const orderPool=[[1,2,3],[2,3,4,5],[3,4,5,6]].map(ns=>['red','gold','green'].flatMap(t=>ns.map(n=>rd(t+n,replayOrderVoice[n],[],null,'','plate:'+n+':'+t))));
const listenCases=[
 ['길고 노란 과일을 골라요.','바나나','🍌','딸기','🍓','배','🍐'],['길고 초록색인 채소를 골라요.','오이','🥒','딸기','🍓','레몬','🍋'],['귀가 길고 깡충 뛰는 친구를 골라요.','토끼','🐇','곰','🐻','오리','🦆'],['꼬리가 크고 나무를 잘 타는 친구를 골라요.','다람쥐','🐿️','오리','🦆','거북','🐢'],['목이 아주 긴 동물을 골라요.','기린','🦒','양','🐑','고양이','🐈'],['몸에 흑백 줄무늬가 있는 동물을 골라요.','얼룩말','🦓','코끼리','🐘','곰','🐻'],['비 오는 날 손에 들고 펼치는 것을 골라요.','우산','☂️','모자','🧢','가방','🎒'],['어두울 때 손에 들고 빛을 비추는 걸 골라요.','손전등','🔦','연필','✏️','솔','🪥'],['손을 씻을 때 거품이 나는 걸 골라요.','비누','🧼','수건','🧻','컵','🥛'],['한 손에 들고 그림을 그리는 도구를 골라요.','색연필','✏️','숟가락','🥄','열쇠','🔑'],['작은 날개가 있고 꽃에 앉아 쉬는 것을 골라요.','나비','🦋','고양이','🐈','토끼','🐇'],['노란색 꽃잎이 해처럼 둥글게 둘러 있는 꽃을 골라요.','해바라기','🌻','튤립','🌷','장미','🌹']
];
const sequenceCases=[
 ['씨를 심고, 싹이 나고, 꽃이 피어요. 먼저 나온 그림부터 눌러요.',[['씨를 심어요','🌰'],['싹이 나요','🌱'],['꽃이 활짝','🌻']]],
 ['양말부터 신고, 신발을 신고, 문 밖으로 나가요. 순서대로 눌러요.',[['양말 신기','🧦'],['신발 신기','👟'],['문 밖으로','🚪']]],
 ['책을 찾아요. 책장을 열어요. 다 읽고 책을 덮어요. 순서대로 그림을 눌러요.',[['책 고르기','📚'],['책장 열기','📖'],['덮은 책','📕']]],
 ['큰 종이를 펴요. 색연필로 그려요. 그림을 벽에 붙여요. 순서대로 눌러요.',[['종이 펴기','📄'],['색연필로 그리기','✏️'],['그림 걸기','🖼️']]],
 ['컵을 놓아요. 물을 따라요. 컵에 담긴 물을 마셔요. 그림 순서를 맞춰 봐요.',[['빈 컵','🥤'],['물 따르기','💧'],['한 모금 마시기','😋']]],
 ['접시에 바나나를 올려요. 껍질을 벗겨요. 바나나를 한 입 먹어요. 순서를 찾아요.',[['바나나 놓기','🍌'],['껍질 벗기기','👐'],['한 입 먹기','😋']]],
 ['블록을 꺼내요. 위로 쌓아요. 다 놀고 상자에 넣어요. 그림으로 순서를 만들어요.',[['블록 꺼내기','🧩'],['탑 세우기','🧱'],['상자에 정리','📦']]],
 ['눈을 떠요. 이불을 정리해요. 밥을 먹어요. 아침 이야기를 순서대로 눌러요.',[['눈 뜨기','🥱'],['이불 정리','🛏️'],['아침 먹기','🍚']]],
 ['지퍼를 열어요. 책을 넣어요. 지퍼를 닫아요. 이야기대로 골라요.',[['가방 열기','🔓'],['책 넣기','📕'],['가방 닫기','🎒']]]
];
const setCases=[
 ['따뜻한 국을 떠먹을 때 알맞은 것을 골라요.','숟가락','🥄','포크','🍴','컵','🥛'],['물을 담아 입에 대고 마시기 편한 것을 골라요.','컵','🥛','그릇받침','🍽️','젓가락','🥢'],['식탁이 젖었어요. 물기를 닦을 걸 골라요.','행주','🧽','연필','✏️','접시','🍽️'],['샌드위치를 식탁에 올려 먹을 거예요. 받칠 것을 골라요.','접시','🍽️','열쇠','🔑','신발','👟'],['물이 담긴 컵이 미끄러지지 않게 아래 놓는 것을 골라요.','컵 받침','🟫','물컵','🥛','포크','🍴'],['가볍게 딸기를 찍어 먹기 좋은 걸 골라요.','포크','🍴','냅킨','🧻','주전자','🫖']
];
const bagCases=[
 ['햇빛이 강한 날이에요. 머리에 쓸 것을 골라요.','모자','🧢','컵','🥛','우산','☂️'],['비 오는 날 물웅덩이가 있는 곳을 가요. 발에 신을 것을 골라요.','장화','🥾','장갑','🧤','수건','🧻'],['바람이 차가워요. 목에 두를 것을 골라요.','목도리','🧣','우산','☂️','모자','🧢'],['책을 읽으러 도서관에 가요. 반납할 것을 골라요.','빌린 책','📚','접시','🍽️','베개','🛏️'],['산책 중에 물을 마실 거예요. 물을 채워 가져갈 것을 골라요.','물병','🧴','연필','✏️','양말','🧦'],['비가 와요. 손에 들고 머리 위로 펼칠 것을 골라요.','우산','☂️','수저','🥄','장갑','🧤']
];
function choiceFrom(rows,prefix){
 return rows.map(([say,ok,okIcon,no,noIcon,also,alsoIcon],i)=>({key:prefix+i,say,cards:[[ok,okIcon],[no,noIcon],[also,alsoIcon]],answer:0,hint:'들은 말을 한 번 더 들어 봐요.',win:'그림을 찾았어요!'}));
}
const nuriPools={
 'leaf-listen-find':[choiceFrom(listenCases.slice(0,6),'listen-a'),choiceFrom(listenCases.slice(6),'listen-b')],
 'leaf-story-order':[sequenceCases.slice(0,3).map(([say,cards],i)=>({key:'story-a'+i,say,cards,goal:[0,1,2],memory:false,hint:'이야기를 먼저 한 일부터 다시 들어봐요.',win:'그림이 이야기 순서로 모였어요.'})),sequenceCases.slice(3).map(([say,cards],i)=>({key:'story-b'+i,say,cards,goal:[0,1,2],memory:false,hint:'이야기를 먼저 한 일부터 다시 들어봐요.',win:'그림이 이야기 순서로 모였어요.'}))],
 'leaf-bag-pack':[choiceFrom(bagCases.slice(0,3),'bag-a'),choiceFrom(bagCases.slice(3),'bag-b')],
 'leaf-table-setup':[choiceFrom(setCases.slice(0,3),'table-a'),choiceFrom(setCases.slice(3),'table-b')]
};
function replayBeat(cards,key){
 return [[2],[3],[4]].map(([len])=>replayRange(0,2**len-1).filter(n=>n!==0&&n!==2**len-1).map(n=>({key:key+len+'-'+n,say:replayVoice.beat,cards,goal:Array.from({length:len},(_,i)=>(n>>i)&1),hint:replayVoice.beatHint,win:replayVoice.beatWin})));
}
nuriPools['leaf-body-beat']=replayBeat([['손뼉','👏',490],['무릎 북','🦵',262]],'body-');
nuriPools['art-echo-sounds']=replayBeat([['낮은 종','●',330],['높은 종','◆',523]],'chime-');
nuriPools['rhythm']=replayBeat([['숲빛 북','●',350],['햇빛 북','◆',490]],'rhythm-');
const positionDirs=[['앞','front'],['뒤','back'],['안','inside'],['위','up'],['옆','side']];
const positionSay=['상자 앞에 있는 토끼를 골라요.','상자 뒤에 있는 토끼를 골라요.','상자 안에 있는 토끼를 골라요.','상자 위에 있는 토끼를 골라요.','상자 옆에 있는 토끼를 골라요.'];
function posBunny(where){
 if(where!=='front'&&where!=='back')return rabbitPlace(where);
 const rabbit='<g fill="#f5e8e2" stroke="#665461" stroke-width="3"><ellipse cx="78" cy="75" rx="5" ry="17"/><ellipse cx="91" cy="75" rx="5" ry="17"/><ellipse cx="84" cy="97" rx="20" ry="17"/><path d="M77 95h1m11 0h1" stroke-linecap="round"/></g>';
 const box='<path d="M37 70l17-14h75l14 14v47H37Z" fill="#bd9069" stroke="#785a43" stroke-width="4"/><path d="M37 71h106m-90-14 0 14" stroke="#edcd9f" stroke-width="3"/>';
 const behind=rabbit.replace('<g fill','<g transform="translate(41 -32)" fill');
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 148"><rect width="180" height="148" rx="19" fill="#efe1c9"/><ellipse cx="90" cy="124" rx="68" ry="8" fill="#d6bb9a"/>'+(where==='front'?box+rabbit:behind+box)+'</svg>');
}
nuriPools['leaf-position']=[[0,2,4],[1,3,4]].map((ns,g)=>ns.map(i=>({key:'pos-'+g+'-'+i,say:positionSay[i],cards:positionDirs.map(([n,k])=>['상자 '+n,posBunny(k)]),answer:i,hint:'상자와 토끼가 있는 자리를 살펴봐요.',win:'상자와 토끼의 자리를 찾았어요.'})));
const replayPools={shape:shapePool,count:countPool,compare:comparePool,give:orderPool,pattern:patternPool,...nuriPools};
let replayActive=null;
const replayHistoryKey='haru-leaf-replay-v1';
function replayDeck(a,persist=true){
 const pool=replayPools[a.id];if(!pool)return null;
 let state={};if(persist)try{state=JSON.parse(localStorage.getItem(replayHistoryKey)||'{}')||{}}catch{}
 if(typeof state!=='object'||Array.isArray(state))state={};
 const past=Array.isArray(state[a.id])?state[a.id]:[];
 const chosen=[], memory=[];
 for(const set of pool){
  const valid=set.filter(r=>!chosen.includes(r.key));
  const diverse=valid.filter(r=>!memory.some(prev=>(a.id==='compare'&&prev.correct===r.correct)||(a.id==='shape'&&prev.key.split('-').at(-1)===r.key.split('-').at(-1))||(a.id==='count'&&prev.visual.split(':').at(-1)===r.visual.split(':').at(-1))||(a.id==='give'&&prev.visual.split(':')[1]===r.visual.split(':')[1])));
  const suitable=diverse.length?diverse:valid, unread=suitable.filter(r=>!past.includes(r.key));
  const notLast=suitable.filter(r=>!past.slice(0,pool.length).includes(r.key));
  const differentSlot=a.id.startsWith('english-')?suitable.filter(r=>r.key!==past[memory.length]):[];
  const pick=replayShuffle(unread.length?unread:notLast.length?notLast:differentSlot.length?differentSlot:suitable.length?suitable:set)[0];if(!pick)continue;
  chosen.push(pick.key);memory.push(pick);
 }
 if(persist)try{const last=[...new Set([...chosen,...past])].slice(0,Math.max(pool.length,Math.min(12,pool.reduce((sum,x)=>sum+x.length,0)-pool.length)));localStorage.setItem(replayHistoryKey,JSON.stringify({...state,[a.id]:last}));}catch{}
 return memory.map(r=>replayRound(r,a.id));
}
function replayRound(r,id){
 if(id==='rhythm')return r;
 if(r.objectChoices){
  const other=replayShapes.filter(s=>s!==replayObjects[r.correct][1]).map(shape=>replayShuffle(r.objectChoices.filter(i=>replayObjects[i][1]===shape))[0]);
  const cards=replayShuffle([r.correct,...other]);return {...r,choices:cards.map(i=>replayObjects[i][0]),objectOrder:cards,answer:cards.indexOf(r.correct)};
 }
 if(r.cards){
  const all=r.cards.map((c,i)=>({c,i}));
  const rows=id==='leaf-position'?replayShuffle(all.filter(({i})=>i!==r.answer)).slice(0,2).concat(all[r.answer]):all;
  const order=(r.goal&&r.memory!==false)?rows:replayShuffle(rows);
  return {...r,cards:order.map(x=>x.c),answer:r.answer===undefined?undefined:order.findIndex(x=>x.i===r.answer),goal:r.goal?.map(i=>order.findIndex(x=>x.i===i))};
 }
 const choices=['compare','count','give'].includes(id)?r.choices:replayShuffle(r.choices);
 return {...r,choices,answer:choices.indexOf(r.correct)};
}
function beginReplay(a){const rounds=replayDeck(a);replayActive=rounds&&{id:a.id,rounds};if(rounds&&a.id==='rhythm')studioActivities.rhythm.rounds=rounds.map(r=>r.goal)}
function replayExample(a){return replayPools[a.id]?replayPools[a.id].map(set=>replayRound(set[0],a.id)):a.rounds}
function replayCount(a){if(!replayPools[a.id])return 0;return new Set(replayPools[a.id].flat().map(r=>r.key)).size}
function replayLineList(){return [...new Set([...Object.values(replayVoice),...replayOrderVoice.slice(1),'들은 말을 한 번 더 들어 봐요.','그림을 찾았어요!','이야기를 먼저 한 일부터 다시 들어봐요.','그림이 이야기 순서로 모였어요.','상자와 토끼가 있는 자리를 살펴봐요.','상자와 토끼의 자리를 찾았어요.',...Object.values(nuriPools).flat(2).map(r=>r.say)])]}
function replayToken(key){
 const item=replayTokens.find(x=>x[0]===key);
 return !item||key==='apple'?apple:paperSvg({tangerine:'orange'}[key]||key);
}
function replayApple(key){
 const t={gold:['#d7ac46','#efd077','#b98727'],green:['#7c9b55','#abbb67','#577c4b']}[key];
 return t?apple.replace('#c3523f',t[0]).replace('#e67e59',t[1]).replace('#a53731',t[2]):apple;
}
