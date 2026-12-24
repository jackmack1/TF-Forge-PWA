const prefix='tf-forge-v2-pages-';
const version=prefix+'4.14.2';
const assets=['./','./index.html','./install.js','./switch.js','./updates.js','./manifest.webmanifest','./forge.css','./paper.css',
  './rules.js','./creation.js','./view.js','./paper.js','./advancement.js',
  './icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>
  cache.addAll(assets.map(path=>new Request(path,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    const hit=await cache.match(request,{ignoreSearch:true});
    if(hit)return hit;
    if(request.mode==='navigate')return cache.match('./index.html');
    return fetch(request);
  })());
});


self.addEventListener('message',event=>{
  if(event.data==='APPLY_V2')event.waitUntil(self.skipWaiting());
});
