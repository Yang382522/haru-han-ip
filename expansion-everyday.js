'use strict';
const EVERYDAY_EXPANSION=[
{id:'leaf-story-order',group:'words',topic:'책과 이야기 즐기기',level:2,title:'그림책 세 장 이야기',intro:'흩어진 그림을 골라 작은 이야기를 이어요.',coverSymbols:['🌱','📖','🌻'],rounds:[
 {say:'씨를 심고, 싹이 나고, 꽃이 피어요. 먼저 나온 그림부터 눌러요.',cards:[['꽃이 활짝','🌻'],['씨를 심어요','🌰'],['싹이 나요','🌱']],goal:[1,2,0],memory:false,hint:'먼저 한 일은 씨를 심는 거였어요.',win:'작은 씨에서 꽃까지! 이야기 순서를 이었어요.'},
 {say:'양말부터 신고, 신발을 신고, 문 밖으로 나가요. 순서대로 눌러요.',cards:[['문 밖으로','🚪'],['신발 신기','👟'],['양말 신기','🧦']],goal:[2,1,0],memory:false,hint:'신발 안에는 양말부터 필요해요.'}]},
{id:'leaf-listen-find',group:'words',level:1,title:'들은 말 속 보물',intro:'화면을 보며 소리에 담긴 단서를 찾아요.',coverSymbols:['👂','🧺','🍐'],rounds:[
 {say:'잘 들어 봐요. 길고 노란 과일을 골라요.',cards:[['딸기','🍓'],['바나나','🍌'],['배','🍐']],answer:1,hint:'노란 껍질이 길쭉해요.',win:'길고 노란 바나나를 찾았어요.'},
 {say:'귀가 길고 깡충 뛰는 친구를 골라요.',cards:[['토끼','🐇'],['곰','🐻'],['오리','🦆']],answer:0,hint:'두 귀가 위로 길게 올라가요.',win:'귀가 긴 토끼를 찾았어요.'}]},
{id:'leaf-position',group:'words',level:2,title:'어디 있는 토끼일까?',intro:'같은 토끼, 다른 자리. 들은 위치를 찾아요.',coverSymbols:['📦','🐇','🪑'],rounds:[
 {say:'상자 안에 있는 토끼를 골라요.',show:[['기준은 상자','📦']],cards:[['상자 위',rabbitPlace('up')],['상자 안',rabbitPlace('inside')],['상자 옆',rabbitPlace('side')]],answer:1,hint:'상자 속에 몸이 들어가 있고 귀가 보여요.',win:'토끼가 상자 안에 있어요.'},
 {say:'상자 옆에 있는 토끼를 골라요.',cards:[['상자 옆',rabbitPlace('side')],['상자 위',rabbitPlace('up')],['상자 안',rabbitPlace('inside')]],answer:0,hint:'상자 밖에서 서로 나란히 있어요.',win:'토끼가 상자 옆에 있어요.'}]},
{id:'leaf-friend-ask',group:'feelings',level:1,title:'같이 놀고 싶을 때',intro:'그림마다 눌러 보고, 친구에게 할 말을 들어요.',coverSymbols:['🧸','🫶','🧱'],rounds:[
 {say:'친구가 블록으로 다리를 만들고 있어요. 무슨 말로 시작할까요?',show:[['블록 놀이','🧱']],free:true,cards:[['함께 놀기','🤝'],['옆에서 만들기','🏠'],['도와주기','🫶']],effects:['나도 같이 다리를 만들어도 돼?','나는 여기 옆에서 집을 만들어 볼게.','다리에 필요한 블록 같이 찾아줄까?']},
 {say:'친구는 지금 혼자 해보고 싶대요. 어떤 말을 골라볼까요?',show:[['각자 해보는 시간','🪴']],free:true,cards:[['내 놀이 찾기','🎨'],['나중에 묻기','🕰️']],effects:['알겠어. 나는 그림을 그릴게.','그래, 나중에 같이 하고 싶으면 알려 줘.']}]},
{id:'leaf-happy-help',group:'feelings',level:2,title:'친구가 속상할 때',intro:'친구의 표정을 보고 건넬 말을 들어요.',coverSymbols:['💧','🫶','🧸'],rounds:[
 {say:'친구가 만든 탑이 넘어졌어요. 어떤 말을 건네 볼까요?',show:[['속상한 얼굴', './art-emotion.webp']],free:true,cards:[['괜찮아?','💬'],['다시 쌓을까?','🧱'],['옆에 있을까?','🫶']],effects:['탑이 무너져서 속상해? 괜찮아?','원하면 나랑 같이 다시 쌓아볼까?','잠깐 네 옆에 있어도 돼?']},
 {say:'친구가 잠깐 혼자 있고 싶대요. 서로 편한 방법을 골라봐요.',free:true,cards:[['잠시 기다리기','⏳'],['어른 부르기','🙋']],effects:['알겠어. 준비되면 말해줘.','많이 힘들어 보이면 선생님께 같이 도움을 구해요.']}]},
{id:'leaf-my-boundary',group:'feelings',topic:'나를 알고 존중하기',level:1,title:'나는 이렇게 인사할래요',intro:'내가 편한 인사와 다른 친구가 고른 인사를 만나요.',coverSymbols:['👋','🙂','💬'],rounds:[
 {say:'오늘 어떤 인사가 내 마음에 편한가요? 골라서 소리로 들어요.',free:true,cards:[['손 흔들기','👋'],['말로 인사','💬'],['고개 까딱','🙂']],effects:['손을 살짝 흔들어 인사해요.','눈을 맞추지 않아도 안녕, 하고 인사할 수 있어요.','고개를 살짝 까딱하는 것도 인사예요.']},
 {say:'친구가 오늘은 하이파이브를 하지 않겠대요. 손대지 않는 인사를 골라요.',free:true,cards:[['떨어져 손 흔들기','👋'],['반갑다고 말하기','💬']],effects:['좋아, 여기서 손을 흔들어 인사할게.','그래, 만나서 반가워!']}]},
{id:'leaf-bag-pack',group:'habits',level:1,title:'오늘 가방엔 뭐 넣을까?',intro:'가는 곳 그림을 보고 필요한 물건을 골라요.',coverSymbols:['🧢','🎒','🧴'],rounds:[
 {say:'햇빛이 쨍쨍한 날, 놀이터에 가요. 머리에 쓸 걸 골라요.',show:[['햇빛이 쨍쨍','☀️']],cards:[['우산','☂️'],['모자','🧢'],['장화','🥾']],answer:1,hint:'머리에 쓰고 얼굴에 그늘을 만들어 줘요.',win:'모자를 챙겼어요.'},
 {say:'비 오는 날, 물웅덩이 옆을 걸어요. 발에 신을 걸 골라요.',show:[['비 오는 날','🌧️']],cards:[['수건','🧻'],['모자','🧢'],['장화','🥾']],answer:2,hint:'발에 신고 빗물이 발에 닿지 않게 해요.',win:'장화를 골랐어요.'}]},
{id:'leaf-table-setup',group:'habits',level:1,title:'우리 자리 식탁 차리기',intro:'각 그릇과 수저를 그림으로 골라요.',coverSymbols:['🥄','🍚','🥛'],rounds:[
 {say:'따뜻한 국이 있어요. 국물을 떠먹기 편한 것을 골라요.',show:[['국그릇','🍲']],cards:[['포크','🍴'],['숟가락','🥄'],['컵','🥛']],answer:1,hint:'국물을 오목한 곳에 담아 뜰 수 있어요.',win:'오목한 숟가락으로 국물을 떠요.'},
 {say:'물을 마실 거예요. 물을 담아 마시기 편한 것을 골라요.',show:[['마실 물','💧']],cards:[['컵','🥛'],['숟가락','🥄'],['넓은 접시','🍽️']],answer:0,hint:'손에 들고 입에 대기 좋은 그릇을 찾아요.',win:'컵에 물을 따라 마셔요.'}]},
{id:'leaf-clothes-basket',group:'habits',level:1,title:'젖은 수건은 어디로?',intro:'그림에서 물건마다 놓을 곳을 찾아요.',coverSymbols:['🫧','🧺','🧦'],rounds:[
 {say:'사용한 수건이 젖었어요. 세탁할 수건을 모아 둘 곳을 골라요.',show:[['젖은 수건','🫧']],cards:[['침대','🛏️'],['책장','📚'],['빨랫감 바구니','🧺']],answer:2,hint:'다른 빨랫감도 모으는 곳이에요.',win:'수건은 빨랫감 바구니에 모아요.'},
 {say:'깨끗한 양말을 한 쌍 모았어요. 마른 양말을 정리할 곳을 골라요.',show:[['마른 양말','🧦']],cards:[['세면대','🚰'],['양말 서랍','🗃️'],['신발 속','👟']],answer:1,hint:'다음에 양말을 꺼내기 쉬운 곳이에요.',win:'양말 서랍을 찾았어요.'}]},
{id:'leaf-pose-switch',group:'play',level:1,title:'자세 카드 두 장',intro:'나온 그림대로 움직이고 다른 자세로 바꿔요.',coverSymbols:['🌳','🙆','✈️'],rounds:[
 {say:'어떤 자세로 움직여 볼까요? 그림을 고르면 목소리가 나와요.',free:true,cards:[['나무','./art-pose-tree.webp'],['비행기','./art-pose-wings.webp']],effects:['나무처럼 두 손을 위로 올리고, 발은 바닥에 둬요.','비행기 날개처럼 두 팔을 옆으로 펴요.']},
 {say:'이번에는 몸을 천천히 작게 하거나 제자리에서 멈춰 봐요.',free:true,cards:[['무릎 톡','./art-pose-knees.webp'],['두 발 딱','./art-pose-still.webp']],effects:['두 손을 무릎에 가볍게 대고, 무릎을 살짝 굽혀요.','발을 어깨 너비로 놓고, 그 자리에서 잠시 멈춰요.']}]},
{id:'leaf-body-beat',group:'play',level:2,title:'손뼉과 무릎 북',intro:'그림과 박자를 듣고 몸으로 만든 소리를 이어 봐요.',coverSymbols:['👏','🥁','🦵'],rounds:[
 {say:'불빛을 보고 손뼉과 무릎 북의 순서를 기억해요. 몸으로 따라 하고, 그림으로도 같은 순서를 눌러요.',cards:[['손뼉','👏',490],['무릎 북','🦵',262]],goal:[0,1],hint:'두 그림 중 먼저 켜진 불빛을 다시 봐요.',win:'손뼉 뒤에 무릎 북을 쳤어요.'},
 {say:'이번에는 소리가 세 번 나와요. 보고 듣고 같은 순서를 눌러요.',cards:[['손뼉','👏',490],['무릎 북','🦵',262]],goal:[1,1,0],hint:'처음 두 번의 소리를 다시 들어 봐요.',win:'무릎 북 두 번 뒤에 손뼉을 쳤어요.'}]},
{id:'leaf-seated-reach',group:'play',level:1,title:'앉아서 손 그림 그리기',intro:'손을 공중에 그려 나만의 선을 만들어요.',coverSymbols:['👋','〰️','⭕'],rounds:[
 {say:'앉아서 한 손으로 공중에 움직임을 그려요. 어떤 모양을 해 볼까요?',free:true,cards:[['둥근 원','⭕'],['물결','〰️']],effects:['손끝이 동그랗게 여행해요. 편한 크기로 원을 그려요.','손끝을 살짝 위아래로 움직여 물결을 그려요.']},
 {say:'이번에는 두 손으로 모양을 골라요. 편하게 닿는 만큼만 해봐요.',free:true,cards:[['작은 산','⛰️'],['길게 뻗은 길','↔️']],effects:['두 손끝을 가까이 모아 작은 산을 만들어요.','두 손을 몸 가까이에서 천천히 옆으로 벌려 길을 만들어요.']}]}
];
function rabbitPlace(where){
 const [x,y]=({up:[86,35],inside:[84,89],side:[148,78]})[where];
 const box='<path d="M49 81h73l-6 55H57z" fill="#c3966c" stroke="#644833" stroke-width="4"/><path d="M52 88h68" stroke="#f2c99f" stroke-width="4"/>';
 const bunny='<g transform="translate('+x+' '+y+')" stroke="#665461" stroke-width="3" fill="#fff0e7"><ellipse cx="-8" cy="-11" rx="5" ry="15"/><ellipse cx="7" cy="-11" rx="5" ry="15"/><ellipse cy="10" rx="17" ry="14"/><path d="M-7 9h1m12 0h1" stroke-linecap="round"/></g>';
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 148"><rect width="180" height="148" rx="20" fill="#efe1c9"/><ellipse cx="90" cy="133" rx="68" ry="7" fill="#d6bb9a"/>'+(where==='inside'?'<path d="M49 80h73v40H49z" fill="#aa805e"/>'+bunny+box.replace('M49 81h73','M49 96h73'):box+bunny)+'</svg>');
}
