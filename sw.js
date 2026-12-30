// Network first, so menu changes show at once; the saved copy is used when offline.
const C="joys-v3";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;
 if(r.method!=="GET"||new URL(r.url).origin!==location.origin||r.url.includes("/admin-app/"))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
