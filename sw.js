const KEY='little-leaf-v6.0';
const files=["./","./app.js","./app.webmanifest","./art-bag.webp","./art-brush.webp","./art-calm.webp","./art-compare.webp","./art-count.webp","./art-cross.webp","./art-dress.webp","./art-emotion.webp","./art-friends.webp","./art-give.webp","./art-hello.webp","./art-help.webp","./art-hot.webp","./art-lost.webp","./art-pattern.webp","./art-playground.webp","./art-pool-cover.webp","./art-pose-clap.webp","./art-pose-knees.webp","./art-pose-march.webp","./art-pose-still.webp","./art-pose-tree.webp","./art-pose-wings.webp","./art-shape.webp","./art-story.webp","./art-tidy-book.webp","./art-tidy-floor.webp","./art-tidy-train.webp","./art-tidy.webp","./art-trace.webp","./art-voice.webp","./art-wash-rinse.webp","./art-wash-rub.webp","./art-wash-wet.webp","./art-wash.webp","./audio-map.js","./brush-1.webp","./brush-2.webp","./brush-3.webp","./brush-4.webp","./catalog.js","./drawings.svg","./guide.js","./icon-192.png","./icon-512.png","./index.html","./journey.js","./pool-dino.webp","./sound-dino.mp3","./sound-extras.mp3","./sound-feelings.mp3","./sound-habits.mp3","./sound-math.mp3","./sound-safety.mp3","./sound-studio.mp3","./sound-trace.mp3","./sound-words.mp3","./studio.js","./style.css"];
self.addEventListener('install',e=>e.waitUntil(caches.open(KEY).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith('little-leaf-')&&k!==KEY).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 if(e.request.mode==='navigate'){e.respondWith(caches.match('./index.html').then(r=>r||fetch(e.request)));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
