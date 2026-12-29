const cacheName='aman-shell-1'
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./offline.html','./icon-192.png','./icon-512.png']))))
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin)return
 if(r.mode==='navigate')event.respondWith(fetch(r).catch(()=>caches.match('./offline.html')))
 else if(/\.(woff2|webp|png|svg|jpg)$/.test(u.pathname))event.respondWith(caches.open(cacheName).then(async c=>(await c.match(r))||fetch(r).then(res=>{if(res.ok&&!res.redirected&&/^(image|font)\//.test(res.headers.get('content-type')))c.put(r,res.clone()).catch(()=>{});return res})))
})
