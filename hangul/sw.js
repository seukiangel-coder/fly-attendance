// 한 번 연 뒤에는 인터넷 없이도 열린다. 새 파일을 올리면, 한 번 열었다 닫고 다시 열 때 바뀐다.
const NAME='sori-block-v2',FILES=['./','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sori-block-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(NAME).then(async c=>{
    const old=await c.match(key),fresh=fetch(e.request).then(r=>{if(r.ok)return c.put(key,r.clone()).then(()=>r);return r});
    if(old){e.waitUntil(fresh.catch(()=>{}));return old}
    return fresh;
  }));
});
