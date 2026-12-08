const C='mapa-v4',F=['./','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mapa-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
if(q.mode!=='navigate'){e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>h||fetch(q)));return}
const red=fetch('./',{cache:'no-cache'}).then(async r=>{if(!r.ok)throw 0;await(await caches.open(C)).put('./',r.clone());return r});
e.waitUntil(red.catch(()=>{}));
e.respondWith(caches.match('./').then(h=>h?Promise.race([red.catch(()=>h.clone()),new Promise(s=>setTimeout(()=>s(h.clone()),2500))]):red))});
