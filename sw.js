// Optional: upload next to the page so it opens offline
const V="khamsa-v4",HOSTS=[location.host,"fonts.googleapis.com","fonts.gstatic.com","cdn.jsdelivr.net"];
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||r.headers.has("range")||!HOSTS.includes(new URL(r.url).host))return;
e.respondWith(fetch(r).then(n=>{if(n.ok||n.type=="opaque"){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n}).catch(()=>caches.match(r).then(m=>m||Response.error())))});
