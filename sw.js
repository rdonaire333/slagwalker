/* stores every file on install, then always plays from storage */
const V='slagwalker-262e7d8a01',F=["./", "three.min.js", "font-500.woff2", "font-700.woff2", "font-800.woff2", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "start.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('slagwalker-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?(new URL(e.request.url).pathname.endsWith('/start.html')?'start.html':'./'):e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
