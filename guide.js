'use strict';
const COVER={
 habits:'wash',math:'give',words:'story',feelings:'friends',safety:'pool-cover',play:'pose-wings',freeze:'pose-march',mirror:'pose-tree',rhythm:'pose-clap',
 tidy:'tidy',brush:'brush',wash:'wash',bag:'bag',dress:'dress',
 count:'count',give:'give',compare:'compare',shape:'shape',pattern:'pattern',
 story:'story',sounds:'story',trace:'trace',voice:'voice',emotion:'emotion',turn:'friends',help:'help',calm:'calm',hello:'hello',cross:'cross',playground:'playground',lost:'lost',hot:'hot',pool:'pool-cover'
};
const picture=(id,alt='')=>(typeof storyCover==='function'&&storyCover(id,alt))||(typeof bookCover==='function'&&bookCover(id,alt))||'<img src="'+(id?.startsWith('data:image/')?id:'./'+(id==='pool'?'pool-dino.webp':'art-'+id+'.webp'))+'" alt="'+esc(alt)+'" draggable="false">';
const dinoLines=[
 ['안녕, 나는 초록이야! 물가에서는 꼭 보호자 바로 옆에 있어요. 나를 따라 말해 볼까? 물가에서는 보호자 옆에 있어요.', '물가에서는 보호자 옆에 있어요.'],
 ['물에 들어가기 전에 보호자에게 물어봐요. 같이 들어가도 돼요? 자, 이번에는 네 차례!', '같이 들어가도 돼요?'],
 ['앗, 바닥이 젖었네! 미끄러우니까 뛰지 말고 걸어요. 따라 해 봐요. 수영장에서는 걸어요.', '수영장에서는 걸어요.']
];
const soundText=['낱말을 골라 손가락으로 따라 써 봐요.','낱말 하나를 말해 보세요. 화면에 나타나면 손가락으로 따라 써요.','잘했어요!','한 번 더 살펴봐요.','딱 맞게 담았어요!','사과를 조금 더 담아 볼까요?','사과를 조금 덜어 볼까요?','오늘 활동을 다 해봤어요!','하나','둘','셋','넷','다섯','여섯','사과를 하나씩 손가락으로 옮겨요. 사과를 고른 뒤 바구니를 눌러도 돼요.','보호자에게 확인을 부탁해요.','같은 소리를 찾았어요!','모양을 골라요.','나비','사과','포도','바람','나무','바다','하늘','빈자리에 이어지는 모양을 골라요.'];
function voiceLine(a,n){
 if(a.id==='pool')return dinoLines[n]?.[0];
 if(a.kind==='quiz')return a.rounds[n]?.prompt;
 if(a.kind==='trace')return soundText[0];
 if(a.kind==='voice')return soundText[1];
 return a.steps?.[n];
}
let playing=null,voiceTicket=0,narration=true,ac=null,audioRetry=null,preferNativeVoice=false;
const audioBuffers=new Map();
try{narration=localStorage.getItem('leaf-narration')!=='off'}catch{}
function voiceSession(type='playback'){
 // Safari treats Web Audio as ambient unless explicitly marked as playback.
 try{if(navigator.audioSession&&navigator.audioSession.type!==type)navigator.audioSession.type=type}catch{}
}
function audioContext(){
 const Engine=window.AudioContext||window.webkitAudioContext;
 if(!Engine)return null;
 if(!ac||ac.state==='closed')ac=new Engine();
 return ac;
}
function prepareVoice(){
 if(!narration)return;
 voiceSession();
 // Run on the actual tap/key event, before an async activity sequence.
 try{const context=audioContext();if(context&&context.state!=='running')Promise.resolve(context.resume()).catch(()=>{})}catch{}
}
function deadline(p,ms){
 return new Promise((resolve,reject)=>{
  const id=setTimeout(()=>reject(Error('audio timeout')),ms);
  Promise.resolve(p).then(v=>{clearTimeout(id);resolve(v)},e=>{clearTimeout(id);reject(e)});
 });
}
function stopDino(){
 voiceTicket++;
 if(playing){try{playing.stop()}catch{}playing=null}
 try{window.speechSynthesis?.cancel()}catch{}
 $('.dino-picture')?.classList.remove('dino-speaking');
}
function narrationStatus(retry){
 audioRetry=retry;
 const help=$('#soundHelp');
 if(help)help.hidden=!retry;
}
function readLine(line, force=false, after=null){
 if(!line||(!force&&!narration))return;
 stopDino(); voiceSession();
 const ticket=voiceTicket,status=$('#guide-status');
 const report=s=>{if(ticket===voiceTicket&&status?.isConnected)status.textContent=s};
 const ended=()=>{if(ticket===voiceTicket){report('');after?.()}};
 const show=()=>{
  if(ticket!==voiceTicket)return;
  narrationStatus(null);report('읽어 주는 중');$('.dino-picture')?.classList.add('dino-speaking');
 };
 const failed=()=>{
  if(ticket!==voiceTicket)return;
  report('소리를 시작하지 못했어요.');
  narrationStatus({line});
  // Timed activities must not stop progressing just because narration failed.
  after?.();
 };
 const clip=globalThis.LEAF_AUDIO?.[line];
 const speak=()=>{
  if(ticket!==voiceTicket)return;
  try{
   const synth=window.speechSynthesis;
   const code=/[A-Za-z]/.test(line)&&!/[ㄱ-ㅎ가-힣]/.test(line)?'en':'ko';
   const voice=synth?.getVoices().find(v=>v.lang.toLowerCase().startsWith(code)&&v.localService);
   if(!voice){failed();return}
   const msg=new SpeechSynthesisUtterance(line);msg.voice=voice;msg.lang=voice.lang;msg.rate=.9;
   let timer,done=false;
   const finish=ok=>{if(done)return;done=true;clearTimeout(timer);if(ticket===voiceTicket){playing=null;$('.dino-picture')?.classList.remove('dino-speaking');if(ok)ended();else failed()}};
   timer=setTimeout(()=>{finish(false);try{synth.cancel()}catch{}},2500);
   playing={stop(){done=true;clearTimeout(timer);synth.cancel()}};
   msg.onstart=()=>{if(!done){clearTimeout(timer);show()}};
   msg.onend=()=>finish(true);msg.onerror=()=>finish(false);synth.speak(msg);
  }catch{failed()}
 };
 if(!clip){speak();return}
 const [path,start,duration]=clip;
 const native=()=>{
  if(ticket!==voiceTicket)return;
  const AudioElement=window.Audio;
  if(!AudioElement){speak();return}
  let media,timer=null,stopTimer=null,done=false;
  const finish=(ok,wasStopped=false)=>{
   if(done)return;done=true;clearTimeout(timer);clearTimeout(stopTimer);
   if(media){media.onloadedmetadata=media.ontimeupdate=media.onended=media.onerror=media.onseeked=null;media.pause();}
   if(ticket!==voiceTicket||wasStopped)return;
   playing=null;
   $('.dino-picture')?.classList.remove('dino-speaking');
   if(ok)ended();else speak();
  };
  try{
   media=new AudioElement();media.preload='auto';media.setAttribute('playsinline','');
   playing={stop(){finish(false,true)}};
   media.src='./'+path+'#t='+start+','+(start+duration);
   // Until the browser has honored the fragment seek, nothing from an adjacent line may be audible.
   media.muted=true;
   const unmute=()=>{if(!done&&media.currentTime>=Math.max(0,start-.04)&&media.currentTime<start+duration){
    media.muted=false;
    if(!media.paused&&timer!==null){clearTimeout(timer);timer=null;show();stopTimer=setTimeout(()=>finish(true),(start+duration-media.currentTime+.12)*1000);}
   }};
   media.onloadedmetadata=()=>{if(Math.abs(media.currentTime-start)>.04)try{media.currentTime=start}catch{};unmute()};
   media.onseeked=unmute;
   media.ontimeupdate=()=>{if(media.currentTime>=start+duration)finish(true);else unmute()};
   media.onended=()=>finish(!media.muted);media.onerror=()=>finish(false);
   timer=setTimeout(()=>finish(false),7000);
   Promise.resolve(media.play()).then(unmute,()=>finish(false));
  }catch{finish(false)}
 };
 try{
  if(preferNativeVoice){native();return}
  const context=audioContext();
  if(!context){native();return}
  const ready=context.state==='running'?Promise.resolve():deadline(context.resume(),2500);
  let loaded=audioBuffers.get(path);
  if(!loaded){loaded=deadline(fetch('./'+path).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer()}).then(bytes=>context.decodeAudioData(bytes)),10000).catch(e=>{audioBuffers.delete(path);throw e});audioBuffers.set(path,loaded)}
  Promise.all([ready,loaded]).then(([,buffer])=>{
   if(ticket!==voiceTicket)return;
   if(context.state!=='running'||buffer.duration<=start)throw Error('audio not ready');
   const source=context.createBufferSource();source.buffer=buffer;source.connect(context.destination);playing=source;
   source.onended=()=>{if(ticket===voiceTicket){playing=null;$('.dino-picture')?.classList.remove('dino-speaking');ended()}source.disconnect()};
   source.start(0,start,Math.min(duration,buffer.duration-start));
   show();
  }).catch(()=>{if(ticket===voiceTicket){preferNativeVoice=true;native()}});
 }catch{preferNativeVoice=true;native()}
}
function retryNarration(){
 const pending=audioRetry;
 if(!pending)return;
 narrationStatus(null);readLine(pending.line,true);
}
function listen(label='다시 듣기'){
 return '<div class="listenbar">'+b('◖  '+label,'narrate','','voice-replay')+'<span id="guide-status" class="small muted" role="status"></span></div>';
}
function muteButton(){
 return '<button type="button" class="voice-toggle quiet" id="soundToggle" aria-pressed="'+narration+'" aria-label="자동 읽기">'+(narration?'소리 켜짐':'소리 꺼짐')+'</button><span class="sound-help" id="soundHelp" '+(audioRetry?'':'hidden')+'><button class="quiet" id="soundRetry" type="button">음성 다시 시도</button><small role="status">음성이 시작되지 않았어요. 미디어 음량도 확인해 주세요.</small></span>';
}
