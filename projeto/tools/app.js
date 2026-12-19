// Gera o app instalável (PWA) na raiz do repositório a partir de dist/:
//   index.html = versão celular (instalável) · pc/index.html = versão PC · manifest + service worker (offline)
// Uso: node build.js && node tools/app.js
const fs=require('fs'),path=require('path');const P=path.join(__dirname,'..'),R=path.join(P,'..');
const v=Date.now().toString(36);
const head='<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#120c05"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><link rel="apple-touch-icon" href="icons/icon-192.png"><link rel="icon" href="icons/icon-192.png">';
const reg='<script>if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));</script>';
let m=fs.readFileSync(path.join(P,'dist/mobile/index.html'),'utf8');m=m.replace('</head>',head+'</head>').replace(/<\/body>(?![\s\S]*<\/body>)/,reg+'</body>');
fs.writeFileSync(path.join(R,'index.html'),m);
fs.mkdirSync(path.join(R,'pc'),{recursive:true});fs.copyFileSync(path.join(P,'dist/pc/index.html'),path.join(R,'pc/index.html'));
fs.writeFileSync(path.join(R,'manifest.webmanifest'),JSON.stringify({name:'Era dos Deuses',short_name:'Era dos Deuses',description:'Estratégia em tempo real com mitologias do mundo.',start_url:'./',scope:'./',display:'fullscreen',orientation:'any',background_color:'#120c05',theme_color:'#120c05',lang:'pt-BR',icons:[{src:'icons/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any maskable'},{src:'icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]},null,1));
fs.writeFileSync(path.join(R,'sw.js'),`const C='edd-${v}',A=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// rede primeiro (pega a versão nova quando há internet); sem internet, usa a cópia salva
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
`);
console.log('app gerado: index.html, pc/index.html, manifest.webmanifest, sw.js (cache '+v+')');
