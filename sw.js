const CACHE="durian-materials-v18";
const FILES=["./","./index.html","./so-do-vuon.html","./app.js","./catalog.json","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   // Ưu tiên bản mới từ máy chủ; cache chỉ dùng khi mất mạng.
   const response=await fetch(e.request,{cache:"no-store"});
   if(response&&response.ok)cache.put(e.request,response.clone()).catch(()=>{});
   return response;
  }catch(err){
   const cached=await cache.match(e.request);
   if(cached)return cached;
   if(e.request.mode==="navigate")return (await cache.match("./index.html"))||Response.error();
   throw err;
  }
 })());
});
