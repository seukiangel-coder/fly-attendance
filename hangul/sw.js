// 한 번 연 뒤에는 인터넷 없이도 열린다. 앱을 고치면 아래 번호가 바뀌고, 그때 새 파일을 받는다.
const NAME='sori-block-8e289bc4',FILES=['./','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sori-block-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(NAME).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)));
});
