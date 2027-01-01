// Change the number after shell- on every release
const SHELL="khamsa-shell-17",DATA="khamsa-v4"; // DATA holds downloaded content: keep it
const FILES=["./","offline.html","manifest.webmanifest","icon-192.png"];
const EXT=["fonts.googleapis.com","fonts.gstatic.com","cdn.jsdelivr.net"];
self.addEventListener("install",e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
// Delete only old Khamsa caches: github.io sites of one account share storage
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("khamsa-shell-")&&n!==SHELL).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
if(r.method!=="GET"||r.headers.has("range")||!(u.origin===location.origin||EXT.includes(u.host)))return;
e.respondWith(fetch(r).then(n=>{if(n.ok||n.type==="opaque"){const c=n.clone();e.waitUntil(caches.open(SHELL).then(x=>x.put(r,c)))}return n})
.catch(async()=>await caches.match(r)||(r.mode==="navigate"&&(await caches.match("./")||await caches.match("offline.html")))||Response.error()))});

self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l[0]?l[0].focus():clients.openWindow("./")))});
