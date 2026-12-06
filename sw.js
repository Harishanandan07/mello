/* mello STUDIO offline worker.
   The page is fetched fresh when online (so updates show at once) and served from the cache when offline.
   The AI files are large and never change, so they come from the cache first. */
const V='mello-v1',CORE=['./','index.html','manifest.webmanifest','icon.svg'],AI=/\/ai\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  /* AI model and runtime: cache first */
  if(u.origin===location.origin&&AI.test(u.pathname)){
    e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;const res=await fetch(r);if(res.ok&&r.headers.get('range')==null)c.put(r,res.clone());return res}));return}
  /* the site itself: network first, cache as backup */
  if(u.origin===location.origin){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?caches.match('index.html'):Response.error())));return}
  /* Google Fonts: stale-while-revalidate so text looks right offline */
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r);const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);return hit||net}))}
});
