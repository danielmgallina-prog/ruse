/* RUSE: guarda o jogo no aparelho para abrir sem internet (modo de um celular). */
const V='ruse-v3',CORE=["./", "index.html", "peerjs.min.js", "favicon.svg", "favicon.png", "icone-180.png", "icone-192.png", "icone-512.png", "manifest.webmanifest", "img/classico-assassino.webp", "img/classico-benfeitor.webp", "img/classico-bufao.webp", "img/classico-burgues.webp", "img/classico-burocrata.webp", "img/classico-capitao.webp", "img/classico-condessa.webp", "img/classico-duque.webp", "img/classico-embaixador.webp", "img/classico-especulador.webp", "img/classico-inquisidor.webp", "img/classico-socialista.webp", "img/crente-assassino.webp", "img/crente-benfeitor.webp", "img/crente-bufao.webp", "img/crente-burgues.webp", "img/crente-burocrata.webp", "img/crente-capitao.webp", "img/crente-condessa.webp", "img/crente-duque.webp", "img/crente-embaixador.webp", "img/crente-especulador.webp", "img/crente-inquisidor.webp", "img/crente-socialista.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range')||u.pathname.endsWith('.mp3')||u.pathname.endsWith('versao.json')||u.pathname.includes('/api/'))return;
  const page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
  if(page){ /* a página: sempre tenta a versão nova; sem internet, usa a guardada */
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
