'use strict';
/* Single official videos only; load a player only after an explicit playback tap. */
const VIDEO_GUIDE=[
 {id:'SFE0mMWbA-Y',activity:'tidy',timing:'before',title:'Clean Up!',note:'장난감과 책을 집어 제자리에 두는 노래예요. 보고 나서 우리 집 장난감 하나부터 정리해요.'},
 {id:'S4Z841ktMNQ',activity:'brush',timing:'before',title:'Brush Your Teeth',note:'아침과 밤에 양치한다는 노래예요. 실제 양치 순서는 앱의 그림을 따라 해요.'},
 {id:'n6c0LRZcxSg',activity:'wash',timing:'before',title:'The Hand Washing Song',note:'손가락 사이와 손등을 문지르는 동작을 먼저 봐요. 손을 씻을 때는 앱의 타이머를 쓰면 돼요.'},
 {id:'efMHLkyb7ho',activity:'count',timing:'after',title:'One Potato, Two Potatoes',note:'숫자에 맞춰 감자가 하나씩 늘어나요. 앞부분을 보고 집에 있는 물건 네 개를 하나씩 짚어 봐요.'},
 {id:'jYAWf8Y91hA',activity:'english-colors',timing:'after',title:'I See Something Blue',note:'노래에 나온 파란 물건 하나를 우리 집에서도 찾아봐요.'},
 {id:'xNw1SSz18Gg',activity:'english-numbers',timing:'after',title:'How Many Fingers?',note:'첫 부분만 보고 한 손을 펴서 하나부터 다섯까지 짚어 봐요.'},
 {id:'fN1Cyr0ZK9M',activity:'english-hello',timing:'before',title:'Hello Hello!',note:'첫 인사에 귀 기울인 다음 앱에서 초록이에게 영어로 인사해 봐요.'},
 {id:'PraN5ZoSjiY',activity:'english-hello',timing:'after',title:'Bye Bye Goodbye',note:'헤어질 때 쓰는 인사를 듣고 화면을 닫을 때 손을 흔들어 봐요.'},
 {id:'-jBfb33_KHU',activity:'dress',timing:'before',title:'Put On Your Shoes',note:'신발과 겉옷이 나오는 대목까지만 보고, 우리 집 신발 두 짝을 나란히 놓아요.'},
 {id:'KgCjQBIZ-BM',activity:'wash',timing:'after',title:'First We Wash Our Hands',note:'밥 먹기 전에 손 씻는 순서를 다음 식사 때 떠올려 봐요.'},
 {id:'v1YjJmMvnOw',activity:'brush',timing:'after',title:'This Is The Way We Go To Bed',note:'양치가 잠들기 전 여러 준비 중 하나라는 걸 알아봐요. 양치 방법을 배우는 영상은 아니에요.'},
 {id:'TJhfl5vdxp4',activity:'shape',timing:'before',title:'The Shape Song #1',note:'동그라미, 네모, 세모가 나올 때 하나를 골라 주변에서 닮은 물건을 찾아요.'},
 {id:'pZw9veQ76fo',activity:'count',timing:'after',title:'Five Little Ducks',note:'오리가 돌아오는 장면에서 잠시 멈추고 남은 오리를 손가락으로 세어 봐요.'},
 {id:'EgiQ6GliTrI',activity:'english-animals',timing:'after',title:'Butterfly Ladybug Bumblebee',note:'익숙한 낱말인 butterfly가 들리면 나비 그림을 가리켜요. 다른 이름까지 외울 필요는 없어요.'},
 {id:'aMTIm-D1l54',activity:'english-colors',timing:'before',title:'Red Yellow Green Blue',note:'색 하나를 골라 보여 주고, 그 색이 불릴 때만 가리켜요.'},
 {id:'EqVHR2vIwIE',activity:'english-moves',timing:'after',title:'One Little Finger',note:'손가락 하나를 위로, 아래로 움직이는 간단한 대목을 따라 해요.'},
 {id:'OjmWon9KebI',activity:'english-kind-words',timing:'before',title:'Can You Please Help Me?',note:'please가 나오면 들어 보고, 앱에서 짧게 부탁하는 말을 해봐요.'},
 {id:'8QmzQUQDpwc',activity:'turn',timing:'before',title:'Let’s Take Turns',note:'번갈아 쓰는 장면을 본 뒤 공이나 블록 하나를 주고받아요.'},
 {id:'OKbpLQp509Y',activity:'calm',timing:'after',title:'Sweet Dreams',note:'조용히 마무리하고 싶을 때 듣는 자장가예요. 호흡을 따라 하는 영상은 아니에요.'},
 {id:'RNUZBHlRH4Y',activity:'leaf-seated-reach',timing:'before',title:'Open Shut Them',note:'앉아서 손을 폈다 오므리는 첫 동작만 따라 해도 좋아요.'},
 {id:'SU1I1EbEh8w',activity:'art-drawing-detail',timing:'before',title:'I Like To Draw',note:'그림에 무엇을 더하는지 살펴보고, 내 그림에도 작은 모양 하나를 더해요.'},
 {id:'eREwH764WGM',activity:'art-patchwork',timing:'after',title:'Mixing Colors',note:'두 색이 섞여 달라지는 모습을 보고, 아까 고른 색 중 두 가지를 골라 봐요.'},
 {id:'rD6FRDd9Hew',activity:'nature-weather',timing:'before',title:'How’s The Weather?',note:'날씨를 묻는 말을 듣고, 창밖을 보고 오늘 날씨를 골라요.'},
 {id:'tbbKjDjMDok',activity:'nature-weather',timing:'after',title:'Little Snowflake',note:'눈송이가 천천히 떨어지는 그림을 보며 눈 오는 날을 떠올려요.'},
 {id:'local-ice',file:'clip-ice.mp4',activity:'nature-ice',timing:'after',title:'얼음이 물로 바뀌는 순간',note:'실제 얼음을 빠르게 돌려 본 영상이에요. 얼음이 줄면서 가장자리의 물이 어떻게 달라지는지 살펴봐요.',credit:'Always Shooting',license:'CC BY 2.0',terms:'https://creativecommons.org/licenses/by/2.0/',source:'https://commons.wikimedia.org/wiki/File:Melting_Ice_time_lapse.webm',changes:'재생 형식·해상도 변경'},
 {id:'local-seed',file:'clip-seed.mp4',activity:'nature-seed',timing:'after',title:'녹두에서 뿌리와 싹이 나와요',note:'열흘가량 걸리는 발아 과정을 짧게 모아 봐요. 흰 뿌리가 먼저 보이는지 찾아봐요.',credit:'Wjh31 / Reigate College',license:'CC BY-SA 3.0',terms:'https://creativecommons.org/licenses/by-sa/3.0/',source:'https://commons.wikimedia.org/wiki/File:Mung_bean_germination.ogv',changes:'재생 속도·형식·해상도 변경'},
 {id:'local-duck',file:'clip-duck.mp4',activity:'nature-birdwatch',timing:'before',title:'물 위를 움직이는 청둥오리',note:'실제 청둥오리가 물 위에서 어떻게 움직이는지 봐요. 산책할 때 발견하면 멀리서 조용히 관찰해요.',credit:'The Nature Box',license:'CC BY-SA 4.0',terms:'https://creativecommons.org/licenses/by-sa/4.0/',source:'https://commons.wikimedia.org/wiki/File:Mallard_(Anas_platyrhynchos)_on_a_canal.webm',changes:'19초 발췌·음소거·재생 형식·해상도 변경'}
];
const VIDEO_WHEN={before:'활동 전',after:'활동 후'};
const videoChannel='Super Simple Songs';
// Scope only the exact URL-prefix property verified and tagged as child-directed.
const YOUTUBE_INLINE_ENABLED=globalThis.location?.origin==='https://yang382522.github.io'&&globalThis.location.pathname.startsWith('/haru-han-ip/');
function videoControl(v){
 if(v.file||YOUTUBE_INLINE_ENABLED)return '<button type="button" class="video-play" data-action="video-play" data-id="'+v.id+'" aria-label="'+esc(v.title+' · 앱에서 재생')+'">앱에서 재생</button>';
 return '<a class="video-original" href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(v.title+' · 유튜브 원본, 외부에서 열기')+'">원본 보기 · 외부 링크</a>';
}
function videoCredit(v){
 if(!v.file)return '<small>'+videoChannel+' · '+(YOUTUBE_INLINE_ENABLED?'YouTube 플레이어 · 인터넷 필요':'외부 원본 링크')+'</small>';
 return '<small class="video-copyright"><a href="'+v.source+'" target="_blank" rel="noopener noreferrer">'+esc(v.credit)+' · 원본</a> · <a href="'+v.terms+'" target="_blank" rel="noopener noreferrer">'+esc(v.license)+'</a> · '+esc(v.changes)+'</small>';
}
function videoCard(v,quick=false){
 const a=byId(v.activity);
 const unique=(quick?'recent-':'shelf-')+v.id;
 return '<details class="video-card" id="'+unique+'" name="'+(quick?'recent-videos':'shelf-videos')+'"><summary><span class="video-cover" aria-hidden="true">'+(COVER[a.id]?picture(COVER[a.id]):stamp())+'</span><span class="video-card-copy"><small class="video-when">'+VIDEO_WHEN[v.timing]+'</small><strong>'+esc(bookTitle(a))+'</strong><span'+(v.file?'':' lang="en"')+'>'+esc(v.title)+'</span></span></summary><div class="video-card-body"><p>'+esc(v.note)+'</p>'+videoCredit(v)+videoControl(v)+'</div></details>';
}
const videoPlayerSrc=id=>/^[-\w]{11}$/.test(id)?'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=0&playsinline=1&rel=0':'';
function openVideo(id){
 const video=VIDEO_GUIDE.find(v=>v.id===id), dialog=$('#leaf-player'), host=$('#leaf-player-media');
 if(!video||(!video.file&&!YOUTUBE_INLINE_ENABLED)||!dialog||!host)return;
 if(navigator.onLine===false){announce('인터넷에 연결하면 영상을 볼 수 있어요. 아이 활동은 계속 사용할 수 있어요.');return}
 if(typeof dialog.showModal!=='function'){announce('이 브라우저는 앱 안 영상 재생을 지원하지 않아요.');return}
 const media=document.createElement(video.file?'video':'iframe');
 $('#leaf-player-title').textContent=video.title;
 $('#leaf-player-title').lang=video.file?'ko':'en';
 $('#leaf-player-close').onclick=()=>dialog.close();
 dialog.onclose=()=>{if(!dialog.open)host.replaceChildren()};
 if(video.file){
  media.src='./'+video.file;
  media.controls=true;
  media.playsInline=true;
  media.preload='none';
  media.setAttribute('aria-label',video.title);
  media.onerror=()=>{if(dialog.open)$('#leaf-player-help').textContent='영상을 불러오지 못했어요. 인터넷을 확인한 뒤 다시 눌러 주세요.'};
 }else{
  media.title=video.title+' · YouTube 영상';
  media.referrerPolicy='strict-origin-when-cross-origin';
  media.allow='encrypted-media; fullscreen; picture-in-picture';
  media.allowFullscreen=true;
  media.src=videoPlayerSrc(video.id);
 }
 $('#leaf-player-help').textContent=video.file?'재생되지 않으면 인터넷을 확인해 주세요. 닫아도 하던 활동은 그대로예요.':'재생 버튼을 눌러 주세요. 광고나 추천 영상은 YouTube 플레이어에 표시될 수 있어요.';
 if(!dialog.open)dialog.showModal();
 host.replaceChildren(media);
 if(video.file)media.play().catch(()=>{});
}
function videoView(){
 const activityOrder=new Map(items().map((a,i)=>[a.id,i]));
 const videoList=VIDEO_GUIDE.filter(v=>activityOrder.has(v.activity)).sort((a,b)=>activityOrder.get(a.activity)-activityOrder.get(b.activity));
 const sections=HOME_SECTIONS.map(s=>{
  const groups=s.groups.flatMap(id=>{const vids=videoList.filter(v=>byId(v.activity)?.group===id);return vids.length?[{g:gi(id),vids}]:[]});
  return {...s,videoGroups:groups,qty:groups.reduce((n,g)=>n+g.vids.length,0)};
 });
 const shortcuts=sections.map(s=>'<button type="button" class="home-short home-'+s.id+'" data-action="video-jump" data-id="'+s.id+'" aria-controls="videos-'+s.id+'">'+picture(s.hero)+'<span><strong>'+esc(s.label)+'</strong><small>'+s.qty+'개 영상</small></span></button>').join('');
 const recentActivity=lastChildActivity&&byId(lastChildActivity);
 const recent=recentActivity?VIDEO_GUIDE.filter(v=>v.activity===recentActivity.id):[];
 const quick=recentActivity?'<section class="panel video-recent" aria-labelledby="video-recent-title"><div class="eyebrow">방금 본 활동</div><h2 id="video-recent-title">'+esc(bookTitle(recentActivity))+'</h2><div class="video-grid">'+(recent.map(v=>videoCard(v,true)).join('')||'<p class="muted">이 활동에는 연결한 영상이 없어요.</p>')+'</div></section>':'';
 const shelves=sections.map(s=>'<section class="home-shelf home-'+s.id+'" id="videos-'+s.id+'" aria-labelledby="videos-title-'+s.id+'"><header class="home-shelf-head"><div><h2 id="videos-title-'+s.id+'" tabindex="-1">'+esc(s.label)+'</h2></div>'+pill(s.qty+'개 영상')+'</header>'+(s.videoGroups.map(({g,vids})=>'<section class="video-group"><h3>'+esc(g.name)+'</h3><div class="video-grid">'+vids.map(v=>videoCard(v)).join('')+'</div></section>').join('')||'<p class="home-empty">아직 연결한 영상이 없어요.</p>')+'</section>').join('');
 return '<section class="home-intro video-intro"><div><div class="eyebrow">보호자와 함께</div><h1>활동과 이어 보는 영상</h1><p>'+(YOUTUBE_INLINE_ENABLED?'고른 영상만 앱 안에서 열려요. 인터넷이 필요하고, YouTube 플레이어에서 광고나 추천 영상이 보일 수 있어요.':'‘앱에서 재생’이 있는 영상은 화면을 벗어나지 않아요. 여기서는 YouTube 영상이 원본 링크로만 열려요.')+'</p></div>'+bookCover('book-home')+'</section><div class="home-shortcuts" aria-label="영상 분류 바로 가기">' +shortcuts+'</div>'+quick+shelves+'<details class="panel video-privacy"><summary>영상 재생과 개인정보</summary><p>하루 한 잎의 활동 기록과 스티커는 기기에 저장되며 YouTube에 보내지 않습니다. YouTube 영상의 앱 재생을 누르면 Google의 개인정보 보호 강화 플레이어가 연결되며, Google이 재생에 필요한 기기·연결 정보를 처리할 수 있습니다.</p><p><a href="https://policies.google.com/privacy?hl=ko" target="_blank" rel="noopener noreferrer">Google 개인정보처리방침</a> · <a href="https://www.youtube.com/t/terms?hl=ko" target="_blank" rel="noopener noreferrer">YouTube 서비스 약관</a></p></details>';
}
