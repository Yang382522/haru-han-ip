'use strict';
// Modern Hangul, assembled in syllables: initial, medial, final.
// Stroke chart reference: G. Shin, UNSW, "Writing Hangeul", unit 2, pp. 10–12.
const penC={
 'ㄱ':['M15 16 H85 V86'],'ㄴ':['M15 14 V86 H85'],'ㄷ':['M15 16 H85','M15 16 V86 H85'],
 'ㄹ':['M15 13 H85 V49','M15 49 H85','M15 49 V87 H85'],
 'ㅁ':['M15 16 V86','M15 16 H85 V86','M15 86 H85'],
 'ㅂ':['M15 14 V86','M85 14 V86','M15 48 H85','M15 86 H85'],
 'ㅅ':['M53 17 Q43 66 14 86','M48 43 L88 84'],
 'ㅇ':['M50 15 C3 15 3 87 50 87 C97 87 97 15 50 15'],
 'ㅈ':['M15 22 H85','M53 22 Q45 70 15 87','M50 45 L87 87'],
 'ㅊ':['M43 10 L57 22','M15 34 H85','M53 34 Q43 72 15 89','M48 53 L87 89'],
 'ㅋ':['M15 16 H85 V87','M15 49 H85'],
 'ㅌ':['M15 16 H85','M15 48 H85','M15 16 V86 H85'],
 'ㅍ':['M13 19 H87','M32 19 V83','M68 19 V83','M13 83 H87'],
 'ㅎ':['M43 10 L55 20','M15 32 H85','M50 45 C18 45 18 90 50 90 C82 90 82 45 50 45']
};
const penV={
 'ㅏ':['M42 5 V95','M42 50 H87'],'ㅐ':['M25 5 V95','M25 50 H72','M72 5 V95'],
 'ㅑ':['M42 5 V95','M42 36 H87','M42 64 H87'],'ㅒ':['M25 5 V95','M25 36 H72','M25 64 H72','M72 5 V95'],
 'ㅓ':['M12 50 H59','M59 5 V95'],'ㅔ':['M5 50 H48','M48 5 V95','M86 5 V95'],
 'ㅕ':['M12 36 H59','M12 64 H59','M59 5 V95'],'ㅖ':['M5 36 H48','M5 64 H48','M48 5 V95','M86 5 V95'],
 'ㅗ':['M50 12 V57','M7 57 H93'],'ㅛ':['M35 12 V57','M65 12 V57','M7 57 H93'],
 'ㅜ':['M7 40 H93','M50 40 V89'],'ㅠ':['M7 40 H93','M35 40 V89','M65 40 V89'],
 'ㅡ':['M7 50 H93'],'ㅣ':['M52 5 V95']
};
const penPair={'ㄲ':'ㄱㄱ','ㄸ':'ㄷㄷ','ㅃ':'ㅂㅂ','ㅆ':'ㅅㅅ','ㅉ':'ㅈㅈ','ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
const penMixed={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜㅓ','ㅞ':'ㅜㅔ','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ'};
const penInitial=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const penMedial=[...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
const penFinal=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
function hangulPlan(input){
 const chars=[...String(input).normalize('NFC').trim()];
 if(!chars.length||!chars.every(ch=>/^[가-힣ㄱ-ㅣ ]$/.test(ch)))return null;
 let x=0;const glyphs=[];
 for(const ch of chars){
  if(ch===' '){x+=37;continue}
  const strokes=[];
  function put(j,x,y,w,h){
   if(penPair[j]){
    const [l,r]=penPair[j];put(l,x,y,w*.47,h);put(r,x+w*.53,y,w*.47,h);return
   }
   if(penMixed[j]){
    const [low,right]=penMixed[j];put(low,x,y+h*.54,w*.63,h*.44);put(right,x+w*.56,y,w*.44,h);return
   }
   const paths=penC[j]||penV[j];if(paths)for(const d of paths)strokes.push({d,x,y,w,h});
  }
  const n=ch.charCodeAt(0)-0xac00;
  if(n>=0&&n<11172){
   const c=penInitial[Math.floor(n/588)], v=penMedial[Math.floor(n/28)%21], f=penFinal[n%28], h=f?66:89;
   if(penMixed[v]){put(c,10,7,49,h*.51);put(v,5,6,91,h)}
   else if('ㅗㅛㅜㅠㅡ'.includes(v)){put(c,21,4,58,h*.65);put(v,10,5+h*.63,80,h*.37)}
   else{put(c,6,6,52,h);put(v,57,5,39,h)}
   if(f)put(f,18,71,65,27)
  }else put(ch,8,6,84,87);
  if(!strokes.length)return null;
  glyphs.push({x,strokes});x+=108;
 }
 return {width:x,glyphs};
}
function strokeSheet(plan){
 const groups=(animated)=>plan.glyphs.map(g=>'<g transform="translate('+g.x+' 0)">'+
  g.strokes.map(({d,x,y,w,h})=>'<path '+(animated?'class="stroke-live" pathLength="100" ':'')+'d="'+d+'" transform="translate('+x+' '+y+') scale('+w/100+' '+h/100+')" vector-effect="non-scaling-stroke"/>').join('')+'</g>').join('');
 return '<svg class="stroke-sheet" viewBox="-4 -4 '+(plan.width+8)+' 108" aria-hidden="true"><g class="stroke-model">'+groups(false)+'</g><g class="stroke-anim">'+groups(true)+'</g><circle class="stroke-tip" r="3.2"/></svg>';
}
function stopStrokeDemo(board){
 if(!board)return;
 if(board.leafAnim)cancelAnimationFrame(board.leafAnim);
 if(board.leafTimer)clearTimeout(board.leafTimer);
 board.classList.remove('demonstrating');board.leafAnim=board.leafTimer=0;
}
function showStrokeDemo(board,btn){
 const svg=board?.querySelector('.stroke-sheet');
 if(!svg)return;
 stopStrokeDemo(board);board.classList.add('demonstrating');
 const paths=[...svg.querySelectorAll('.stroke-live')], tip=svg.querySelector('.stroke-tip'), status=document.querySelector('#stroke-status');
 paths.forEach(p=>p.style.strokeDashoffset='100');
 let i=0, start=null;const duration=390, gap=125;
 if(status)status.textContent='쓰는 순서를 보여줘요.';
 const step=now=>{
  if(!board.isConnected||!board.classList.contains('demonstrating'))return;
  if(start===null)start=now;
  const p=paths[i];const u=Math.min(1,(now-start)/duration);
  p.style.strokeDashoffset=String(100*(1-u));
  const q=p.getPointAtLength(u*p.getTotalLength()), m=p.getCTM(), inverse=svg.getCTM()?.inverse();
  if(m&&inverse){const target=new DOMPoint(q.x,q.y).matrixTransform(m).matrixTransform(inverse);tip.setAttribute('cx',target.x);tip.setAttribute('cy',target.y)}
  if(now-start>=duration+gap){i++;start=now}
  if(i<paths.length)board.leafAnim=requestAnimationFrame(step);
  else{if(status)status.textContent='이제 손가락으로 써 봐요.';if(btn)btn.textContent='다시 보기';board.leafTimer=setTimeout(()=>stopStrokeDemo(board),480)}
 };
 board.leafAnim=requestAnimationFrame(step);
}
