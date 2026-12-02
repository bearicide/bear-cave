const cacheName='bearwarez-dawg-'+self.registration.scope+'-2.0.1';
const assets=['index.html','manual.html','privacy.html','manifest.webmanifest','icon192.png','icon512.png'].map(file=>new URL(file,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.method==='GET'&&(assets.includes(event.request.url)||event.request.url===self.registration.scope)){
  event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(event.request.url===self.registration.scope?assets[0]:event.request))||fetch(event.request)));
 }
});
