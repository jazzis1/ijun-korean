// 게임 전체를 기기에 저장해 두고 인터넷 없이도 열리게 한다
const PRE='ijun-korean-',C=PRE+'19e92c796d',F=["gowun.woff", "icon-192.png", "icon-512.png", "icon-apple.png", "icon-maskable.png", "index.html", "jua.woff", "manifest.json", "voice.mp3"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'reload'})))))});
// 같은 주소에 사는 다른 앱(영어)의 저장분은 건드리지 않는다
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
const page=q.mode==='navigate'||u.pathname.endsWith('.html');
e.respondWith(page?fetch(q).then(r=>put(q,r)).catch(()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true}).then(r=>r||c.match('./')))):caches.open(C).then(c=>c.match(q)).then(r=>r||fetch(q).then(r=>put(q,r))))});
