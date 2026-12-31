/* Network first, so updates show at once; the saved copy is used only when offline. */
const C='a-clock-v1',CORE=['./','manifest.json','icon.svg','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('a-clock-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!font&&(u.origin!==location.origin||!r.url.startsWith(self.registration.scope)||u.pathname.endsWith('ping.txt')))return;
 const key=r.mode==='navigate'?'./':r;
 e.respondWith((async()=>{const c=await caches.open(C);
  if(font){const h=await c.match(r);if(h)return h}
  try{const n=await fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):r);if(n.ok||n.type==='opaque')c.put(key,n.clone());return n}
  catch(x){const h=await c.match(key,{ignoreSearch:true});if(h)return h;throw x}})())});
