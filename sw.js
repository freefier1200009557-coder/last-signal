const C='ls-v7',F=['./','index.html','manifest.json','cover.jpg','icon-192.png','icon-512.png','hall.glb','home.glb','iphone.glb','holo.glb','box.glb','terminal.glb','cabin.glb','sara.glb','sami.glb','mina.glb','sami.jpg','unknown.jpg','sara.jpg','mina.jpg',
'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||q.headers.has('range'))return;
e.respondWith(caches.match(q,{ignoreSearch:q.mode=='navigate'}).then(m=>m||fetch(q).then(r=>{if(r.status==200){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r})))});
