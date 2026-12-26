/* Camel Run Jordan: keeps the whole game on the phone, so it opens without internet.
   Only starts when somebody taps "Download game" or opens the installed app. */
const V='20261226v42',C='camelrun-'+V,X='camelrun-extra';
const CORE=[['./',36],['three.min.js?v=149',60],['village.js?v='+V,62],['goods.webp?v='+V,48],['manifest.webmanifest',1],['camel-192.png',7],['camel-512.png',32]];
const FB='https://cdn.jsdelivr.net/npm/firebase@13.4.0/firebase-',FONT='https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&family=Reem+Kufi:wght@600;700&display=swap';
const MORE=[['adhan1.mp3',205],[FB+'app-compat.js',5],[FB+'auth-compat.js',18],[FB+'firestore-compat.js',45],[FB+'database-compat.js',22],[FONT,30]];
const ALL=[...CORE,...MORE].reduce((a,q)=>a+q[1],0);
const tell=async m=>{(await self.clients.matchAll({includeUncontrolled:true,type:'window'})).forEach(c=>c.postMessage(m))};
async function get(u){const o=/^https:/.test(u)?{mode:'cors',credentials:'omit'}:{cache:'reload'};const r=await fetch(u,o);if(!r.ok)throw new Error(r.status+' '+u);return r}
async function fill(){let done=0;const step=n=>{done+=n;return tell({crDl:Math.min(1,done/ALL),v:V})};const c=await caches.open(C),x=await caches.open(X);
/* the page and its files must belong together: if the website is still changing, try again next time */
const page=await get('./'),txt=await page.clone().text();if(!txt.includes("DTV='"+V+"'"))throw new Error('website is updating');await c.put('./',page);await step(CORE[0][1]);
await Promise.all(CORE.slice(1).map(async([u,n])=>{await c.put(u,await get(u));await step(n)}));
/* nice to have: sound, fonts and the online part. The game works without them */
for(const[u,n]of MORE){try{if(!await x.match(u)){const r=await get(u);if(u===FONT){const t=await r.clone().text(),L=[...new Set([...t.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))].slice(0,24);await Promise.all(L.map(async q=>{try{if(!await x.match(q))await x.put(q,await get(q))}catch(e){}}))}await x.put(u,r)}}catch(e){}await step(n)}
await tell({crDl:1,done:1,v:V})}
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()).catch(async err=>{await caches.delete(C);await tell({crDl:-1,err:String(err)});throw err}))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('camelrun-')&&k!==C&&k!==X)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('message',e=>{if(e.data==='have')e.waitUntil((async()=>{const c=await caches.open(C);const ok=!!(await c.match('./'))&&!!(await c.match('village.js?v='+V));e.source&&e.source.postMessage({crDl:ok?1:0,done:ok?1:0,v:V})})())});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* always try the newest game first; use the saved one when there is no internet or it is very slow */
async function page(r){const c=await caches.open(C),old=await c.match('./');try{const n=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(q=>{if(!q.ok)throw new Error(q.status);return q});if(!old)return await n;n.catch(()=>{});return await Promise.race([n,wait(4500).then(()=>old.clone())])}catch(e){if(old)return old;throw e}}
/* sound files are read in pieces */
async function sound(r,u){const x=await caches.open(X),h=await x.match(u.pathname.split('/').pop());if(!h)return fetch(r);const g=/bytes=(\d+)-(\d*)/.exec(r.headers.get('range')||'');if(!g)return h;const b=await h.blob(),a=+g[1],z=g[2]?Math.min(+g[2],b.size-1):b.size-1;if(a>=b.size)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+b.size}});return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':h.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(z-a+1),'Content-Range':'bytes '+a+'-'+z+'/'+b.size,'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),base=new URL('./',self.location).pathname;
if(u.origin===self.location.origin){if(!u.pathname.startsWith(base)||u.pathname.endsWith('/sw.js'))return;if(r.mode==='navigate'){e.respondWith(page(r));return}if(u.pathname.endsWith('.mp3')){e.respondWith(sound(r,u));return}e.respondWith(caches.open(C).then(c=>c.match(r)).then(h=>h||fetch(r)));return}
if(u.href.startsWith(FB)||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(caches.open(X).then(x=>x.match(u.href)).then(h=>h||fetch(r)))});
