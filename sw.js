// Newest lessons when online, last saved copy when offline
const C='seeing-music';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(q,c)))}return r}).catch(()=>caches.match(q,{ignoreSearch:true})))});
