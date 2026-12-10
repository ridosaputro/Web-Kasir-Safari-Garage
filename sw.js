const C='sgpos-v1',F=['./','index.html','manifest.json','assets/logo-emblem.png','assets/americano.png','assets/caffe-latte.png','assets/palm-sugar-latte.png','assets/cold-brew.png','assets/mont-blanc.png','assets/iced-cappuccino.png','assets/beef-curry-croissant.png','assets/apple-pie.png','assets/croissant-butter.png','assets/cinnamon-rolls.png','assets/pain-au-chocolate.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html')))));
