'use strict';
const PREFIX='codeflowchart-hefaistos-';
const CACHE=PREFIX+'2026-12-12-v13';
const ASSETS=['./','./index.html','./code-flowchart.html','./manifest.json','./icons/favicon.svg','./icons/apple-touch-icon.png','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./favicon.ico'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);url.search='';url.hash='';
 const asset=ASSETS.find(path=>new URL(path,self.registration.scope).href===url.href);
 if(!asset)return;
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(new URL(asset,self.registration.scope).href))||fetch(event.request)));
});

self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());});
