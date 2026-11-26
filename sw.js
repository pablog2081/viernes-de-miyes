/* Viernes de Miyes — service worker: la app abre sin conexión y no vuelve a bajar los modelos cada vez.
   Código (html/js/css): primero la red, si no hay, lo guardado. Modelos, texturas y audio: lo guardado primero. */
const VER="vm-26";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VER).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icons/icon-192.png"]).catch(()=>{})));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin!==location.origin)return; /* multijugador, fuentes, etc.: directo */
  if(r.headers.has("range"))return;
  const codigo=/\.(html|js|css|webmanifest)$/.test(u.pathname)||u.pathname.endsWith("/");
  if(codigo){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VER).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r,{ignoreSearch:false}).then(m=>m||caches.match(r,{ignoreSearch:true}))));return;}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(VER).then(c=>c.put(r,cp));}return res;})));});
