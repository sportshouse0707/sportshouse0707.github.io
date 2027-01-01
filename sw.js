const C='sh-202701010212';
const F=['./','./index.html','./logo.jpg','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
// App screen: show the saved copy at once (fast, works offline) and update it in the background for next time
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=new URL(e.request.url);
  const mine=u.origin===location.origin, font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!mine && !font) return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:mine}).then(hit=>{
    const net=fetch(e.request).then(r=>{ if(r && (r.ok||r.type==='opaque')) c.put(e.request,r.clone()); return r; }).catch(()=>hit);
    return hit||net;
  })));
});
