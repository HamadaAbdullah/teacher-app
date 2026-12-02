const V='teacher-platform-v8';const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET')return;
if(new URL(e.request.url).origin!==self.location.origin)return;
e.respondWith(fetch(e.request).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(ch=>ch.put(e.request,c)).catch(()=>{})}return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
