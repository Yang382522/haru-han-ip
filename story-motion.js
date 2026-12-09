'use strict';
/* Illustrated story beats. Every step is a local picture, not an assembled character. */
const MOTION_STEPS={
 cross:['stop-hand','check-road','cross-together'],pool:['pool-side','pool-ask','pool-walk'],
 playground:['swing-wait','slide-turn','play-speak'],lost:['lost-call','lost-desk','lost-stay'],
 hot:['hot-stop','hot-back','hot-tell'],tidy:['tidy-toy','tidy-book','tidy-look'],
 brush:['brush-prep','brush-front','brush-back','brush-rinse'],bag:['bag-pick','bag-pack','bag-zip'],
 dress:['dress-pair','dress-shoe','dress-coat'],talk:['talk-glimpse','talk-first','talk-next'],
 turn:['turn-first','turn-pass','turn-clap'],help:['help-zip','help-call','help-ready'],
 hello:['hello-go','hello-wave','hello-home']
};
const STORY_ATLASES={
 brush:[['brush-prep','brush-front','brush-back','brush-rinse'],2,2,'wide'],
 outside:[['stop-hand','check-road','cross-together','pool-side','pool-ask','pool-walk','swing-wait','slide-turn',null],3,3,'scene'],
 safety:[['lost-call','lost-desk','lost-stay','hot-stop','hot-back','hot-tell','tidy-toy','tidy-book','tidy-look'],3,3,'scene'],
 everyday:[['bag-pick','bag-pack','bag-zip','dress-pair','dress-shoe','dress-coat','talk-glimpse','talk-first','talk-next'],3,3,'scene'],
 together:[['turn-first','turn-pass','turn-clap','help-zip','help-call','help-ready','hello-go','hello-wave','hello-home'],3,3,'landscape'],
 faces:[['feel-happy','feel-sad','feel-angry','feel-worry','play-speak',null],3,2,'scene']
};
const STORY_TILES=Object.fromEntries(Object.entries(STORY_ATLASES).flatMap(([asset,[tiles,cols,rows,shape]])=>
 tiles.flatMap((key,i)=>key?[[key,{asset,cols,rows,shape,x:i%cols,y:Math.floor(i/cols)}]]:[])
));
const STORY_ALTS={
 'brush-prep':'세면대 앞에서 칫솔에 치약을 조금 짜는 아이',
 'brush-front':'거울을 보며 노란 칫솔로 앞쪽을 닦는 아이',
 'brush-back':'노란 칫솔을 입 안쪽으로 옮겨 어금니를 닦는 아이',
 'brush-rinse':'세면대 물에 칫솔을 헹구는 아이',
 'pool-side':'수영장 바깥에서 보호자 바로 옆에 서 있는 초록이',
 'pool-ask':'수영장에 들어가기 전 보호자에게 물어보는 초록이',
 'pool-walk':'수영장 가장자리에서 보호자와 손을 잡고 걷는 초록이',
 'play-speak':'젖은 미끄럼틀을 보호자에게 보여 주는 아이',
 'tidy-book':'책꽂이에 그림책을 넣는 아이',
 'tidy-look':'정돈한 방의 바닥을 살펴보는 아이',
 'lost-stay':'밖에 나가지 않고 안내 데스크 곁에서 기다리는 아이'
};
function storyImage(key,alt='',lazy=false){
 const t=STORY_TILES[key];if(!t)return '';
 return '<span class="story-image story-image-'+t.shape+'" style="--tile-width:'+(100*t.cols)+'%;--tile-height:'+(100*t.rows)+'%;--tile-left:'+(-100*t.x)+'%;--tile-top:'+(-100*t.y)+'%" '+
  (alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"')+'><img src="./scenes-'+t.asset+'.webp" alt="" draggable="false" decoding="async"'+(lazy?' loading="lazy"':'')+'></span>';
}
const ILLUSTRATED_COVERS={brush:'brush-front',tidy:'tidy-toy',bag:'bag-pack',dress:'dress-shoe',talk:'talk-first',friends:'turn-pass',help:'help-call',hello:'hello-wave',cross:'cross-together','pool-cover':'pool-side',playground:'swing-wait',lost:'lost-desk',hot:'hot-stop',emotion:'feel-happy'};
function storyCover(id,alt=''){return storyImage(ILLUSTRATED_COVERS[id],alt,true)}
function storyMotion(a,n){
 const key=MOTION_STEPS[a?.id]?.[n];if(!key)return '';
 const preview=typeof page!=='undefined'&&page==='parent';
 return '<figure class="story-illustration'+(preview?' story-preview':'')+'" data-story-beat="'+key+'">'+storyImage(key,STORY_ALTS[key]||a.steps[n])+'</figure>';
}
