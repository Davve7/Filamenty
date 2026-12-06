const CACHE='smlouvy-pwa-v21';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./favicon-32.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Network-first: nová verze se načte hned po nasazení. Při pomalé síti (nad 4 s) nebo chybě serveru se použije uložená kopie.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
const net=fetch(e.request).then(async resp=>{if(resp&&resp.ok){const c=await caches.open(CACHE);await c.put(e.request,resp.clone())}return resp});
e.waitUntil(net.catch(()=>{}));
e.respondWith((async()=>{const cached=await caches.match(e.request);
if(!cached){try{return await net}catch(err){return (await caches.match('./index.html'))||Response.error()}}
try{const resp=await Promise.race([net,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),4000))]);return resp&&resp.ok?resp:cached}catch(err){return cached}})())});
