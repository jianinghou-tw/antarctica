const CACHE="antarctica-v3";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","deck-16.webp","deck-17.webp","deck-18.webp","a-heli.webp","a-kayak.webp","a-plunge.webp","a-sub.webp","a-sup.webp","a-zodiac.webp","d-christ.webp","d-copa.webp","d-drake.webp","d-drake2.webp","d-flight.webp","d-obelisco.webp","d-peninsula.webp","d-plane.webp","d-rio-hotel.webp","d-ship.webp","d-tango.webp","d-tigre.webp","k-ateneo.webp","k-ba-hotel.webp","k-brown.webp","k-hut.webp","k-ice.webp","k-pengs.webp","s-ship.webp","sp-adelie.webp","sp-bb.webp","sp-cape.webp","sp-chin.webp","sp-crab.webp","sp-fulmar.webp","sp-fur.webp","sp-gentoo.webp","sp-giant.webp","sp-hump.webp","sp-leopard.webp","sp-maca.webp","sp-minke.webp","sp-sealion.webp","sp-shag.webp","sp-sheath.webp","sp-skua.webp","sp-snow.webp","sp-tern.webp","sp-wander.webp","sp-weddell.webp","sp-wilson.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin)return;
  const nav=e.request.mode==="navigate";
  e.respondWith(caches.open(CACHE).then(async c=>{
    const key=nav?"index.html":e.request;
    const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r&&r.ok)c.put(key,r.clone());return r}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    const r=await net;return r||c.match("index.html")||new Response("離線中",{status:503});
  }));
});
