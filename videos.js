'use strict';
/* Single official videos only. No external embeds, previews, SDKs or autoplay. */
const VIDEO_GUIDE=[
 {id:'SFE0mMWbA-Y',activity:'tidy',timing:'before',title:'Clean Up!',note:'장난감과 책을 집어 제자리에 두는 노래예요. 보고 나서 우리 집 장난감 하나부터 정리해요.'},
 {id:'S4Z841ktMNQ',activity:'brush',timing:'before',title:'Brush Your Teeth',note:'아침과 밤에 양치한다는 노래예요. 실제 양치 순서는 앱의 그림을 따라 해요.'},
 {id:'n6c0LRZcxSg',activity:'wash',timing:'before',title:'The Hand Washing Song',note:'손가락 사이와 손등을 문지르는 동작을 먼저 봐요. 손을 씻을 때는 앱의 타이머를 쓰면 돼요.'},
 {id:'efMHLkyb7ho',activity:'count',timing:'after',title:'One Potato, Two Potatoes',note:'숫자에 맞춰 감자가 하나씩 늘어나요. 앞부분을 보고 집에 있는 물건 네 개를 하나씩 짚어 봐요.'},
 {id:'jYAWf8Y91hA',activity:'english-colors',timing:'after',title:'I See Something Blue',note:'노래에 나온 파란 물건 하나를 우리 집에서도 찾아봐요.'},
 {id:'xNw1SSz18Gg',activity:'english-numbers',timing:'after',title:'How Many Fingers?',note:'첫 부분만 보고 한 손을 펴서 하나부터 다섯까지 짚어 봐요.'},
 {id:'fN1Cyr0ZK9M',activity:'english-hello',timing:'before',title:'Hello Hello!',note:'첫 인사에 귀 기울인 다음 앱에서 초록이에게 영어로 인사해 봐요.'},
 {id:'PraN5ZoSjiY',activity:'english-hello',timing:'after',title:'Bye Bye Goodbye',note:'헤어질 때 쓰는 인사를 듣고 화면을 닫을 때 손을 흔들어 봐요.'}
];
const VIDEO_WHEN={before:'활동 전',after:'활동 후'};
const videoChannel='Super Simple Songs';
function videoCard(v,quick=false){
 const a=byId(v.activity);
 const uri='https://www.youtube.com/watch?v='+v.id;
 const unique=(quick?'recent-':'shelf-')+v.id;
 return '<details class="video-card" id="'+unique+'" name="'+(quick?'recent-videos':'shelf-videos')+'"><summary><span class="video-cover" aria-hidden="true">'+(COVER[a.id]?picture(COVER[a.id]):stamp())+'</span><span class="video-card-copy"><small class="video-when">'+VIDEO_WHEN[v.timing]+'</small><strong>'+esc(bookTitle(a))+'</strong><span lang="en">'+esc(v.title)+'</span></span></summary><div class="video-card-body"><p>'+esc(v.note)+'</p><small>'+videoChannel+' · 인터넷 연결 필요</small><a href="'+uri+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(v.title+' · 보호자와 YouTube에서 열기 (새 창)')+'">보호자와 YouTube에서 열기</a></div></details>';
}
function videoView(){
 const sections=HOME_SECTIONS.map(s=>{
  const groups=s.groups.flatMap(id=>{const vids=VIDEO_GUIDE.filter(v=>byId(v.activity)?.group===id);return vids.length?[{g:gi(id),vids}]:[]});
  return {...s,videoGroups:groups,qty:groups.reduce((n,g)=>n+g.vids.length,0)};
 });
 const shortcuts=sections.map(s=>'<button type="button" class="home-short home-'+s.id+'" data-action="video-jump" data-id="'+s.id+'" aria-controls="videos-'+s.id+'">'+picture(s.hero)+'<span><strong>'+esc(s.label)+'</strong><small>'+s.qty+'개 영상</small></span></button>').join('');
 const recentActivity=lastChildActivity&&byId(lastChildActivity);
 const recent=recentActivity?VIDEO_GUIDE.filter(v=>v.activity===recentActivity.id):[];
 const quick=recentActivity?'<section class="panel video-recent" aria-labelledby="video-recent-title"><div class="eyebrow">방금 본 활동</div><h2 id="video-recent-title">'+esc(bookTitle(recentActivity))+'</h2><div class="video-grid">'+(recent.map(v=>videoCard(v,true)).join('')||'<p class="muted">이 활동에는 연결한 영상이 없어요.</p>')+'</div></section>':'';
 const shelves=sections.map(s=>'<section class="home-shelf home-'+s.id+'" id="videos-'+s.id+'" aria-labelledby="videos-title-'+s.id+'"><header class="home-shelf-head"><div><h2 id="videos-title-'+s.id+'" tabindex="-1">'+esc(s.label)+'</h2></div>'+pill(s.qty+'개 영상')+'</header>'+(s.videoGroups.map(({g,vids})=>'<section class="video-group"><h3>'+esc(g.name)+'</h3><div class="video-grid">'+vids.map(v=>videoCard(v)).join('')+'</div></section>').join('')||'<p class="home-empty">아직 연결한 영상이 없어요.</p>')+'</section>').join('');
 return '<section class="home-intro video-intro"><div><div class="eyebrow">보호자와 함께</div><h1>활동과 이어 보는 영상</h1><p>영상은 선택이에요. 보호자가 한 편만 골라 열어 주세요. YouTube에서는 광고나 다른 영상 추천이 나올 수 있어요.</p></div>'+bookCover('book-home')+'</section><div class="home-shortcuts" aria-label="영상 분류 바로 가기">'+shortcuts+'</div>'+quick+shelves;
}
