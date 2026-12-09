'use strict';
/* Stable guide metadata. Existing activity IDs, history and replay pools are unchanged. */
const BOOK_PAGES=[
 ['nature-float','nature-ramp','nature-shadow','nature-ice','nature-magnify','nature-birdwatch','nature-seed','nature-weather','nature-absorb'],
 ['nature-leaf','art-sky-ink','art-sound-palette','art-lines','art-cloud-concert','art-patchwork','art-echo-sounds','art-picture-stage','art-moving-music'],
 ['art-water-echoes','art-drawing-detail','leaf-story-order','leaf-listen-find','leaf-position','leaf-friend-ask','leaf-happy-help','leaf-my-boundary','leaf-bag-pack'],
 ['leaf-table-setup','leaf-clothes-basket','leaf-pose-switch','leaf-body-beat','leaf-seated-reach','shape','book-home','give','book-shapes']
];
const BOOK_COVERS=Object.fromEntries(BOOK_PAGES.flatMap((row,s)=>row.map((id,i)=>[id,[s,i%3,Math.floor(i/3)]])));
const bookScenes={arts:'art-sky-ink',nature:'nature-birdwatch',play:'leaf-pose-switch',words:'leaf-story-order',feelings:'leaf-friend-ask',math:'shape'};
const BOOK_SHORT={
 'nature-float':['잎과 돌을 물에 넣어 봐요.','물 위에 남은 건 뭐예요?'],
 'nature-ramp':['공과 상자를 하나씩 놓아 봐요.','굴러가지 않고 미끄러진 건 뭐예요?'],
 'nature-shadow':['손전등을 켜고 꺼 봐요.','불을 끄면 그림자가 보여요?'],
 'nature-ice':['얼음이 녹으면 뭐가 될까요?','큰 얼음부터 차례로 눌러요.'],
 'nature-magnify':['잎을 크게 보려면 뭘 쓸까요?','잎과 꽃을 크게 봐요.'],
 'nature-birdwatch':['멀리 있는 오리를 크게 보려면요?','오리를 놀라게 하지 않으려면요?'],
 'nature-seed':['씨에 달린 하얀 건 뭐예요?','콩이 자라는 순서대로 눌러요.'],
 'nature-weather':['비가 와요. 뭘 쓸까요?','목이 시려요. 뭘 두를까요?'],
 'nature-absorb':['천과 비닐에 물을 떨어뜨려요.','물을 닦으려면 뭘 쓸까요?'],
 'nature-leaf':['뾰족뾰족 닮은 잎을 찾아요.','길쭉하게 닮은 잎을 찾아요.'],
 'art-sky-ink':['해 질 때 하늘을 그려요.','밤하늘에 별을 콕콕 찍어요.'],
 'art-sound-palette':['건반을 눌러 소리를 들어요.','두 소리를 골라 이어서 눌러요.'],
 'art-lines':['길게 바람 선을 그려요.','톡톡 빗방울을 그려요.'],
 'art-cloud-concert':['소리를 듣고 어울리는 그림을 골라요.','이번 소리에는 어떤 그림이 어울려요?'],
 'art-patchwork':['어떤 색이 먼저 보여요?','색을 골라 내 무늬를 그려요.'],
 'art-echo-sounds':['종소리를 듣고 따라 눌러요.','이번 소리도 따라 눌러요.'],
 'art-picture-stage':['무대에 누가 먼저 나올까요?','비와 바람 중에 하나를 골라요.'],
 'art-moving-music':['소리를 듣고 자세를 따라 해요.','이번 소리에는 어떻게 움직일까요?'],
 'art-water-echoes':['동그란 물결을 그려요.','흐르는 물길을 그려요.'],
 'art-drawing-detail':['산 위에 뭐가 보여요?','이 그림에 소리를 더해요.'],
 'leaf-story-order':['듣고 그림을 차례대로 눌러요.','듣고 그림을 차례대로 눌러요.'],
 'leaf-listen-find':['듣고 맞는 그림을 찾아요.','듣고 맞는 그림을 찾아요.'],
 'leaf-position':['듣고 토끼가 있는 자리를 골라요.','듣고 토끼가 있는 자리를 골라요.'],
 'leaf-friend-ask':['친구에게 어떤 말을 할까요?','친구가 혼자 놀고 싶대요.'],
 'leaf-happy-help':['속상한 친구에게 말을 건네요.','친구가 잠깐 혼자 있고 싶대요.'],
 'leaf-my-boundary':['내가 편한 인사를 골라요.','손대지 않고 인사해요.'],
 'leaf-bag-pack':['가져갈 물건을 골라요.','가져갈 물건을 골라요.'],
 'leaf-table-setup':['식탁에 필요한 걸 골라요.','식탁에 필요한 걸 골라요.'],
 'leaf-clothes-basket':['젖은 수건은 어디에 둘까요?','마른 양말은 어디에 둘까요?'],
 'leaf-pose-switch':['자세를 골라 따라 해요.','다른 자세를 따라 해요.'],
 'leaf-body-beat':['보고 듣고 따라 눌러요.','보고 듣고 따라 눌러요.','보고 듣고 따라 눌러요.'],
 'leaf-seated-reach':['손끝으로 모양을 그려요.','두 손으로 모양을 만들어요.']
};
const BOOK_ACT={
 'nature-float':'연못에 띄워요','nature-ramp':'공과 상자','nature-shadow':'불을 켜면?','nature-ice':'얼음이 녹아요','nature-magnify':'돋보기 탐정','nature-birdwatch':'물가의 오리','nature-seed':'콩의 첫 뿌리','nature-weather':'비 오는 날','nature-absorb':'물 한 방울','nature-leaf':'닮은 나뭇잎',
 'art-sky-ink':'내가 그린 하늘','art-sound-palette':'내가 만든 노래','art-lines':'바람과 비','art-cloud-concert':'소리에 어울리는 그림','art-patchwork':'색 조각 그림','art-echo-sounds':'딩동 종소리','art-picture-stage':'그림 무대','art-moving-music':'소리 따라 몸짓','art-water-echoes':'동그란 물결','art-drawing-detail':'달빛 그림',
 'leaf-story-order':'그림 이야기','leaf-listen-find':'듣고 찾아요','leaf-position':'토끼는 어디?','leaf-friend-ask':'같이 놀래?','leaf-happy-help':'친구가 속상해요','leaf-my-boundary':'내가 고른 인사','leaf-bag-pack':'가방에 쏙','leaf-table-setup':'식탁 차리기','leaf-clothes-basket':'빨래 정리','leaf-pose-switch':'그림 따라 몸짓','leaf-body-beat':'손뼉과 무릎 북','leaf-seated-reach':'손끝 그림'
};
const BOOK_BASE={
 'nature-shadow':[['손전등 켜기','🔦'],['손전등 끄기','🌑']],
 'art-sound-palette':['낮은 음','가운데 음','높은 음']
};
const BOOK_COPY={
 note:'한 번 더 듣기', demo:'소리 먼저 듣기',watch:'먼저 보고 들어요.',turn:'이제 네 차례예요.',
 both:'둘 다 눌러 봐요.',done:'두 가지를 봤어요.',next:'다음',finish:'다 했어요',
 retry:'천천히 한 번 더 봐요.',first:'어떤 그림부터 나왔어요?',
 ink:'색을 고르고 손가락으로 그려요.',low:'낮은 소리',high:'높은 소리',
 lightOn:'불을 켜니 그림자가 보여요.',lightOff:'불을 끄니 그림자가 안 보여요.'
};
function bookCover(name,alt=''){
 const painted={'leaf-my-boundary':'wave-greeting','leaf-friend-ask':'ask-join','leaf-happy-help':'sad-tower','english-hello':'meet-friend','english-kind-words':'get-water'}[name];
 if(painted&&typeof leafScene==='function')return alt?'<span class="leaf-cover" role="img" aria-label="'+esc(alt)+'">'+leafScene(painted)+'</span>':leafScene(painted);

 const key=bookScenes[name]||name, p=BOOK_COVERS[key];
 if(!p)return '';
 const [s,x,y]=p;
 return '<span class="book-img" data-atlas="'+s+'" style="--tile-x:'+x+';--tile-y:'+y+'" '+(alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"')+'><i class="book-square"><img src="./atlas-book-'+s+'.webp" alt="" draggable="false" decoding="async"></i></span>';
}
function bookTitle(a){return BOOK_ACT[a.id]||a.title}
function bookCue(a,r,n){
 if(!r)return '';
 return r.key?r.say:(BOOK_SHORT[a.id]?.[n]||r.say);
}
function bookCaption(a,r,n){
 if(!r)return '';
 if(a.group==='english')return englishVisualPrompt(a,r);
 if(r.key){
  if(['leaf-listen-find','leaf-story-order'].includes(a.id))return BOOK_SHORT[a.id][0];
  if(a.id==='leaf-position')return r.say;
  if(r.cards&&['leaf-body-beat','art-echo-sounds'].includes(a.id))return BOOK_COPY.watch;
  return r.say;
 }
 return BOOK_SHORT[a.id]?.[n]||r.say;
}
function bookLines(){return [...new Set([...Object.values(BOOK_SHORT).flat(),...Object.values(BOOK_COPY),...Object.values(BOOK_BASE).flat().filter(x=>typeof x==='string')])]}
function bookProgress(n,total){return '<div class="book-progress" role="img" aria-label="'+(n+1)+' / '+total+'">'+Array.from({length:total},(_,i)=>'<span class="'+(i<n?'past':i===n?'now':'')+'"></span>').join('')+'</div>'}
const bookSpeakerSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13 0a4 4 0 0 1 0 6m2.5-8.5a7.5 7.5 0 0 1 0 11"/></svg>';
const bookArrow='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 5 5 5-5 5"/></svg>';
const bookTick='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>';
function bookListen(label='한 번 더 듣기'){return '<div class="book-voice"><button class="book-listen" type="button" data-action="narrate" aria-label="'+esc(label)+'">'+bookSpeakerSvg+'</button><span id="guide-status" class="sr-book" role="status"></span></div>'}
function bookNext(label,available){return '<button class="book-next primary" data-action="nur-next" type="button" '+(available?'':'disabled')+'>'+esc(label)+bookArrow+'</button>'}
function bookRings(){return '<svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="19" cy="19" r="6" fill="currentColor"/></svg>'}
