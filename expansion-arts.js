'use strict';

// Art references use the same painted atlas as the answer cards.
const leafArtsDusk='scene:art-dusk',leafArtsNight='scene:art-night',leafArtsStream='scene:art-stream',leafArtsPatch='scene:art-patch',leafArtsLantern='scene:art-lantern',leafArtsBreeze='scene:art-breeze',leafArtsRain='scene:art-rain',leafArtsPond='scene:art-pond',leafArtsBird='scene:art-bird',leafArtsStage='scene:art-stage',leafArtsCloud='scene:art-cloud';

const leafArtsColor=(label,color)=>[label,'●',color];
const artsInks=[
 leafArtsColor('살구색','#e2967a'),leafArtsColor('햇살 노랑','#dab04e'),leafArtsColor('풀잎 초록','#79966f'),leafArtsColor('밤하늘 남색','#43547d')
];
const ART_EXPANSION=[
 {id:'art-sky-ink',title:'하늘에 색을 얹어요',intro:'해 질 때와 밤의 하늘을 보고 새 하늘에 색을 그려요.',photo:leafArtsDusk,topic:'창의적으로 표현하기',level:1,rounds:[
  {say:'해가 지는 하늘이에요. 마음에 드는 색을 골라 하늘에 선을 그어 보세요.',show:[['해 질 때',leafArtsDusk]],canvas:true,cards:artsInks,win:'붓이 지나간 자리에 내 하늘색이 남았어요.'},
  {say:'이번에는 달이 떴어요. 내 밤하늘에는 어떤 색의 별이 빛날까요? 점을 콕콕 찍어 보세요.',show:[['밤하늘',leafArtsNight]],canvas:true,cards:artsInks,win:'별빛은 한 가지 색일 필요가 없어요. 내 밤하늘을 만들었어요.'}
 ]},
 {id:'art-sound-palette',title:'세 음으로 만든 노래',intro:'서로 다른 높이의 음을 눌러 내 짧은 노래를 만들어요.',photo:'pose-clap',topic:'창의적으로 표현하기',level:1,rounds:[
  {say:'세 가지 소리를 하나씩 눌러 들어요. 높은 소리도 낮은 소리도 내 노래가 될 수 있어요.',free:true,cards:[['낮은 소리','▁',262],['가운데 소리','▅',330],['높은 소리','█',392]],win:'방금 고른 소리를 입으로 흥얼거려 봐도 좋아요.'},
  {say:'이번엔 마음에 드는 두 소리를 골라요. 같은 소리를 두 번 눌러도 좋아요.',free:true,demo:[392,330,392],cards:[['낮은 소리','▁',262],['가운데 소리','▅',330],['높은 소리','█',392]],win:'음표는 골라 누르는 차례에 따라 다른 노래가 돼요.'}
 ]},
 {id:'art-lines',title:'바람과 비의 선',intro:'그림에서 선의 모양을 보고 손가락으로 움직임을 그려요.',photo:leafArtsBreeze,topic:'아름다움 찾아보기',level:1,rounds:[
  {say:'바람에 풀이 누웠어요. 바람 길을 손가락으로 길게 그려 봐요.',show:[['바람 부는 풀밭',leafArtsBreeze]],canvas:true,cards:[leafArtsColor('풀잎 초록','#789773'),leafArtsColor('바람 하늘색','#658994'),leafArtsColor('연한 노랑','#d7ab57')],win:'선이 길게 움직이니까 바람이 지나가는 것처럼 보여요.'},
  {say:'빗방울은 구름에서 떨어져요. 짧은 선이나 점으로 비를 내려 볼까요?',show:[['비 오는 구름',leafArtsRain]],canvas:true,cards:[leafArtsColor('빗물 파랑','#597baf'),leafArtsColor('구름 보라','#8d7fa8'),leafArtsColor('햇살 노랑','#d7ab57')],win:'길게 그려도 짧게 그려도 우리 그림의 비예요.'}
 ]},
 {id:'art-cloud-concert',title:'그림 두 장, 소리 두 장',intro:'짧은 소리를 듣고 떠오르는 장면을 골라요.',photo:leafArtsCloud,topic:'예술 감상하기',level:1,rounds:[
  {say:'띵, 띵, 띵! 이 소리를 들으니 어떤 그림이 떠올라요?',demo:[523,659,784],free:true,cards:[['구름',leafArtsCloud],['연못',leafArtsPond]],win:'같은 소리를 들어도 서로 다른 그림이 떠오를 수 있어요.'},
  {say:'이번 소리는 위에서 아래로 내려왔어요. 어느 그림에 붙여 주고 싶어요?',demo:[523,392,262],free:true,cards:[['낮에 흐르는 물',leafArtsStream],['저녁의 산',leafArtsDusk]],win:'소리와 그림을 이어서 나만의 한 장면을 만들었어요.'}
 ]},
 {id:'art-patchwork',title:'알록달록 조각보',intro:'전통 조각보의 여러 색 조각을 보고, 색을 고르고 그려요.',photo:leafArtsPatch,topic:'예술 감상하기',level:2,rounds:[
  {say:'작은 천 조각을 이어 만든 보자기예요. 어떤 색 조각이 먼저 눈에 들어와요?',show:[['색색의 천을 이은 조각보',leafArtsPatch]],free:true,cards:[leafArtsColor('살구빛','#eab880'),leafArtsColor('푸른빛','#7d9baf'),leafArtsColor('연초록빛','#a7b783')],win:'작은 조각이 이어지면 커다란 무늬가 돼요.'},
  {say:'이번에는 내 조각보예요. 원하는 색으로 선을 긋거나 작은 색 자국을 모아 봐요.',show:[['색 조각들이 만나는 자리',leafArtsPatch]],canvas:true,cards:artsInks,win:'어떤 색을 어디에 둘지 고르며 내 무늬를 만들었어요.'}
 ]},
 {id:'art-echo-sounds',title:'종소리를 받아요',intro:'두 가지 음의 순서를 듣고 눌러서 메아리를 만들어요.',photo:leafArtsLantern,topic:'창의적으로 표현하기',level:2,rounds:[
  {say:'높은 종과 낮은 종이 차례로 울려요. 먼저 들어 보고, 들은 순서대로 눌러요.',cards:[['낮은 종','●',330],['높은 종','◆',523]],goal:[1,0],hint:'높은 종이 먼저, 낮은 종이 나중이에요. 한 번 더 들어 봐요.',win:'높고 낮은 소리를 같은 차례로 이었어요.'},
  {say:'이번에는 종이 세 번 울려요. 불빛도 같이 보고 메아리를 내 봐요.',cards:[['낮은 종','●',330],['높은 종','◆',523]],goal:[0,0,1],hint:'낮은 종이 두 번 울린 다음 높은 종이 울렸어요.',win:'낮게, 낮게, 높게. 세 음으로 리듬을 만들었어요.'}
 ]},
 {id:'art-picture-stage',title:'그림 무대의 주인공',intro:'소리와 그림을 골라 짧은 극놀이의 시작을 만들어요.',photo:leafArtsStage,topic:'창의적으로 표현하기',level:2,rounds:[
  {say:'무대 불이 켜졌어요. 누가 먼저 나오면 좋을까요? 고르고 그 친구처럼 소리 내 봐요.',show:[['그림 무대',leafArtsStage]],free:true,cards:[['나뭇가지의 새','🐦',659],['연못의 개구리','🐸',220]],win:'목소리를 바꾸니 내가 이야기 속 주인공이 됐어요.'},
  {say:'이번 장면에는 날씨도 나와요. 비 소리를 낼까요, 바람 소리를 낼까요?',free:true,cards:[['비가 내려요',leafArtsRain],['바람이 불어요',leafArtsBreeze]],win:'톡톡 빗방울도, 후우 바람도 이야기의 소리가 될 수 있어요.'}
 ]},
 {id:'art-moving-music',title:'소리 따라 몸짓',intro:'서로 다른 느낌의 소리에 어울리는 자세를 골라 따라 해요.',photo:'pose-wings',topic:'창의적으로 표현하기',level:1,rounds:[
  {say:'소리가 위로 올라가요. 그림에서 마음에 드는 자세를 골라 두 발은 바닥에 두고 따라 해요.',demo:[262,330,440,523],free:true,cards:[['위로 쭉','./art-pose-tree.webp'],['옆으로 활짝','./art-pose-wings.webp']],win:'몸으로도 소리의 느낌을 보여 줄 수 있어요.'},
  {say:'이번 소리는 낮은 곳으로 내려왔어요. 조용히 움직여도 좋고, 가만히 멈춰도 좋아요.',demo:[440,349,262],free:true,cards:[['무릎에 손','./art-pose-knees.webp'],['발은 바닥에 가만히','./art-pose-still.webp']],win:'친구가 다른 자세를 골라도 둘 다 자기 느낌대로 표현한 거예요.'}
 ]},
 {id:'art-water-echoes',title:'연못에 퍼지는 무늬',intro:'물가 그림을 보고 점과 둥근 선을 움직여 작은 물결을 그려요.',photo:leafArtsPond,topic:'아름다움 찾아보기',level:1,rounds:[
  {say:'연못의 잎 옆에 동그란 물결을 그리고 싶어요. 작은 원 안에 점을 찍어 보세요.',show:[['잎이 떠 있는 연못',leafArtsPond]],canvas:true,cards:[leafArtsColor('연못 파랑','#709eae'),leafArtsColor('연잎 초록','#7c9f75'),leafArtsColor('꽃잎 살구','#e2957d')],win:'점과 선이 모여 연못 풍경이 됐어요.'},
  {say:'이번에는 흐르는 물이에요. 같은 자리에서 시작해 꼬불꼬불한 선을 여러 번 그려 볼까요?',show:[['돌 사이로 흐르는 물',leafArtsStream]],canvas:true,cards:[leafArtsColor('물빛 파랑','#709eae'),leafArtsColor('돌빛 갈색','#a58d69'),leafArtsColor('풀빛 초록','#7c9f75')],win:'물길처럼 굽은 선도 있고 길게 흐르는 선도 있어요.'}
 ]},
 {id:'art-drawing-detail',title:'그림에서 한 걸음 더',intro:'그림을 자세히 살피고 보이는 것과 상상한 것을 나눠요.',photo:leafArtsNight,topic:'예술 감상하기',level:2,rounds:[
  {say:'밤 그림의 오른쪽 위를 봐요. 산 위에 무엇이 걸려 있어요?',show:[['달이 뜬 산',leafArtsNight]],cards:[['가느다란 달','☾'],['바람 부는 풀',leafArtsBreeze]],answer:0,hint:'그림 오른쪽 위에서 가느다란 노란 모양을 찾아봐요.',win:'휘어진 달을 찾았어요. 산에는 두 가지 초록빛도 있어요.'},
  {say:'그림 밖에서 작은 소리가 들린다면 어떤 소리면 좋겠어요? 골라서 들어요.',show:[['밤 산 풍경',leafArtsNight]],free:true,cards:[['낮게 울리는 밤 소리','●',196],['반짝이는 별 소리','✧',740]],win:'그림에는 없던 소리를 상상해서 더했어요.'}
 ]}
];
