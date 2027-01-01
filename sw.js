'use strict';
// Keeps every file of the app on the phone, so that it opens without a connection. pwa/build.cjs fills in both lines below.
const version='28d864061b573290';
const files=["_expo/static/js/web/index-8b3194c32775caa1a0e621920a68d4be.js","assets/assets/barley-walk.76afef5a008663209409e8f04b45e0a4.jpg","assets/assets/barley.46d03bff487b0f084fcf35ef40ac7af2.jpg","assets/assets/breeze-walk.d0ff4c60e10281e04e754bedadb6e89b.jpg","assets/assets/breeze.c95694f22a440f89024de1b461f95eda.jpg","assets/assets/choco.5db01e2378f600b4d11179cb1167886e.jpg","assets/assets/cloud.c55f5a6375738b743947f6dd756089ca.jpg","assets/assets/fonts/Pretendard-Medium.13a352bd44156de92cce335ce93cd02d.otf","assets/assets/fonts/Pretendard-Regular.84c0ea9d65324c758c8bd9686207afea.otf","assets/assets/fonts/Pretendard-SemiBold.6fe301765c4f438e2034a0a47b609c61.otf","assets/assets/kong.760d9f428eea99bd493b0beeaac9a867.jpg","assets/assets/latte.2e82da0b273ef8053458a149bbc02d99.jpg","assets/assets/mochi.c36f798f9f3ee0930fc0e1c3eff13e27.jpg","assets/assets/walnut.bffab7b6727f59013d13e0bfa3675c2e.jpg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","./","licenses.txt","manifest.webmanifest"];
// Named after the folder this app is in: another app on the same address keeps its own files.
const prefix='woojjoojoo:'+encodeURIComponent(new URL('./',self.location.href).pathname)+':',name=prefix+version;
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const {request}=e;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 e.respondWith(caches.match(request.mode==='navigate'?'./':request,{cacheName:name,ignoreSearch:true}).then(kept=>kept??fetch(request)));
});
