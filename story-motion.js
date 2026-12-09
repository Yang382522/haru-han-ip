'use strict';
/* A short, finite story beat. Props and characters move to demonstrate the narrated action. */
const MOTION_STEPS={
 cross:['stop-hand','check-road','cross-together'],pool:['pool-side','pool-ask','pool-walk'],
 playground:['swing-wait','slide-turn','play-speak'],lost:['lost-call','lost-desk','lost-stay'],
 hot:['hot-stop','hot-back','hot-tell'],tidy:['tidy-toy','tidy-book','tidy-look'],
 brush:['brush-prep','brush-front','brush-back','brush-rinse'],bag:['bag-pick','bag-pack','bag-zip'],
 dress:['dress-pair','dress-shoe','dress-coat'],talk:['talk-glimpse','talk-first','talk-next'],
 turn:['turn-first','turn-pass','turn-clap'],help:['help-zip','help-call','help-ready'],
 hello:['hello-go','hello-wave','hello-home']
};
const storyDraw=(()=>{
 const P={ink:'#514b3b',sage:'#82956b',moss:'#57765f',faint:'#f4e6ca',sand:'#d6b38a',sky:'#c6d7ce',rose:'#bd7867',gold:'#d8a34e',paper:'#fbefd4',blue:'#7fa4a3',skin:'#dea883'};
 const path=(d,f=P.ink,opts='')=>'<path d="'+d+'" fill="'+f+'" '+opts+'/>';
 const line=(d,color=P.ink,width=4)=>path(d,'none','stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"');
 const rect=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
 const circ=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
 const oval=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>';
 const at=(x,y,s,k,cls='')=>'<g transform="translate('+x+' '+y+') scale('+s+')"><g class="'+cls+'">'+k+'</g></g>';
 const motion=(k,className)=>'<g class="'+className+'">'+k+'</g>';
 const dots=(x,y)=>circ(x,y,4,P.moss)+circ(x+13,y,4,P.moss)+circ(x+26,y,4,P.moss);
 const speech=(x,y,cls='story-rise')=>at(x,y,1,path('M2 1h52q14 0 14 12v15q0 12-14 12H27L12 50V40H2Q-8 40-8 30V12Q-8 1 2 1Z',P.paper)+dots(15,20),cls);
 function child(x,y,s=1,opts={}){
  const {coat=P.rose,walk=false,look=false,reach=false,clap=false,wave=false,dino=false}=opts;
  const foot=(a,b)=>line('M'+a+' 5q-1 14 '+(a+b)+' 28',P.ink,7)+line('M'+(a+b-1)+' 34h9',P.ink,7);
  const body=dino?oval(0,-15,27,26,P.sage)+oval(8,-8,18,15,'#c3ac6e')+path('M-20-14q-20 5-22-9l-1 7q2 24 24 21Z',P.sage)+circ(-13,-29,4,P.moss)+circ(-19,-13,4,P.moss):
  path('M-12-37q12-9 32 0l6 40q-19 12-46-1Z',coat)+path('M-13-7q20 7 36-3l3 13q-19 12-46-1Z','#f6d5ac','opacity=".38"');
  const head=dino?oval(4,-51,22,18,P.sage)+oval(17,-45,15,10,'#a2ac75')+circ(13,-55,2.5,P.ink)+line('M14-44q9 6 14-1',P.moss,2.5)+path('M-11-31l21 4-8 11Z',P.rose):
  circ(3,-60,22,P.skin)+path('M-20-65q1-24 20-24 18-1 25 23-10 0-21-12-5 10-20 17l-3 11-4-17Z',P.ink)+circ(11,-61,2.3,P.ink)+circ(19,-52,3,'#c78573')+line('M11-53q4 5 8 1',P.ink,1.6);
  const arm=clap?motion(line('M-7-26q8 15 23 12m3-10q2 6-1 10',P.skin,7),'story-clap'):reach||wave?motion(line(wave?'M15-27q13-6 16-27':'M12-27q15 0 32-6',dino?P.sage:P.skin,8),wave?'story-wave':'story-reach'):line('M-8-27q-9 12-4 20',dino?P.moss:P.skin,7);
  return at(x,y,s,oval(3,40,27,5,'#6f5e4135')+motion(foot(-8,-3),walk?'story-leg-a':'')+motion(foot(12,2),walk?'story-leg-b':'')+body+arm+motion(head,look?'story-look':''),opts.move||'');
 }
 function adult(x,y,opts={}){
  return child(x,y,opts.scale??1.38,{coat:opts.coat||P.moss,walk:opts.walk,reach:opts.reach,wave:opts.wave,look:opts.look,move:opts.move});
 }
 const tree=(x,y)=>at(x,y,1,rect(-5,-5,9,62,'#987c59',3)+circ(-16,-6,25,'#91a47d')+circ(12,-13,25,'#a1ab7f')+circ(2,-33,23,'#97a977'));
 const hills=path('M0 89Q70 32 158 87Q231 28 323 78Q426 34 560 85V164H0Z','#a9b893');
 const outdoors=()=>rect(0,0,560,250,P.sky)+circ(460,41,25,'#ead194')+hills+tree(94,102)+tree(494,90)+path('M0 151q156-15 295 6t265-7V250H0Z','#d5c6a0');
 const window=()=>rect(32,31,147,77,'#f6eaca',7)+rect(39,38,133,63,'#b9cbc5',5)+line('M106 39v60m-65-30h130','#eee2c1',4)+path('M40 94q36-20 64 0v7H40Zm69-2q35-21 61-1v10h-61Z','#a4b393');
 const room=(wall='#e6d6ad')=>rect(0,0,560,250,wall)+window()+rect(0,144,560,106,'#d0ac80')+line('M0 144h560','#a48864',3)+line('M0 193h560m-560 27h560','#edd0a1',2)+oval(290,206,178,32,'#a0775520');
 const car=(f=P.rose)=>path('M6 31l10-19q4-6 11-6h44q9 0 14 9l11 16q14 4 14 15v12H1V42q0-7 5-11Z',f)+path('M21 31l10-15h39l13 15Z','#d0dbcb')+circ(24,55,11,P.ink)+circ(86,55,11,P.ink)+circ(24,55,5,P.paper)+circ(86,55,5,P.paper);
 const signal=(green=false)=>rect(-3,7,8,50,P.ink,2)+rect(-14,-42,30,55,P.ink,7)+circ(1,-27,8,green?'#836053':'#eea785')+circ(1,-5,8,green?'#bcd986':'#716954');
 const street=green=>outdoors()+rect(0,140,560,70,'#777c70')+line('M0 140h560m-560 69h560','#ede3bf',4)+[0,1,2,3,4].map(i=>rect(267,145+i*12,91,7,'#eee7cc',2)).join('')+at(115,113,1,signal(green));
 const pool=()=>outdoors()+path('M0 133q188-13 344 5t216-11v125H0Z','#eee0b9')+path('M0 159q170-9 293 16t267-20v95H0Z','#72a5a7')+line('M0 157q165-18 291 4t269-13','#f7e9c8',9)+line('M0 162q165-18 291 4t269-13','#b5d3c3',2)+line('M430 165v-34q0-14 13-14h4m7 52v-37q0-14 13-14h4m-39 26h23m-23 11h23','#637e78',4)+[0,1,2].map(i=>motion(line('M22 '+(180+i*20)+'q18-8 36 0t36 0m318 5q18-9 36 0t36 0','#b6d2c2',3),'story-ripple')).join('');
 const playground=(ropes=true)=>outdoors()+oval(287,201,233,29,'#d9b989')+line('M279 167l41-111h74l39 111M300 82h113',P.moss,7)+line('M395 115q27 67 96 70',P.rose,10)+line('M394 119q28 67 96 68','#dfa886',3)+(ropes?line('M335 68l-4 83m48-83 6 83m-56 1h58',P.ink,4):'');
 const shelf=()=>rect(61,57,106,85,'#be9a6a',8)+rect(69,65,89,28,'#e5c899',4)+rect(69,101,89,30,'#e5c899',4)+[0,1,2,3].map(i=>rect(77+i*16,72,10,17,i%2?P.moss:P.rose,2)).join('');
 const counter=()=>rect(347,124,157,79,'#a97e57',6)+rect(340,120,171,15,'#ddc19a',5)+rect(391,144,72,29,'#f4e4bc',5)+line('M413 158h27','#8d8b65',4);
 const door=(x=421)=>rect(x,36,85,111,'#9a815f',7)+rect(x+9,45,66,101,'#b99870',6)+circ(x+64,98,4,P.paper);
 const school=()=>outdoors()+rect(318,63,186,105,'#c7a67a',8)+path('M303 73l111-57 107 56Z',P.rose)+rect(379,108,63,62,'#a17c5a',5)+rect(332,88,29,32,'#c8d3bc',4)+rect(455,88,29,32,'#c8d3bc',4);
 const bag=()=>path('M20 29q2-14 20-17 22-2 29 18l10 37q-4 14-17 15H27Q10 81 10 66Z',P.sage)+path('M38 13V6h15v9',P.moss)+rect(23,45,43,23,'#dbbc80',6)+line('M33 52h23','#a5845b',3);
 const book=(fill=P.rose)=>path('M8 8q19-7 31 4 13-9 32-4v36q-15-4-32 4-11-9-31-3Z','#f3e4ba','stroke="'+fill+'" stroke-width="3"')+line('M39 12v33M16 16h15m-15 8h15m16-6h15m-15 8h15','#b29b74',2);
 const ball=(f=P.gold)=>circ(16,16,15,f)+line('M4 8q15 0 22 16m-19-2q4-15 16-17','#f2d3a0',3);
 const bin=()=>path('M8 16h81L77 63H22Z','#b5875e')+rect(2,13,93,12,'#d0a77a',6)+line('M26 29l7 25m9-24 4 24m14-24-3 24m14-24-5 24','#d9b183',3);
 const shoe=(f=P.moss)=>path('M15 9h24v17q25 0 28 15-3 9-9 9H10V33l5-5Z',f)+path('M10 40h55v10H10Z','#e6d3ac')+line('M23 23h16m-16 5h16','#efdfb7',2.7);
 const toothbrush=()=>line('M4 10h53',P.moss,7)+rect(45,1,25,10,'#dfd6aa',3)+line('M50 1v5m5-5v5m5-5v5m5-5v5','#9fa27d',1.2);
 const cup=()=>path('M2 8h42l-6 47H9Z','#86a6a0')+oval(23,8,21,5,'#acc5b6')+line('M10 19l4 26','#c0d3b8',3);
 const pot=()=>rect(7,17,79,45,'#9d7768',12)+oval(45,17,40,10,'#bf9680')+rect(33,6,23,6,'#886c59',4)+line('M8 28h-9m87 1h10','#836a56',7);
 const steam=()=>motion(line('M1 38q-12-11 0-20q10-8 1-15m21 36q-12-11 0-20q10-8 1-15m21 37q-12-11 0-20q10-8 1-15','#f6e8c7',3),'story-steam');
 const trace=(d)=>motion(line(d,'#f5e7a9',7),'story-trace');
 const marker=(x,y)=>at(x,y,1,circ(0,0,15,'#ecdbb5')+circ(0,0,6,P.moss),'story-pulse');
 const scene=(background,action)=>background+action;
 function get(k){
 switch(k){
 case 'stop-hand': return scene(street(false),at(413,155,.67,car(),'story-car-pass')+adult(197,104,{reach:true,scale:1.1})+child(239,113,1,{reach:true,move:'story-stop'})+trace('M209 96h17')+marker(256,145));
 case 'check-road': return scene(street(true),at(397,156,.78,car(P.blue),'story-car-stop')+adult(204,104,{look:true,scale:1.1})+child(244,116,1,{look:true,reach:true})+trace('M272 83q36-12 73 4'));
 case 'cross-together': return street(true)+at(428,153,.71,car(P.blue))+at(315,158,.88,adult(-25,-13,{walk:true,reach:true})+child(16,1,1,{walk:true}), 'story-cross');
 case 'pool-side': return pool()+adult(268,105,{reach:true,scale:1.1})+child(320,111,1,{dino:true,reach:true,move:'story-stop'})+trace('M285 104h26');
 case 'pool-ask': return pool()+adult(271,106,{look:true,scale:1.1})+child(329,106,1,{dino:true,wave:true})+speech(342,35);
 case 'pool-walk': return pool()+at(281,106,1,adult(-39,0,{walk:true,reach:true,scale:1.1})+child(11,4,1,{walk:true,dino:true}),'story-walk-pair');
 case 'swing-wait': return playground(false)+at(355,68,1,line('M-15 0v84m29-84v84m-33 0h38',P.ink,4),'story-swing')+adult(154,129)+child(203,142,1,{move:'story-stop'})+marker(240,194);
 case 'slide-turn': return playground()+at(444,149,.58,child(0,0,1,{coat:P.gold}),'story-slide')+adult(205,129)+child(251,136,1,{look:true})+marker(497,185);
 case 'play-speak': return playground()+oval(445,187,36,6,P.blue)+adult(191,127,{look:true})+child(247,138,1,{wave:true})+speech(253,40);
 case 'lost-call': return room()+shelf()+child(275,154,1,{move:'story-stop',wave:true})+speech(277,45);
 case 'lost-desk': return room()+shelf()+adult(420,102,{coat:'#a18b5f',look:true,scale:1.08})+counter()+child(288,159,1,{wave:true})+speech(306,54);
 case 'lost-stay': return room()+door()+counter()+adult(458,108,{look:true})+child(299,152,1,{move:'story-stop'})+marker(305,193);
 case 'hot-stop': return room('#e5cdb0')+counter()+at(427,74,.73,pot())+at(436,43,.76,steam())+child(254,146,1,{move:'story-stop'})+marker(291,195);
 case 'hot-back': return room('#e5cdb0')+counter()+at(427,74,.73,pot())+at(436,43,.76,steam())+child(252,146,1,{walk:true,move:'story-retreat'});
 case 'hot-tell': return room('#e5cdb0')+counter()+at(427,74,.73,pot())+at(436,43,.76,steam())+adult(178,135,{look:true})+child(246,148,1,{wave:true})+speech(258,45);
 case 'tidy-toy': return room()+at(362,145,1.08,bin())+child(227,152,1,{reach:true})+at(383,137,1,ball(),'story-pack');
 case 'tidy-book': return room()+at(129,11,1.28,shelf())+child(234,151,1,{reach:true})+at(289,124,.63,book(),'story-book-place');
 case 'tidy-look': return room()+at(398,148,.8,bin())+child(229,152,1,{look:true})+at(367,168,.65,ball())+marker(377,177);
 case 'brush-prep': return room('#d9debd')+counter()+child(230,143,1,{reach:true})+at(352,93,1,toothbrush(),'story-reach')+motion(circ(413,89,6,P.paper),'story-drop');
 case 'brush-front': case 'brush-back': return room('#d9debd')+rect(335,42,119,88,'#94b2a5',13)+rect(343,49,103,73,'#c4d8c6',9)+counter()+child(286,142,1,{reach:true})+at(298,91,k==='brush-back'?.72:.83,toothbrush(),k==='brush-back'?'story-brush-back':'story-brush-front');
 case 'brush-rinse': return room('#d9debd')+counter()+at(406,109,1,cup())+child(273,139,1,{reach:true})+at(416,106,.75,toothbrush(),'story-dip');
 case 'bag-pick': return room()+at(371,125,1,bag())+child(228,153,1,{look:true})+at(286,147,.62,book(),'story-pulse');
 case 'bag-pack': return room()+at(362,123,1.12,bag())+child(246,143,1,{reach:true})+at(382,126,.58,book(),'story-pack');
 case 'bag-zip': case 'help-zip': case 'help-ready': return room()+door()+child(213,149,1,{reach:true})+(k==='help-ready'?adult(314,130,{reach:true}):'')+at(347,123,1.08,bag())+at(382,157,.84,rect(-3,-3,6,14,P.paper,3),k==='help-zip'?'story-zip-stuck':'story-zip');
 case 'dress-pair': return room()+door()+child(191,141,1,{look:true})+at(310,156,.83,shoe())+at(365,156,.83,shoe(),'story-shoe-pair');
 case 'dress-shoe': return room()+door()+child(240,148,1,{look:true})+at(262,163,.7,shoe(),'story-shoe-pair');
 case 'dress-coat': return room()+door()+adult(346,126,{reach:true})+child(253,149,1,{reach:true})+at(278,126,.86,path('M8 10l12-7 13 7 13 18-9 6-4-6v26H7V29l-4 6-9-6Z',P.rose),'story-coat');
 case 'talk-glimpse': return room()+child(242,148,1,{look:true})+at(348,64,1,rect(-43,-19,114,73,P.paper,15)+at(-16,2,1,ball())+at(25,0,.5,book()),'story-rise');
 case 'talk-first': return room()+child(236,156,1,{wave:true})+adult(387,140,{look:true})+speech(245,47);
 case 'talk-next': return room()+child(236,156,1,{look:true})+adult(387,140,{wave:true})+speech(408,35);
 case 'turn-first': case 'turn-pass': case 'turn-clap': return room()+child(190,150,1,{reach:true,clap:k==='turn-clap'})+child(369,150,1,{coat:P.moss,look:true,clap:k==='turn-clap'})+at(292,175,1,ball(),k==='turn-pass'?'story-pass':k==='turn-first'?'story-first-ball':'');
 case 'help-call': return room()+child(258,150,1,{wave:true})+adult(389,130,{look:true})+at(315,148,.73,bag())+speech(271,45);
 case 'hello-go': return school()+at(271,126,1,adult(-65,-4,{walk:true})+child(-20,12,1,{walk:true})+at(-42,8,.43,bag()),'story-walk-pair');
 case 'hello-wave': return school()+adult(338,129,{wave:true})+child(250,147,1,{wave:true})+speech(260,39);
 case 'hello-home': return school()+adult(368,128,{wave:true})+child(299,150,1,{walk:true,move:'story-stop'})+speech(376,39);
 default:return '';
 }
 }
 return get;
})();
function storyMotion(a,n){
 const key=MOTION_STEPS[a?.id]?.[n];if(!key)return '';
 const preview=typeof page!=='undefined'&&page==='parent';
 const scene=storyDraw(key);if(!scene)return '';
 const background=key.startsWith('pool-')?' dino-picture':'';
 return '<figure class="story-motion'+background+(preview?' story-preview':'')+'" data-story-beat="'+key+'"><div class="story-motion-stage"><svg class="story-motion-art" viewBox="0 0 560 250" role="img" aria-label="'+esc(a.steps[n])+'" xmlns="http://www.w3.org/2000/svg">'+scene+'</svg></div>'+(preview?'':'<button class="story-motion-replay quiet" type="button" data-story-replay aria-label="움직임 다시 보기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v7h7"/></svg><span>움직임 다시</span></button>')+'</figure>';
}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{
 const button=e.target.closest?.('[data-story-replay], [data-action="narrate"]');
 if(!button)return;
 const story=button.closest('.story-motion')||button.closest('.activity-detail')?.querySelector('.story-motion');
 const frame=story?.querySelector('.story-motion-art');
 if(frame)frame.replaceWith(frame.cloneNode(true));
});
