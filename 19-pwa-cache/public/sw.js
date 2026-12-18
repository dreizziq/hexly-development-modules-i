const STATIC='static-v1',RUNTIME='runtime-v1';
const shell=['/','/index.html','/app.js','/offline.html','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png','/api/news','/api/tips'];
self.addEventListener('install',e=>e.waitUntil(caches.open(STATIC).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>![STATIC,RUNTIME].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function fresh(req){const r=await fetch(req);if(r.ok){const c=await caches.open(RUNTIME);await c.put(req,r.clone());}return r;}
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin) return;
  if(u.pathname==='/api/news'){e.respondWith((async()=>{try{return await fresh(r)}catch{return await caches.match(r)||Response.error()}})());return;}
  if(u.pathname==='/api/tips'){const update=fresh(r).catch(()=>null);e.waitUntil(update);e.respondWith(caches.match(r).then(c=>c||update));return;}
  if(r.mode==='navigate'){e.respondWith((async()=>{try{return await fetch(r)}catch{return await caches.match(r)||await caches.match('/offline.html')}})());return;}
  e.respondWith(caches.match(r).then(c=>c||fresh(r)));
});
