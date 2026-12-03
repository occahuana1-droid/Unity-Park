const V='torrea-v2',CORE=['./','index.html','manifest.webmanifest','vendor/xlsx.full.min.js','vendor/three.min.js','vendor/OrbitControls.js','vendor/jszip.min.js','vendor/html2canvas.min.js','vendor/jspdf.umd.min.js','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','descargas/leeme_revit.txt'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(e.request,cp))}return n}).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())))});
