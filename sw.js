const KEY='little-leaf-v9.7.3';
const files=["./","./app.js","./app.webmanifest","./art-bag.webp","./art-brush.webp","./art-calm.webp","./art-compare.webp","./art-count.webp","./art-cross.webp","./art-dress.webp","./art-emotion.webp","./art-friends.webp","./art-give.webp","./art-hello.webp","./art-help.webp","./art-hot.webp","./art-lost.webp","./art-pattern.webp","./art-playground.webp","./art-pool-cover.webp","./art-pose-clap.webp","./art-pose-knees.webp","./art-pose-march.webp","./art-pose-still.webp","./art-pose-tree.webp","./art-pose-wings.webp","./art-shape.webp","./art-story.webp","./art-tidy-book.webp","./art-tidy-floor.webp","./art-tidy-train.webp","./art-tidy.webp","./art-trace.webp","./art-voice.webp","./art-wash-rinse.webp","./art-wash-rub.webp","./art-wash-wet.webp","./art-wash.webp","./atlas-book-0.webp","./atlas-book-1.webp","./atlas-book-2.webp","./atlas-book-3.webp","./atlas-objects-0.webp","./atlas-objects-1.webp","./audio-book.js","./audio-english.js","./audio-map.js","./audio-nuri.js","./audio-replay.js","./catalog.js","./choice-touch.css","./compact-play.css","./curriculum.css","./curriculum.js","./drawings.svg","./english.js","./expansion-arts.js","./expansion-everyday.js","./expansion-nature.js","./first-play.css","./guide.js","./hangul-strokes.js","./home-shelves.css","./icon-192.png","./icon-512.png","./index.html","./journey.js","./leaf-apple-gold.webp","./leaf-apple-green.webp","./leaf-apple.webp","./leaf-basket.webp","./leaf-orange-button.webp","./leaf-pictures-actions.webp","./leaf-pictures-art.webp","./leaf-pictures-detail.webp","./leaf-pictures-everyday.webp","./leaf-pictures-finish.webp","./leaf-pictures-mixed.webp","./leaf-pictures-more.webp","./leaf-pictures-movement.webp","./leaf-pictures-nature.webp","./leaf-pictures-objects.webp","./leaf-pictures-shapes.webp","./leaf-pictures-social.webp","./leaf-purple-button.webp","./nature-leaf-gold.svg","./nature-leaf-green.svg","./nature-leaf-ochre.svg","./nature-leaf-red.svg","./nature-root.svg","./nature-seed.svg","./nature-sprout.svg","./paper-symbols.js","./picturebook.css","./picturebook.js","./pool-dino.webp","./replay.js","./scenes-brush.webp","./scenes-everyday.webp","./scenes-faces.webp","./scenes-outside.webp","./scenes-safety.webp","./scenes-together.webp","./sound-book-1.mp3","./sound-book-2.mp3","./sound-book-3.mp3","./sound-dino.mp3","./sound-english-1.mp3","./sound-english-2.mp3","./sound-english-3.mp3","./sound-english-4.mp3","./sound-extras.mp3","./sound-feelings.mp3","./sound-habits.mp3","./sound-math.mp3","./sound-nuri-1.mp3","./sound-nuri-2.mp3","./sound-nuri-3.mp3","./sound-nuri-4.mp3","./sound-nuri-5.mp3","./sound-nuri-6.mp3","./sound-nuri-7.mp3","./sound-replay-1.mp3","./sound-replay-2.mp3","./sound-replay-3.mp3","./sound-safety.mp3","./sound-studio.mp3","./sound-trace.mp3","./sound-words.mp3","./stickerbook.css","./stickerbook.js","./story-motion.css","./story-motion.js","./studio.js","./style.css","./ux-polish.css","./videos.css","./videos.js"];
const release=KEY.slice('little-leaf-v'.length);
async function loadRelease(){
 const next=await caches.open(KEY);
 try{
  await Promise.all(files.map(async path=>{
   const clean=new URL(path,self.registration.scope);
   const fresh=new URL(clean);
   fresh.searchParams.set('leaf-release',release);
   const response=await fetch(fresh,{cache:'reload'});
   if(!response.ok)throw Error('Could not install '+path);
   if(path==='./'||path==='./index.html'){
    const html=await response.clone().text();
    if(!html.includes('data-leaf-release="'+release+'"'))throw Error('Waiting for current HTML');
   }
   await next.put(clean.href,response);
  }));
 }catch(e){await caches.delete(KEY);throw e}
 await self.skipWaiting();
}
self.addEventListener('install',e=>e.waitUntil(loadRelease()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith('little-leaf-')&&k!==KEY).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 const root=new URL(self.registration.scope), index=new URL('./index.html',root);
 if(e.request.mode==='navigate'&&u.pathname!==root.pathname&&u.pathname!==index.pathname)return;
 const target=e.request.mode==='navigate'?index.href:e.request;
 e.respondWith(caches.open(KEY).then(c=>c.match(target)).then(r=>r||fetch(e.request)));
});
