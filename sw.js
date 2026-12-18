const C='abhyas-v6',F=['/','/index.html','/manifest.json','/icon-192.png','/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url),same=u.origin===self.location.origin;
 // pages/scripts of this app: always ask the network first, skipping the browser's HTTP cache, so new deploys show up at once
 const req=same&&(e.request.mode==='navigate'||/\.(html|js|json)$|\/$/.test(u.pathname))?new Request(e.request,{cache:'no-store'}):e.request;
 e.respondWith(fetch(req).then(r=>{if(same&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
