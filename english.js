'use strict';
/* Family extension: English through listening, pointing and repeating. No microphone or account. */
const EN_CUE={point:'영어를 듣고 그림을 골라요.',move:'영어를 듣고 같은 동작을 찾아요.',hello:'그림을 눌러 영어 인사를 들어요.',kind:'그림을 눌러 짧은 영어를 들어요.',try:'영어를 다시 듣고 골라 봐요.'};
// Colors are themselves the clue, and number choices show real, countable painted objects.
const enSwatch=(_c,_d,k)=>'scene:'+k+'-button';
const enNumber=n=>'quantity:'+n;
const EN_BANK={
 'english-animals':[
  ['토끼','🐇','Find the rabbit.','Rabbit!'],['오리','🦆','Find the duck.','Duck!'],['고양이','🐈','Find the cat.','Cat!'],['곰','🐻','Find the bear.','Bear!'],['거북이','🐢','Find the turtle.','Turtle!'],['나비','🦋','Find the butterfly.','Butterfly!'],['코끼리','🐘','Find the elephant.','Elephant!'],['기린','🦒','Find the giraffe.','Giraffe!']
 ],
 'english-fruit':[
  ['사과','🍎','Find the apple.','Apple!'],['바나나','🍌','Find the banana.','Banana!'],['배','🍐','Find the pear.','Pear!'],['오렌지','🍊','Find the orange.','Orange!'],['딸기','🍓','Find the strawberry.','Strawberry!'],['레몬','🍋','Find the lemon.','Lemon!']
 ],
 'english-colors':[
  ['빨강',enSwatch(null,null,'red'),'Find red.','Red!'],['파랑',enSwatch(null,null,'blue'),'Find blue.','Blue!'],['노랑',enSwatch(null,null,'yellow'),'Find yellow.','Yellow!'],['초록',enSwatch(null,null,'green'),'Find green.','Green!'],['주황',enSwatch(null,null,'orange'),'Find orange.','Orange!'],['보라',enSwatch(null,null,'purple'),'Find purple.','Purple!']
 ],
 'english-numbers':[
  ['하나',enNumber(1),'Find one.','One!'],['둘',enNumber(2),'Find two.','Two!'],['셋',enNumber(3),'Find three.','Three!'],['넷',enNumber(4),'Find four.','Four!'],['다섯',enNumber(5),'Find five.','Five!']
 ],
 'english-moves':[
  ['손뼉 치기','./art-pose-clap.webp','Clap your hands.','Clap, clap!'],['손 위로','./art-pose-tree.webp','Hands up.','Hands up!'],['무릎에 손','./art-pose-knees.webp','Touch your knees.','Touch your knees!'],['팔을 옆으로','./art-pose-wings.webp','Arms out.','Arms out!']
 ],
 'english-room':[
  ['책','📖','Find the book.','Book!'],['컵','🥛','Find the cup.','Cup!'],['가방','🎒','Find the bag.','Bag!'],['문','🚪','Find the door.','Door!'],['모자','🧢','Find the hat.','Hat!'],['양말','🧦','Find the socks.','Socks!']
 ]
};
const enChoice=(id,row,i,list)=>{
 const [label,pic,say,win]=row, alternatives=list.filter(x=>x!==row);
 const n=(i*2+1)%alternatives.length;
 return {key:id+'-'+i,say,win,answer:0,hint:EN_CUE.try,cards:[[label,pic],alternatives[n].slice(0,2),alternatives[(n+1)%alternatives.length].slice(0,2)],word:win.slice(0,-1),meaning:label};
};
const enFree=(say,show,cards,examples)=>({say,free:true,show,cards,effects:examples});
function enActivity(id,title,intro,cover,topic='영어 듣기',rounds=null){
 const q=EN_BANK[id];
 if(q){const choices=q.map((row,i)=>enChoice(id,row,i,q));replayPools[id]=[choices,choices,choices];rounds=choices.slice(0,3);}
 return {id,title,intro,group:'english',kind:'curriculum',cover,rounds,topic};
}
const ENGLISH_ACTIVITIES=[
 enActivity('english-animals','동물 이름을 들어요','Rabbit! 토끼는 어느 그림이에요?','nature-birdwatch'),
 enActivity('english-fruit','과일 가게','영어로 부른 과일을 골라요.','leaf-listen-find'),
 enActivity('english-colors','무슨 색일까?','Red, blue, yellow. 같은 색을 찾아요.','art-patchwork'),
 enActivity('english-numbers','영어로 하나, 둘','One부터 five까지 들으며 수를 골라요.','give'),
 enActivity('english-room','우리 집 물건 찾기','책, 컵, 가방의 영어 이름을 들어요.','leaf-bag-pack'),
 enActivity('english-moves','영어 듣고 몸으로','손 위로, 손뼉 치기. 듣고 따라 해요.','leaf-pose-switch'),
 enActivity('english-hello','초록이와 인사','만날 때와 헤어질 때 하는 영어를 말해 봐요.','leaf-my-boundary','영어 따라 말하기',[
  enFree(EN_CUE.hello,[['초록이와 친구','./art-hello.webp']],[['친구를 만나요','👋'],['친구와 헤어져요','🚪']],['Hello!','Bye-bye!']),
  enFree(EN_CUE.hello,[['아침과 밤','./art-calm.webp']],[['아침에 일어나요','☀️'],['밤에 잠자요','🌙']],['Good morning!','Good night!'])
 ]),
 enActivity('english-kind-words','주세요, 고마워요','부탁하거나 도움을 받았을 때 짧게 말해 봐요.','leaf-friend-ask','영어 따라 말하기',[
  enFree(EN_CUE.kind,[['물 한 잔','🥛']],[['물을 부탁해요','💬'],['물을 받아요','🥛']],['Water, please.','Thank you!']),
  enFree(EN_CUE.kind,[['친구와 함께','./art-friends.webp']],[['도움을 부탁해요','🙋'],['친구에게 사과해요','🙂']],['Help me, please.','I’m sorry.'])
 ])
];
GROUPS.push({id:'english',name:'영어 첫걸음',sub:'영어를 듣고 그림을 골라요',icon:'voice',tone:'sky'});
curriculumAreas.english='가정 놀이';curriculumTopics.english='영어 듣기';
bookScenes.english='leaf-listen-find';COVER.english='english';
for(const a of ENGLISH_ACTIVITIES){bookScenes[a.id]=a.cover;COVER[a.id]=a.id;ACTIVITIES.push(a);}
const englishVisualPrompt=(a,r)=>r.free?r.say:a.id==='english-moves'?EN_CUE.move:EN_CUE.point;
function englishLines(){
 return [...new Set([...Object.values(EN_CUE),...Object.values(EN_BANK).flat().flatMap(x=>x.slice(2)),...ENGLISH_ACTIVITIES.flatMap(a=>a.rounds.flatMap(r=>[r.say,r.win,...(r.effects||[])]))].filter(Boolean))];
}
/* A rehearsal before the quiz and a no-score recovery cue. */
let englishStudy=false,englishStudyPick=-1,englishMisses=0;
function resetEnglishRound(n){englishStudy=n===0;englishStudyPick=-1;englishMisses=0;}
function englishPhrase(a,card){return EN_BANK[a.id]?.find(e=>e[0]===card?.[0])?.[3]||''}
function englishIsStudy(a,r){return !!(a?.group==='english'&&r&&!r.free&&englishStudy);}
function englishStudyView(a,r){
 const current=r.cards[englishStudyPick],phrase=englishPhrase(a,current);
 return '<section class="book-play book-tone-english book-tutor"><header class="book-play-head"><div class="book-page-icon">'+bookCover(a.id)+'</div><h1>'+esc(bookTitle(a))+'</h1>'+bookProgress(nurseryAt,a.rounds.length)+bookListen('안내 다시 듣기')+'</header><div class="book-page"><h2 class="book-cue">먼저 그림을 눌러 들어요</h2><div class="book-choices">'+r.cards.map(([label,shape],i)=>'<button class="book-choice'+(englishStudyPick===i?' picked':'')+'" data-action="nur-en-sample" data-id="'+i+'" type="button" aria-label="'+esc(label)+' 소리 듣기" aria-pressed="'+(englishStudyPick===i)+'"><span class="book-choice-art">'+symbol(shape,label)+'</span><span class="book-choice-label">'+esc(label)+'</span></button>').join('')+'</div><div class="book-foot"><p class="book-note" role="status">'+(phrase?'<span lang="en" class="english-echo">'+esc(phrase)+'</span>':'')+'</p><div class="book-actions">'+b(phrase?'이제 맞혀요':'바로 맞혀요','nur-en-quiz','','primary')+'</div></div>'+bookGuideMarkup(a,r,nurseryAt)+'</div></section>';
}
function englishPlayAction(a,r,action,id){
 if(a.group!=='english'||!r||r.free||!action.startsWith('nur-en-'))return false;
 if(action==='nur-en-quiz'){englishStudy=false;englishStudyPick=-1;nurseryPick=-1;nurseryWrong=-1;nurseryResult='';draw();readLine(r.say);nurseryFocus('[data-action="narrate"]');return true}
 if(action==='nur-en-study'&&!nurserySolved){englishStudy=true;englishStudyPick=-1;nurseryPick=-1;nurseryWrong=-1;draw();readLine(EN_CUE.kind);nurseryFocus('[data-action="nur-en-sample"]');return true}
 if(action==='nur-en-sample'&&englishStudy){const i=Number(id), card=r.cards[i];if(!card)return true;englishStudyPick=i;draw();readLine(englishPhrase(a,card),true);nurseryFocus('[data-action="nur-en-sample"][data-id="'+i+'"]');return true}
 return true;
}
